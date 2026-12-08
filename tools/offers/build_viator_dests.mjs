#!/usr/bin/env node
// Viator destinations that cover our city pages (Dec 8 2026). Writes tools/offers/viator-destinations.json, which the
// Worker (worker/src/viator.js) searches one destination at a time for Christmas tours.
//
// Why destinations and not cities: our ~4,000 city pages collapse to far fewer Viator destinations (Plano and Frisco
// are Dallas). Each city page gets the nearest Viator destination within 40 km, preferring type CITY (an exact name
// match wins first). A destination is searched once, and its tours sit at its center, so search (a 0.7 degree box)
// shows them in nearby towns too.
//
// Run (Matt, from a fresh terminal; reads only, changes nothing in D1):
//   cd ~/sitemaps && VIATOR_API_KEY=<key> node tools/offers/build_viator_dests.mjs
// Or from saved files:  node tools/offers/build_viator_dests.mjs --dests dests.json --d1 d1.json
// Then commit tools/offers/viator-destinations.json (the Worker reads it at build time).
//
// The list is kept apart from the searches on purpose: if Viator grants Full access (bulk catalog via modified-since),
// a bulk feed can replace the searches and still use this list and the title rules in viator.js.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const OUT = new URL("./viator-destinations.json", import.meta.url);
export const MAX_KM = 40;
// Viator types that are a place you can stand in; countries, states and provinces are too big to be "near" a city
// Dec 8 2026: only places (the first build let in 45 regions such as North Carolina, plus parks and islands)
const PLACE = new Set(["CITY", "TOWN", "VILLAGE", "NEIGHBORHOOD", "NEIGHBOURHOOD"]);
// currencies /search/freetext accepts (docs.viator.com/partner-api/technical, Feb 4 2025 update); others fall back to USD
export const VIATOR_CURRENCIES = new Set("USD AUD BRL CAD CHF DKK EUR GBP HKD INR JPY NOK NZD SEK SGD TWD ZAR AED ARS CLP CNY COP FJD IDR ILS ISK KRW MXN MYR PEN PHP PLN RUB THB TRY VND".split(" "));

export function kmOf(a, b, c, d) { const R = Math.PI / 180, x = (d - b) * R * Math.cos(((a + c) / 2) * R), y = (c - a) * R; return Math.sqrt(x * x + y * y) * 6371; }
const slugOf = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function median(xs) { const s = xs.filter(Number.isFinite).sort((a, b) => a - b); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }

/* Viator's /destinations rows, slimmed. Viator gives no ISO country code, so cc and region come from our own cities
   that the destination covers; tz and currency come from Viator. */
export function slimDests(raw) {
  return ((raw && raw.destinations) || raw || []).filter((d) => d && d.destinationId && d.center && Number.isFinite(+d.center.latitude) && Number.isFinite(+d.center.longitude))
    .map((d) => ({ id: String(d.destinationId), name: String(d.name || ""), type: String(d.type || "").toUpperCase(), lat: +d.center.latitude, lng: +d.center.longitude, tz: d.timeZone || "", cur: String(d.defaultCurrencyCode || "").toUpperCase() }));
}

/* Our city centers: one per place (a city can have an English and a local-language page; the English one is the
   page we link). The center is the median of the city's live events' venues; the place's own point when it has none. */
export function cityCenters(cityRows, venueRows) {
  const V = new Map();
  for (const v of venueRows || []) { if (v.lat == null || v.lng == null) continue; const a = V.get(v.place_id) || []; a.push([+v.lat, +v.lng]); V.set(v.place_id, a); }
  const P = new Map();
  for (const r of cityRows || []) {
    if (!r.place_id || !r.path) continue;
    const had = P.get(r.place_id), en = /^en/i.test(r.lang || "");
    if (had) { had.paths.push(r.path); if (en && !/^en/i.test(had.lang || "")) { had.path = r.path; had.lang = r.lang; } continue; }
    P.set(r.place_id, { place_id: r.place_id, path: r.path, paths: [r.path], lang: r.lang || "", name: r.name || "", cc: String(r.cc || "").toUpperCase(), region: String(r.sub || "").split("-").slice(1).join("-").toUpperCase(), plat: r.plat == null ? null : +r.plat, plng: r.plng == null ? null : +r.plng });
  }
  const out = [];
  for (const c of P.values()) {
    const vs = V.get(c.place_id) || [], la = median(vs.map((x) => x[0])), lo = median(vs.map((x) => x[1]));
    // a venue median more than 60 km from the place's own point is a geocoding slip: use the place
    const useV = la != null && (c.plat == null || kmOf(la, lo, c.plat, c.plng) <= 60);
    const lat = useV ? la : c.plat, lng = useV ? lo : c.plng;
    if (lat == null || lng == null) continue;
    out.push({ place_id: c.place_id, path: c.path, paths: c.paths, name: c.name, cc: c.cc, region: c.region, lat: Math.round(lat * 1e4) / 1e4, lng: Math.round(lng * 1e4) / 1e4, events: vs.length });
  }
  return out;
}

