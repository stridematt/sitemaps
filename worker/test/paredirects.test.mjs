// Pennsylvania pass 1 town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 9 2026, state autopilot).
// Run: node test/paredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/west-chester-pa", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/west-chester-pa", 10 * 60 * 1000, live), "/pennsylvania-events/philadelphia-suburbs/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const G = (k) => `/pennsylvania-events/${k}/best-christmas-activities`;
const want = { "west-chester-pa": "philadelphia-suburbs", "media-pa": "philadelphia-suburbs", "norristown-pa": "philadelphia-suburbs", "doylestown-pa": "philadelphia-suburbs",
  "new-hope-pa": "philadelphia-suburbs", "allentown-pa": "lehigh-valley", "bethlehem-pa": "lehigh-valley", "easton-pa": "lehigh-valley" };
for (const [t, g] of Object.entries(want)) {
  const to = G(g);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 (Dec 10 2026): Pittsburgh's and Lancaster's suburbs, the Harrisburg, Hershey and York region and the state guide
const want2 = { "bethel-park-pa": "pittsburgh", "mount-lebanon-pa": "pittsburgh", "cranberry-township-pa": "pittsburgh", "monroeville-pa": "pittsburgh",
  "adamstown-pa": "lancaster", "new-holland-pa": "lancaster", "harrisburg-pa": "harrisburg-hershey", "york-pa": "harrisburg-hershey",
  "mechanicsburg-pa": "harrisburg-hershey", "hanover-pa": "harrisburg-hershey" };
for (const [t, g] of Object.entries(want2)) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], G(g), t);
const SG = "/pennsylvania-events/best-christmas-activities";
for (const t of ["erie-pa", "altoona-pa", "scranton-pa", "reading-pa", "greensburg-pa", "washington-pa", "new-castle-pa", "lock-haven-pa"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], SG, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], SG + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/pennsylvania"], SG, "state page");
assert.equal(M.RTT_GUARDED["/christmas-events/pennsylvania/this-weekend"], SG + "/this-weekend", "state weekend page");
assert.equal(await M.guardedRedirect("/christmas-events/altoona-pa", 40 * 60 * 1000, live), SG);
// Panama's "-pa" page is not Pennsylvania
assert.equal(M.RTT_GUARDED["/christmas-events/navidad-con-ninos-ciudad-de-panama-pa"], undefined, "Panama stays");
// every live Pennsylvania town page (D1, Dec 10 2026) is in exactly one guide
const TOWNS = ["abington", "adamstown", "altoona", "beaver", "bethel-park", "bridgeville", "brogue", "butler", "camp-hill", "carnegie", "cranberry-township", "dormont", "enola",
  "erie", "greensburg", "hampton", "hanover", "harrisburg", "havertown", "latrobe", "lock-haven", "meadville", "mechanicsburg", "monroeville", "mount-lebanon", "new-castle",
  "new-cumberland", "new-holland", "pottsville", "reading", "scranton", "sewickley", "shippensburg", "washington", "york"];
for (const t of TOWNS) assert.ok(M.RTT_GUARDED[`/christmas-events/${t}-pa`], t + " has a guide");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Pennsylvania", "/christmas-events/pennsylvania"], ["Harrisburg", "/christmas-events/harrisburg-pa"]])));
assert.ok(h2.includes(">Harrisburg, Hershey and York</a>"), h2);
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Pennsylvania", "/christmas-events/pennsylvania"], ["Allentown", "/christmas-events/allentown-pa"]])));
assert.ok(h.includes(">Allentown and the Lehigh Valley</a>"), h);
console.log("ok   Pennsylvania pass 1 and pass 2 redirects wait for the guides and breadcrumbs name them");
