// North Carolina town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 9 2026, state autopilot).
// Run: node test/ncredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/cary-nc", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/cary-nc", 10 * 60 * 1000, live), "/north-carolina-events/wake-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const G = (k) => k ? `/north-carolina-events/${k}/best-christmas-activities` : "/north-carolina-events/best-christmas-activities";
const want = { "cary-nc": "wake-county", "smithfield-nc": "wake-county", "concord-nc": "concord-lake-norman", "huntersville-nc": "concord-lake-norman",
  "gastonia-nc": "charlotte", "chapel-hill-nc": "durham", "high-point-nc": "greensboro", "clemmons-nc": "winston-salem", "asheville-nc": "", "wilmington-nc": "", "north-carolina": "" };
for (const [t, g] of Object.entries(want)) {
  const to = G(g);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// the city guides' own old addresses are not touched
for (const t of ["raleigh-nc", "charlotte-nc", "durham-nc"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t);
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["North Carolina", "/christmas-events/north-carolina"], ["Cary", "/christmas-events/cary-nc"]])));
assert.ok(h.includes(">Cary and Wake County</a>"), h);
console.log("ok   North Carolina redirects wait for the guides and breadcrumbs name them");
