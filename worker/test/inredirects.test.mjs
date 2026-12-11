// Indiana town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/indiana-regions.md). "-in" is also India: Indian city pages stay put. Run: node test/inredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const RF = await import("../src/region-footer.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/fishers-in", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/fishers-in", 10 * 60 * 1000, live), "/indiana-events/hamilton-county/best-christmas-activities");
// Indiana pass 3 (Dec 10 2026): Evansville goes to its new guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  const EV = "/indiana-events/evansville/best-christmas-activities", ST = "/indiana-events/best-christmas-activities";
  assert.equal(await M.guardedRedirect("/christmas-events/evansville-in", 12 * 60 * 1000, only([ST])), ST, "Evansville falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/evansville-in/this-weekend", 12 * 60 * 1000, only([ST])), ST + "/this-weekend", "its weekend page falls back too");
  assert.equal(await M.guardedRedirect("/christmas-events/evansville-in", 18 * 60 * 1000, only([EV, ST])), EV, "then to the Evansville guide");
}
await M.refreshGuards(30 * 60 * 1000, live);
const want = { "carmel-in": "hamilton-county", "fishers-in": "hamilton-county", "zionsville-in": "hamilton-county", "noblesville-in": "hamilton-county",
  "fort-wayne-in": "fort-wayne", "new-haven-in": "fort-wayne", "clarksville-in": "southern-indiana", "new-albany-in": "southern-indiana",
  "jeffersonville-in": "southern-indiana", "corydon-in": "southern-indiana", "greenwood-in": "indianapolis", "avon-in": "indianapolis",
  "lebanon-in": "indianapolis", "mishawaka-in": "south-bend", "elkhart-in": "south-bend", "goshen-in": "south-bend",
  "evansville-in": "evansville", "lafayette-in": null, "crown-point-in": null, "valparaiso-in": null, "terre-haute-in": null, "portage-in": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/indiana-events/${g}/best-christmas-activities` : "/indiana-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/indiana"], "/indiana-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/indiana/this-weekend">x</a>').includes('/indiana-events/best-christmas-activities/this-weekend"'));
// India's city pages and Indiana event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/mumbai-in", "/christmas-events/new-delhi-in", "/christmas-events/chennai-in", "/christmas-events/goa-in",
  "/christmas-events/wild-lights-at-the-fort-wayne-zoo-in", "/christmas-events/westfield-in-lights-in", "/christmas-events/light-up-clarksville-in"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
// Christmas Live chips on Indiana guides never offer Indian cities
const G = [{ hub: "mumbai-in", city: "Mumbai", n: 9 }, { hub: "fort-wayne-in", city: "Fort Wayne", n: 2 }, { hub: "new-delhi-in", city: "New Delhi", n: 5 }];
assert.deepEqual(RF.rfLiveCities({ cities: G }, "-in", "fort-wayne-in").map((c) => c.hub), ["fort-wayne-in"]);
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Indiana", "/christmas-events/indiana"], ["Carmel", "/christmas-events/carmel-in"]])));
assert.ok(h.includes(">Carmel, Fishers and Hamilton County</a>") && h.includes('/indiana-events/best-christmas-activities">Indiana</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Indiana", "/christmas-events/indiana"], ["Lafayette", "/christmas-events/lafayette-in"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Indiana redirects wait for the guides, breadcrumbs name them, and India's pages stay put");
