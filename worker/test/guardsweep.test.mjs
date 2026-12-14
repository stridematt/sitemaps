// The guide liveness sweep must end well inside the 30 s Cloudflare allows for work after a response (Dec 14 2026:
// 220 guides asked one after another took about 65 s, so every sweep was cancelled at 30 s with its request's other work).
// Run: node test/guardsweep.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const guides = [...new Set(Object.values(M.RTT_GUARDED).map((t) => t.replace(/\/this-weekend$/, "")))];
assert.ok(guides.length >= 200, `expected the real guarded guide list, got ${guides.length}`);

// a fake clock: each check takes 300 ms (measured from Squarespace), at most 6 run at once
let clockNow = 0, open = 0, most = 0, calls = 0;
const clock = () => clockNow;
const fetcher = async () => { calls++; open++; most = Math.max(most, open); await new Promise((r) => setTimeout(r, 1)); clockNow += 300 / 6; open--; return { status: 200 }; };
const store = new Map();
const cache = { match: async (k) => store.has(k) ? new Response(store.get(k)) : undefined, put: async (k, r) => { store.set(k, await r.text()); } };

M.GUARD_LIVE.clear();
const T = 1e12;
const n = await M.refreshGuards(T, fetcher, { cache, clock });
assert.equal(n, guides.length, "every guide checked on the first sweep");
assert.equal(calls, guides.length, "one request per live guide (the first origin answers 200)");
assert.ok(most <= 6, `at most 6 at a time, saw ${most}`);
assert.ok(clockNow <= 20000, `sweep took ${clockNow} ms of fake time, must stay under 20 s`);
for (const g of guides) assert.equal(M.GUARD_LIVE.get(g).ok, true);
console.log(`ok   first sweep: ${n} guides in ${Math.round(clockNow / 1000)} s (was ${Math.round(guides.length * 0.3)} s one after another)`);

// 5 minutes later: live guides are believed for an hour, nothing is asked
calls = 0;
assert.equal(await M.refreshGuards(T + 5 * 60 * 1000 + 1, fetcher, { cache, clock }), 0);
assert.equal(calls, 0, "no requests for guides already known to be live");
// after an hour they are asked again
assert.equal(await M.refreshGuards(T + 61 * 60 * 1000, fetcher, { cache, clock }), guides.length);
console.log("ok   live guides are rechecked hourly, not every 5 minutes");

// a guide that is not live yet is still asked again after 5 minutes (it is picked up as soon as it goes live)
const g0 = guides[0];
M.GUARD_LIVE.set(g0, { ok: false, at: T });
calls = 0;
assert.equal(await M.guideLive(g0, T + 4 * 60 * 1000, fetcher), false);
assert.equal(calls, 0);
assert.equal(await M.guideLive(g0, T + 5 * 60 * 1000 + 1, fetcher), true);
assert.equal(calls, 1);
console.log("ok   a guide that is not live yet is checked every 5 minutes");

// a deadline: with very slow checks the sweep stops starting new ones after 20 s
M.GUARD_LIVE.clear(); clockNow = 0; calls = 0;
const slow = async () => { calls++; await new Promise((r) => setTimeout(r, 1)); clockNow += 1000; return { status: 200 }; };
const n2 = await M.refreshGuards(T * 2, slow, { cache: null, clock });
assert.ok(n2 < guides.length && clockNow <= 26000, `stopped at ${n2} checks, ${clockNow} ms`);
console.log(`ok   slow origin: sweep stopped after ${n2} checks at ${clockNow / 1000} s (the rest next time)`);

// a new copy of the Worker starts from this data center's saved answers and asks nothing
M.GUARD_LIVE.clear(); calls = 0;
const snap = {}; for (const g of guides) snap[g] = { ok: true, at: T * 3 };
store.set("https://rtt-guard.internal/live?v=1", JSON.stringify(snap));
assert.equal(await M.refreshGuards(T * 3 + 60 * 1000, fetcher, { cache, clock }), 0);
assert.equal(calls, 0);
assert.equal(M.GUARD_LIVE.get(guides[5]).ok, true);
console.log("ok   a new copy of the Worker reads the saved answers instead of asking again");
