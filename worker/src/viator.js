// Viator affiliate supply (Dec 7 2026, Matt: "Viator partner, maximize revenue on these pages and in search").
// Basic-access Affiliate API (docs.viator.com/partner-api/technical): /search/freetext finds each city's destination
// and its Christmas tours; /availability/schedules/{code} gives the bookable days. Products land in rally-offers as
// provider 'viator' and show wherever FareHarbor offers show (weekend cards, search), after FareHarbor: FareHarbor
// books on our page, a Viator booking has to finish on viator.com (new tab).
//
// Rules from Viator's terms and docs: the productUrl is used exactly as returned (it carries pid P00336553, mcid and
// our campaign; any change can lose the commission); Viator's descriptions and reviews are never copied onto our
// pages or into structured data (we show the title, a photo, the place and the price only).
import { geohash } from "./offers.js";

const API = "https://api.viator.com/partner";
export const VIATOR_CAMPAIGN = "rally";
// Dec 7 2026: the first city (Salt Lake City) found one tour with three terms, so the search is wider; the title filter
// below still keeps only Christmas and holiday tours
const TERMS = ["christmas", "holiday", "christmas lights", "lights tour", "santa", "winter", "festive", "nutcracker"];
// a product counts as Christmas only when its own title says so
// Dec 7 2026: "lights tour" needs a word start ("Dallas Highlights Tour" matched "lights Tour"), and a plain "light show" is not Christmas
export const XMAS_RE = /christmas|xmas|\bholidays?\b|\bsanta\b(?! (monica|barbara|fe|cruz|ana|catalina|clara|rosa|ynez|maria|anita|clarita|susana|paula))|nutcracker|festive|winter ?wonderland|yuletide|\bnoel\b|navidad|\bcarol(s|ing)?\b|\blights (tour|display|cruise|trolley|ride)|polar express|gingerbread|grinch|reindeer|north pole|sleigh/i;
// family pages: no drinking tours (Dec 7 2026: the first Atlanta pull had a "BYOB Holiday Lights Tour")
const SKIP_RE = /halloween|thanksgiving|new year'?s eve|pub crawl|bar crawl|bar hop|booze|byob|cocktail|brewery|distillery|beer|wine|whiske?y|drinks?\b|happy hour|ghost|haunted|lgbt|bachelorette|adults?[ -]only|21\+/i;
export const viatorOk = (title) => XMAS_RE.test(title || "") && !SKIP_RE.test(title || "");

