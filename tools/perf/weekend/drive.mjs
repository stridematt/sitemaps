// Times a weekend page build step by step (Dec 14 2026, docs/weekend-page-playbook.md "Building faster").
//   bash tools/perf/weekend/mk.sh worker/src new          instrumented copy of the Worker in $WK_PROF/new
//   node tools/perf/weekend/drive.mjs new /alabama-events/mobile-gulf-coast/best-christmas-activities[,<guide>...] [runs]
// Run 1 is cold (empty caches), later runs warm, or "after a deploy" with SCEN=deploy (heal and ten minute pool copies
// gone, day copies kept). Guides come from Squarespace (saved in $WK_PROF/data); D1 is mocked (offers from
// $WK_PROF/data/offers.json, a SELECT of offers JOIN offer_avail); ORIGIN_MS and D1MS add latency. To compare two builds
// byte for byte: FREEZE=<ms since 1970> REPLAY=<dir> (outside answers recorded once, then replayed), outputs in $WK_PROF/out.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
const [name, paths, runsArg] = process.argv.slice(2);
const ROOT = process.env.WK_PROF || "/home/claude/wkprof", DATA = ROOT + "/data", runs = +(runsArg || 2);
const NET = new Map(); let ORIGIN = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const req = input instanceof Request ? input : new Request(String(input), init);
  const u = new URL(req.url);
  if (u.hostname === "www.rallytakesthetrain.com" || u.hostname.endsWith("squarespace.com")) {
    const f = `${DATA}/${u.pathname.replace(/^\//, "").replace(/\/$/, "").replace(/\//g, "_") || "home"}.html`;
    ORIGIN++;
    if (!existsSync(f)) {
      const r = await realFetch("https://rally-takes-the-train-site.squarespace.com" + u.pathname, { headers: { "user-agent": "Mozilla/5.0 rtt-worker-tests" } });
      if (!r.ok) return new Response("nf", { status: r.status });
      writeFileSync(f, await r.text());
    }
    if (ORIGIN_MS) await sleep(ORIGIN_MS);
    return new Response(readFileSync(f, "utf8"), { headers: { "content-type": "text/html; charset=utf-8" } });
  }
  const RP = process.env.REPLAY;
  if (RP) { const { createHash } = await import("node:crypto"); const f = RP + "/" + createHash("sha1").update(req.url).digest("hex") + ".json";
    if (existsSync(f)) { const j = JSON.parse(readFileSync(f, "utf8")); return new Response(j.b, { status: j.s, headers: j.h }); }
    try { const r = await realFetch(input, init); const b = await r.text(); mkdirSync(RP, { recursive: true }); writeFileSync(f, JSON.stringify({ u: req.url, s: r.status, h: Object.fromEntries(r.headers), b })); return new Response(b, { status: r.status, headers: r.headers }); } catch (e) { writeFileSync(f, JSON.stringify({ u: req.url, s: 599, h: {}, b: "" })); throw e; } }
  const t = performance.now();
  try { return await realFetch(input, init); } finally { const k = u.hostname; const v = NET.get(k) || [0, 0]; v[0]++; v[1] += performance.now() - t; NET.set(k, v); }
};
function memCache() { const m = new Map(); return { m, match: async (k) => { k = typeof k === "string" ? k : k.url; const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { k = typeof k === "string" ? k : k.url; m.set(k, new Response(await r.arrayBuffer(), r)); }, delete: async (k) => m.delete(k) }; }
function memKv() { const m = new Map(); return { m, get: async (k, o) => { const v = m.get(k); return v == null ? null : (o && (o.type === "json" || o === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, typeof v === "string" ? v : String(v)); }, list: async () => ({ keys: [] }) }; }
globalThis.caches = { default: memCache(), open: async () => memCache() };
if (process.env.FREEZE) { const T = +process.env.FREEZE, R = Date; globalThis.Date = class extends R { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } }; }
const M = await import(`${ROOT}/${name}/worker/src/index.js`);
{ const { cities } = M.wkCities(), rows = Object.values(cities).map((c) => ({ old: c.base, new: c.guide }));
  await M.loadMoves({ EVENTS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /SELECT path FROM/.test(sql) ? rows.map((r) => ({ path: r.old })) : /old, l.path new/.test(sql) ? rows : [] }) }) } }); }
