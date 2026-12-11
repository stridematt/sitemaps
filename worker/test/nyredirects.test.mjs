// New York pass 1 town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 10 2026;
// docs/new-york-regions.md). Pass 2 (Dec 10 2026) sends the upstate towns to the Syracuse, Buffalo and state guides. Run: node test/nyredirects.test.mjs
import assert from "node:assert/strict";
const page0 = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/brooklyn-ny", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/brooklyn-ny", 10 * 60 * 1000, live), "/new-york-events/nyc-boroughs/best-christmas-activities");
// pass 3 (Dec 10 2026): the Capital Region towns go to the Albany guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  const CAP = "/new-york-events/albany/best-christmas-activities", ST = "/new-york-events/best-christmas-activities";
  assert.equal(await M.guardedRedirect("/christmas-events/albany-ny", 12 * 60 * 1000, only([ST])), ST, "Albany falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/saratoga-springs-ny/this-weekend", 12 * 60 * 1000, only([ST])), ST + "/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/albany-ny", 18 * 60 * 1000, only([CAP, ST])), CAP, "then to the Albany guide");
}
await M.refreshGuards(30 * 60 * 1000, live);
const want = { "brooklyn-ny": "nyc-boroughs", "staten-island-ny": "nyc-boroughs", "bronx-ny": "nyc-boroughs", "queens-ny": "nyc-boroughs",
  "mineola-ny": "long-island", "lindenhurst-ny": "long-island", "riverhead-ny": "long-island", "merrick-ny": "long-island",
  "yonkers-ny": "westchester-hudson-valley", "tarrytown-ny": "westchester-hudson-valley", "middletown-ny": "westchester-hudson-valley", "tappan-ny": "westchester-hudson-valley" };
for (const [t, g] of Object.entries(want)) {
  const to = `/new-york-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 (Dec 10 2026): upstate towns go to the Syracuse and Buffalo city guides or the state guide, and so does the state page;
// the old New York City page is not a guarded town. New Jersey's Middletown stays put
const want2 = { "albany-ny": "albany/", "rochester-ny": "", "utica-ny": "", "binghamton-ny": "", "elmira-ny": "", "saratoga-springs-ny": "albany/", "schenectady-ny": "albany/", "troy-ny": "albany/",
  "manlius-ny": "syracuse/", "auburn-ny": "syracuse/", "oswego-ny": "syracuse/", "cheektowaga-ny": "buffalo/", "lockport-ny": "buffalo/", "niagara-falls-ny": "buffalo/", "new-york": "" };
for (const [t, g] of Object.entries(want2)) {
  const to = `/new-york-events/${g}best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/new-york-ny"], undefined, "new-york-ny");
// Rochester, Minnesota and Albany, Oregon are not New York towns
for (const t of ["rochester-mn", "rochester-mi", "albany-or", "albany-ca"]) assert.ok(!String(M.RTT_GUARDED["/christmas-events/" + t] || "").startsWith("/new-york-events/"), t);
{ const h2 = M.crumbTidy(M.redirectLinks(page0([["Christmas Events", "/christmas-events-for-kids"], ["New York", "/christmas-events/new-york"], ["Utica", "/christmas-events/utica-ny"]])));
  assert.ok(!h2.includes("utica-ny") && h2.includes('href="/new-york-events/best-christmas-activities"'), h2); }
assert.notEqual(M.RTT_GUARDED["/christmas-events/middletown-nj"], "/new-york-events/westchester-hudson-valley/best-christmas-activities");
// an event page whose slug ends in a town's name is not a town page
assert.ok(M.redirectLinks(`<a href="/christmas-events/santa-at-ridge-hill-yonkers-ny">x</a>`).includes("santa-at-ridge-hill-yonkers-ny"));
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New York", "/christmas-events/new-york"], ["Wantagh", "/christmas-events/wantagh-ny"]])));
assert.ok(h.includes(">Long Island</a>"), h);
console.log("ok   New York pass 1 and 2 redirects wait for the guides and breadcrumbs name them");
