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
export const XMAS_RE = /christmas|xmas|holiday|santa|nutcracker|festive|winter ?wonderland|yuletide|noel|navidad|carol|light(s)? (tour|display|show|cruise|trolley|ride)|lights tour|polar express|gingerbread|grinch|reindeer|north pole|sleigh/i;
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

/* One city: its Viator destination (cached), then its Christmas tours. Returns the rows to upsert. */
export async function viatorCity(env, c, f = fetch, kv = env.RTT_ASSETS) {
  const key = "viator:dest:" + c.slug;
  let dest = kv ? await kv.get(key) : null;
  if (!dest) {
    const j = await vPost(env, "/search/freetext", { searchTerm: c.city, searchTypes: [{ searchType: "DESTINATIONS", pagination: { start: 1, count: 5 } }], currency: "USD" }, f);
    const rs = (j.destinations && j.destinations.results) || [];
    const hit = rs.find((d) => d.name.toLowerCase() === c.city.toLowerCase()) || rs.find((d) => c.city.toLowerCase().startsWith(d.name.toLowerCase())) || rs[0];
    if (!hit) return [];
    dest = String(hit.id || hit.destinationId || ""); if (!dest) return []; if (kv) await kv.put(key, dest, { expirationTtl: 30 * 86400 });
  }
  const today = new Date().toISOString().slice(0, 10), to = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
  const seen = new Map();
  const res = await Promise.allSettled(TERMS.map((term) => vPost(env, "/search/freetext", { searchTerm: term, productFiltering: { destination: dest, dateRange: { from: today, to } }, searchTypes: [{ searchType: "PRODUCTS", pagination: { start: 1, count: 50 } }], currency: "USD" }, f)));
  if (res.every((r) => r.status === "rejected")) throw res[0].reason;
  for (const r of res) {
    for (const p of (r.status === "fulfilled" && r.value.products && r.value.products.results) || []) {
      if (!p.productCode || !p.productUrl || seen.has(p.productCode)) continue;
      if (!viatorOk(p.title)) continue;
      seen.set(p.productCode, p);
    }
  }
  return [...seen.values()].slice(0, 24).map((p) => ({
    id: `viator:${p.productCode.toLowerCase()}:${p.productCode}`, company: p.productCode.toLowerCase(), item: p.productCode,
    name: String(p.title).slice(0, 140), place: c.city, lat: c.lat, lng: c.lng, cell4: geohash(c.lat, c.lng, 4), cell5: geohash(c.lat, c.lng, 5),
    region: c.region || null, tz: c.tz, city_path: c.guide || null, kinds: viatorKinds(p.title), image: photo(p), url: p.productUrl,
    duration: p.duration && p.duration.fixedDurationInMinutes ? `${Math.round(p.duration.fixedDurationInMinutes / 6) / 10} hours` : null,
  }));
}

const TZ = { tx: "America/Chicago", il: "America/Chicago", ut: "America/Denver", co: "America/Denver", ca: "America/Los_Angeles", wa: "America/Los_Angeles", ny: "America/New_York", ga: "America/New_York" };
// the weekend-page cities (src/wk-cities) in the shape viatorCity wants; `first` go to the front of the queue
export function viatorCities(wk, first = []) {
  const out = (wk || []).map((c) => { const st = String(c.hub || "").split("-").pop(); return { slug: c.hub, city: c.city, lat: c.lat, lng: c.lng, tz: TZ[st] || "America/New_York", region: st.toUpperCase(), guide: c.base }; })
    .filter((c) => c.slug && c.city && c.lat != null);
  return out.sort((a, b) => (first.includes(b.slug) - first.includes(a.slug)) || (first.indexOf(a.slug) - first.indexOf(b.slug)));
}

/* Every 10 minutes the cron searches up to PER_RUN cities that have not been searched for 20 hours, so all the weekend
   cities are done within half an hour of a deploy and then once a day. New products go live with a check due now;
   products that left the search stay until their schedule empties. Each city's last result is kept in KV
   ("viator:status") for /__rtt/offers/health, since Worker logs are not visible to the agents.
   DONE is versioned: raising it makes every city search again on the next runs (no manual KV clean-up). */
const PER_RUN = 4, DONE = "viator:done3:";
export async function viatorTick(env, cities, now = Date.now(), f = fetch) {
  const r = await viatorRun(env, cities, now, f);
  if (r && r.cities && r.cities.length && env.RTT_ASSETS) {
    const all = (await env.RTT_ASSETS.get("viator:status", "json").catch(() => null)) || {}, at = new Date(now).toISOString();
    for (const c of r.cities) all[c.city] = c.error ? { at, error: c.error } : { at, found: c.found };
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
    out.push({ city: c.slug, found: rows.length });
  }
  return out.length ? { cities: out } : { idle: true };
}
