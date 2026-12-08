// Offers: bookable Christmas experiences from affiliate ticket sellers, kept fresh and served by location.
// Data: D1 database rally-offers (binding OFFERS_DB, schema in worker/offers/schema.sql). Tiles: KV RTT_ASSETS.
// Everything here is a no-op when OFFERS_DB is not bound, so the Worker deploys safely before the database exists.
//
//   offersTick(env, now)        the 10-minute cron: refresh the offers that are due, then rebuild their map tiles
//   GET /__rtt/offers           offers near a place (lat, lng) or on a guide (path), filtered by date and kind
//   GET /__rtt/book/<offer id>  counts the click, then 302s to the seller with our affiliate link
//   GET /__rtt/offers/health    counts, stale offers and the last runs (for the health report)
//
// Freshness is enforced when an offer is read, not only when it is written: an offer shows only if it has an open date
// today or later in its own time zone, was checked within FRESH_H hours, and its seller is not paused or failing.
import { viatorDates } from "./viator.js";
import { FHDN_AFF } from "./fhdn.js";

export const OFFERS_PATH = "/__rtt/offers";
export const BOOK_PATH = "/__rtt/book/";
const DAYS = 90;            // availability window
const FRESH_H = 14;         // an offer unchecked for longer than this is hidden
const BATCH = 40;           // FareHarbor offers refreshed per cron run (every 10 minutes: 5,760 checks a day)
// Dec 8 2026: Viator tours (thousands once every destination is searched) have their own share, taken after FareHarbor's
// batch and only while the run is still quick, so FareHarbor is never starved: up to 40 more a run (5,760 a day), one
// check every 20 hours per tour, shown for 30 hours after a check (FRESH_BY)
const VIATOR_BATCH = 40, SECOND_BATCH_MS = 15e3;
const FRESH_BY = { viator: 30 };
const CONC = 8;             // parallel calls to one seller
const TILE_TTL = 60 * 60 * 24 * 3;

/* ---------- geohash (tile keys) ---------- */
const B32 = "0123456789bcdefghjkmnpqrstuvwxyz";
export function geohash(lat, lng, len = 5) {
  let la = [-90, 90], lo = [-180, 180], h = "", bit = 0, ch = 0, even = true;
  while (h.length < len) {
    const r = even ? lo : la, v = even ? lng : lat, mid = (r[0] + r[1]) / 2;
    if (v >= mid) { ch = (ch << 1) | 1; r[0] = mid; } else { ch = ch << 1; r[1] = mid; }
    even = !even;
    if (++bit === 5) { h += B32[ch]; bit = 0; ch = 0; }
  }
  return h;
}
// the cell and its 8 neighbours (geohash 4 is about 0.176 by 0.352 degrees)
export function cells4(lat, lng) {
  const out = new Set();
  for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
    const y = Math.max(-89.9, Math.min(89.9, lat + dy * 0.1758)), x = ((lng + dx * 0.3516 + 540) % 360) - 180;
    out.add(geohash(y, x, 4));
  }
  return [...out];
}
export function km(a, b, c, d) {
  const r = Math.PI / 180, x = (d - b) * r * Math.cos(((a + c) / 2) * r), y = (c - a) * r;
  return Math.sqrt(x * x + y * y) * 6371;
}