// the nearest destination within MAX_KM: an exact name match first, then the nearest CITY, then the nearest other place
export function nearestDest(city, dests, grid) {
  const near = [];
  for (const d of grid ? gridNear(grid, city.lat, city.lng) : dests) { if (!PLACE.has(d.type)) continue; const km = kmOf(city.lat, city.lng, d.lat, d.lng); if (km <= MAX_KM) near.push({ d, km }); }
  if (!near.length) return null;
  near.sort((a, b) => a.km - b.km);
  const nm = slugOf(city.name);
  return near.find((x) => slugOf(x.d.name) === nm && x.d.type === "CITY") || near.find((x) => x.d.type === "CITY") || near.find((x) => slugOf(x.d.name) === nm) || near[0];
}
// one-degree buckets so 4,000 cities against Viator's whole list stays quick
function makeGrid(dests) { const g = new Map(); for (const d of dests) { const k = Math.floor(d.lat) + ":" + Math.floor(d.lng); (g.get(k) || g.set(k, []).get(k)).push(d); } return g; }
function gridNear(g, lat, lng) { const out = [], y = Math.floor(lat), x = Math.floor(lng); for (let dy = -1; dy <= 1; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = ((x + dx + 180 + 360) % 360) - 180; out.push(...(g.get((y + dy) + ":" + xx) || [])); } return out; }

