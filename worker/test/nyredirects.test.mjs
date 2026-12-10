// New York pass 1 town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 10 2026;
// docs/new-york-regions.md). Upstate towns and the New York City guide stay put until pass 2. Run: node test/nyredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/brooklyn-ny", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/brooklyn-ny", 10 * 60 * 1000, live), "/new-york-events/nyc-boroughs/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "brooklyn-ny": "nyc-boroughs", "staten-island-ny": "nyc-boroughs", "bronx-ny": "nyc-boroughs", "queens-ny": "nyc-boroughs",
  "mineola-ny": "long-island", "lindenhurst-ny": "long-island", "riverhead-ny": "long-island", "merrick-ny": "long-island",
  "yonkers-ny": "westchester-hudson-valley", "tarrytown-ny": "westchester-hudson-valley", "middletown-ny": "westchester-hudson-valley", "tappan-ny": "westchester-hudson-valley" };
for (const [t, g] of Object.entries(want)) {
  const to = `/new-york-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 towns, the state page and the old New York City page are not part of this pass; New Jersey's Middletown stays put
for (const t of ["albany-ny", "rochester-ny", "utica-ny", "new-york", "new-york-ny"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t);
assert.notEqual(M.RTT_GUARDED["/christmas-events/middletown-nj"], "/new-york-events/westchester-hudson-valley/best-christmas-activities");
// an event page whose slug ends in a town's name is not a town page
assert.ok(M.redirectLinks(`<a href="/christmas-events/santa-at-ridge-hill-yonkers-ny">x</a>`).includes("santa-at-ridge-hill-yonkers-ny"));
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New York", "/christmas-events/new-york"], ["Wantagh", "/christmas-events/wantagh-ny"]])));
assert.ok(h.includes(">Long Island</a>"), h);
console.log("ok   New York pass 1 redirects wait for the guides and breadcrumbs name them");
