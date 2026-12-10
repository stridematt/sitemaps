import assert from "node:assert";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { scheduleDates, scheduleFrom, viatorKinds, viatorCity, viatorDest, viatorTick, viatorCities, viatorOk, viatorRank, XMAS_RE, viatorDestList, viatorSearch, viatorPerRun, VIATOR_DAY, VIATOR_WEEK, VIATOR_RETRY } from "../src/viator.js";
import { buildDestList, cityCenters, tzFor, curFor } from "../../tools/offers/build_viator_dests.mjs";
import { money } from "../src/sitesearch.js";
import { PROVIDERS, offersTick, bookRedirect, card } from "../src/offers.js";
import { WK_CITIES } from "../src/wk-cities/index.js";

function d1() {
  const db = new DatabaseSync(":memory:");
  const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), all: async () => ({ results: db.prepare(sql).all(...args) }), first: async () => db.prepare(sql).get(...args) || null, run: async () => db.prepare(sql).run(...args) });
  return { exec: (s) => db.exec(s), prepare: (sql) => stmt(sql), batch: async (list) => { for (const s of list) await s.run(); } };
}
function kv() { const m = new Map(); return { m, get: async (k, t) => (m.has(k) ? (t === "json" ? JSON.parse(m.get(k)) : m.get(k)) : null), put: async (k, v) => { m.set(k, v); } }; }

// schedule: weekdays, seasons, dates closed for every start time
const sched = { summary: { fromPrice: 49.5 }, bookableItems: [{ seasons: [{ startDate: "2026-11-20", endDate: "2026-12-31", pricingRecords: [
  { daysOfWeek: ["FRIDAY", "SATURDAY"], timedEntries: [{ startTime: "18:00", unavailableDates: [{ date: "2026-12-12" }] }, { startTime: "20:00", unavailableDates: [{ date: "2026-12-12" }, { date: "2026-12-18" }] }] },
] }] }] };
assert.deepEqual(scheduleDates(sched, "2026-12-07", "2026-12-20"), ["2026-12-11", "2026-12-18", "2026-12-19"], "Dec 12 closed for both times; Dec 18 still has 18:00");
assert.equal(scheduleFrom(sched), 49.5);
assert.deepEqual(scheduleDates({ bookableItems: [{ seasons: [{ startDate: "2026-12-01", pricingRecords: [{ daysOfWeek: ["MONDAY"], unavailableDates: [{ date: "2026-12-14" }] }] }] }] }, "2026-12-07", "2026-12-21"), ["2026-12-07", "2026-12-21"]);
assert.ok(XMAS_RE.test("San Antonio Holiday Lights Trolley Tour") && !XMAS_RE.test("Alamo History Walking Tour"));
for (const t of ["Dallas Highlights Tour", "75 Min Dallas City Highlights Tour", "BEYOND Light Show & Meditation", "Santa Monica Bike Tour", "Carolina BBQ Tour"]) assert.ok(!XMAS_RE.test(t), t);
for (const t of ["Dyker Heights Lights Tour", "Dallas Christmas Lights Tour", "North Pole Express Houston Bus Tour with Santa", "Chicago Private Holiday Tour 1-5ppl", "Christmas Caroling Trolley"]) assert.ok(XMAS_RE.test(t), t);
assert.equal(viatorKinds("Christmas Lights River Cruise"), "lights water");

// the weekend cities, San Antonio and Salt Lake City first
const cities = viatorCities(WK_CITIES, ["san-antonio-tx", "salt-lake-city-ut"]);
assert.equal(cities.length, new Set(WK_CITIES.map((c) => c.hub)).size, "one place per hub (a state guide shares its biggest city's)");
assert.deepEqual(cities.slice(0, 2).map((c) => c.slug), ["san-antonio-tx", "salt-lake-city-ut"]);
assert.equal(cities[0].tz, "America/Chicago"); assert.equal(cities[1].tz, "America/Denver"); assert.equal(cities[0].region, "TX");