/* ---------- dates in the venue's own time zone ---------- */
export function localDay(tz, now = Date.now()) {
  try { return new Intl.DateTimeFormat("en-CA", { timeZone: tz || "UTC", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(now)); }
  catch (e) { return new Date(now).toISOString().slice(0, 10); }
}
export function addDays(d, n) { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
function dayIndex(base, d) { return Math.round((Date.parse(d + "T12:00:00Z") - Date.parse(base + "T12:00:00Z")) / 864e5); }
export function maskOf(base, dates) {
  const a = new Array(DAYS).fill("0");
  for (const d of dates) { const i = dayIndex(base, d); if (i >= 0 && i < DAYS) a[i] = "1"; }
  return a.join("");
}
// open days from a stored mask, on or after `from` and on or before `to`
export function openDays(base, mask, from, to) {
  const out = [];
  if (!base || !mask) return out;
  for (let i = Math.max(0, dayIndex(base, from)); i < mask.length; i++) {
    const d = addDays(base, i);
    if (to && d > to) break;
    if (mask[i] === "1") out.push(d);
  }
  return out;
}

/* ---------- sellers ---------- */
// FareHarbor's distribution network is per currency: the Marketplace gives our referral links as asn=fhdn for USD
// listings and asn=fhdn-eur for EUR ones (checked Dec 4 2026 on Paris listings); the affiliate ref stays the same.
export function fhAsn(cur) { const c = String(cur || "USD").toLowerCase(); return c === "usd" ? "fhdn" : "fhdn-" + c; }
export const PROVIDERS = {
  fareharbor: {
    // a = one time slot (an availability id): the link opens straight on that slot's booking form
    link: (o, a) => `https://fareharbor.com/embeds/book/${o.company}/items/${o.item}/${a ? `availability/${a}/book/` : ""}?asn=${fhAsn(o.currency)}&asn-ref=${FHDN_AFF}&ref=${FHDN_AFF}&bookable-only=yes&full-items=yes&marketplace=yes&flow=no`,
    // Interim source until FareHarbor approves External API access (requested Dec 4 2026): the public booking
    // widget's own calendar and price calls. Swap these two for the External API when the keys arrive.
    async dates(o, from, to, f) {
      const r = await f(`https://fareharbor.com/api/embed/${o.company}/bookability/v1/?start_date=${from}&end_date=${to}&item_pks=${o.item}&allow_unlisted_items=yes`, { headers: { accept: "application/json" } });
      if (!r.ok) throw new Error("bookability " + r.status);
      const j = await r.json();
      return [...new Set((j.availabilities || []).filter((a) => a && a.status === "bookable").map((a) => String(a.date)))].sort();
    },
    async price(o, day, f) {
      const r = await f(`https://fareharbor.com/api/embed/${o.company}/price-preview/per-item/v2/?item_pks=${o.item}&include_breakdown=yes&date=${day}`, { headers: { accept: "application/json" } });
      if (!r.ok) throw new Error("price " + r.status);
      const j = await r.json(), it = (j.items || [])[0];
      if (!it || !it.availability || !String(it.availability.start_at || "").startsWith(day)) return null; // the call falls back to another day
      const paid = ((it.price && it.price.breakdown && it.price.breakdown.customer_types) || []).map((c) => c.price).filter((p) => p > 0);
      if (!paid.length) return null;
      return { low: Math.min(...paid) / 100, high: Math.max(...paid) / 100 };
    },
  },
  // Dec 7 2026: Viator affiliate products (src/viator.js). The link is Viator's productUrl exactly as the API returned
  // it (it carries our pid, mcid and campaign); dates come from the product's availability schedule, and the price is
  // the schedule's "from" price, read in the same call.
  viator: {
    link: (o) => o.url,
    every: 20,  // hours between checks: a tour's schedule changes slowly, and FareHarbor needs the refresh slots
    dates: (o, from, to, f, env) => viatorDates(env, o, from, to, f),
    // the schedule's price is in the supplier's currency: used only when it is the currency the tour is shown in (the
    // search's own price, in the destination's currency, stands otherwise)
    async price(o) { return o.__from && (!o.__cur || !o.currency || o.__cur === String(o.currency).toUpperCase()) ? { low: o.__from, high: o.__from } : null; },
  },
};

/* ---------- refresh ---------- */
// when the next check is due: sooner for offers families can book this week
export function nextDue(now, nextOpen, today, fails) {
  const h = fails ? Math.min(24, 2 ** fails) : !nextOpen ? 24 : nextOpen <= addDays(today, 7) ? 2 : 6;
  return new Date(now + h * 3600e3).toISOString().replace(/\.\d+Z$/, "Z");
}

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

export async function refreshOne(o, now, f = fetch, env) {
  const P = PROVIDERS[o.provider]; if (!P) return { ok: false };
  const today = localDay(o.tz, now), to = addDays(today, DAYS - 1);
  try {
    const dates = await P.dates(o, today, to, f, env);
    const next = dates[0] || null, out = { ok: true, base: today, mask: maskOf(today, dates), next_open: next, last_open: dates[dates.length - 1] || null, open_days: dates.length };
    // reviewed offers keep the price a person checked (their written price line); the seller's cheapest customer type
    // can be an add-on or a child seat, so automatic prices are only for auto-tier offers
    const stale = o.tier !== "reviewed" && (!o.priced_at || Date.parse(o.priced_at) < now - 24 * 3600e3);
    if (next && stale) { try { const p = await P.price(o, next, f); if (p) { out.price_low = p.low; out.price_high = p.high; out.priced = true; } } catch (e) { } }
    out.due_at = P.every ? new Date(now + P.every * 3600e3).toISOString().replace(/\.\d+Z$/, "Z") : nextDue(now, next, today, 0);
    return out;
  } catch (e) {
    const fails = (o.fails || 0) + 1;
    return { ok: false, fails, due_at: nextDue(now, null, today, fails) };
  }
}

export async function offersTick(env, now = Date.now(), f = fetch) {
  const db = env && env.OFFERS_DB; if (!db) return null;
  const t0 = Date.now(), iso = new Date(now).toISOString().replace(/\.\d+Z$/, "Z");
  const DUE = `SELECT o.id, o.provider, o.company, o.item, o.tz, o.cell4, o.tier, o.currency, a.priced_at, a.fails FROM offer_avail a JOIN offers o ON o.id = a.offer_id
     JOIN providers p ON p.id = o.provider WHERE o.status IN ('live','candidate') AND p.status = 'on' AND a.due_at <= ?1`;
  // FareHarbor (and any other seller) first, at the full batch; then Viator's share while the run is still quick
  const due = (await db.prepare(DUE + ` AND o.provider <> 'viator' ORDER BY a.due_at LIMIT ?2`).bind(iso, BATCH).all()).results || [];
  const res = await pool(due, CONC, (o) => refreshOne(o, now, f, env));
  if (Date.now() - t0 < SECOND_BATCH_MS) {
    const vdue = (await db.prepare(DUE + ` AND o.provider = 'viator' ORDER BY a.due_at LIMIT ?2`).bind(iso, VIATOR_BATCH).all()).results || [];
    res.push(...(await pool(vdue, CONC, (o) => refreshOne(o, now, f, env)))); due.push(...vdue);
  }
  if (!due.length) return { checked: 0 };
  const st = [], cells = new Set();
  let ok = 0, failed = 0;
  due.forEach((o, i) => {
    const r = res[i];
    if (r.ok) {
      ok++; cells.add(o.cell4);
      st.push(db.prepare(`UPDATE offer_avail SET base=?2, mask=?3, next_open=?4, last_open=?5, open_days=?6, checked_at=?7, due_at=?8, fails=0${r.priced ? ", price_low=?9, price_high=?10, priced_at=?7" : ""} WHERE offer_id=?1`)
        .bind(...[o.id, r.base, r.mask, r.next_open, r.last_open, r.open_days, iso, r.due_at, ...(r.priced ? [r.price_low, r.price_high] : [])]));
    } else {
      failed++; if ((r.fails || 0) >= 3) cells.add(o.cell4);
      st.push(db.prepare("UPDATE offer_avail SET fails=?2, due_at=?3 WHERE offer_id=?1").bind(o.id, r.fails || 1, r.due_at));
    }
  });
  const prov = [...new Set(due.map((o) => o.provider))];
  for (const p of prov) st.push(ok ? db.prepare("UPDATE providers SET last_ok=?2, fails=0 WHERE id=?1").bind(p, iso) : db.prepare("UPDATE providers SET fails=fails+1 WHERE id=?1").bind(p));
  st.push(db.prepare("INSERT INTO offer_runs (at, provider, checked, ok, failed, hidden, ms) VALUES (?1, ?2, ?3, ?4, ?5, 0, ?6)").bind(iso, prov.join(","), due.length, ok, failed, Date.now() - t0));
  await db.batch(st);
  await rebuildTiles(env, [...cells].filter(Boolean));
  return { checked: due.length, ok, failed, cells: cells.size };
}

/* ---------- tiles (what pages read) ---------- */
const COLS = "o.id, o.provider, o.company, o.item, o.name, o.operator, o.place, o.lat, o.lng, o.cc, o.region, o.tz, o.city_path, o.event_slug, o.kinds, o.ages, o.duration, o.basis, o.price_text, o.currency, o.blurb, o.image, o.cta, o.tier, a.base, a.mask, a.next_open, a.last_open, a.open_days, a.price_low, a.price_high, a.checked_at, a.fails, p.status AS pstatus, p.fails AS pfails";
export function tileRow(r) {
  return { id: r.id, p: r.provider, co: r.company, it: r.item, n: r.name, op: r.operator, pl: r.place, la: r.lat, lo: r.lng, cc: r.cc, rg: r.region, tz: r.tz, cp: r.city_path, ev: r.event_slug, k: r.kinds, ag: r.ages, du: r.duration, bs: r.basis, pt: r.price_text, cur: r.currency, b: r.blurb, img: r.image, cta: r.cta, t: r.tier, base: r.base, m: r.mask, nx: r.next_open, ls: r.last_open, od: r.open_days, lw: r.price_low, hi: r.price_high, ck: r.checked_at, f: r.fails, ps: r.pstatus, pf: r.pfails };
}
export async function rebuildTiles(env, cells) {
  const db = env.OFFERS_DB, kv = env.RTT_ASSETS; if (!db || !kv || !cells.length) return 0;
  for (const c of cells) {
    const rows = (await db.prepare(`SELECT ${COLS} FROM offers o JOIN offer_avail a ON a.offer_id = o.id JOIN providers p ON p.id = o.provider WHERE o.cell4 = ?1 AND o.status = 'live' AND (' ' || o.kinds || ' ') NOT LIKE '% nonxmas %'`).bind(c).all()).results || [];
    await kv.put("ofr:c4:" + c, JSON.stringify(rows.map(tileRow)), { expirationTtl: TILE_TTL });
  }
  return cells.length;
}

// the one rule for "can this be shown right now"
export function visible(o, now = Date.now()) {
  if (!o || o.ps === "paused" || (o.pf || 0) >= 6 || (o.f || 0) >= 3) return false;
  if (!o.ck || Date.parse(o.ck) < now - (FRESH_BY[o.p] || FRESH_H) * 3600e3) return false;
  const today = localDay(o.tz, now);
  return openDays(o.base, o.m, today).length > 0;
}

// public card shape: no seller internals, dates already filtered to the venue's today
export function card(o, from, to, now = Date.now(), origin = "") {
  const today = localDay(o.tz, now), ds = openDays(o.base, o.m, from && from > today ? from : today, to);
  return { id: o.id, name: o.n, operator: o.op, place: o.pl, lat: o.la, lng: o.lo, kinds: o.k, ages: o.ag || "", duration: o.du || "", basis: o.bs, price: o.pt || "", from: o.lw, currency: o.cur, blurb: o.t === "reviewed" ? o.b || "" : "", image: !o.img ? "" : /^https:\/\//.test(o.img) ? o.img : `https://cdn.filestackcontent.com/resize=width:560,height:315,fit:crop/${o.img}`, partner: o.p, cta: o.cta || "Get tickets", tier: o.t, guide: o.cp || "", event: o.ev || "", next: ds[0] || null, dates: ds.slice(0, 12), more: Math.max(0, ds.length - 12), book: `${origin}${BOOK_PATH}${encodeURIComponent(o.id)}` };
}

// filters: from/to (YYYY-MM-DD), kinds (any of), featured (reviewed only)
export function pick(rows, q, now = Date.now()) {
  const kinds = (q.k || "").split(",").filter(Boolean);
  let out = rows.filter((o) => visible(o, now));
  if (kinds.length) out = out.filter((o) => kinds.some((k) => (" " + o.k + " ").includes(" " + k + " ")));
  if (q.featured) out = out.filter((o) => o.t === "reviewed");
  if (q.from || q.to) out = out.filter((o) => openDays(o.base, o.m, q.from || localDay(o.tz, now), q.to).length > 0);
  if (q.lat != null) {
    out = out.map((o) => ({ o, d: km(q.lat, q.lng, o.la, o.lo) })).filter((x) => x.d <= (q.r || 48))
      .sort((a, b) => a.d - b.d || String(a.o.nx).localeCompare(String(b.o.nx))).map((x) => ({ ...x.o, km: Math.round(x.d) }));
  } else out.sort((a, b) => String(a.nx).localeCompare(String(b.nx)));
  return out.slice(0, Math.min(24, q.limit || 12));
}

/* ---------- endpoints ---------- */
const JH = { "content-type": "application/json; charset=utf-8", "x-robots-tag": "noindex", "access-control-allow-origin": "*" };
function num(v) { const n = parseFloat(v); return Number.isFinite(n) ? n : null; }

export async function offersApi(request, env, ctx, now = Date.now()) {
  const u = new URL(request.url);
  if (u.pathname === OFFERS_PATH + "/health") return offersHealth(env, now);
  const db = env && env.OFFERS_DB, kv = env && env.RTT_ASSETS;
  if (!db || !kv) return new Response('{"offers":[]}', { headers: { ...JH, "cache-control": "public, max-age=300" } });
  const q = { lat: num(u.searchParams.get("lat")), lng: num(u.searchParams.get("lng")), r: num(u.searchParams.get("r")) || 48, from: u.searchParams.get("from") || "", to: u.searchParams.get("to") || "", k: u.searchParams.get("k") || "", featured: u.searchParams.get("featured") === "1", limit: num(u.searchParams.get("limit")) || 12 };
  const path = u.searchParams.get("path") || "";
  if (q.from && !/^\d{4}-\d\d-\d\d$/.test(q.from) || q.to && !/^\d{4}-\d\d-\d\d$/.test(q.to)) return new Response('{"error":"dates are YYYY-MM-DD"}', { status: 400, headers: JH });
  let rows = [];
  if (path) {
    rows = ((await db.prepare(`SELECT ${COLS} FROM offers o JOIN offer_avail a ON a.offer_id = o.id JOIN providers p ON p.id = o.provider WHERE o.city_path = ?1 AND o.status = 'live'`).bind(path).all()).results || []).map(tileRow);
    q.lat = null;
  } else if (q.lat != null && q.lng != null) {
    const tiles = await Promise.all(cells4(q.lat, q.lng).map((c) => kv.get("ofr:c4:" + c, "json")));
    rows = tiles.flat().filter(Boolean);
  } else return new Response('{"error":"give lat and lng, or path"}', { status: 400, headers: JH });
  const out = pick(rows, q, now).map((o) => ({ ...card(o, q.from, q.to, now), km: o.km }));
  return new Response(JSON.stringify({ offers: out, at: new Date(now).toISOString() }), { headers: { ...JH, "cache-control": "public, max-age=600" } });
}

export async function bookRedirect(request, env, ctx, now = Date.now()) {
  const u = new URL(request.url), id = decodeURIComponent(u.pathname.slice(BOOK_PATH.length));
  const db = env && env.OFFERS_DB;
  const H = { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer-when-downgrade" };
  if (!db || !/^[a-z]+:[a-z0-9-]+:[A-Za-z0-9-]+$/.test(id)) return new Response("Not found", { status: 404, headers: H });
  const o = await db.prepare("SELECT * FROM offers WHERE id = ?1").bind(id).first();
  const P = o && PROVIDERS[o.provider];
  if (!P || o.status === "gone" || (o.provider === "viator" && !/^https:\/\/www\.viator\.com\//.test(o.url || ""))) return new Response("Not found", { status: 404, headers: H });
  // Dec 7 2026: crawlers follow these links too, and were counted as bookings clicks (offer_clicks showed 69 weekend
  // clicks in an evening GA4 saw almost no visitors for). A bot's click is stored under "<page>:bot", so the plain
  // rows are people and nothing is lost.
  const page = ((u.searchParams.get("from") || "").replace(/[^a-z0-9/_-]/gi, "").slice(0, 150) || "-") + (isBot(request) ? ":bot" : "");
  const day = new Date(now).toISOString().slice(0, 10);
  const w = db.prepare("INSERT INTO offer_clicks (day, offer_id, page, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(day, offer_id, page) DO UPDATE SET n = n + 1").bind(day, id, page).run().catch(() => {});
  if (ctx && ctx.waitUntil) ctx.waitUntil(w); else await w;
  const slot = (u.searchParams.get("a") || "").match(/^\d{1,15}$/) ? u.searchParams.get("a") : "";
  return new Response(null, { status: 302, headers: { ...H, location: fhGa4(P.link(o, slot), u) } });
}
/* Dec 7 2026: FareHarbor's own GA4 linking, passed through from the booking sheet (src/bktrack.js): g4=yes, ga4t (our
   measurement id, client and session) and back (the page the sheet sits on). Only well-formed values pass. */
export function fhGa4(link, u) {
  try {
    const out = new URL(link); if (!/(^|\.)fareharbor\.com$/.test(out.hostname)) return link;
    const g4 = u.searchParams.get("g4"), t = u.searchParams.get("ga4t") || "", back = u.searchParams.get("back") || "";
    if (g4 === "yes") out.searchParams.set("g4", "yes");
    if (/^G-[A-Z0-9]{6,12},[0-9.]{6,40}__[0-9]{0,20};$/.test(t)) out.searchParams.set("ga4t", t);
    if (/^https:\/\/(www\.)?rallytakesthetrain\.com\/[^\s<>"]{0,300}$/.test(back)) out.searchParams.set("back", back);
    return out.toString();
  } catch (e) { return link; }
}
const BOT_RE = /bot|crawl|spider|slurp|preview|headless|python|curl|wget|go-http|node-fetch|axios|okhttp|java\/|httpclient|scrapy|firecrawl|gptbot|claude|perplexity|bytespider|petalbot|ahrefs|semrush|mj12|facebookexternalhit|lighthouse|pagespeed/i;
export function isBot(request) {
  const h = request.headers, ua = h.get("user-agent") || "";
  if (!ua || BOT_RE.test(ua)) return true;
  // every Chrome since 2019 sends Sec-Fetch-* headers on a real navigation or frame load
  return /Chrome\//.test(ua) && !h.get("sec-fetch-dest");
}

export async function offersHealth(env, now = Date.now()) {
  const db = env && env.OFFERS_DB;
  if (!db) return new Response('{"db":false}', { headers: { ...JH, "cache-control": "no-store" } });
  const fresh = new Date(now - FRESH_H * 3600e3).toISOString();
  const [st, stale, none, runs, prov, clicks] = await Promise.all([
    db.prepare("SELECT status, COUNT(*) n FROM offers GROUP BY status").all(),
    db.prepare("SELECT COUNT(*) n FROM offers o JOIN offer_avail a ON a.offer_id=o.id WHERE o.status='live' AND (a.checked_at IS NULL OR a.checked_at < ?1)").bind(fresh).first(),
    db.prepare("SELECT COUNT(*) n FROM offers o JOIN offer_avail a ON a.offer_id=o.id WHERE o.status='live' AND a.open_days = 0 AND a.checked_at IS NOT NULL").first(),
    db.prepare("SELECT * FROM offer_runs ORDER BY at DESC LIMIT 6").all(),
    db.prepare("SELECT id, status, last_ok, fails FROM providers").all(),
    db.prepare("SELECT offer_id, SUM(n) n FROM offer_clicks WHERE day >= ?1 GROUP BY offer_id ORDER BY n DESC LIMIT 10").bind(new Date(now - 7 * 864e5).toISOString().slice(0, 10)).all(),
  ]);
  // Dec 8 2026: thousands of destinations, so the page shows the summary, every weekend city, the errors and the 40
  // most recent searches (the full per-destination record stays in KV viator:status)
  const [vst, vsum] = env.RTT_ASSETS ? await Promise.all([env.RTT_ASSETS.get("viator:status", "json").catch(() => null), env.RTT_ASSETS.get("viator:sum", "json").catch(() => null)]) : [null, null];
  const ve = Object.entries(vst || {}), viator = vst ? { summary: vsum, weekend: Object.fromEntries(ve.filter(([, v]) => v.wk).map(([, v]) => [v.wk, v])),
    errors: Object.fromEntries(ve.filter(([, v]) => v.error).slice(0, 30)), recent: Object.fromEntries(ve.filter(([, v]) => !v.error && !v.wk).sort((a, b) => String(b[1].at).localeCompare(String(a[1].at))).slice(0, 40)) } : null;
  return new Response(JSON.stringify({ viator, offers: st.results, stale: stale && stale.n, no_dates: none && none.n, providers: prov.results, runs: runs.results, top_clicks_7d: clicks.results }), { headers: { ...JH, "cache-control": "no-store" } });
}
