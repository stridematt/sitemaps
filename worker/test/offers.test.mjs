import assert from "node:assert";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { geohash, cells4, maskOf, openDays, localDay, nextDue, visible, pick, offersTick, offersApi, bookRedirect, offersHealth } from "../src/offers.js";

// a small D1 stand-in on node:sqlite
function d1() {
  const db = new DatabaseSync(":memory:");
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    first: async () => db.prepare(sql).get(...args) || null,
    run: async () => db.prepare(sql).run(...args),
  });
  return { exec: (s) => db.exec(s), prepare: (sql) => stmt(sql), batch: async (list) => { for (const s of list) await s.run(); } };
}
function kv() { const m = new Map(); return { m, get: async (k, t) => (m.has(k) ? (t === "json" ? JSON.parse(m.get(k)) : m.get(k)) : null), put: async (k, v) => { m.set(k, v); } }; }

// pure helpers
assert.equal(geohash(40.7128, -74.006, 5), "dr5re");
assert.ok(cells4(40.7128, -74.006).includes("dr5r") && cells4(40.7128, -74.006).length === 9);
const m = maskOf("2026-12-04", ["2026-12-05", "2026-12-25", "2027-03-30"]);
assert.equal(m.length, 90); assert.equal(m[1], "1"); assert.equal(m[21], "1");
assert.deepEqual(openDays("2026-12-04", m, "2026-12-06"), ["2026-12-25"]);
assert.deepEqual(openDays("2026-12-04", m, "2026-12-04", "2026-12-10"), ["2026-12-05"]);
assert.equal(localDay("America/Los_Angeles", Date.parse("2026-12-05T05:00:00Z")), "2026-12-04");   // still the 4th in LA
const now = Date.parse("2026-12-04T20:00:00Z");
assert.equal(nextDue(now, "2026-12-05", "2026-12-04", 0), "2026-12-04T22:00:00Z");   // this week: 2 hours
assert.equal(nextDue(now, "2026-12-20", "2026-12-04", 0), "2026-12-05T02:00:00Z");   // later: 6 hours
assert.equal(nextDue(now, null, "2026-12-04", 3), "2026-12-05T04:00:00Z");           // failing: back off

// visibility: fresh, open date today or later, seller healthy
const base = { tz: "America/New_York", base: "2026-12-04", m: maskOf("2026-12-04", ["2026-12-06"]), ck: "2026-12-04T18:00:00Z", f: 0, ps: "on", pf: 0 };
assert.ok(visible(base, now));
assert.ok(!visible({ ...base, ck: "2026-12-03T01:00:00Z" }, now), "stale is hidden");
assert.ok(!visible({ ...base, m: maskOf("2026-12-04", ["2026-12-03"]) }, now), "only past dates is hidden");
assert.ok(!visible({ ...base, f: 3 }, now), "three failed checks is hidden");
assert.ok(!visible({ ...base, ps: "paused" }, now), "paused seller is hidden");
assert.ok(!visible(base, Date.parse("2026-12-07T15:00:00Z")), "the day after its last date it is gone");

