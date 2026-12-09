// Oregon town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 9 2026; docs/oregon-regions.md).
// Run: node test/orredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/salem-or", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/salem-or", 10 * 60 * 1000, live), "/oregon-events/salem/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "salem-or": "salem/", "albany-or": "salem/", "beaverton-or": "beaverton-hillsboro/", "hillsboro-or": "beaverton-hillsboro/", "eugene-or": "eugene/",
  "cottage-grove-or": "eugene/", "gresham-or": "portland/", "lake-oswego-or": "portland/", "coos-bay-or": "", "bend-or": "", "oregon": "" };
for (const [t, g] of Object.entries(want)) {
  const to = `/oregon-events/${g}best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// an event page whose slug ends in a town's name is not a town page
assert.ok(M.redirectLinks(`<a href="/christmas-events/silverton-christmas-market-or">x</a>`).includes("silverton-christmas-market-or"));
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Oregon", "/christmas-events/oregon"], ["Keizer", "/christmas-events/keizer-or"]])));
assert.ok(h.includes(">Salem and the Mid-Valley</a>"), h);
console.log("ok   Oregon redirects wait for the guides and breadcrumbs name them");
