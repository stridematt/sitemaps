// A state guide's "this weekend" box points at its own weekend page, never at a region guide in the same state
// (Dec 10 2026: the Missouri state guide said "More on this weekend in Lee's Summit"). Run: node test/wkstatebox.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
// every moved city from its settings file, as the D1 pages table would give it (as wkmove.test.mjs)
const MV = Object.values(M.wkCities().cities).map((c) => ({ old: c.base, new: c.guide }));
const env = { EVENTS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /SELECT path FROM/.test(sql) ? MV.map((r) => ({ path: r.old })) : /old, l.path new/.test(sql) ? MV : [] }) }) } };
await M.loadMoves(env);
const { WK_CITIES } = await import("../src/wk-cities/index.js");
const page = (path) => `<html><head><link rel="canonical" href="https://www.rallytakesthetrain.com${path}"></head><body><div class="blog-item-title"><h1>x</h1></div><p>body</p></body></html>`;
let n = 0;
for (const C of WK_CITIES.filter((c) => c.pool && c.state && /^\/[a-z-]+-events\/best-christmas-activities$/.test(c.state))) {
  const out = M.wkInbound(page(C.state), C.state), m = out.match(/<a class="rtt-wkx" href="([^"]+)"/);
  if (!m) continue; n++;
  assert.equal(m[1], C.state + "/this-weekend", C.state + ": the box links the state's own weekend page");
}
assert.ok(n >= 3, "state guides checked: " + n);
console.log("ok   state guide weekend box: " + n + " states");