// end to end: schema, seed, a refresh run, tiles, the near query, the click redirect, the health report
const db = d1(), assets = kv(), env = { OFFERS_DB: db, RTT_ASSETS: assets };
db.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
db.exec(readFileSync(new URL("../../tools/offers/seed.sql", import.meta.url), "utf8"));
assert.equal((await db.prepare("SELECT COUNT(*) n FROM offers WHERE status='live'").first()).n, 61);
const calls = [];
const fake = async (url) => {
  calls.push(url);
  if (url.includes("item_pks=128260") && url.includes("bookability")) throw new Error("down");
  if (url.includes("bookability")) return new Response(JSON.stringify({ availabilities: [{ date: "2026-12-05", status: "bookable" }, { date: "2026-12-06", status: "calltobook" }, { date: "2026-12-12", status: "bookable" }] }));
  const day = new URL(url).searchParams.get("date");
  return new Response(JSON.stringify({ items: [{ availability: { start_at: day + "T18:00:00" }, price: { breakdown: { customer_types: [{ price: 0 }, { price: 2500 }, { price: 4500 }] } } }] }));
};
let total = 0;
for (let i = 0; i < 3; i++) { const r = await offersTick(env, now, fake); total += r.checked; }
assert.equal(total, 61, "every offer checked once across runs of 40");
assert.ok(calls.every((c) => c.startsWith("https://fareharbor.com/api/embed/")));
const a = await db.prepare("SELECT * FROM offer_avail WHERE offer_id='fareharbor:empirestatecarriageride:725436'").first();
assert.equal(a.next_open, "2026-12-05"); assert.equal(a.open_days, 2); assert.equal(a.price_low, 225, "a reviewed price is kept");
db.exec("UPDATE offers SET tier='auto' WHERE id='fareharbor:austinboatadventures:694005'; UPDATE offer_avail SET due_at='1970-01-01T00:00:00Z' WHERE offer_id='fareharbor:austinboatadventures:694005'");
await offersTick(env, now, fake);
const au = await db.prepare("SELECT * FROM offer_avail WHERE offer_id='fareharbor:austinboatadventures:694005'").first();
assert.equal(au.price_low, 25); assert.equal(au.price_high, 45); assert.ok(au.priced_at, "auto offers take the seller's price");
assert.equal(a.due_at, "2026-12-04T22:00:00Z");
const bad = await db.prepare("SELECT * FROM offer_avail WHERE offer_id='fareharbor:brooklynunpluggedtours:128260'").first();
assert.equal(bad.fails, 1); assert.equal(bad.checked_at, null);
assert.ok(assets.m.has("ofr:c4:dr5r"), "the New York tile is built");
assert.equal((await offersTick(env, now, fake)).checked, 0, "nothing due straight after");

const get = async (q) => (await (await offersApi(new Request("https://www.rallytakesthetrain.com/__rtt/offers?" + q), env, null, now)).json()).offers;
const ny = await get("lat=40.7128&lng=-74.006");
assert.ok(ny.length >= 8 && ny.every((o) => o.km <= 48), "New York offers nearby");
assert.ok(!ny.some((o) => o.id.endsWith(":128260")), "a never-checked offer is not shown");
assert.ok(ny.every((o) => o.next === "2026-12-05" && o.book.startsWith("/__rtt/book/fareharbor%3A")));
assert.equal((await get("lat=40.7128&lng=-74.006&from=2026-12-06&to=2026-12-11")).length, 0, "nothing open that week");
assert.ok((await get("lat=40.7128&lng=-74.006&from=2026-12-12&to=2026-12-13")).length > 0, "open the next weekend");
assert.ok((await get("lat=40.7128&lng=-74.006&k=show")).every((o) => /\bshow\b/.test(o.kinds)), "kind filter");
assert.equal((await get("lat=51.5&lng=-0.12")).length, 0, "London has none");
assert.equal((await get("path=" + encodeURIComponent("/texas-events/austin/best-christmas-activities"))).length, 1, "by guide");
assert.equal((await offersApi(new Request("https://x.test/__rtt/offers?lat=1"), env, null, now)).status, 400);

const r = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?from=/christmas-events-for-kids"), env, null, now);
assert.equal(r.status, 302);
assert.ok(r.headers.get("location").startsWith("https://fareharbor.com/embeds/book/empirestatecarriageride/items/725436/?asn=fhdn&asn-ref=rallytakesthetrain-usd"));
await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?from=/christmas-events-for-kids"), env, null, now);
assert.equal((await db.prepare("SELECT n FROM offer_clicks WHERE offer_id='fareharbor:empirestatecarriageride:725436'").first()).n, 2, "clicks counted per day and page");
assert.equal((await db.prepare("SELECT page FROM offer_clicks WHERE offer_id='fareharbor:empirestatecarriageride:725436'").first()).page, "/christmas-events-for-kids:bot", "a request with no browser headers is kept apart as a bot");
assert.equal((await bookRedirect(new Request("https://x.test/__rtt/book/javascript:alert(1)"), env, null, now)).status, 404);