// discovery with a fake API: destination, then three searches; only Christmas titles, no duplicates
const URL0 = "https://www.viator.com/tours/San-Antonio/Holiday-Lights/d910-12345P1?pid=P00336553&mcid=42383&medium=api&campaign=rally";
const prods = [
  { productCode: "12345P1", title: "Holiday Lights Trolley Tour", productUrl: URL0, images: [{ isCover: true, variants: [{ width: 480, height: 320, url: "https://media.tacdn.com/a.jpg" }, { width: 720, height: 480, url: "https://media.tacdn.com/b.jpg" }] }], duration: { fixedDurationInMinutes: 90 } },
  { productCode: "222P9", title: "Alamo and Missions History Tour", productUrl: "https://www.viator.com/x" },
  { productCode: "333P2", title: "Christmas Pub Crawl", productUrl: "https://www.viator.com/y" },
];
const calls = [];
const fake = async (url, init = {}) => {
  calls.push({ url, init });
  assert.equal(init.headers["exp-api-key"], "k"); assert.equal(init.headers.accept, "application/json;version=2.0");
  if (url.includes("/availability/schedules/")) return new Response(JSON.stringify(sched));
  if (url.endsWith("/products/tags")) return new Response(JSON.stringify({ tags: [{ tagId: 21, allNamesByLocale: { en: "Christmas" } }, { tagId: 22, allNamesByLocale: { en: "Walking Tours" } }] }));
  if (url.includes("/products/search")) return new Response(JSON.stringify({ products: [{ productCode: "12345P1", title: "Holiday Lights Trolley Tour" }, { productCode: "777P7", title: "River Walk Cruise and Dinner" }, { productCode: "333P2", title: "Christmas Pub Crawl" }] }));
  if (url.endsWith("/destinations")) return new Response(JSON.stringify({ destinations: [
    { destinationId: 999, name: "San Antonio", type: "CITY", center: { latitude: -33.59, longitude: -71.61 } },   // the one in Chile
    { destinationId: 910, name: "San Antonio", type: "CITY", center: { latitude: 29.42, longitude: -98.49 } },
    { destinationId: 5200, name: "Salt Lake City", type: "CITY", center: { latitude: 40.76, longitude: -111.89 } },
    { destinationId: 77, name: "Midtown", type: "NEIGHBORHOOD", center: { latitude: 33.75, longitude: -84.39 } }, { destinationId: 784, name: "Atlanta Metro", type: "CITY", center: { latitude: 33.80, longitude: -84.40 } }] }));
  const b = JSON.parse(init.body);
  if (b.searchTypes[0].searchType === "DESTINATIONS") return new Response(JSON.stringify({ destinations: { results: [{ id: 910, name: "San Antonio" }] } }));
  return new Response(JSON.stringify({ products: { results: prods } }));
};
const env = { VIATOR_API_KEY: "k", OFFERS_DB: d1(), RTT_ASSETS: kv() };
// the destination: Viator's list down, so the name search answers; then the list, matched by name and distance
// Dec 8 2026: with Viator's list down, a name search cannot be checked for distance, so it is not trusted (no
// destination today, nothing cached, tried again next run)
const kvNo = kv();
assert.equal(await viatorDest(env, cities[0], async (url, init) => (url.endsWith("/destinations") ? new Response("{}", { status: 500 }) : fake(url, init)), kvNo), null);
assert.equal(await kvNo.get("viator:dest3:" + cities[0].slug), null);
assert.deepEqual(await viatorDest(env, cities[0], fake, kv()), { id: "910", name: "San Antonio", km: 1, by: "list" }, "the San Antonio in Texas, not the one in Chile");
assert.equal((await viatorDest(env, cities.find((c) => c.slug === "atlanta-ga"), fake, kv())).id, "784", "no exact name: the nearest city, not a neighborhood");
calls.length = 0;
const rows = await viatorCity(env, cities[0], fake);
assert.equal(rows.length, 1, "history tour and pub crawl left out");
assert.equal(rows[0].id, "viator:12345p1:12345P1"); assert.equal(rows[0].url, URL0, "productUrl kept exactly");
assert.equal(rows[0].image, "https://media.tacdn.com/a.jpg"); assert.equal(rows[0].duration, "1.5 hours");
assert.ok(calls.filter((c) => c.init.method === "POST").every((c) => c.url.includes("campaign-value=rally")));
assert.deepEqual(rows.meta, { dest: "910", dest_name: "San Antonio", dest_km: 1, dest_by: "list", cur: "USD", seen: 3, tags: ["Christmas"], tagged: 3, tag_only: ["River Walk Cruise and Dinner"] }, "tagged tours are reported, not stored");
assert.equal((await env.RTT_ASSETS.get("viator:dest3:san-antonio-tx", "json")).id, "910");
assert.ok(!JSON.stringify(rows).includes("review"), "no Viator reviews stored");

