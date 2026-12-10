// Ohio town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026, state
// autopilot; docs/ohio-regions.md). Run: node test/ohredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/marietta-oh", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/marietta-oh", 10 * 60 * 1000, live), "/ohio-events/best-christmas-activities");
// Ohio pass 2 (Dec 10 2026): Dayton and Toledo towns go to their region guides once those answer 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/toledo-oh", 20 * 60 * 1000, only(["/ohio-events/best-christmas-activities"])), "/ohio-events/best-christmas-activities", "Toledo falls back to the state guide while its region guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/dayton-oh/this-weekend", 20 * 60 * 1000, only(["/ohio-events/best-christmas-activities"])), "/ohio-events/best-christmas-activities/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/toledo-oh", 40 * 60 * 1000, only(["/ohio-events/toledo/best-christmas-activities", "/ohio-events/best-christmas-activities"])), "/ohio-events/toledo/best-christmas-activities", "then to the region guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { "lakewood-oh": "cleveland", "parma-oh": "cleveland", "mentor-oh": "cleveland", "lorain-oh": "cleveland", "chagrin-falls-oh": "cleveland",
  "hudson-oh": "akron", "cuyahoga-falls-oh": "akron", "canton-oh": "akron", "medina-oh": "akron",
  "dublin-oh": "columbus", "new-albany-oh": "columbus", "delaware-oh": "columbus",
  "hamilton-oh": "cincinnati", "middletown-oh": "cincinnati", "lebanon-oh": "cincinnati",
  "toledo-oh": "toledo", "dayton-oh": "dayton", "findlay-oh": "toledo", "bellevue-oh": "toledo", "kettering-oh": "dayton", "sidney-oh": "dayton", "piqua-oh": "dayton", "marietta-oh": null, "youngstown-oh": null, "boardman-oh": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/ohio-events/${g}/best-christmas-activities` : "/ohio-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/ohio"], "/ohio-events/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/dayton-oh/this-weekend"], "/ohio-events/dayton/best-christmas-activities/this-weekend");
assert.equal(M.RTT_GUARDED["/christmas-events/milan-oh"], "/ohio-events/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/hamilton-oh/this-weekend"], "/ohio-events/cincinnati/best-christmas-activities/this-weekend");
// other states' towns of the same name stay put
for (const p of ["/christmas-events/lebanon-tn", "/christmas-events/marietta-ga", "/christmas-events/dublin-ca", "/christmas-events/lancaster-pa", "/christmas-events/hamilton-on", "/christmas-events/canton-ga", "/christmas-events/fairfield-ct"]) {
  assert.ok(M.RTT_GUARDED[p] === undefined || !M.RTT_GUARDED[p].startsWith("/ohio-events/"), p + " stays out of Ohio");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Ohio", "/christmas-events/ohio"], ["Hamilton", "/christmas-events/hamilton-oh"]])));
assert.ok(h.includes(">Cincinnati</a>") && h.includes('/ohio-events/best-christmas-activities">Ohio</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Ohio", "/christmas-events/ohio"], ["Marietta", "/christmas-events/marietta-oh"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
const h3 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Ohio", "/christmas-events/ohio"], ["Toledo", "/christmas-events/toledo-oh"]])));
assert.ok(h3.includes(">Toledo and Northwest Ohio</a>"), h3);
console.log("ok   Ohio redirects wait for the guides, breadcrumbs name them, and same-name towns elsewhere stay put");
