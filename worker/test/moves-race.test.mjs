// Dec 8 2026: two requests to a new copy of the Worker both get the moved-pages map (loadMoves), not an empty one.
// Run: node test/moves-race.test.mjs
import assert from "node:assert/strict";
const { loadMoves } = await import("../src/index.js");
let calls = 0;
const slow = (rows) => ({ all: () => new Promise((r) => setTimeout(() => r({ results: rows }), 30)) });
const env = { EVENTS_DB: { prepare: (sql) => { calls++; return /status='gone' AND path IS NOT NULL$/.test(sql.trim()) ? slow([{ path: "/christmas-events/x-yy" }]) : slow([{ old: "/christmas-events/x-yy", new: "/z-events/x/best-christmas-activities" }]); } } };
const [a, b] = await Promise.all([loadMoves(env), loadMoves(env)]);
assert.equal(a.to.get("/christmas-events/x-yy"), "/z-events/x/best-christmas-activities", "first request gets the map");
assert.equal(b.to.get("/christmas-events/x-yy"), "/z-events/x/best-christmas-activities", "a request during the first load waits for it");
assert.equal(calls, 2, "one load for both requests");
// a failed first load is retried on the next request
console.log("ok   moved-pages map ready for concurrent first requests");