const h = await (await offersHealth(env, now)).json();
assert.equal(h.offers.find((x) => x.status === "live").n, 61);
assert.ok(h.runs.length === 3 && h.top_clicks_7d[0].n === 2 && h.stale === 1);

// without the database everything stays quiet
assert.equal(await offersTick({}, now, fake), null);
assert.deepEqual((await (await offersApi(new Request("https://x.test/__rtt/offers?lat=1&lng=2"), {}, null, now)).json()).offers, []);
// the Dec 4 sweep loads cleanly on top of the seed, every row on a fact-checked guide, no long dashes
{
  const db2 = d1();
  db2.exec(readFileSync(new URL("../offers/schema.sql", import.meta.url), "utf8"));
  db2.exec(readFileSync(new URL("../../tools/offers/seed.sql", import.meta.url), "utf8"));
  db2.exec(readFileSync(new URL("../../tools/offers/sweep-2026-12-04.sql", import.meta.url), "utf8"));
  const n = (await db2.prepare("SELECT COUNT(*) n FROM offers WHERE status='live' AND tier='reviewed'").first()).n;
  assert.equal(n, 61 + 214);
  const { EXT_PAGES } = await import("../src/index.js");
  const paths = (await db2.prepare("SELECT DISTINCT city_path p FROM offers").all()).results.map((r) => r.p);
  assert.ok(paths.every((p) => EXT_PAGES.has(p)), "every offer sits on a fact-checked guide");
  const bad = (await db2.prepare("SELECT name FROM offers").all()).results.filter((r) => /[\u2013\u2014!]/.test(r.name));
  assert.deepEqual(bad, []);
}
console.log("ok offers");

// a time slot opens straight on its booking form; anything that is not a number is ignored
const rs = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?from=wk_time&a=1982753014"), env, null, now);
assert.ok(rs.headers.get("location").startsWith("https://fareharbor.com/embeds/book/empirestatecarriageride/items/725436/availability/1982753014/book/?asn=fhdn&asn-ref=rallytakesthetrain-usd"));
const rx = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?a=../x"), env, null, now);
assert.ok(rx.headers.get("location").startsWith("https://fareharbor.com/embeds/book/empirestatecarriageride/items/725436/?asn="));
// Dec 7 2026: the booking sheet's GA4 linking reaches FareHarbor (only well-formed values), and crawlers are kept apart
{ const g = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?from=wk_card&g4=yes&back=https%3A%2F%2Fwww.rallytakesthetrain.com%2Fnew-york-events%2Fnew-york-city%2Fbest-christmas-activities%2Fthis-weekend&ga4t=G-XZGK9M350Q%2C1234567890.1733600000__1733600000%3B", { headers: { "user-agent": "Mozilla/5.0 Chrome/131 Safari/537.36", "sec-fetch-dest": "iframe" } }), env, null, now);
  const L = new URL(g.headers.get("location"));
  assert.equal(L.searchParams.get("g4"), "yes"); assert.equal(L.searchParams.get("ga4t"), "G-XZGK9M350Q,1234567890.1733600000__1733600000;");
  assert.ok(L.searchParams.get("back").endsWith("/this-weekend") && L.searchParams.get("asn") === "fhdn", "back and the referral tags");
  const bad = await bookRedirect(new Request("https://www.rallytakesthetrain.com/__rtt/book/fareharbor%3Aempirestatecarriageride%3A725436?back=https%3A%2F%2Fevil.example%2F&ga4t=x"), env, null, now);
  const B = new URL(bad.headers.get("location")); assert.ok(!B.searchParams.has("back") && !B.searchParams.has("ga4t"), "nothing else passes");
  const { isBot } = await import("../src/offers.js");
  const R = (ua, h = {}) => new Request("https://x/", { headers: { "user-agent": ua, ...h } });
  assert.ok(isBot(R("Mozilla/5.0 (compatible; Googlebot/2.1)")) && isBot(R("Mozilla/5.0 Chrome/131")) && !isBot(R("Mozilla/5.0 Chrome/131", { "sec-fetch-dest": "document" })) && !isBot(R("Mozilla/5.0 (iPhone) Version/15 Safari/604")));
  console.log("ok   booking sheet GA4 linking and crawler clicks"); }