const US_TZ = { AL: "America/Chicago", AK: "America/Anchorage", AZ: "America/Phoenix", AR: "America/Chicago", CA: "America/Los_Angeles", CO: "America/Denver", CT: "America/New_York", DE: "America/New_York", DC: "America/New_York", FL: "America/New_York", GA: "America/New_York", HI: "Pacific/Honolulu", ID: "America/Boise", IL: "America/Chicago", IN: "America/Indiana/Indianapolis", IA: "America/Chicago", KS: "America/Chicago", KY: "America/New_York", LA: "America/Chicago", ME: "America/New_York", MD: "America/New_York", MA: "America/New_York", MI: "America/Detroit", MN: "America/Chicago", MS: "America/Chicago", MO: "America/Chicago", MT: "America/Denver", NE: "America/Chicago", NV: "America/Los_Angeles", NH: "America/New_York", NJ: "America/New_York", NM: "America/Denver", NY: "America/New_York", NC: "America/New_York", ND: "America/Chicago", OH: "America/New_York", OK: "America/Chicago", OR: "America/Los_Angeles", PA: "America/New_York", RI: "America/New_York", SC: "America/New_York", SD: "America/Chicago", TN: "America/Chicago", TX: "America/Chicago", UT: "America/Denver", VT: "America/New_York", VA: "America/New_York", WA: "America/Los_Angeles", WV: "America/New_York", WI: "America/Chicago", WY: "America/Denver" };
const CC_TZ = { GB: "Europe/London", IE: "Europe/Dublin", DE: "Europe/Berlin", FR: "Europe/Paris", IT: "Europe/Rome", ES: "Europe/Madrid", NL: "Europe/Amsterdam", BE: "Europe/Brussels", LU: "Europe/Luxembourg", AT: "Europe/Vienna", CH: "Europe/Zurich", PL: "Europe/Warsaw", CZ: "Europe/Prague", DK: "Europe/Copenhagen", SE: "Europe/Stockholm", NO: "Europe/Oslo", FI: "Europe/Helsinki", PT: "Europe/Lisbon", RO: "Europe/Bucharest", HU: "Europe/Budapest", JP: "Asia/Tokyo", MX: "America/Mexico_City", BR: "America/Sao_Paulo", NZ: "Pacific/Auckland", ZA: "Africa/Johannesburg", PH: "Asia/Manila", SG: "Asia/Singapore", IN: "Asia/Kolkata",
  // Dec 8 2026: the first full build left 18 destinations on UTC (Viator gave no time zone): every country we have pages in
  ET: "Africa/Addis_Ababa", KR: "Asia/Seoul", GR: "Europe/Athens", SK: "Europe/Bratislava", AR: "America/Argentina/Buenos_Aires", CL: "America/Santiago", SI: "Europe/Ljubljana", ZW: "Africa/Harare", UA: "Europe/Kyiv", CR: "America/Costa_Rica", TT: "America/Port_of_Spain",
  RU: "Europe/Moscow", TR: "Europe/Istanbul", IL: "Asia/Jerusalem", AE: "Asia/Dubai", TH: "Asia/Bangkok", VN: "Asia/Ho_Chi_Minh", ID: "Asia/Jakarta", MY: "Asia/Kuala_Lumpur", CN: "Asia/Shanghai", HK: "Asia/Hong_Kong", TW: "Asia/Taipei", CO: "America/Bogota", PE: "America/Lima", IS: "Atlantic/Reykjavik",
  EE: "Europe/Tallinn", LV: "Europe/Riga", LT: "Europe/Vilnius", HR: "Europe/Zagreb", BG: "Europe/Sofia", RS: "Europe/Belgrade", MT: "Europe/Malta", CY: "Asia/Nicosia", KE: "Africa/Nairobi", NG: "Africa/Lagos", EG: "Africa/Cairo", MA: "Africa/Casablanca", GH: "Africa/Accra", TZ: "Africa/Dar_es_Salaam",
  JM: "America/Jamaica", PR: "America/Puerto_Rico", DO: "America/Santo_Domingo", PA: "America/Panama", GT: "America/Guatemala", UY: "America/Montevideo", EC: "America/Guayaquil", BS: "America/Nassau", BB: "America/Barbados", FJ: "Pacific/Fiji", BA: "Europe/Sarajevo", ME: "Europe/Podgorica", AL: "Europe/Tirane", MK: "Europe/Skopje", MD: "Europe/Chisinau", BY: "Europe/Minsk", GE: "Asia/Tbilisi", AM: "Asia/Yerevan" };
const CC_CUR = { US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", NZ: "NZD", JP: "JPY", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", MX: "MXN", BR: "BRL", ZA: "ZAR", IN: "INR", SG: "SGD", HK: "HKD", PH: "PHP", IS: "ISK", KR: "KRW", TH: "THB", AE: "AED", IL: "ILS", TW: "TWD", CN: "CNY", AR: "ARS", CL: "CLP", CO: "COP", PE: "PEN", MY: "MYR", ID: "IDR", VN: "VND", TR: "TRY", FJ: "FJD",
  // the search takes no koruna, forint or leu: euros read closer to home there than dollars
  CZ: "EUR", HU: "EUR", RO: "EUR" };
const EURO = new Set("AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK".split(" "));
// a time zone that fits the country: Viator's own when it has one, else ours by state or country
export function tzFor(cc, region, viatorTz) {
  if (viatorTz && /^[A-Za-z]+\/[A-Za-z_\/-]+$/.test(viatorTz)) return viatorTz;
  if (cc === "US") return US_TZ[region] || "America/New_York";
  if (cc === "CA") return { BC: "America/Vancouver", AB: "America/Edmonton", SK: "America/Regina", MB: "America/Winnipeg", QC: "America/Toronto", NS: "America/Halifax", NB: "America/Moncton", NL: "America/St_Johns", PE: "America/Halifax" }[region] || "America/Toronto";
  if (cc === "AU") return { WA: "Australia/Perth", SA: "Australia/Adelaide", NT: "Australia/Darwin", QLD: "Australia/Brisbane", TAS: "Australia/Hobart" }[region] || "Australia/Sydney";
  return CC_TZ[cc] || "UTC";
}
// the price currency: the destination's own (Viator's defaultCurrencyCode) when the search accepts it, else the country's
export function curFor(cc, viatorCur) {
  const c = String(viatorCur || "").toUpperCase();
  if (VIATOR_CURRENCIES.has(c)) return c;
  const k = CC_CUR[cc] || (EURO.has(cc) ? "EUR" : "USD");
  return VIATOR_CURRENCIES.has(k) ? k : "USD";
}