// the tick: one city per run, rows in the offers database, then the regular refresh fills dates and price
env.OFFERS_DB.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
const now = Date.parse("2026-12-07T20:00:00Z");
const list0 = viatorDestList({ destinations: [] }, WK_CITIES, ["san-antonio-tx", "salt-lake-city-ut"]);
assert.deepEqual(list0.map((d) => d.wk), cities.map((c) => c.slug), "an empty list is exactly the weekend cities, in the same order");
const r1 = await viatorTick(env, list0, now, fake);
assert.deepEqual(r1.cities.map((c) => c.wk), cities.slice(0, 4).map((c) => c.slug), "four places per run, San Antonio and Salt Lake City first");
assert.equal(r1.cities[0].wk, "san-antonio-tx"); assert.equal(r1.cities[0].found, 1); assert.equal(r1.cities[0].seen, 3);
const r2 = await viatorTick(env, list0, now, fake);
assert.equal(r2.cities[0].wk, cities[4].slug, "the first four are done for today");
for (let i = 2; i < Math.ceil(cities.length / 4); i++) await viatorTick(env, list0, now, fake);
assert.deepEqual(await viatorTick(env, list0, now, fake), { idle: true }, "every weekend city done, four per run");
assert.equal(Object.keys(await env.RTT_ASSETS.get("viator:status", "json")).length, cities.length, "every place's last result is kept for the health page");
assert.equal((await env.RTT_ASSETS.get("viator:sum", "json")).destinations, cities.length);
// one failed term does not lose the city; every term failing does
let n500 = 0; const flaky = async (url, init) => { const b = init.body ? JSON.parse(init.body) : {}; if (b.searchTerm === "santa") { n500++; return new Response("{}", { status: 500 }); } return fake(url, init); };
assert.equal((await viatorCity(env, cities[0], flaky)).length, 1); assert.equal(n500, 1);
// but a 429 on any term is Viator asking us to slow down: the search fails, so the run can stop
await assert.rejects(viatorCity(env, cities[0], async (url, init) => { const b = init.body ? JSON.parse(init.body) : {}; return b.searchTerm === "santa" ? new Response("{}", { status: 429 }) : fake(url, init); }), (e) => e.status === 429);
await assert.rejects(viatorCity(env, cities[0], async () => new Response('{"message":"down"}', { status: 503 })));
assert.ok(await viatorTick({ ...env, VIATOR_API_KEY: "" }, list0, now, fake) === null, "no key, no calls");
const o = await env.OFFERS_DB.prepare("SELECT * FROM offers WHERE id='viator:12345p1:12345P1'").first();
assert.equal(o.status, "live"); assert.equal(o.provider, "viator"); assert.equal(o.url, URL0);
assert.equal(o.city_path, "/texas-events/san-antonio/best-christmas-activities", "the weekend city's flagship guide"); assert.equal(o.currency, "USD");
await offersTick(env, now, fake);
const a = await env.OFFERS_DB.prepare("SELECT * FROM offer_avail WHERE offer_id='viator:12345p1:12345P1'").first();
assert.equal(a.next_open, "2026-12-11"); assert.equal(a.price_low, 49.5);
assert.equal(a.due_at, "2026-12-08T16:00:00Z", "Viator tours are checked every 20 hours");
// family rules: no drinking tours; a stored tour the rules no longer allow is hidden on the city's next search and stays hidden
assert.ok(viatorOk("North Pole Express Atlanta Bus Tour with Santa") && !viatorOk("BYOB Holiday Lights Tour Atlanta on a Double Decker Bus") && !viatorOk("Christmas Cocktail Walk") && !viatorOk("Holiday Wine and Lights Cruise"));
env.OFFERS_DB.exec(`INSERT INTO offers (id, provider, company, item, name, lat, lng, city_path, status, url) VALUES ('viator:9p9:9P9', 'viator', '9p9', '9P9', 'BYOB Holiday Lights Tour', ${cities[0].lat}, ${cities[0].lng}, '/christmas-events/san-antonio-tx', 'live', 'https://www.viator.com/z')`);
await viatorTick(env, list0, now + 21 * 3600e3, fake);
assert.equal((await env.OFFERS_DB.prepare("SELECT status FROM offers WHERE id='viator:9p9:9P9'").first()).status, "hidden");
assert.equal((await env.OFFERS_DB.prepare("SELECT status FROM offers WHERE id='viator:12345p1:12345P1'").first()).status, "live");

