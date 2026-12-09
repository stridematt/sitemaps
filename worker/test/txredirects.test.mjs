// Texas pass 1 (the Dallas and Fort Worth suburbs) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/txredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/grapevine-tx", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/grapevine-tx", 10 * 60 * 1000, live), "/texas-events/mid-cities/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "grapevine-tx": "mid-cities", "arlington-tx": "mid-cities", "frisco-tx": "frisco-mckinney", "mckinney-tx": "frisco-mckinney", "denton-tx": "denton-lewisville",
  "addison-tx": "denton-lewisville", "rockwall-tx": "rockwall-garland", "richardson-tx": "rockwall-garland", "waxahachie-tx": "waxahachie-cedar-hill", "cedar-hill-tx": "waxahachie-cedar-hill",
  "university-park-tx": "dallas", "cleburne-tx": "fort-worth" };
for (const [t, g] of Object.entries(want)) {
  const to = `/texas-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// later passes: Houston, Austin, San Antonio, the rest and the state page stay
for (const t of ["katy-tx", "round-rock-tx", "new-braunfels-tx", "denison-tx", "waco-tx", "texas"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits for its pass");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Texas", "/christmas-events/texas"], ["Frisco", "/christmas-events/frisco-tx"]])));
assert.ok(h.includes(">Frisco, McKinney and Allen</a>"), h);
console.log("ok   Texas pass 1 redirects wait for the guides and breadcrumbs name them");
