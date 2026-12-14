// The state guides' whole-state recount runs after the page, as background builds (Dec 14 2026, Matt: "fix this type
// of page", /hawaii-events/best-christmas-activities). The build queue itself (visitors first, HEAL_BG, healFg) is
// tested in citybuild. Run: node test/staterecount.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// every request marked as a background build, by address
const marked = [];
M.HEAL_BG.add = function (x) { try { marked.push(new URL(x.url).pathname); } catch (e) { } return WeakSet.prototype.add.call(this, x); };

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

function memCache() { const m = new Map(); return { m, match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } }; }
function memKv() { const m = new Map(); return { m, get: async (k, o) => { const v = m.get(k); return v == null ? null : (o && (o.type === "json" || o === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, v); } }; }
const POOL = ["/christmas-events/phoenix-az", "/christmas-events/tucson-az"];
// the repo's own data files answer; every page read fails (the test looks at which reads were asked for, and how)
const DATA = { "live.json": "../../tools/truth/live.json", "clusters.json": "../../tools/clusters.json" };
const dataFetch = (count) => async (u) => { const url = String(u && u.url || u); for (const [k, f] of Object.entries(DATA)) if (url.endsWith("/" + k)) return new Response(readFileSync(new URL(f, import.meta.url), "utf8"));
  count(url); return new Response("down", { status: 503 }); };

await t("a stale count: the page gets it at once, the pool is read only after the response, as background builds", async () => {
  let reads = 0; const realFetch = globalThis.fetch;
  globalThis.fetch = dataFetch((u) => { if (/phoenix|tucson/.test(u)) reads++; });
  globalThis.caches = { default: memCache() };
  try {
    const kv = memKv(), P = "/t-recount-events/best-christmas-activities", day = M.refToday();
    kv.m.set(M.wkPoolKvKey(P), JSON.stringify({ day, n: 250, fr: 30, at: Date.now() - 30 * 60e3 }));
    const ctx = { jobs: [], waitUntil(p) { this.jobs.push(Promise.resolve(p).catch(() => { })); } };
    const req = new Request("https://www.rallytakesthetrain.com" + P);
    M.afterPageOpen(ctx); marked.length = 0;
    await M.wkPoolCountsLoad(P, "<html></html>", POOL, req, ctx, { RTT_ASSETS: kv });
    assert.equal(M.WK_POOL_N.get(P).n, 250, "the stale count is used for the page");
    await sleep(20);
    assert.equal(reads, 0, "no pool guide read while the page is still being made");
    M.afterPageRun(ctx);
    for (let i = 0; i < 100 && marked.length < POOL.length; i++) await sleep(10);
    assert.ok(reads > 0, "the recount read the pool guides after the response");
    for (const b of POOL) assert.ok(marked.includes(b), "read as a background build: " + b + " " + JSON.stringify(marked));
    let k = 0; while (ctx.jobs.length > k) { k = ctx.jobs.length; await Promise.all(ctx.jobs); }
  } finally { globalThis.fetch = realFetch; }
});

await t("with no count at all the reader still waits, and those reads are visitors' builds", async () => {
  const realFetch = globalThis.fetch; globalThis.fetch = dataFetch(() => { });
  globalThis.caches = { default: memCache() };
  try {
    const kv = memKv(), P = "/t-nocount-events/best-christmas-activities", ctx = { waitUntil() { } };
    marked.length = 0;
    await M.wkPoolCountsLoad(P, "<html></html>", POOL, new Request("https://www.rallytakesthetrain.com" + P), ctx, { RTT_ASSETS: kv });
    assert.deepEqual(marked.filter((p) => POOL.includes(p)), [], "not marked background");
  } finally { globalThis.fetch = realFetch; }
});

await t("the background mark is passed down: counts, pool reads, weekend rebuilds", () => {
  assert.match(src, /afterPage\(ctx, \(\) => \{ go\(\); return p; \}\);/);
  assert.match(src, /\.then\(\(\) => run\(true\)\)/);
  assert.match(src, /wkPoolHtml\(html, pool, request, ctx, env, undefined, bg \? \{ bg: true \} : undefined\)/);
  assert.match(src, /stale = opt && opt\.stale \? \[\] : null, bg = !!\(opt && opt\.bg\);/);
  assert.match(src, /wkPoolOne\(b, request, ctx, env, day, gen, stale, bg\)/);
  assert.match(src, /mdCityHtml\(b, request, ctx, env, undefined, bg\), cards = wkPoolCards/);
  assert.match(src, /if \(bg \|\| healBg\(request\)\) \{ try \{ HEAL_BG\.add\(rq\); \} catch \(e\) \{ \} \}/);
  assert.match(src, /const b = build\(true\); if \(b\.mine === request\) ctx\.waitUntil\(b\.catch\(\(e\) => console\.log\("weekend rebuild"/);
  assert.match(src, /await wkPoolOthers\(PC\.pool, request, ctx, env, \{ stale: true, bg \}\);/);
  assert.match(src, /let h = await mdCityHtml\(base, request, ctx, env, undefined, bg\);/);
});

console.log(`${n} passed`);
process.exit(0);
