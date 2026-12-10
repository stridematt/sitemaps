// Ohio town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026, state
// autopilot; docs/ohio-regions.md). Run: node test/ohredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/toledo-oh", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/toledo-oh", 10 * 60 * 1000, live), "/ohio-events/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "lakewood-oh": "cleveland", "parma-oh": "cleveland", "mentor-oh": "cleveland", "lorain-oh": "cleveland", "chagrin-falls-oh": "cleveland",
  "hudson-oh": "akron", "cuyahoga-falls-oh": "akron", "canton-oh": "akron", "medina-oh": "akron",
  "dublin-oh": "columbus", "new-albany-oh": "columbus", "delaware-oh": "columbus",
  "hamilton-oh": "cincinnati", "middletown-oh": "cincinnati", "lebanon-oh": "cincinnati",
  "toledo-oh": null, "dayton-oh": null, "findlay-oh": null, "marietta-oh": null, "youngstown-oh": null, "boardman-oh": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/ohio-events/${g}/best-christmas-activities` : "/ohio-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/ohio"], "/ohio-events/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/dayton-oh/this-weekend"], "/ohio-events/best-christmas-activities/this-weekend");
assert.equal(M.RTT_GUARDED["/christmas-events/hamilton-oh/this-weekend"], "/ohio-events/cincinnati/best-christmas-activities/this-weekend");
// other states' towns of the same name stay put
for (const p of ["/christmas-events/lebanon-tn", "/christmas-events/marietta-ga", "/christmas-events/dublin-ca", "/christmas-events/lancaster-pa", "/christmas-events/hamilton-on", "/christmas-events/canton-ga", "/christmas-events/fairfield-ct"]) {
  assert.ok(M.RTT_GUARDED[p] === undefined || !M.RTT_GUARDED[p].startsWith("/ohio-events/"), p + " stays out of Ohio");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Ohio", "/christmas-events/ohio"], ["Hamilton", "/christmas-events/hamilton-oh"]])));
assert.ok(h.includes(">Cincinnati</a>") && h.includes('/ohio-events/best-christmas-activities">Ohio</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Ohio", "/christmas-events/ohio"], ["Toledo", "/christmas-events/toledo-oh"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Ohio redirects wait for the guides, breadcrumbs name them, and same-name towns elsewhere stay put");