// Dec 8 2026: once the generated list places San Antonio on its destination, the tours stored at the city's own point
// move to the destination's center (and keep the guide), so they are not left behind as a second copy
const sa = cities[0], fileSA = { destinations: [{ id: "910", name: "San Antonio", lat: 29.4241, lng: -98.4936, cc: "US", region: "TX", tz: "America/Chicago", cur: "USD", path: sa.guide, cities: 9, wk: sa.slug, wk_lat: sa.lat, wk_lng: sa.lng }] };
const QSA = viatorDestList(fileSA, WK_CITIES, ["san-antonio-tx"]);
assert.equal(QSA[0].wk, "san-antonio-tx"); assert.equal(QSA[0].id, "910");
await env.RTT_ASSETS.put("viator:next3", "{}");
await viatorTick(env, QSA, now + 42 * 3600e3, fake);
const moved = await env.OFFERS_DB.prepare("SELECT lat, lng, city_path FROM offers WHERE id='viator:12345p1:12345P1'").first();
assert.deepEqual([moved.lat, moved.lng, moved.city_path], [29.4241, -98.4936, sa.guide]);

// the click: counted, then straight to Viator's own link
const res = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/viator%3A12345p1%3A12345P1?from=/christmas-events/san-antonio-tx&g4=yes", { headers: { "user-agent": "Mozilla/5.0 Firefox/130" } }), env, null, now);
assert.equal(res.status, 302); assert.equal(res.headers.get("location"), URL0, "link not changed, FareHarbor GA4 params not added");
assert.equal(PROVIDERS.viator.link({ url: URL0 }), URL0);
env.OFFERS_DB.exec("UPDATE offers SET url='https://evil.example/x' WHERE id='viator:12345p1:12345P1'");
assert.equal((await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/viator%3A12345p1%3A12345P1"), env, null, now)).status, 404, "only viator.com links");

// a card takes the full photo URL
assert.equal(card({ id: "viator:x:X", n: "t", img: "https://media.tacdn.com/a.jpg", p: "viator", tz: "America/Chicago", base: "2026-12-07", m: "1" }, "", "", now).image, "https://media.tacdn.com/a.jpg");
// family tours first: Chicago's first pull put a $499 private tour ahead of the Santa bus tour
const L = [["Chicago Private Holiday Tour 1-5ppl", 499], ["North Pole Express Chicago Bus Tour with Santa", 45], ["Christmas Eve Plated Dinner Cruise on Lake Michigan", 150], ["Holiday Scavenger Hunt in Austin", 20]];
assert.deepEqual(L.sort((a, b) => viatorRank(...a) - viatorRank(...b)).map((x) => x[0]), ["Holiday Scavenger Hunt in Austin", "North Pole Express Chicago Bus Tour with Santa", "Christmas Eve Plated Dinner Cruise on Lake Michigan", "Chicago Private Holiday Tour 1-5ppl"]);
console.log("viator ok");

/* ---------- Dec 8 2026: every city, by Viator destination ---------- */
// the list: Plano and Frisco fold into Dallas; the nearest CITY within 40 km wins over a closer neighborhood; a town with
// nothing within 40 km is counted as missed; weekend cities first, then by how many of our cities a destination covers
const D0 = [
  { destinationId: 684, name: "Dallas", type: "CITY", center: { latitude: 32.78, longitude: -96.80 }, timeZone: "America/Chicago", defaultCurrencyCode: "USD" },
  { destinationId: 9001, name: "Deep Ellum", type: "NEIGHBORHOOD", center: { latitude: 33.02, longitude: -96.70 }, timeZone: "America/Chicago", defaultCurrencyCode: "USD" },
  { destinationId: 22, name: "Texas", type: "STATE", center: { latitude: 33.0, longitude: -96.7 } },
  { destinationId: 737, name: "London", type: "CITY", center: { latitude: 51.507, longitude: -0.128 }, timeZone: "Europe/London", defaultCurrencyCode: "GBP" },
  { destinationId: 334, name: "Tokyo", type: "CITY", center: { latitude: 35.68, longitude: 139.69 }, timeZone: "Asia/Tokyo", defaultCurrencyCode: "JPY" },
  { destinationId: 66, name: "Reykjavik", type: "CITY", center: { latitude: 64.14, longitude: -21.94 }, timeZone: "Atlantic/Reykjavik", defaultCurrencyCode: "XYZ" },
];
const rowsC = [
  { path: "/christmas-events/dallas-tx", place_id: "US-TX/dallas", lang: "en-US", name: "Dallas", cc: "US", sub: "US-TX", plat: 32.78, plng: -96.8 },
  { path: "/christmas-events/plano-tx", place_id: "US-TX/plano", lang: "en-US", name: "Plano", cc: "US", sub: "US-TX", plat: 33.02, plng: -96.7 },
  { path: "/christmas-events/frisco-tx", place_id: "US-TX/frisco", lang: "en-US", name: "Frisco", cc: "US", sub: "US-TX", plat: 33.08, plng: -96.82 },
  { path: "/christmas-events/marfa-tx", place_id: "US-TX/marfa", lang: "en-US", name: "Marfa", cc: "US", sub: "US-TX", plat: 30.31, plng: -104.02 },
  { path: "/christmas-events/london-uk", place_id: "GB-LND/london", lang: "en-GB", name: "London", cc: "GB", sub: "GB-LND", plat: 51.5, plng: -0.12 },
  { path: "/weihnachten/london", place_id: "GB-LND/london", lang: "de-DE", name: "London", cc: "GB", sub: "GB-LND", plat: 51.5, plng: -0.12 },
  { path: "/christmas-events/croydon-uk", place_id: "GB-LND/croydon", lang: "en-GB", name: "Croydon", cc: "GB", sub: "GB-LND", plat: 51.37, plng: -0.1 },
  { path: "/christmas-events/tokyo-japan", place_id: "JP-13/tokyo", lang: "en-US", name: "Tokyo", cc: "JP", sub: "JP-13", plat: 35.68, plng: 139.69 },
  { path: "/christmas-events/reykjavik-iceland", place_id: "IS-1/reykjavik", lang: "en-US", name: "Reykjavik", cc: "IS", sub: "IS-1", plat: 64.14, plng: -21.94 },
];
// venues: Dallas's median wins; a venue 900 km off (a geocoding slip) does not drag the center
const venues = [{ place_id: "US-TX/dallas", lat: 32.79, lng: -96.81 }, { place_id: "US-TX/dallas", lat: 32.77, lng: -96.79 }, { place_id: "US-TX/dallas", lat: 32.78, lng: -96.80 }, { place_id: "US-TX/plano", lat: 40.0, lng: -88.0 }];
const centers = cityCenters(rowsC, venues);
assert.equal(centers.length, 8, "one center per place: London's English and German pages are one city");
assert.equal(centers.find((c) => c.place_id === "GB-LND/london").path, "/christmas-events/london-uk", "the English page is the one we link");
assert.deepEqual([centers[0].lat, centers[0].lng], [32.78, -96.8]);
assert.equal(centers.find((c) => c.place_id === "US-TX/plano").lat, 33.02, "a venue median 60+ km away falls back to the place's own point");
const built = buildDestList({ destinations: D0 }, centers, { wk: [{ hub: "dallas-tx", city: "Dallas", lat: 32.7767, lng: -96.797, guide: "/texas-events/dallas/best-christmas-activities" }],
  flagships: [{ path: "/england-events/london/best-christmas-activities", place_id: "GB-LND/london" }] });
assert.equal(built.covered, 7); assert.deepEqual(built.missed.map((c) => c.name), ["Marfa"]);
const L0 = built.list;
assert.deepEqual(L0.map((d) => d.id), ["684", "737", "66", "334"], "weekend city first, then by cities covered (London 2), then name");
assert.equal(L0[0].cities, 3, "Plano and Frisco are Dallas, not the closer Deep Ellum neighborhood or the state of Texas");
assert.equal(L0[0].wk, "dallas-tx"); assert.equal(L0[0].path, "/texas-events/dallas/best-christmas-activities");
assert.equal(L0[1].path, "/england-events/london/best-christmas-activities", "a destination's tours link its flagship guide");
assert.equal(L0[3].path, "/christmas-events/tokyo-japan", "no guide: the nearest city page");
assert.deepEqual([L0[1].cc, L0[1].region, L0[1].tz, L0[1].cur], ["GB", "LND", "Europe/London", "GBP"]);
assert.deepEqual([L0[3].cur, L0[3].tz], ["JPY", "Asia/Tokyo"]);
assert.equal(L0[2].cur, "ISK", "a currency the search does not take falls back to the country's");
assert.equal(tzFor("US", "AZ", ""), "America/Phoenix"); assert.equal(tzFor("FR", "", ""), "Europe/Paris"); assert.equal(curFor("DE", ""), "EUR"); assert.equal(curFor("XX", "ZZZ"), "USD");

// the Worker's queue from that file: the weekend destination first; Salt Lake City and the others the file does not
// place yet still go (in front, found the old way); Dallas's old city-point tours move to the destination's center
const file = { destinations: L0 };
const Q = viatorDestList(file, WK_CITIES, ["san-antonio-tx", "salt-lake-city-ut"]);
assert.ok(!Q.some((d) => d.wk === "plano-tx"), "Plano shares Dallas's destination: not searched twice");
// Dec 9 2026: the Dallas-area weekend pages (Plano, Arlington, Denton, Rockwall, Waxahachie) share Dallas's destination
const DFW = ["plano-tx", "arlington-tx", "denton-tx", "rockwall-tx", "waxahachie-tx"];
assert.deepEqual(cities.filter((c) => !Q.some((d) => d.wk === c.slug)).map((c) => c.slug), DFW, "only the Dallas-area places share a destination");
assert.equal(Q.length, 4 + cities.length - DFW.length - 1); assert.deepEqual(Q.slice(0, 2).map((d) => d.wk), ["san-antonio-tx", "salt-lake-city-ut"]);
const inQ = cities.filter((c) => !DFW.includes(c.slug)).map((c) => c.slug);
assert.deepEqual(Q.slice(0, inQ.length).map((d) => d.wk), inQ, "weekend order kept, placed or not");
assert.equal(Q.find((d) => d.wk === "dallas-tx").id, "684"); assert.deepEqual(Q.slice(-3).map((d) => d.id), ["737", "66", "334"]);
// a weekend city added after the list was built takes the listed destination near it (not a second search of the same place)
const late = viatorDestList({ destinations: L0.map((d) => { const { wk, wk_lat, wk_lng, ...rest } = d; return rest; }) }, [{ hub: "dallas-tx", city: "Dallas", lat: 32.7767, lng: -96.797, guide: "/texas-events/dallas/best-christmas-activities" }]);
assert.equal(late.length, L0.length); assert.deepEqual([late[0].id, late[0].wk, late[0].path], ["684", "dallas-tx", "/texas-events/dallas/best-christmas-activities"]);
// regions are not places (a state's tours would pile on one point); names claim first (Phoenix before Mesa); a weekend
// city whose only nearby destination belongs to another weekend city shares it and is not searched again
const AZ = { destinations: [
  { id: "639", name: "Phoenix", type: "CITY", lat: 33.45, lng: -111.95, cc: "US", region: "AZ", tz: "America/Phoenix", cur: "USD", path: "/christmas-events/phoenix-az", cities: 10 },
  { id: "5283", name: "North Carolina", type: "REGION", lat: 35.76, lng: -79.02, cc: "US", region: "NC", tz: "America/New_York", cur: "USD", path: "/christmas-events/pittsboro-nc", cities: 4 }] };
const azWk = [{ hub: "mesa-az", city: "Mesa", lat: 33.4152, lng: -111.8315, guide: "/arizona-events/mesa/best-christmas-activities" }, { hub: "phoenix-az", city: "Phoenix", lat: 33.4484, lng: -112.074, guide: "/arizona-events/phoenix/best-christmas-activities" }];
const QAZ = viatorDestList(AZ, azWk);
assert.deepEqual(QAZ.map((d) => [d.id, d.wk || null]), [["639", "phoenix-az"]], "Phoenix by name; Mesa shares it; the region is left out");
assert.equal(QAZ[0].path, "/arizona-events/phoenix/best-christmas-activities");
// a name search that lands in another country is refused (Athens, Georgia is not Athens, Greece)
const athens = async (url, init) => {
  if (url.endsWith("/destinations")) return new Response(JSON.stringify({ destinations: [{ destinationId: 496, name: "Athens", type: "CITY", center: { latitude: 37.98, longitude: 23.73 } }] }));
  return new Response(JSON.stringify({ destinations: { results: [{ id: 496, name: "Athens" }] } }));
};
assert.equal(await viatorDest(env, { slug: "athens-ga", city: "Athens", region: "GA", lat: 33.95, lng: -83.36 }, athens, kv()), null);
assert.equal(viatorPerRun(11), 4); assert.equal(viatorPerRun(1500), 13); assert.equal(viatorPerRun(5000), 14, "thousands of destinations cycle in about a day, capped per run");

// one fake Viator for the destinations: London's search must ask for pounds, Tokyo's for yen; one product sits in both
// London and Croydon-ish results and is stored once
const asked = [];
const intl = async (url, init = {}) => {
  if (url.includes("/availability/schedules/")) return new Response(JSON.stringify({ ...sched, currency: "EUR" }));
  if (url.endsWith("/products/tags")) return new Response(JSON.stringify({ tags: [] }));
  const b = init.body ? JSON.parse(init.body) : {}; asked.push([b.productFiltering && b.productFiltering.destination, b.currency]);
  const dest = b.productFiltering && b.productFiltering.destination;
  const P = (code, title, price) => ({ productCode: code, title, productUrl: "https://www.viator.com/tours/x/d" + dest + "-" + code + "?pid=P00336553&mcid=42383&medium=api&campaign=rally", pricing: { summary: { fromPrice: price }, currency: b.currency } });
  if (dest === "737") return new Response(JSON.stringify({ products: { results: [P("55L1", "London Christmas Lights Tour by Bus", 25), P("55L2", "Winter Wonderland Day Trip", 40), P("55L3", "London Pub Crawl Christmas Special", 20)] } }));
  if (dest === "334") return new Response(JSON.stringify({ products: { results: [P("55L1", "London Christmas Lights Tour by Bus", 9999), P("77T1", "Tokyo Christmas Illumination Night Walk", 6500)] } }));
  if (dest === "66") return new Response("{}", { status: 429 });
  return new Response(JSON.stringify({ products: { results: [] } }));
};
const envI = { VIATOR_API_KEY: "k", OFFERS_DB: d1(), RTT_ASSETS: kv() };
envI.OFFERS_DB.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
const Qi = viatorDestList({ destinations: L0.filter((d) => !d.wk) }, [], []);
const ri = await viatorTick(envI, Qi, now, intl);
assert.deepEqual(asked.filter((x) => x[0] === "737").map((x) => x[1])[0], "GBP"); assert.ok(asked.filter((x) => x[0] === "334").every((x) => x[1] === "JPY"));
assert.deepEqual(ri.cities.map((c) => [c.key, c.found ?? "err"]), [["d737", 2], ["d66", "err"]], "the 429 stops the run: Tokyo waits for the next run");
assert.deepEqual((await viatorTick(envI, Qi, now, intl)).cities.map((c) => c.key), ["d334"], "next run: Tokyo; London is done and Reykjavik waits 30 minutes");
const lt = await envI.OFFERS_DB.prepare("SELECT o.*, a.price_low FROM offers o JOIN offer_avail a ON a.offer_id = o.id WHERE o.id = 'viator:55l1:55L1'").first();
assert.deepEqual([lt.place, lt.cc, lt.region, lt.tz, lt.currency, lt.price_low, lt.city_path], ["London", "GB", "LND", "Europe/London", "GBP", 25, "/england-events/london/best-christmas-activities"], "stored once, at the first destination, in pounds");
assert.equal(lt.lat, 51.507); assert.equal((await envI.OFFERS_DB.prepare("SELECT COUNT(*) n FROM offers WHERE provider='viator'").first()).n, 3, "pub crawl left out; the shared product is one row");
const tk = await envI.OFFERS_DB.prepare("SELECT o.currency, a.price_low FROM offers o JOIN offer_avail a ON a.offer_id = o.id WHERE o.id = 'viator:77t1:77T1'").first();
assert.deepEqual([tk.currency, tk.price_low], ["JPY", 6500]);
// the schedule's price is in the supplier's currency (EUR here): it does not overwrite pounds or yen
await offersTick(envI, now, intl);
assert.equal((await envI.OFFERS_DB.prepare("SELECT price_low FROM offer_avail WHERE offer_id = 'viator:55l1:55L1'").first()).price_low, 25);
// when each place is due again: a place with tours tomorrow, the 429 one in 30 minutes; Reykjavik retried, then none found: a week
let nx = await envI.RTT_ASSETS.get("viator:next3", "json");
assert.equal(nx.d737, now + VIATOR_DAY); assert.equal(nx.d66, now + VIATOR_RETRY);
const quiet = async (url, init) => (init && init.body && JSON.parse(init.body).productFiltering.destination === "66" ? new Response(JSON.stringify({ products: { results: [] } })) : intl(url, init));
const r66 = await viatorTick(envI, Qi, now + VIATOR_RETRY, quiet);
assert.deepEqual(r66.cities.map((c) => c.key), ["d66"], "only the place that failed is due");
nx = await envI.RTT_ASSETS.get("viator:next3", "json"); assert.equal(nx.d66, now + VIATOR_RETRY + VIATOR_WEEK, "no Christmas tours: checked weekly");
const sum = await envI.RTT_ASSETS.get("viator:sum", "json");
assert.deepEqual([sum.destinations, sum.with_tours, sum.none_weekly, sum.errors], [3, 2, 1, 0]);
// the throughput cap: 30 due destinations, 4 searched in a run; and the run stops early when it runs long
const many = Array.from({ length: 30 }, (_, i) => ({ id: String(1000 + i), name: "P" + i, lat: 40 + i / 10, lng: -100, cc: "US", region: "KS", tz: "America/Chicago", cur: "USD", path: "/christmas-events/p" + i }));
const envM = { VIATOR_API_KEY: "k", OFFERS_DB: d1(), RTT_ASSETS: kv() }; envM.OFFERS_DB.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
let ncall = 0; const count = async (url, init) => { ncall++; return new Response(JSON.stringify({ products: { results: [] } })); };
assert.equal((await viatorTick(envM, many, now, count)).cities.length, 4); assert.equal(ncall, 4 * 8, "eight search calls a destination, no tag calls outside the weekend cities");
let tick = 0; assert.equal((await viatorTick(envM, many, now, count, () => (tick += 20e3))).cities.length, 1, "the 25 second budget ends the run");

// Viator's refresh share never starves FareHarbor: 50 FareHarbor and 50 Viator offers due, FareHarbor gets its full 40
const envR = { OFFERS_DB: d1(), RTT_ASSETS: kv() }; envR.OFFERS_DB.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
envR.OFFERS_DB.exec("INSERT OR IGNORE INTO providers (id, name) VALUES ('fareharbor', 'FareHarbor'); INSERT OR IGNORE INTO providers (id, name) VALUES ('viator', 'Viator')");
for (let i = 0; i < 50; i++) { envR.OFFERS_DB.exec(`INSERT INTO offers (id, provider, company, item, name, tz, status, url) VALUES ('fareharbor:c${i}:${i}', 'fareharbor', 'c${i}', '${i}', 'x', 'America/Chicago', 'live', NULL), ('viator:v${i}:V${i}', 'viator', 'v${i}', 'V${i}', 'x', 'America/Chicago', 'live', 'https://www.viator.com/a')`);
  envR.OFFERS_DB.exec(`INSERT INTO offer_avail (offer_id, due_at) VALUES ('fareharbor:c${i}:${i}', '1970-01-01T00:00:00Z'), ('viator:v${i}:V${i}', '1970-01-01T00:00:00Z')`); }
const seenP = { fh: 0, vi: 0 };
await offersTick(envR, now, async (url) => { if (url.includes("viator")) seenP.vi++; else seenP.fh++; return new Response(JSON.stringify(url.includes("viator") ? sched : { availabilities: [] })); });
assert.equal(seenP.fh, 40, "FareHarbor's full batch"); assert.equal(seenP.vi, 40, "Viator's own share after it");

// prices abroad read right
assert.equal(money(25, "GBP"), "£25"); assert.equal(money(6500, "JPY"), "¥6500"); assert.equal(money(12500.4, "JPY"), "¥12,500"); assert.equal(money(19.5, "EUR"), "19.50 €");
assert.equal(money(350, "SEK"), "350 kr"); assert.equal(money(45, "CHF"), "CHF 45"); assert.equal(money(30, "XYZ"), "30 XYZ");
assert.ok(viatorRank("Tokyo Christmas Illumination Night Walk", 6500, "JPY") < viatorRank("Tokyo Christmas Illumination Night Walk", 100, "USD"), "yen are ranked as rough dollars, not as 6,500");
console.log("viator destinations ok");