const OFFERS = JSON.parse(readFileSync(DATA + "/offers.json", "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const D1MS = +(process.env.D1MS || 30), ORIGIN_MS = +(process.env.ORIGIN_MS || 0);
const stmt = (sql, b = []) => ({ bind(...x) { return stmt(sql, x); }, all: async () => { await sleep(D1MS);
    if (!/FROM offers/.test(sql)) return { results: [] };
    const [a, z, c, d] = b; let r = OFFERS.filter((o) => o.lat >= a && o.lat <= z && o.lng >= c && o.lng <= d);
    if (/LIKE '% train %'/.test(sql)) r = r.filter((o) => (" " + o.kinds + " ").includes(" train "));
    return { results: r.slice(0, /LIMIT 60/.test(sql) ? 60 : 120) }; }, first: async () => { await sleep(D1MS); return null; }, run: async () => ({}) });
const env = { RTT_ASSETS: memKv(), OFFERS_DB: { prepare: (sql) => stmt(sql) }, EVENTS_DB: { prepare: (sql) => stmt(sql), batch: async () => { throw new Error("no events db here"); } } };
const out = {};
for (const gp of paths.split(",")) {
  const { cities } = M.wkCities(); const C = Object.values(cities).find((c) => c.guide === gp); if (!C) { console.log("no city for", gp); continue; }
  const path = gp + "/this-weekend", req = new Request("https://www.rallytakesthetrain.com" + path, { headers: { "user-agent": "Mozilla/5.0", accept: "text/html" } });
  for (let r = 0; r < runs; r++) {
    if (r && process.env.SCEN === "deploy") { for (const k of [...globalThis.caches.default.m.keys()]) if (/rtt-heal\.internal/.test(k) && !/pool-cards-last|\/wx|\/geo\/|wk-last/.test(k)) globalThis.caches.default.m.delete(k); }
    globalThis.__WKT.length = 0; ORIGIN = 0; NET.clear();
    const jobs = [], ctx = { waitUntil: (p) => jobs.push(Promise.resolve(p).catch(() => { })), passThroughOnException() { } };
    const t = performance.now(), cpu0 = process.cpuUsage();
    const res = await M.buildWeekend(C.base, path, req, ctx, env, `https://rtt-heal.internal${path}?t=${Date.now()}-${r}`, `https://rtt-heal.internal/wk-last${path}?d=x`);
    const ms = performance.now() - t, cu = process.cpuUsage(cpu0), cpums = (cu.user + cu.system) / 1e3;
    await Promise.all(jobs);
    const page = res && res.page;
    console.log(`\n== ${path} run ${r + 1} (${r ? (process.env.SCEN === "deploy" ? "after a deploy" : "warm caches") : "cold"}): ${ms.toFixed(0)} ms wall, ${cpums.toFixed(0)} ms cpu, page ${page ? (page.length / 1e3).toFixed(0) + " KB" : res && res.status}, wx ${res && res.wx ? 1 : 0}, origin reads ${ORIGIN}`);
    const agg = new Map(); for (const [n, v] of globalThis.__WKT) { const k = n.replace(/ \/christmas-events\/\S+/, " (pool/base)"); const a = agg.get(k) || [0, 0]; a[0]++; a[1] += v; agg.set(k, a); }
    for (const [n, [c, v]] of agg) console.log(`  ${n.padEnd(34)} ${String(Math.round(v)).padStart(6)} ms${c > 1 ? "  x" + c : ""}`);
    for (const [h, [c, v]] of NET) console.log(`  net ${h.padEnd(30)} ${String(Math.round(v)).padStart(6)} ms  x${c}`);
    if (page) { mkdirSync(`${ROOT}/out/${name}`, { recursive: true }); writeFileSync(`${ROOT}/out/${name}/${gp.replace(/\//g, "_")}.r${r + 1}.html`, page); }
  }
}
process.exit(0);
