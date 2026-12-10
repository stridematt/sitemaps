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
  if (!r.ok) { const e = new Error(`viator ${path.split("?")[0]} ${r.status} ${(await r.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 200)}`); e.status = r.status; throw e; }
  return r.json();
}
async function vGet(env, path, f) {
  const r = await f(`${API}${path}`, { headers: viatorHeaders(env) });
  if (!r.ok) { const e = new Error(`viator ${path} ${r.status}`); e.status = r.status; throw e; }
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
// Dec 8 2026: a schedule's prices are in the supplier's own currency (Viator docs, "Availability schedules"), which can
// differ from the currency the tour is shown in; the schedule's price is used only when the two agree
export function scheduleCur(s) { return String((s && s.currency) || "").toUpperCase() || null; }

export async function viatorDates(env, o, from, to, f = fetch) {
  const s = await vGet(env, `/availability/schedules/${encodeURIComponent(o.item)}`, f);
  o.__from = scheduleFrom(s); o.__cur = scheduleCur(s);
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
  // Dec 8 2026: dest3 (dest2 held a name search that sent Athens, Georgia to Athens, Greece)
  const key = "viator:dest3:" + c.slug, had = kv ? await kv.get(key, "json") : null;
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
    // a name search can land in another country: keep its answer only when Viator's own list puts it within 150 km
    for (const hit of [...rs.filter((d) => String(d.name || "").toLowerCase() === c.city.toLowerCase()), ...rs]) {
      const id = String(hit.id || hit.destinationId || ""), at = DESTS && DESTS.find((d) => d.id === id);
      if (id && at && kmOf(c.lat, c.lng, at.la, at.lo) <= 150) { out = { id, name: String(hit.name || ""), km: Math.round(kmOf(c.lat, c.lng, at.la, at.lo)), by: "search" }; break; }
    }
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

/* Dec 8 2026 (Matt: "load Viator Christmas tours for all of the roughly 4,000 cities"): the search runs per Viator
   DESTINATION, not per city page. tools/offers/build_viator_dests.mjs maps every city page to the nearest destination
   within 40 km (Plano and Frisco are Dallas) and writes tools/offers/viator-destinations.json: the weekend cities
   first, then by how many of our cities a destination covers. The list is kept apart from the searches below, so a
   bulk catalog feed (if Viator grants Full access) can replace the searches and keep the list and the title rules. */
// currencies /search/freetext accepts (docs.viator.com/partner-api/technical, update of Feb 4 2025)
export const PLACE_TYPES = new Set(["CITY", "TOWN", "VILLAGE", "NEIGHBORHOOD", "NEIGHBOURHOOD"]);
export const VIATOR_CURRENCIES = new Set("USD AUD BRL CAD CHF DKK EUR GBP HKD INR JPY NOK NZD SEK SGD TWD ZAR AED ARS CLP CNY COP FJD IDR ILS ISK KRW MXN MYR PEN PHP PLN RUB THB TRY VND".split(" "));
// every state (Dec 8 2026: the second weekend batch added Phoenix, Nashville, Indianapolis and others)
const TZ = { al: "America/Chicago", ak: "America/Anchorage", az: "America/Phoenix", ar: "America/Chicago", ca: "America/Los_Angeles", co: "America/Denver", ct: "America/New_York", de: "America/New_York", dc: "America/New_York", fl: "America/New_York", ga: "America/New_York", hi: "Pacific/Honolulu", id: "America/Boise", il: "America/Chicago", in: "America/Indiana/Indianapolis", ia: "America/Chicago", ks: "America/Chicago", ky: "America/New_York", la: "America/Chicago", me: "America/New_York", md: "America/New_York", ma: "America/New_York", mi: "America/Detroit", mn: "America/Chicago", ms: "America/Chicago", mo: "America/Chicago", mt: "America/Denver", ne: "America/Chicago", nv: "America/Los_Angeles", nh: "America/New_York", nj: "America/New_York", nm: "America/Denver", ny: "America/New_York", nc: "America/New_York", nd: "America/Chicago", oh: "America/New_York", ok: "America/Chicago", or: "America/Los_Angeles", pa: "America/New_York", ri: "America/New_York", sc: "America/New_York", sd: "America/Chicago", tn: "America/Chicago", tx: "America/Chicago", ut: "America/Denver", vt: "America/New_York", va: "America/New_York", wa: "America/Los_Angeles", wv: "America/New_York", wi: "America/Chicago", wy: "America/Denver" };
const keyOf = (d) => d.id ? "d" + d.id : "wk:" + d.wk;

// the weekend-page cities (src/wk-cities) in the shape the search wants; `first` go to the front of the queue
export function viatorCities(wk, first = []) {
  const out = (wk || []).map((c) => { const st = String(c.hub || "").split("-").pop(); return { slug: c.hub, city: c.city, lat: c.lat, lng: c.lng, tz: TZ[st] || "America/New_York", region: st.toUpperCase(), guide: c.guide || c.base }; })
    .filter((c) => c.slug && c.city && c.lat != null)
    // Dec 9 2026: a state guide's weekend page shares its biggest city's hub (Alabama and Birmingham): one place each
    .filter((c, i, a) => a.findIndex((x) => x.slug === c.slug) === i);
  return out.sort((a, b) => (first.includes(b.slug) - first.includes(a.slug)) || (first.indexOf(a.slug) - first.indexOf(b.slug)));
}
/* The queue the cron works through: the generated destination list, with every weekend city on it (a weekend city the
   list has not placed yet goes first and finds its destination the old way, by name and distance, kept in KV). With
   an empty list (before the first build) this is exactly the weekend cities. */
export function viatorDestList(file, wk, first = []) {
  // Dec 8 2026: only places a city can be "near": a state, prefecture, island or park (North Carolina, Saga Prefecture)
  // would pile a whole region's tours on one point, and a few of Viator's region centers are far off (Gorkhi Terelj)
  const cities = viatorCities(wk, first), list = ((file && file.destinations) || []).filter((d) => d && d.id && d.lat != null && d.path && (!d.type || PLACE_TYPES.has(d.type)))
    .map((d) => ({ id: String(d.id), name: d.name, lat: +d.lat, lng: +d.lng, cc: d.cc || "US", region: d.region || null, tz: d.tz || "UTC", cur: VIATOR_CURRENCIES.has(d.cur) ? d.cur : "USD", path: d.path, cities: d.cities || 0, ...(d.wk ? { wk: d.wk, wk_lat: d.wk_lat, wk_lng: d.wk_lng } : {}) }));
  // a weekend city added after the list was built takes the list's destination within 40 km (the same CITY rule as the
  // build), so it is not searched twice; only a city with none goes the old way, by name, as its own place
  // Dec 8 2026: names first (Phoenix takes Phoenix before Mesa can), then the nearest. A weekend city whose nearest
  // destination already belongs to another weekend city shares it (Plano and Dallas, Aurora and Denver): that search's
  // tours are within 40 km, so the weekend page and site search see them, and the place is not searched twice
  const shared = new Set(), nearOf = (c) => list.map((d) => ({ d, km: kmOf(c.lat, c.lng, d.lat, d.lng) })).filter((x) => x.km <= 40).sort((a, b) => a.km - b.km);
  const claim = (c, x) => Object.assign(x.d, { wk: c.slug, wk_lat: c.lat, wk_lng: c.lng, path: c.guide || x.d.path });
  const open = cities.filter((c) => !list.some((d) => d.wk === c.slug));
  for (const c of open) { const x = nearOf(c).find((x) => !x.d.wk && String(x.d.name).toLowerCase() === c.city.toLowerCase()); if (x) claim(c, x); }
  for (const c of open) {
    if (list.some((d) => d.wk === c.slug)) continue;
    const near = nearOf(c), free = near.find((x) => !x.d.wk);
    if (free) claim(c, free); else if (near.length) shared.add(c.slug);
  }
  const have = new Set([...list.map((d) => d.wk).filter(Boolean), ...shared]);
  const extra = cities.filter((c) => !have.has(c.slug)).map((c) => ({ id: null, name: c.city, lat: c.lat, lng: c.lng, cc: "US", region: c.region, tz: c.tz, cur: "USD", path: c.guide, cities: 1, wk: c.slug, wk_lat: c.lat, wk_lng: c.lng }));
  // every weekend city first, in the weekend order (`first` at the front), whether the list placed it or not
  const at = (d) => { const i = cities.findIndex((c) => c.slug === d.wk); return i < 0 ? 1e6 : i; };
  return [...[...extra, ...list.filter((d) => d.wk)].sort((a, b) => at(a) - at(b)), ...list.filter((d) => !d.wk)];
}

function fromPrice(p) { const v = p && p.pricing && p.pricing.summary && p.pricing.summary.fromPrice; return v > 0 ? v : null; }
/* One destination: its Christmas tours, priced in the destination's own currency. Returns the rows to upsert;
   rows.meta says what was searched and how many tours Viator returned before the title rules (for the health page).
   Every tour sits at the destination's center, so the 0.7 degree search box shows it in the towns around it. */
export async function viatorSearch(env, d, f = fetch, kv = env.RTT_ASSETS) {
  let id = d.id, D = null;
  if (!id) { D = await viatorDest(env, { slug: d.wk, city: d.name, lat: d.lat, lng: d.lng, region: d.region }, f, kv); id = D && D.id; }
  if (!id) { const none = []; none.meta = { dest: null }; return none; }
  const cur = VIATOR_CURRENCIES.has(d.cur) ? d.cur : "USD";
  const today = new Date().toISOString().slice(0, 10), to = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
  const seen = new Map(), all = new Set();
  const res = await Promise.allSettled(TERMS.map((term) => vPost(env, "/search/freetext", { searchTerm: term, productFiltering: { destination: id, dateRange: { from: today, to } }, searchTypes: [{ searchType: "PRODUCTS", pagination: { start: 1, count: 50 } }], currency: cur }, f)));
  // a 429 on any term means Viator wants us to slow down: the whole run stops (the destination retries in 30 minutes)
  const r429 = res.find((r) => r.status === "rejected" && r.reason && r.reason.status === 429); if (r429) throw r429.reason;
  if (res.every((r) => r.status === "rejected")) throw res[0].reason;
  for (const r of res) {
    for (const p of (r.status === "fulfilled" && r.value.products && r.value.products.results) || []) {
      if (!p.productCode || !p.productUrl || seen.has(p.productCode)) continue;
      all.add(p.productCode);
      if (!viatorOk(p.title)) continue;
      seen.set(p.productCode, p);
    }
  }
  // Viator's Christmas tags, looked at for the weekend cities only (reported on the health page, never shown): two or
  // three more calls per destination would cost a quarter of the day's search budget across the whole list
  let tag = null;
  if (d.wk) try { const tags = await viatorXmasTags(env, f, kv); tag = { tags: tags.map((t) => t.n), tagged: 0, tag_only: [] };
    const tr = await Promise.allSettled(tags.map((t) => vPost(env, "/products/search", { filtering: { destination: id, tags: [t.id], startDate: today, endDate: to }, pagination: { start: 1, count: 50 }, currency: cur }, f)));
    const got = new Map(); for (const r of tr) for (const p of (r.status === "fulfilled" && r.value.products) || []) if (p && p.productCode) got.set(p.productCode, String(p.title || ""));
    tag.tagged = got.size; tag.tag_only = [...got].filter(([code, t]) => !seen.has(code) && !SKIP_RE.test(t)).slice(0, 8).map(([, t]) => t.slice(0, 70));
    const bad = tr.find((r) => r.status === "rejected"); if (bad) tag.tag_error = String(bad.reason && bad.reason.message).slice(0, 160);
  } catch (e) { tag = { tag_error: String(e && e.message).slice(0, 160) }; }
  const rows = [...seen.values()].slice(0, d.wk ? 24 : 12).map((p) => ({
    id: `viator:${p.productCode.toLowerCase()}:${p.productCode}`, company: p.productCode.toLowerCase(), item: p.productCode,
    name: String(p.title).slice(0, 140), place: d.name, lat: d.lat, lng: d.lng, cell4: geohash(d.lat, d.lng, 4), cell5: geohash(d.lat, d.lng, 5),
    cc: d.cc || "US", region: d.region || null, tz: d.tz, currency: cur, city_path: d.path || null, kinds: viatorKinds(p.title), image: photo(p), url: p.productUrl, price: fromPrice(p),
    duration: p.duration && p.duration.fixedDurationInMinutes ? `${Math.round(p.duration.fixedDurationInMinutes / 6) / 10} hours` : null,
  }));
  rows.meta = { dest: id, dest_name: (D && D.name) || d.name, ...(D ? { dest_km: D.km, dest_by: D.by } : {}), cur, seen: all.size, ...(tag || {}) };
  return rows;
}
// the weekend-city call kept for the tools and tests that use it
export function viatorCity(env, c, f = fetch, kv = env.RTT_ASSETS) {
  return viatorSearch(env, { id: null, name: c.city, lat: c.lat, lng: c.lng, cc: "US", region: c.region, tz: c.tz, cur: "USD", path: c.guide, wk: c.slug }, f, kv);
}

/* Dec 7 2026 (Matt: yes to favoring family tours): which Viator tour goes first where only one or two show. Every tour
   in a destination sits at its center, so distance cannot choose; a lower price wins, private tours and drinking-age
   tours go last, and tours made for kids (Santa, North Pole, scavenger hunts, lights) get a nudge. Lower is better.
   Dec 8 2026: prices abroad are in the local currency, so they are put in rough dollars first (ranking only). */
const FAMILY_RE = /santa|north pole|kids?\b|famil|scavenger|polar express|elf|reindeer|gingerbread|lights? (tour|trolley|cruise|ride)|sleigh/i;
const USD_PER = { USD: 1, EUR: 1.08, GBP: 1.27, CAD: 0.73, AUD: 0.66, NZD: 0.6, CHF: 1.13, JPY: 0.0067, SEK: 0.095, NOK: 0.093, DKK: 0.145, PLN: 0.25, MXN: 0.055, BRL: 0.19, ZAR: 0.055, INR: 0.012, SGD: 0.74, HKD: 0.128, CZK: 0.043, HUF: 0.0028, ISK: 0.0072, KRW: 0.00072, TWD: 0.031, PHP: 0.017, THB: 0.028, ILS: 0.27, AED: 0.27, TRY: 0.03 };
export function viatorRank(name, price, cur) {
  const t = String(name || ""), r = USD_PER[String(cur || "USD").toUpperCase()] || 1, p = +price > 0 ? +price * r : 120;
  return Math.min(p, 400) + (/private|1-\d+ ?ppl|vip/i.test(t) ? 500 : 0) - (FAMILY_RE.test(t) ? 60 : 0);
}

/* The cron (every 10 minutes) works through the destination list at a steady pace, so the whole list cycles in about
   a day instead of one burst: perRun is the list length over 120 runs (20 hours), between 4 and 14 destinations, about
   nine calls each. A destination with Christmas tours (or a weekend city) is searched again after 20 hours; one with
   none after a week. The first 429 (or a server error) stops the run and that destination retries in 30 minutes. When
   each destination is due again is one KV value (viator:next3), read and written once a run, not one key per place.
   Each destination's last result is kept in KV ("viator:status") for /__rtt/offers/health. */
export const VIATOR_DAY = 20 * 3600e3, VIATOR_WEEK = 7 * 864e5, VIATOR_RETRY = 30 * 60e3;
const NEXT = "viator:next3", TIME_BUDGET = 25e3;
export function viatorPerRun(n) { return Math.max(4, Math.min(14, Math.ceil(n / 120))); }
export async function viatorTick(env, list, now = Date.now(), f = fetch, clock = Date.now) {
  if (!env || !env.VIATOR_API_KEY || !env.OFFERS_DB || !env.RTT_ASSETS) return null;
  const kv = env.RTT_ASSETS, next = (await kv.get(NEXT, "json").catch(() => null)) || {};
  const r = await viatorRun(env, list, next, now, f, clock);
  if (r.cities.length) {
    await kv.put(NEXT, JSON.stringify(next), { expirationTtl: 30 * 86400 });
    const all = (await kv.get("viator:status", "json").catch(() => null)) || {}, at = new Date(now).toISOString().replace(/\.\d+Z$/, "Z");
    for (const c of r.cities) { const { key, ...rest } = c; all[key] = { at, ...rest }; }
    const keep = new Set(list.map(keyOf)); for (const k of Object.keys(all)) if (!keep.has(k) && !(all[k].wk && keep.has("wk:" + all[k].wk))) delete all[k];
    await kv.put("viator:status", JSON.stringify(all), { expirationTtl: 30 * 86400 });
    await kv.put("viator:sum", JSON.stringify(viatorSummary(list, next, all, now)), { expirationTtl: 30 * 86400 });
  }
  return r.cities.length ? r : { idle: true };
}
// for the health page: how far through the list the cron is
export function viatorSummary(list, next, status, now) {
  let due = 0, withTours = 0, none = 0, errors = 0, never = 0;
  for (const d of list) { const k = keyOf(d), n = next[k], s = status[k]; if (!n || n <= now) due++; if (!s) never++; else if (s.error) errors++; else if (s.found > 0) withTours++; else none++; }
  return { at: new Date(now).toISOString().replace(/\.\d+Z$/, "Z"), destinations: list.length, per_run: viatorPerRun(list.length), due_now: due, never_searched: never, with_tours: withTours, none_weekly: none, errors };
}
async function viatorRun(env, list, next, now, f, clock) {
  const kv = env.RTT_ASSETS, db = env.OFFERS_DB, out = [], per = viatorPerRun(list.length), t0 = clock();
  for (const d of list) {
    const k = keyOf(d); if ((next[k] || 0) > now) continue;
    if (out.length >= per || clock() - t0 > TIME_BUDGET) break;
    let rows = [];
    try { rows = await viatorSearch(env, d, f, kv); }
    catch (e) {
      next[k] = now + VIATOR_RETRY; const st = e && e.status;
      out.push({ key: k, name: d.name, ...(d.wk ? { wk: d.wk } : {}), error: String(e && e.message).slice(0, 200) });
      if (st === 429 || !st || st >= 500) break;   // slow down (429) or Viator is down: stop the run; other errors are this place's own
      continue;
    }
    const iso = new Date(now).toISOString().replace(/\.\d+Z$/, "Z");
    const st = [db.prepare("INSERT OR IGNORE INTO providers (id, name, aff_id) VALUES ('viator', 'Viator', 'P00336553')")];
    // Dec 8 2026: tours stored for a weekend city before the destination list sit at the city's own point; they move to
    // the destination's center and its guide (once: the match is on the old point)
    if (d.id && d.wk && d.wk_lat != null && (d.wk_lat !== d.lat || d.wk_lng !== d.lng)) st.push(db.prepare(`UPDATE offers SET lat=?3, lng=?4, cell4=?5, cell5=?6, place=?7, cc=?8, region=?9, tz=?10, city_path=?11
      WHERE provider = 'viator' AND lat = ?1 AND lng = ?2`).bind(d.wk_lat, d.wk_lng, d.lat, d.lng, geohash(d.lat, d.lng, 4), geohash(d.lat, d.lng, 5), d.name, d.cc || "US", d.region || null, d.tz, d.path));
    if (d.wk && d.path) st.push(db.prepare("UPDATE offers SET city_path = ?3 WHERE provider = 'viator' AND lat = ?1 AND lng = ?2 AND city_path IS NOT ?3").bind(d.lat, d.lng, d.path));
    for (const r of rows) {
      // a product is stored once: the first destination that finds it keeps it (the update leaves its place alone)
      st.push(db.prepare(`INSERT INTO offers (id, provider, company, item, name, place, lat, lng, cell4, cell5, cc, region, tz, city_path, kinds, duration, basis, currency, image, url, tier, status, updated_at)
        VALUES (?1, 'viator', ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, 'person', ?16, ?17, ?18, 'auto', 'live', ?19)
        ON CONFLICT(id) DO UPDATE SET name=excluded.name, image=excluded.image, url=excluded.url, kinds=excluded.kinds, duration=excluded.duration, updated_at=excluded.updated_at`)
        .bind(r.id, r.company, r.item, r.name, r.place, r.lat, r.lng, r.cell4, r.cell5, r.cc, r.region, r.tz, r.city_path, r.kinds, r.duration, r.currency, r.image, r.url, iso));
      st.push(db.prepare("INSERT OR IGNORE INTO offer_avail (offer_id, due_at) VALUES (?1, '1970-01-01T00:00:00Z')").bind(r.id));
      // the search's "from" price is in the currency we asked for; it stands until the schedule gives one in the same currency
      if (r.price) st.push(db.prepare("UPDATE offer_avail SET price_low = ?2, price_high = ?2, priced_at = ?3 WHERE offer_id = ?1 AND (SELECT currency FROM offers WHERE id = ?1) = ?4").bind(r.id, r.price, iso, r.currency));
    }
    // tours stored here earlier that the title rules no longer allow are hidden; a hidden tour stays hidden (the insert
    // never changes status), so a tour can also be hidden by hand: UPDATE offers SET status='hidden' WHERE id='viator:...'
    try { const had = (await db.prepare("SELECT id, name FROM offers WHERE provider = 'viator' AND lat = ?1 AND lng = ?2 AND status = 'live'").bind(d.lat, d.lng).all()).results || [];
      for (const o of had) if (!viatorOk(o.name)) st.push(db.prepare("UPDATE offers SET status = 'hidden', hide_reason = 'title rules' WHERE id = ?1").bind(o.id)); } catch (e) { }
    try { await db.batch(st); } catch (e) { next[k] = now + VIATOR_RETRY; out.push({ key: k, name: d.name, error: "db " + String(e && e.message).slice(0, 180) }); break; }
    next[k] = now + (rows.length || d.wk ? VIATOR_DAY : VIATOR_WEEK);
    out.push({ key: k, name: d.name, ...(d.wk ? { wk: d.wk } : {}), found: rows.length, ...(rows.meta || {}) });
  }
  return { cities: out };
}