export function viatorHeaders(env) {
  return { "exp-api-key": env.VIATOR_API_KEY, "Accept-Language": "en-US", accept: "application/json;version=2.0", "content-type": "application/json" };
}
async function vPost(env, path, body, f) {
  const r = await f(`${API}${path}${path.includes("?") ? "&" : "?"}campaign-value=${VIATOR_CAMPAIGN}`, { method: "POST", headers: viatorHeaders(env), body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`viator ${path.split("?")[0]} ${r.status} ${(await r.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 200)}`);
  return r.json();
}
async function vGet(env, path, f) {
  const r = await f(`${API}${path}`, { headers: viatorHeaders(env) });
  if (!r.ok) throw new Error(`viator ${path} ${r.status}`);
  return r.json();
}

/* The days a product can be booked, from its availability schedule: every season and pricing record, the days of
   the week it runs, minus the dates Viator lists as unavailable for every start time. */
export function scheduleDates(s, from, to) {
  const WD = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  const out = new Set();
  const days = []; for (let t = Date.parse(from + "T12:00:00Z"); t <= Date.parse(to + "T12:00:00Z"); t += 864e5) days.push(new Date(t).toISOString().slice(0, 10));
  for (const it of (s && s.bookableItems) || []) for (const se of it.seasons || []) {
    const a = se.startDate || "0000-00-00", b = se.endDate || "9999-12-31";
    for (const pr of se.pricingRecords || []) {
      const dow = new Set(pr.daysOfWeek || []);
      const entries = pr.timedEntries && pr.timedEntries.length ? pr.timedEntries : [{ unavailableDates: pr.unavailableDates || [] }];
      for (const d of days) {
        if (d < a || d > b || !dow.has(WD[new Date(d + "T12:00:00Z").getUTCDay()])) continue;
        if (entries.some((e) => !(e.unavailableDates || []).some((u) => u.date === d))) out.add(d);
      }
    }
  }
  return [...out].sort();
}
export function scheduleFrom(s) { const p = s && s.summary && s.summary.fromPrice; return p > 0 ? p : null; }

export async function viatorDates(env, o, from, to, f = fetch) {
  const s = await vGet(env, `/availability/schedules/${encodeURIComponent(o.item)}`, f);
  o.__from = scheduleFrom(s);
  return scheduleDates(s, from, to);
}

// what kind of outing, for the cards' filters (same words as FareHarbor offers)
export function viatorKinds(title) {
  const t = String(title || "").toLowerCase(), k = [];
  if (/light/.test(t)) k.push("lights"); if (/santa|north pole|elf/.test(t)) k.push("santa"); if (/cruise|boat|harbor|river/.test(t)) k.push("water");
  if (/show|nutcracker|carol|concert|theat/.test(t)) k.push("show"); if (/walk/.test(t)) k.push("walk"); if (/trolley|bus|train|ride|sleigh|carriage/.test(t)) k.push("ride");
  if (/market/.test(t)) k.push("market"); if (/food|dinner|brunch|tea|cookie|tasting/.test(t)) k.push("food"); if (/private/.test(t)) k.push("private"); if (/train|polar express/.test(t)) k.push("train");
  return k.join(" ");
}
function photo(p) {
  const im = ((p.images || []).find((i) => i.isCover) || (p.images || [])[0] || {}).variants || [];
  const v = im.find((x) => x.width === 480 && x.height === 320) || im.filter((x) => x.width >= 360).sort((a, b) => a.width - b.width)[0] || im[im.length - 1];
  return v && /^https:\/\//.test(v.url) ? v.url : "";
}

/* Dec 7 2026: which Viator destination a city is. The first pull found nothing for San Antonio: a name search can
   land on another San Antonio. So the destination comes from Viator's own list (/destinations), matched by name AND by
   distance from the city's coordinates; the name search is only the fallback. Kept in KV for 30 days. */
let DESTS = null;
const kmOf = (a, b, c, d) => { const R = Math.PI / 180, x = (d - b) * R * Math.cos(((a + c) / 2) * R), y = (c - a) * R; return Math.sqrt(x * x + y * y) * 6371; };
export async function viatorDest(env, c, f = fetch, kv = env.RTT_ASSETS) {
  const key = "viator:dest2:" + c.slug, had = kv ? await kv.get(key, "json") : null;
  if (had && had.id) return had;
  let out = null;
  try {
    if (!DESTS) DESTS = ((await vGet(env, "/destinations", f)).destinations || []).filter((d) => d && d.destinationId && d.center && d.center.latitude != null)
      .map((d) => ({ id: String(d.destinationId), name: String(d.name || ""), type: d.type || "", la: +d.center.latitude, lo: +d.center.longitude }));
    const near = DESTS.map((d) => ({ ...d, km: kmOf(c.lat, c.lng, d.la, d.lo) })).filter((d) => d.km <= 150).sort((x, y) => x.km - y.km), nm = c.city.toLowerCase();
    const hit = near.find((d) => d.name.toLowerCase() === nm) || near.find((d) => d.km <= 40 && d.type === "CITY") || near.find((d) => d.km <= 40);
    if (hit) out = { id: hit.id, name: hit.name, km: Math.round(hit.km), by: "list" };
  } catch (e) { DESTS = null; }
  if (!out) {
    const j = await vPost(env, "/search/freetext", { searchTerm: c.city + (c.region ? ", " + c.region : ""), searchTypes: [{ searchType: "DESTINATIONS", pagination: { start: 1, count: 5 } }], currency: "USD" }, f);
    const rs = (j.destinations && j.destinations.results) || [];
    const hit = rs.find((d) => String(d.name || "").toLowerCase() === c.city.toLowerCase()) || rs[0], id = hit && String(hit.id || hit.destinationId || "");
    if (id) out = { id, name: String(hit.name || ""), by: "search" };
  }
  if (out && kv) await kv.put(key, JSON.stringify(out), { expirationTtl: 30 * 86400 });
  return out;
}

/* Viator's own Christmas tags (from /products/tags, kept a week). Dec 7 2026: looked at only, not shown yet. The health
   page lists what a tag search finds beyond the title search (tag_only), so a person can judge whether tagged tours
   belong on a Christmas page before any of them goes live. */
export async function viatorXmasTags(env, f = fetch, kv = env.RTT_ASSETS) {
  const k = "viator:xmastags", had = kv ? await kv.get(k, "json") : null; if (had) return had;
  const j = await vGet(env, "/products/tags", f);
  const ids = (j.tags || []).map((t) => ({ id: t.tagId, n: String((t.allNamesByLocale && (t.allNamesByLocale.en || t.allNamesByLocale["en-US"])) || t.tagName || "") }))
    .filter((t) => Number.isFinite(t.id) && /christmas/i.test(t.n)).slice(0, 3);
  if (kv) await kv.put(k, JSON.stringify(ids), { expirationTtl: 7 * 86400 });
  return ids;
}

/* One city: its Viator destination, then its Christmas tours. Returns the rows to upsert; rows.meta says which
   destination was searched and how many tours Viator returned before the title rules (for the health page). */
export async function viatorCity(env, c, f = fetch, kv = env.RTT_ASSETS) {
  const D = await viatorDest(env, c, f, kv);
  if (!D) { const none = []; none.meta = { dest: null }; return none; }
  const dest = D.id;
  const today = new Date().toISOString().slice(0, 10), to = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
  const seen = new Map(), all = new Set();
  const res = await Promise.allSettled(TERMS.map((term) => vPost(env, "/search/freetext", { searchTerm: term, productFiltering: { destination: dest, dateRange: { from: today, to } }, searchTypes: [{ searchType: "PRODUCTS", pagination: { start: 1, count: 50 } }], currency: "USD" }, f)));
  if (res.every((r) => r.status === "rejected")) throw res[0].reason;
  for (const r of res) {
    for (const p of (r.status === "fulfilled" && r.value.products && r.value.products.results) || []) {
      if (!p.productCode || !p.productUrl || seen.has(p.productCode)) continue;
      all.add(p.productCode);
      if (!viatorOk(p.title)) continue;
      seen.set(p.productCode, p);
    }
  }
  let tag = null;
  try { const tags = await viatorXmasTags(env, f, kv); tag = { tags: tags.map((t) => t.n), tagged: 0, tag_only: [] };
    const tr = await Promise.allSettled(tags.map((t) => vPost(env, "/products/search", { filtering: { destination: dest, tags: [t.id], startDate: today, endDate: to }, pagination: { start: 1, count: 50 }, currency: "USD" }, f)));
    const got = new Map(); for (const r of tr) for (const p of (r.status === "fulfilled" && r.value.products) || []) if (p && p.productCode) got.set(p.productCode, String(p.title || ""));
    tag.tagged = got.size; tag.tag_only = [...got].filter(([code, t]) => !seen.has(code) && !SKIP_RE.test(t)).slice(0, 8).map(([, t]) => t.slice(0, 70));
    const bad = tr.find((r) => r.status === "rejected"); if (bad) tag.tag_error = String(bad.reason && bad.reason.message).slice(0, 160);
  } catch (e) { tag = { tag_error: String(e && e.message).slice(0, 160) }; }
  const rows = [...seen.values()].slice(0, 24).map((p) => ({
    id: `viator:${p.productCode.toLowerCase()}:${p.productCode}`, company: p.productCode.toLowerCase(), item: p.productCode,
    name: String(p.title).slice(0, 140), place: c.city, lat: c.lat, lng: c.lng, cell4: geohash(c.lat, c.lng, 4), cell5: geohash(c.lat, c.lng, 5),
    region: c.region || null, tz: c.tz, city_path: c.guide || null, kinds: viatorKinds(p.title), image: photo(p), url: p.productUrl,
    duration: p.duration && p.duration.fixedDurationInMinutes ? `${Math.round(p.duration.fixedDurationInMinutes / 6) / 10} hours` : null,
  }));
  rows.meta = { dest: D.id, dest_name: D.name, dest_km: D.km, dest_by: D.by, seen: all.size, ...(tag || {}) };
  return rows;
}

const TZ = { tx: "America/Chicago", il: "America/Chicago", ut: "America/Denver", co: "America/Denver", ca: "America/Los_Angeles", wa: "America/Los_Angeles", ny: "America/New_York", ga: "America/New_York" };
// the weekend-page cities (src/wk-cities) in the shape viatorCity wants; `first` go to the front of the queue
export function viatorCities(wk, first = []) {
  const out = (wk || []).map((c) => { const st = String(c.hub || "").split("-").pop(); return { slug: c.hub, city: c.city, lat: c.lat, lng: c.lng, tz: TZ[st] || "America/New_York", region: st.toUpperCase(), guide: c.base }; })
    .filter((c) => c.slug && c.city && c.lat != null);
  return out.sort((a, b) => (first.includes(b.slug) - first.includes(a.slug)) || (first.indexOf(a.slug) - first.indexOf(b.slug)));
}

/* Dec 7 2026 (Matt: yes to favoring family tours): which Viator tour goes first where only one or two show. Every tour
   in a city sits at the city's center, so distance cannot choose; a lower price wins, private tours and drinking-age
   tours go last, and tours made for kids (Santa, North Pole, scavenger hunts, lights) get a nudge. Lower is better. */
const FAMILY_RE = /santa|north pole|kids?\b|famil|scavenger|polar express|elf|reindeer|gingerbread|lights? (tour|trolley|cruise|ride)|sleigh/i;
export function viatorRank(name, price) {
  const t = String(name || ""), p = +price > 0 ? +price : 120;
  return Math.min(p, 400) + (/private|1-\d+ ?ppl|vip/i.test(t) ? 500 : 0) - (FAMILY_RE.test(t) ? 60 : 0);
}

/* Every 10 minutes the cron searches up to PER_RUN cities that have not been searched for 20 hours, so all the weekend
   cities are done within half an hour of a deploy and then once a day. New products go live with a check due now;
   products that left the search stay until their schedule empties. Each city's last result is kept in KV
   ("viator:status") for /__rtt/offers/health, since Worker logs are not visible to the agents.
   DONE is versioned: raising it makes every city search again on the next runs (no manual KV clean-up). */
const PER_RUN = 4, DONE = "viator:done5:";
export async function viatorTick(env, cities, now = Date.now(), f = fetch) {
  const r = await viatorRun(env, cities, now, f);
  if (r && r.cities && r.cities.length && env.RTT_ASSETS) {
    const all = (await env.RTT_ASSETS.get("viator:status", "json").catch(() => null)) || {}, at = new Date(now).toISOString();
    for (const c of r.cities) { const { city, ...rest } = c; all[city] = { at, ...rest }; }
    await env.RTT_ASSETS.put("viator:status", JSON.stringify(all), { expirationTtl: 7 * 86400 });
  }
  return r;
}
async function viatorRun(env, cities, now, f) {
  if (!env || !env.VIATOR_API_KEY || !env.OFFERS_DB || !env.RTT_ASSETS) return null;
  const kv = env.RTT_ASSETS, db = env.OFFERS_DB, out = [];
  for (const c of cities) {
    if (out.length >= PER_RUN) break;
    const k = DONE + c.slug, at = +(await kv.get(k)) || 0;
    if (now - at < 20 * 3600e3) continue;
    let rows = [];
    // a failed search waits 30 minutes before the next try (and ends this run: the API may be down); a good one waits a day
    try { rows = await viatorCity(env, c, f, kv); } catch (e) { await kv.put(k, String(now - 19.5 * 3600e3), { expirationTtl: 3 * 86400 }); out.push({ city: c.slug, error: String(e && e.message) }); break; }
    const iso = new Date(now).toISOString().replace(/\.\d+Z$/, "Z");
    const st = [db.prepare("INSERT OR IGNORE INTO providers (id, name, aff_id) VALUES ('viator', 'Viator', 'P00336553')")];
    for (const r of rows) {
      st.push(db.prepare(`INSERT INTO offers (id, provider, company, item, name, place, lat, lng, cell4, cell5, cc, region, tz, city_path, kinds, duration, basis, currency, image, url, tier, status, updated_at)
        VALUES (?1, 'viator', ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, 'US', ?10, ?11, ?12, ?13, ?14, 'person', 'USD', ?15, ?16, 'auto', 'live', ?17)
        ON CONFLICT(id) DO UPDATE SET name=excluded.name, image=excluded.image, url=excluded.url, kinds=excluded.kinds, duration=excluded.duration, updated_at=excluded.updated_at`)
        .bind(r.id, r.company, r.item, r.name, r.place, r.lat, r.lng, r.cell4, r.cell5, r.region, r.tz, r.city_path, r.kinds, r.duration, r.image, r.url, iso));
      st.push(db.prepare("INSERT OR IGNORE INTO offer_avail (offer_id, due_at) VALUES (?1, '1970-01-01T00:00:00Z')").bind(r.id));
    }
    // tours stored earlier that the title rules no longer allow are hidden; a hidden tour stays hidden (the insert above
    // never changes status), so a tour can also be hidden by hand: UPDATE offers SET status='hidden' WHERE id='viator:...'
    try { const had = (await db.prepare("SELECT id, name FROM offers WHERE provider = 'viator' AND city_path = ?1 AND status = 'live'").bind(c.guide).all()).results || [];
      for (const o of had) if (!viatorOk(o.name)) st.push(db.prepare("UPDATE offers SET status = 'hidden', hide_reason = 'title rules' WHERE id = ?1").bind(o.id)); } catch (e) { }
    try { await db.batch(st); } catch (e) { await kv.put(k, String(now - 19.5 * 3600e3), { expirationTtl: 3 * 86400 }); out.push({ city: c.slug, error: "db " + String(e && e.message) }); break; }
    await kv.put(k, String(now), { expirationTtl: 3 * 86400 });
    out.push({ city: c.slug, found: rows.length, ...(rows.meta || {}) });
  }
  return out.length ? { cities: out } : { idle: true };
}