/* The list. wk: the weekend cities (worker/src/wk-cities), which go first and keep their order; flagships: our flagship
   guide paths with the place each belongs to (from pages), so a destination's tours link the guide when there is one. */
export function buildDestList(destsRaw, cities, { wk = [], flagships = [] } = {}) {
  const dests = slimDests(destsRaw), grid = makeGrid(dests), byId = new Map(dests.map((d) => [d.id, d]));
  const cover = new Map(), missed = [];
  for (const c of cities) {
    const hit = nearestDest(c, dests, grid);
    if (!hit) { missed.push(c); continue; }
    const a = cover.get(hit.d.id) || []; a.push({ ...c, km: hit.km }); cover.set(hit.d.id, a);
  }
  // flagship guide by place (from pages), else by the guide's city segment matching a covered city's name
  const guideByPlace = new Map(), guideBySlug = new Map();
  for (const f of flagships) { if (f.place_id && !guideByPlace.has(f.place_id)) guideByPlace.set(f.place_id, f.path); const seg = String(f.path).replace(/\/best-christmas-activities$/, "").split("/").pop(); if (seg && !guideBySlug.has(seg)) guideBySlug.set(seg, f.path); }
  const wkIdx = new Map();
  for (const [i, w] of wk.entries()) {
    const hit = nearestDest({ lat: w.lat, lng: w.lng, name: w.city }, dests, grid);
    if (hit && !wkIdx.has(hit.d.id)) { wkIdx.set(hit.d.id, { i, slug: w.hub, lat: w.lat, lng: w.lng, guide: w.guide || w.base }); if (!cover.has(hit.d.id)) cover.set(hit.d.id, []); }
  }
  const list = [];
  for (const [id, cs] of cover) {
    const d = byId.get(id); cs.sort((a, b) => a.km - b.km);
    const w = wkIdx.get(id), near = cs[0], cc = mode(cs.map((c) => c.cc)) || "US";
    const region = mode(cs.filter((c) => c.cc === cc).map((c) => c.region)) || (w ? String(w.slug).split("-").pop().toUpperCase() : "");
    let path = (w && w.guide) || null;
    for (const c of cs) { if (path) break; path = guideByPlace.get(c.place_id) || null; }
    for (const c of cs) { if (path) break; const g = guideBySlug.get(slugOf(c.name)); if (g && c.km <= 25) path = g; }
    list.push({ id, name: d.name, type: d.type, lat: Math.round(d.lat * 1e4) / 1e4, lng: Math.round(d.lng * 1e4) / 1e4, cc, region, tz: tzFor(cc, region, d.tz), cur: curFor(cc, d.cur),
      path: path || (near && near.path) || null, page: near ? near.path : null, cities: cs.length, ...(w ? { wk: w.slug, wk_lat: w.lat, wk_lng: w.lng } : {}) });
  }
  list.sort((a, b) => ((b.wk ? 1 : 0) - (a.wk ? 1 : 0)) || (a.wk ? wkIdx.get(a.id).i - wkIdx.get(b.id).i : 0) || b.cities - a.cities || a.name.localeCompare(b.name));
  return { list: list.filter((d) => d.path), covered: cities.length - missed.length, missed };
}
function mode(xs) { const m = new Map(); for (const x of xs) if (x) m.set(x, (m.get(x) || 0) + 1); let best = null, n = 0; for (const [k, v] of m) if (v > n) { best = k; n = v; } return best; }

