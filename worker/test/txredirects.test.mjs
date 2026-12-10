// Texas pass 1 (the Dallas and Fort Worth suburbs) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/txredirects.test.mjs
import assert from "node:assert/strict";
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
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
// Dec 10 2026, the Texas finish: every other Texas town page and the state page have a guide too
const fin = { "katy-tx": "woodlands-katy", "the-woodlands-tx": "woodlands-katy", "atascocita-tx": "woodlands-katy", "galveston-tx": "galveston-pearland", "sugar-land-tx": "galveston-pearland",
  "pearland-tx": "galveston-pearland", "round-rock-tx": "round-rock-georgetown", "lakeway-tx": "round-rock-georgetown", "new-braunfels-tx": "new-braunfels-san-marcos", "boerne-tx": "new-braunfels-san-marcos",
  "kyle-tx": "new-braunfels-san-marcos", "waco-tx": "waco-killeen", "salado-tx": "waco-killeen", "bellaire-tx": "houston" };
for (const [t, g] of Object.entries(fin)) {
  const to = `/texas-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
for (const t of ["denison-tx", "san-angelo-tx", "mcallen-tx", "rockport-tx", "texas"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], "/texas-events/best-christmas-activities", t + " goes to the state guide");
assert.equal(M.RTT_GUARDED["/christmas-events/texas/this-weekend"], "/texas-events/best-christmas-activities/this-weekend");
// look-alikes stay put: a Texas City town page is not the state page, and other states' pages are untouched
assert.equal(M.RTT_GUARDED["/christmas-events/texas-city-tx"], "/texas-events/galveston-pearland/best-christmas-activities");
assert.ok(!M.redirectLinks('<a href="/christmas-events/texas-christkindl-market-arlington-tx">x</a>').includes("best-christmas-activities"), "an event page that starts with texas stays");
{ const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Texas", "/christmas-events/texas"], ["Waco", "/christmas-events/waco-tx"]])));
  assert.ok(h2.includes(">Waco, Temple and Killeen</a>"), h2); }
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Texas", "/christmas-events/texas"], ["Frisco", "/christmas-events/frisco-tx"]])));
assert.ok(h.includes(">Frisco, McKinney and Allen</a>"), h);
console.log("ok   Texas redirects (pass 1 and the finish) wait for the guides and breadcrumbs name them");
