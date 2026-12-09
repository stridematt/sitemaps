// Merge redirects that wait for their guide (docs/state-autopilot.md section 0).
// Run: node test/guardmerge.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
M.guardMerge("zz", { "/zz-events/east/best-christmas-activities": ["alpha", "beta"] }, "zedland", "/zz-events/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/alpha-zz"], "/zz-events/east/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/beta-zz/this-weekend"], "/zz-events/east/best-christmas-activities/this-weekend");
assert.equal(M.RTT_GUARDED["/christmas-events/zedland"], "/zz-events/best-christmas-activities");
let live = false, calls = 0; const seen = [];
const fetcher = async (u, init) => { calls++; seen.push([u, init && init.headers && init.headers["user-agent"]]); return { status: live ? 200 : 404 }; };
const link = '<a href="/christmas-events/alpha-zz">Alpha</a>';
// guide not published yet: no redirect, links untouched
assert.equal(await M.guardedRedirect("/christmas-events/alpha-zz", 1000, fetcher), null);
assert.equal(M.redirectLinks(link), link);
// cached for 5 minutes
live = true;
assert.equal(await M.guardedRedirect("/christmas-events/alpha-zz", 2000, fetcher), null);
assert.equal(calls, 2); // both origins asked once, then cached
assert.ok(seen[0][0].startsWith("https://rally-takes-the-train-site.squarespace.com/zz-events/") && /^rtt-guard\//.test(seen[0][1]));
assert.ok(seen[1][0].startsWith("https://www.rallytakesthetrain.com/zz-events/"));
// after 5 minutes it sees the guide, redirects and rewrites links (the weekend page too)
assert.equal(await M.guardedRedirect("/christmas-events/alpha-zz", 1000 + 5 * 60 * 1000 + 1, fetcher), "/zz-events/east/best-christmas-activities");
assert.equal(await M.guardedRedirect("/christmas-events/beta-zz/this-weekend", 1000 + 5 * 60 * 1000 + 2, fetcher), "/zz-events/east/best-christmas-activities/this-weekend");
assert.equal(M.redirectLinks(link), '<a href="/zz-events/east/best-christmas-activities">Alpha</a>');
// the state guide is checked on its own, by the sweep
await M.refreshGuards(10 * 60 * 1000, fetcher);
assert.ok(M.redirectLinks('<a href="/christmas-events/zedland">x</a>').includes('/zz-events/best-christmas-activities"'));
// a fetch that throws keeps the last answer
const boom = async () => { throw new Error("x"); };
assert.equal(await M.guideLive("/zz-events/east/best-christmas-activities", 30 * 60 * 1000, boom), true);
// exact paths only
assert.equal(M.redirectLinks('<a href="/christmas-events/alpha-zz-lights-zz">x</a>'), '<a href="/christmas-events/alpha-zz-lights-zz">x</a>');
assert.equal(await M.guardedRedirect("/christmas-events/gamma-zz", 1, fetcher), null);
console.log("ok   guarded merge redirects wait for their guide");