/* ---------- command line ---------- */
function d1(sql) {
  const out = execFileSync("npx", ["wrangler", "d1", "execute", "rally-events", "--remote", "--json", "--command", sql], { cwd: fileURLToPath(new URL("../../worker/", import.meta.url)), encoding: "utf8", maxBuffer: 1 << 29, stdio: ["ignore", "pipe", "inherit"] });
  const j = JSON.parse(out.slice(out.indexOf("[")));
  return j.flatMap((r) => r.results || []);
}
// the columns this script reads; checked first so a renamed column fails loudly instead of returning nothing
const NEED = { pages: ["path", "kind", "status", "place_id", "lang", "event_id"], places: ["place_id", "name", "lat", "lng", "country_iso2", "subdivision_iso"], events_v3: ["event_id", "place_id", "venue_id"], venues: ["venue_id", "lat", "lng"] };
function checkColumns() {
  for (const [t, cols] of Object.entries(NEED)) {
    const have = new Set(d1(`PRAGMA table_info(${t})`).map((r) => r.name));
    const miss = cols.filter((c) => !have.has(c));
    if (miss.length) throw new Error(`rally-events.${t} has no ${miss.join(", ")} (columns: ${[...have].join(", ")})`);
  }
}
export const CITY_SQL = `SELECT pg.path, pg.place_id, pg.lang, pl.name, pl.country_iso2 AS cc, pl.subdivision_iso AS sub, pl.lat AS plat, pl.lng AS plng
FROM pages pg JOIN places pl ON pl.place_id = pg.place_id WHERE pg.kind = 'city' AND pg.status = 'live' AND pg.path IS NOT NULL`;
export const VENUE_SQL = `SELECT DISTINCT e.event_id, e.place_id, v.lat, v.lng FROM events_v3 e
JOIN pages ep ON ep.event_id = e.event_id AND ep.kind = 'event' AND ep.status = 'live'
JOIN venues v ON v.venue_id = e.venue_id WHERE v.lat IS NOT NULL AND v.lng IS NOT NULL`;

async function main(argv) {
  const arg = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
  let destsRaw, d1data;
  if (arg("--dests")) destsRaw = JSON.parse(readFileSync(arg("--dests"), "utf8"));
  else {
    if (!process.env.VIATOR_API_KEY) throw new Error("set VIATOR_API_KEY (the production key) or pass --dests <file>");
    const r = await fetch("https://api.viator.com/partner/destinations", { headers: { "exp-api-key": process.env.VIATOR_API_KEY, "Accept-Language": "en-US", accept: "application/json;version=2.0" } });
    if (!r.ok) throw new Error("viator /destinations " + r.status);
    destsRaw = await r.json();
  }
  destsRaw = destsRaw.destinations || destsRaw;
  if (arg("--d1")) d1data = JSON.parse(readFileSync(arg("--d1"), "utf8"));
  else {
    checkColumns();
    const { FLAGSHIP_PAGES } = await import("../../worker/src/flagship-pages.js");
    const fl = FLAGSHIP_PAGES.filter((p) => /^\/[a-z0-9\/-]+$/.test(p));
    d1data = { cities: d1(CITY_SQL), venues: d1(VENUE_SQL), flagships: d1(`SELECT path, place_id FROM pages WHERE path IN (${fl.map((p) => `'${p}'`).join(",")})`) };
    for (const p of fl) if (!d1data.flagships.some((f) => f.path === p)) d1data.flagships.push({ path: p, place_id: null });
  }
  const { WK_CITIES } = await import("../../worker/src/wk-cities/index.js");
  const cities = cityCenters(d1data.cities, d1data.venues);
  const { list, covered, missed } = buildDestList(destsRaw, cities, { wk: WK_CITIES.map((c) => ({ hub: c.hub, city: c.city, lat: c.lat, lng: c.lng, guide: c.guide })), flagships: d1data.flagships || [] });
  writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), max_km: MAX_KM, cities: cities.length, covered, missed: missed.length, destinations: list }, null, 0).replace(/\},\{"id"/g, '},\n{"id"') + "\n");
  const byCc = new Map(); for (const c of missed) byCc.set(c.cc, (byCc.get(c.cc) || 0) + 1);
  console.log(`${cities.length} city places (${d1data.cities.length} live city pages); ${covered} got a Viator destination within ${MAX_KM} km, ${missed.length} did not`);
  console.log(`${list.length} distinct destinations; weekend cities first: ${list.filter((d) => d.wk).map((d) => d.name).join(", ")}`);
  console.log("no destination, by country: " + [...byCc].sort((a, b) => b[1] - a[1]).slice(0, 15).map(([k, v]) => `${k} ${v}`).join(", "));
  console.log("wrote " + fileURLToPath(OUT));
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2)).catch((e) => { console.error(String(e && e.message || e)); process.exit(1); });
