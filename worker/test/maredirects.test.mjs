// Massachusetts town pages wait for their guide, then point at it, and event breadcrumbs name the guide.
// Run: node test/maredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const SITE = "https://www.rallytakesthetrain.com";
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/salem-ma", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/salem-ma", 10 * 60 * 1000, live), "/massachusetts-events/north-shore/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "salem-ma": "north-shore", "lowell-ma": "merrimack-valley", "wellesley-ma": "metrowest", "quincy-ma": "south-shore", "attleboro-ma": "southeastern-massachusetts", "cambridge-ma": "boston", "worcester-ma": null, "springfield-ma": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/massachusetts-events/${g}/best-christmas-activities` : "/massachusetts-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.ok(M.redirectLinks('<a href="/christmas-events/massachusetts/this-weekend">x</a>').includes('/massachusetts-events/best-christmas-activities/this-weekend"'));
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Massachusetts", "/christmas-events/massachusetts"], ["Salem", "/christmas-events/salem-ma"]])));
assert.ok(h.includes('>Salem and the North Shore</a>') && h.includes('/massachusetts-events/best-christmas-activities">Massachusetts</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Massachusetts", "/christmas-events/massachusetts"], ["Worcester", "/christmas-events/worcester-ma"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Massachusetts redirects wait for the guides and breadcrumbs name them");
