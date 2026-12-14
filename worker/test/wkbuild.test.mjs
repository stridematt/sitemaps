// Weekend page build speed (Dec 14 2026: Matt saw /alabama-events/mobile-gulf-coast/best-christmas-activities/this-weekend
// slow in Workers Logs; Florida's weekend page took 17 to 24 s to build). Run: node test/wkbuild.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { M, cityPage, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

await loadAllMoves(); freezeClock();
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const LIVE = readFileSync(new URL("../../tools/truth/live.json", import.meta.url), "utf8");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clock = () => performance.now();
function memCache() {
  const m = new Map();
  return { m, match: async (k) => { k = typeof k === "string" ? k : k.url; const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { k = typeof k === "string" ? k : k.url; m.set(k, new Response(await r.arrayBuffer(), r)); } };
}
function memKv() { const m = new Map(); return { m, get: async (k, o) => { const v = m.get(k); return v == null ? null : (o && (o.type === "json" || o === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, String(v)); } }; }
const ctxOf = () => { const jobs = []; return { jobs, waitUntil: (p) => jobs.push(Promise.resolve(p).catch(() => { })), passThroughOnException() { } }; };
const settle = (p, ms = 150) => Promise.race([p.then(() => "done"), new Promise((r) => setTimeout(() => r("waiting"), ms))]);
const isLive = (u) => /tools\/truth\/live\.json$/.test(u);
const urlOf = (input) => (input instanceof Request ? input.url : String(input));

await t("FareHarbor: the price is asked for together with the times, and the card is the same", async () => {
  const log = [];
  globalThis.fetch = async (input) => {
    const u = urlOf(input), kind = /availabilities-at-date/.test(u) ? "avail" : /price-preview/.test(u) ? "price" : "other";
    log.push([kind, "start", clock()]); await sleep(200); log.push([kind, "end", clock()]);
    if (kind === "avail") return Response.json({ availabilities: [{ id: 555, item_id: 123, status: "bookable", start_at: "2026-12-12T10:00:00-0600", remaining_capacity: 4 }] });
    if (kind === "price") return Response.json({ items: [{ price: { breakdown: { customer_types: [{ singular: "Adult", price: 2000 }, { singular: "Child", price: 1000 }] } } }], details: { currency: "USD", prices_include_booking_fees: false } });
    return new Response("no", { status: 404 });
  };
  const x = { id: "fareharbor:co:123", days: ["2026-12-12", "2026-12-13"], bs: "person" }, g = { id: "fareharbor:grp:123", days: ["2026-12-12"], bs: "group" };
  const t0 = clock(); await M.fhSlots([x, g], ["2026-12-12", "2026-12-13"]); const ms = clock() - t0;
  assert.deepEqual(x.slots, [{ d: "2026-12-12", st: "10:00", id: "555", left: 4 }, { d: "2026-12-13", st: "10:00", id: "555", left: 4 }]);
  assert.deepEqual(x.fam, { usd: 60, fees: true });
  assert.equal(g.fam, undefined, "no family price for a per-group price");
  assert.equal(log.filter((l) => l[0] === "price" && l[1] === "start").length, 1, "one price lookup, none for the group offer");
  const priceStart = log.find((l) => l[0] === "price" && l[1] === "start")[2], availEnd = Math.min(...log.filter((l) => l[0] === "avail" && l[1] === "end").map((l) => l[2]));
  assert.ok(priceStart < availEnd, "the price lookup starts before the times have come back");
  assert.ok(ms < 380, "about one lookup long, not two: " + ms.toFixed(0) + " ms");
});

const BASE = "/christmas-events/chicago-il", C = M.wkCities().cities[BASE], PATH = C.guide + "/this-weekend";
const EV = [
  ["c-a", "christkindlmarket-chicago-il", "Christkindlmarket Chicago", [["2026-11-20", "11:00", "21:00", "2026-12-24"]], true, "Friday, November 20 to Thursday, December 24, 2026", "2026-11-20T11:00:00-06:00", "2026-12-24T21:00:00-06:00", "60602", "Chicago", "IL"],
  ["c-c", "nutcracker-chicago-il", "The Nutcracker at the Auditorium", [["2026-12-12", "14:00", "16:00"], ["2026-12-13", "14:00", "16:00"]], false, "Saturday, December 12 and Sunday, December 13, 2026", "2026-12-12T14:00:00-06:00", "2026-12-12T16:00:00-06:00", "60605", "Chicago", "IL"],
  ["c-d", "santa-at-900-chicago-il", "Santa at 900", [["2026-12-12", "10:00", "13:00"]], true, "Saturday, December 12, 2026, 10:00 am to 1:00 pm", "2026-12-12T10:00:00-06:00", "2026-12-12T13:00:00-06:00", "60611", "Chicago", "IL"]];
const GUIDE = cityPage(BASE, EV).replace("</head>", '<meta property="og:latitude" content="41.8781"><meta property="og:longitude" content="-87.6298"></head>');
const WX = { properties: { timeseries: [{ time: "2026-12-12T18:00:00Z", data: { instant: { details: { air_temperature: 1 } }, next_6_hours: { summary: { symbol_code: "cloudy" }, details: { precipitation_amount: 0 } } } }] } };

// a world where Squarespace takes ORIGIN ms and each D1 query D1 ms; returns the times things started and finished
function world({ origin = 600, d1 = 800 } = {}) {
  const T = {}, mark = (k) => { if (T[k] == null) T[k] = clock(); };
  globalThis.caches = { default: memCache() };
  globalThis.fetch = async (input) => {
    const u = urlOf(input);
    if (isLive(u)) return new Response(LIVE);
    if (/^https:\/\/www\.rallytakesthetrain\.com\//.test(u) || /squarespace\.com/.test(u)) { mark("origin start"); await sleep(origin); mark("origin end"); return new Response(GUIDE, { headers: { "content-type": "text/html; charset=utf-8" } }); }
    if (/api\.met\.no/.test(u)) { mark("forecast start"); return Response.json(WX); }
    return new Response("[]", { status: 404 });
  };
  const db = { prepare: () => { const s = { bind() { return s; }, all: async () => { mark("d1 start"); await sleep(d1); mark("d1 end"); return { results: [] }; } }; return s; } };
  return { T, env: { OFFERS_DB: db, RTT_ASSETS: memKv() } };
}

await t("a weekend build asks for its data while the guide is still coming, and the forecast while the data is", async () => {
  const { T, env } = world(), ctx = ctxOf(), req = new Request("https://www.rallytakesthetrain.com" + PATH, { headers: { accept: "text/html" } });
  const last = `https://rtt-heal.internal/wk-last${PATH}?d=${M.refToday()}`;
  const t0 = clock(), r = await M.buildWeekend(BASE, PATH, req, ctx, env, `https://rtt-heal.internal${PATH}?t=1&b=test`, last), ms = clock() - t0;
  await Promise.all(ctx.jobs);
  assert.ok(r && typeof r.page === "string" && r.page.includes('class="rtt-wk__h1"'), "the weekend page is built");
  assert.ok(T["d1 start"] < T["origin end"], "the weekend data starts before Squarespace has answered");
  assert.ok(T["forecast start"] < T["d1 end"], "the forecast is fetched while the weekend data is still coming in");
  assert.ok(ms < 600 + 800, `the waits overlap: ${ms.toFixed(0)} ms, one after the other is at least 1400`);
  assert.ok(r.wx, "built with its weather");
  assert.equal(env.RTT_ASSETS.m.get(M.wkLastKv(PATH)), r.page, "the page with its weather is the last good copy every data center can take");
});

await t("the weekend data's day is guessed from the city's longitude, and asked for once when the guess is right", async () => {
  const { env } = world({ origin: 50, d1: 20 }); let days = [];
  env.OFFERS_DB = { prepare: (sql) => { const s = { bind(...b) { if (/plan_counts/.test(sql)) days.push(clock()); return s; }, all: async () => ({ results: [] }) }; return s; } };
  const ctx = ctxOf(), req = new Request("https://www.rallytakesthetrain.com" + PATH);
  // the guess comes from the city's longitude (Chicago, six hours behind UTC) until a build has read the guide's offset
  assert.equal(M.wkDayGuess(BASE, Date.parse("2026-12-14T05:30:00Z")), "2026-12-13");
  assert.equal(M.wkDayGuess(BASE, Date.parse("2026-12-14T06:30:00Z")), "2026-12-14");
  assert.equal(M.wkDayGuess("/christmas-events/no-such-place-xx", Date.parse("2026-12-14T06:30:00Z")), M.refToday(Date.parse("2026-12-14T06:30:00Z")));
  await M.buildWeekend(BASE, PATH, req, ctx, env, `https://rtt-heal.internal${PATH}?t=2&b=test`, null); await Promise.all(ctx.jobs);
  assert.equal(days.length, 1, "the guess was right: one set of queries");
});

await t("a state weekend page takes today's last cards of a pool guide at once and heals it again after the page", async () => {
  globalThis.caches = { default: memCache() };
  let reads = 0; const hang = [];
  globalThis.fetch = (input) => { const u = urlOf(input); if (isLive(u)) return Promise.resolve(new Response(LIVE)); reads++; return new Promise((res) => hang.push(res)); };
  const POOL = ["/christmas-events/phoenix-az", "/christmas-events/tucson-az"], day = M.refToday(), env = {};
  for (const b of POOL) await caches.default.put(M.wkPoolLastKey(b, day), new Response(`<section id="${b}">cards</section>`));
  const req = new Request("https://www.rallytakesthetrain.com/arizona-events/best-christmas-activities/this-weekend");
  const ctx = ctxOf(), p = M.wkPoolOthers(POOL, req, ctx, env, { stale: true });
  assert.equal(await settle(p), "done", "no wait for the pool guides");
  assert.deepEqual(await p, POOL.map((b) => `<section id="${b}">cards</section>`));
  assert.equal(ctx.jobs.length, 1, "one refresh after the page, for both guides");
  await sleep(20); assert.equal(reads, 1, "the refresh heals one guide at a time");
  const ctx2 = ctxOf(); await M.wkPoolOthers(POOL, req, ctx2, env, { stale: true });
  assert.equal(ctx2.jobs.length, 0, "a guide already being refreshed is not refreshed twice");
  // the state guides' counts (no stale) still wait for a guide they have no ten minute copy of, as before
  assert.equal(await settle(M.wkPoolOthers(POOL, req, ctxOf(), env)), "waiting");
  // a guide with no cards today is healed while the reader waits, as before
  globalThis.caches = { default: memCache() };
  assert.equal(await settle(M.wkPoolOthers(["/christmas-events/mesa-az"], req, ctxOf(), env, { stale: true })), "waiting");
  for (const r of hang) r(new Response("down", { status: 503 }));
});

await t("a data center with no copy of its own serves today's last good copy from KV and builds behind it", async () => {
  globalThis.caches = { default: memCache() };
  const hang = []; globalThis.fetch = (input) => { const u = urlOf(input); if (isLive(u)) return Promise.resolve(new Response(LIVE)); return new Promise((res) => hang.push(res)); };
  const kv = memKv(), ctx = ctxOf(), P2 = "/test-events/kv-copy/best-christmas-activities/this-weekend";
  kv.m.set(M.wkLastKv(P2), "<html>the last good page</html>");
  const r = M.serveWeekend(BASE, P2, new Request("https://www.rallytakesthetrain.com" + P2), ctx, { RTT_ASSETS: kv });
  assert.equal(await settle(r), "done", "served at once");
  const res = await r; assert.equal(res.headers.get("x-rtt-wk"), "stale"); assert.equal(await res.text(), "<html>the last good page</html>");
  await sleep(10);
  const e = await caches.default.match(`https://rtt-heal.internal/wk-last${P2}?d=${M.refToday()}`);
  assert.ok(e && (await e.text()).includes("the last good page"), "kept in this data center too");
  assert.ok(ctx.jobs.length >= 1, "the new copy is built after the response");
  assert.match(M.wkLastKv(P2, "2026-12-14"), /^wk-last:2026-12-14:\/test-events\//, "one copy per day");
  for (const x of hang) x(new Response("down", { status: 503 }));
});

console.log(n + " passed");
process.exit(0);
