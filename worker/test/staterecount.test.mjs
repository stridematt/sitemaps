// The state guides' whole-state recount runs after the page and behind visitors' builds (Dec 14 2026, Matt: "fix this
// type of page", /hawaii-events/best-christmas-activities). Run: node test/staterecount.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tick = () => new Promise((r) => setImmediate(r));

// a build that runs until it is let go, recording when it started
function gate(log, name) { let open; const p = new Promise((r) => { open = r; }); return { open, fn: async () => { log.push(name); await p; return name; } }; }

await t("background builds take at most one of the two slots", async () => {
  const log = [], g = [1, 2, 3].map((i) => gate(log, "bg" + i));
  const runs = g.map((x) => M.healSlot(x.fn, true, "k-bg" + Math.random()));
  await tick(); await tick();
  assert.deepEqual(log, ["bg1"], "one background build at a time");
  g[0].open(); await runs[0]; await tick(); await tick();
  assert.deepEqual(log, ["bg1", "bg2"]);
  g[1].open(); g[2].open(); await Promise.all(runs);
  assert.deepEqual(log, ["bg1", "bg2", "bg3"]);
});

await t("a visitor's build never waits behind background builds", async () => {
  const log = [], b1 = gate(log, "bg1"), b2 = gate(log, "bg2"), v = gate(log, "visitor");
  const r1 = M.healSlot(b1.fn, true, "k1"), r2 = M.healSlot(b2.fn, true, "k2");
  await tick();
  const rv = M.healSlot(v.fn, false, "kv");
  await tick(); await tick();
  assert.deepEqual(log, ["bg1", "visitor"], "the visitor takes the free slot while bg2 waits");
  v.open(); await rv; await tick(); await tick();
  assert.deepEqual(log, ["bg1", "visitor"], "bg2 still waits for the background slot");
  b1.open(); await r1; await tick(); await tick();
  assert.deepEqual(log, ["bg1", "visitor", "bg2"]);
  b2.open(); await r2;
});

await t("queued visitors go before queued background builds, and never more than two builds at once", async () => {
  const log = [], v1 = gate(log, "v1"), v2 = gate(log, "v2"), b = gate(log, "bg"), v3 = gate(log, "v3");
  const r = [M.healSlot(v1.fn, false, "a"), M.healSlot(v2.fn, false, "b")];
  await tick();
  r.push(M.healSlot(b.fn, true, "c")); await tick();
  r.push(M.healSlot(v3.fn, false, "d")); await tick();
  assert.deepEqual(log, ["v1", "v2"]);
  v1.open(); await r[0]; await tick(); await tick();
  assert.deepEqual(log, ["v1", "v2", "v3"], "the later visitor went ahead of the waiting background build");
  v2.open(); v3.open(); await Promise.all([r[1], r[3]]); await tick(); await tick();
  assert.deepEqual(log, ["v1", "v2", "v3", "bg"]);
  b.open(); await r[2];
  // the old rule still holds: 7 visitor builds, at most 2 at once
  let now = 0, peak = 0; const job = () => M.healSlot(async () => { now++; peak = Math.max(peak, now); await sleep(5); now--; return 1; });
  assert.deepEqual(await Promise.all(Array.from({ length: 7 }, job)), [1, 1, 1, 1, 1, 1, 1]); assert.equal(peak, 2);
  await assert.rejects(M.healSlot(async () => { throw new Error("x"); }, true, "e")); assert.equal(await job(), 1, "a failed background build gives its slot back");
});

