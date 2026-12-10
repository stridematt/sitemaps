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
// pass 2 is not merged yet: Harrisburg, Pittsburgh's suburbs, the west and the state page stay; Panama's "-pa" page is not Pennsylvania
for (const t of ["harrisburg-pa", "bethel-park-pa", "erie-pa", "pennsylvania", "navidad-con-ninos-ciudad-de-panama-pa"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Pennsylvania", "/christmas-events/pennsylvania"], ["Allentown", "/christmas-events/allentown-pa"]])));
assert.ok(h.includes(">Allentown and the Lehigh Valley</a>"), h);
console.log("ok   Pennsylvania pass 1 redirects wait for the guides and breadcrumbs name them");
