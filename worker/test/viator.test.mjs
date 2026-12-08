import assert from "node:assert";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { scheduleDates, scheduleFrom, viatorKinds, viatorCity, viatorDest, viatorTick, viatorCities, viatorOk, viatorRank, XMAS_RE } from "../src/viator.js";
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
assert.equal(cities.length, WK_CITIES.length);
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
assert.deepEqual(await viatorDest(env, cities[0], async (url, init) => (url.endsWith("/destinations") ? new Response("{}", { status: 500 }) : fake(url, init)), kv()), { id: "910", name: "San Antonio", by: "search" });
assert.deepEqual(await viatorDest(env, cities[0], fake, kv()), { id: "910", name: "San Antonio", km: 1, by: "list" }, "the San Antonio in Texas, not the one in Chile");
assert.equal((await viatorDest(env, cities.find((c) => c.slug === "atlanta-ga"), fake, kv())).id, "784", "no exact name: the nearest city, not a neighborhood");
calls.length = 0;
const rows = await viatorCity(env, cities[0], fake);
assert.equal(rows.length, 1, "history tour and pub crawl left out");
assert.equal(rows[0].id, "viator:12345p1:12345P1"); assert.equal(rows[0].url, URL0, "productUrl kept exactly");
assert.equal(rows[0].image, "https://media.tacdn.com/a.jpg"); assert.equal(rows[0].duration, "1.5 hours");
assert.ok(calls.filter((c) => c.init.method === "POST").every((c) => c.url.includes("campaign-value=rally")));
assert.deepEqual(rows.meta, { dest: "910", dest_name: "San Antonio", dest_km: 1, dest_by: "list", seen: 3, tags: ["Christmas"], tagged: 3, tag_only: ["River Walk Cruise and Dinner"] }, "tagged tours are reported, not stored");
assert.equal((await env.RTT_ASSETS.get("viator:dest2:san-antonio-tx", "json")).id, "910");
assert.ok(!JSON.stringify(rows).includes("review"), "no Viator reviews stored");

// the tick: one city per run, rows in the offers database, then the regular refresh fills dates and price
env.OFFERS_DB.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
const now = Date.parse("2026-12-07T20:00:00Z");
const r1 = await viatorTick(env, cities, now, fake);
assert.deepEqual(r1.cities.map((c) => c.city), cities.slice(0, 4).map((c) => c.slug), "four cities per run, San Antonio and Salt Lake City first");
assert.equal(r1.cities[0].city, "san-antonio-tx"); assert.equal(r1.cities[0].found, 1); assert.equal(r1.cities[0].seen, 3);
const r2 = await viatorTick(env, cities, now, fake);
assert.equal(r2.cities[0].city, cities[4].slug, "the first four are done for today");
for (let i = 2; i < Math.ceil(cities.length / 4); i++) await viatorTick(env, cities, now, fake);
assert.deepEqual(await viatorTick(env, cities, now, fake), { idle: true }, "every weekend city done, four per run");
assert.equal(Object.keys(await env.RTT_ASSETS.get("viator:status", "json")).length, cities.length, "every city's last result is kept for the health page");
// one failed term does not lose the city; every term failing does
let n429 = 0; const flaky = async (url, init) => { const b = init.body ? JSON.parse(init.body) : {}; if (b.searchTerm === "santa") { n429++; return new Response("{}", { status: 429 }); } return fake(url, init); };
assert.equal((await viatorCity(env, cities[0], flaky)).length, 1); assert.equal(n429, 1);
await assert.rejects(viatorCity(env, cities[0], async () => new Response('{"message":"down"}', { status: 503 })));
assert.ok(await viatorTick({ ...env, VIATOR_API_KEY: "" }, cities, now, fake) === null, "no key, no calls");
const o = await env.OFFERS_DB.prepare("SELECT * FROM offers WHERE id='viator:12345p1:12345P1'").first();
assert.equal(o.status, "live"); assert.equal(o.provider, "viator"); assert.equal(o.url, URL0);
await offersTick(env, now, fake);
const a = await env.OFFERS_DB.prepare("SELECT * FROM offer_avail WHERE offer_id='viator:12345p1:12345P1'").first();
assert.equal(a.next_open, "2026-12-11"); assert.equal(a.price_low, 49.5);
assert.equal(a.due_at, "2026-12-08T04:00:00Z", "Viator tours are checked every 8 hours");
// family rules: no drinking tours; a stored tour the rules no longer allow is hidden on the city's next search and stays hidden
assert.ok(viatorOk("North Pole Express Atlanta Bus Tour with Santa") && !viatorOk("BYOB Holiday Lights Tour Atlanta on a Double Decker Bus") && !viatorOk("Christmas Cocktail Walk") && !viatorOk("Holiday Wine and Lights Cruise"));
env.OFFERS_DB.exec("INSERT INTO offers (id, provider, company, item, name, city_path, status, url) VALUES ('viator:9p9:9P9', 'viator', '9p9', '9P9', 'BYOB Holiday Lights Tour', '/christmas-events/san-antonio-tx', 'live', 'https://www.viator.com/z')");
await viatorTick(env, cities, now + 21 * 3600e3, fake);
assert.equal((await env.OFFERS_DB.prepare("SELECT status FROM offers WHERE id='viator:9p9:9P9'").first()).status, "hidden");
assert.equal((await env.OFFERS_DB.prepare("SELECT status FROM offers WHERE id='viator:12345p1:12345P1'").first()).status, "live");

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