await t("a visitor asking for a page queued as a background build moves it to the front", async () => {
  const log = [], v1 = gate(log, "v1"), b1 = gate(log, "bg1"), b2 = gate(log, "bg2");
  const r = [M.healSlot(v1.fn, false, "x1"), M.healSlot(b1.fn, true, "x2")]; await tick();
  r.push(M.healSlot(b2.fn, true, "page-k")); await tick(); await tick();
  assert.deepEqual(log, ["v1", "bg1"]);
  assert.equal(M.healPromote("page-k"), true, "found queued and moved to the front");
  await tick(); assert.deepEqual(log, ["v1", "bg1"], "no free slot yet, so it still waits");
  v1.open(); await r[0]; await tick(); await tick();
  assert.deepEqual(log, ["v1", "bg1", "bg2"], "promoted, it took the visitor slot bg1 could not use");
  b1.open(); b2.open(); await Promise.all(r);
  assert.equal(M.healPromote("nothing-queued"), false);
  assert.match(src, /if \(run\) \{ if \(!bg\) healPromote\(k\);/, "healed() promotes a queued background run a visitor joins");
});

await t("afterPage: inside a request the work starts only after the response, outside it starts at once", async () => {
  const ran = [], ctx = { jobs: [], waitUntil(p) { this.jobs.push(p); } };
  M.afterPageOpen(ctx);
  M.afterPage(ctx, async () => { ran.push("a"); });
  M.afterPageOpen(ctx);   // fetch() calling itself (moved event pages)
  M.afterPage(ctx, async () => { ran.push("b"); });
  M.afterPageRun(ctx); await sleep(5);
  assert.deepEqual(ran, [], "nothing yet: the outer request has not answered");
  M.afterPageRun(ctx); assert.deepEqual(ran, [], "not even in the same turn");
  await Promise.all(ctx.jobs); assert.deepEqual(ran, ["a", "b"], "in order, after the response");
  M.afterPage(ctx, async () => { ran.push("late"); }); await Promise.all(ctx.jobs);
  assert.deepEqual(ran, ["a", "b", "late"], "work added after the response starts at once");
  const ctx2 = { jobs: [], waitUntil(p) { this.jobs.push(p); } };
  M.afterPage(ctx2, async () => { ran.push("direct"); }); await Promise.all(ctx2.jobs);
  assert.ok(ran.includes("direct"), "a request fetch() did not open (a test, the cron): at once, as before");
  assert.match(src, /async fetch\(request, env, ctx\) \{\n[^\n]*\n    afterPageOpen\(ctx\);\n    try \{ return await index_default\.fetch0\(request, env, ctx\); \} finally \{ afterPageRun\(ctx\); \}/);
});

// the recount behind a stale count, inside a request
function memCache() { const m = new Map(); return { m, match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } }; }
function memKv() { const m = new Map(); return { m, get: async (k, o) => { const v = m.get(k); return v == null ? null : (o && (o.type === "json" || o === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, v); } }; }
await t("a stale count: the page gets it at once and the pool is read only after the response", async () => {
  let reads = 0; const realFetch = globalThis.fetch;
  globalThis.fetch = async () => { reads++; return new Response("down", { status: 503 }); };
  globalThis.caches = { default: memCache() };
  try {
    const kv = memKv(), P = "/t-recount-events/best-christmas-activities", day = M.refToday();
    kv.m.set(M.wkPoolKvKey(P), JSON.stringify({ day, n: 250, fr: 30, at: Date.now() - 30 * 60e3 }));
    const ctx = { jobs: [], waitUntil(p) { this.jobs.push(Promise.resolve(p).catch(() => { })); } };
    const req = new Request("https://www.rallytakesthetrain.com" + P);
    M.afterPageOpen(ctx);
    await M.wkPoolCountsLoad(P, "<html></html>", ["/christmas-events/phoenix-az", "/christmas-events/tucson-az"], req, ctx, { RTT_ASSETS: kv });
    assert.equal(M.WK_POOL_N.get(P).n, 250, "the stale count is used for the page");
    await sleep(20);
    assert.equal(reads, 0, "no pool guide read while the page is still being made");
    M.afterPageRun(ctx);
    for (let i = 0; i < 50 && !reads; i++) await sleep(10);
    assert.ok(reads > 0, "the recount ran after the response");
    let k = 0; while (ctx.jobs.length > k) { k = ctx.jobs.length; await Promise.all(ctx.jobs); }
  } finally { globalThis.fetch = realFetch; }
  assert.match(src, /const run = async \(bg\) => \{\n    const g = wkGuideCounts\(await wkPoolHtml\(html, pool, request, ctx, env, undefined, bg\)\);/);
  assert.match(src, /afterPage\(ctx, \(\) => \{ go\(\); return p; \}\);/);
  assert.match(src, /\.then\(\(\) => run\(true\)\)/, "the recount's builds are background builds");
  assert.match(src, /const p = run\(\)\.catch/, "with no count at all the reader still waits, at visitor priority");
});

await t("pool reads pass background down to the heal; a weekend page rebuilt behind its last copy does too", () => {
  assert.match(src, /async function mdCityHtml\(base, request, ctx, env, livePath, bg\)/);
  assert.match(src, /"city", live, ctx, env, bg\);\n  return h && h\.html \? h : null;/);
  assert.match(src, /wkPoolOne\(b, request, ctx, env, day, gen, bg\)/);
  assert.match(src, /mdCityHtml\(b, request, ctx, env, undefined, bg\), cards = wkPoolCards/);
  assert.match(src, /ctx\.waitUntil\(build\(true\)\.catch\(\(e\) => console\.log\("weekend rebuild"/);
  assert.match(src, /const others = await wkPoolOthers\(PC\.pool, request, ctx, env, bg\);/);
  assert.match(src, /if \(!inSlot\) return healSlot\(\(\) => healed0\(request, path, kind, live, ctx, env, true\), bg, runKey\);/);
});

await t("the guard sweep checks GUARD_PAR guides at a time, with the same results as one by one", async () => {
  assert.equal(M.GUARD_PAR, 6);
  const guides = [...new Set(Object.values(M.RTT_GUARDED).map((x) => x.replace(/\/this-weekend$/, "")))];
  assert.ok(guides.length > 50, "many guarded guides: " + guides.length);
  const okOf = (u) => !/\/(sanford|boston)\//.test(u) && u.charCodeAt(u.length - 30) % 3 !== 0;
  let inFlight = 0, peak = 0, calls = 0;
  const fetcher = async (u) => { calls++; inFlight++; peak = Math.max(peak, inFlight); await sleep(1); inFlight--; return new Response(null, { status: okOf(u) ? 200 : 404 }); };
  const now = Date.now() + 10 * 3600e3;   // later than any check this test file made
  M.GUARD_LIVE.clear();
  await M.refreshGuards(now, fetcher);
  assert.ok(peak <= 6 && peak >= 2, "at most 6 at once, more than one: " + peak);
  for (const g of guides) assert.equal(M.GUARD_LIVE.get(g).ok, okOf("https://rally-takes-the-train-site.squarespace.com" + g + "?format=json") || okOf("https://www.rallytakesthetrain.com" + g + "?format=json"), g);
  assert.ok(calls >= guides.length);
  // one by one, as before: the same answers
  const one = new Map(GUARD_SNAPSHOT());
  M.GUARD_LIVE.clear();
  for (const g of guides) await M.guideLive(g, now, fetcher);
  assert.deepEqual(new Map(GUARD_SNAPSHOT()), one);
  function GUARD_SNAPSHOT() { return [...M.GUARD_LIVE].map(([k, v]) => [k, v.ok]); }
});

console.log(`${n} passed`);
process.exit(0);
