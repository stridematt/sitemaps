// Florida town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026, state
// autopilot, Florida finish; docs/florida-regions.md). Run: node test/flredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = (g) => g ? `/florida-events/${g}/best-christmas-activities` : "/florida-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/ocala-fl", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/ocala-fl", 10 * 60 * 1000, live), G());
// Florida pass 2 (Dec 10 2026): Tallahassee, Pensacola and St. Augustine go to their region guides once those answer 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/pensacola-fl", 20 * 60 * 1000, only([G()])), G(), "Pensacola falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/st-augustine-fl/this-weekend", 20 * 60 * 1000, only([G()])), G() + "/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/tallahassee-fl", 40 * 60 * 1000, only([G("tallahassee"), G()])), G("tallahassee"), "then to the region guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { "fort-lauderdale": "fort-lauderdale", "pompano-beach": "fort-lauderdale", "hollywood": "fort-lauderdale", "tamarac": "fort-lauderdale",
  "lakeland": "lakeland", "winter-haven": "lakeland", "bartow": "lakeland", "spring-hill": "spring-hill", "brooksville": "spring-hill", "zephyrhills": "spring-hill",
  "coral-gables": "miami", "miami-beach": "miami", "homestead": "miami", "boca-raton": "west-palm-beach", "jupiter": "west-palm-beach",
  "stuart": "port-saint-lucie", "fort-pierce": "port-saint-lucie", "cape-coral": "fort-myers", "punta-gorda": "fort-myers",
  "bradenton": "sarasota", "venice": "sarasota", "brandon": "tampa", "wesley-chapel": "tampa", "clearwater": "st-petersburg", "dunedin": "st-petersburg",
  "largo": "st-petersburg", "jacksonville-beach": "jacksonville", "orange-park": "jacksonville",
  "tallahassee": "tallahassee", "pensacola": "pensacola", "navarre": "pensacola", "fort-walton-beach": "pensacola", "panama-city": "pensacola", "st-augustine": "st-augustine", "palm-coast": "st-augustine", "palatka": "st-augustine", "ocala": null,
  // pass 1 (Dec 9) keeps its guides
  "sanford": "sanford", "kissimmee": "orlando", "daytona-beach": "port-orange" };
for (const [t, g] of Object.entries(want)) {
  const to = G(g);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-fl"], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-fl">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/florida"], G());
assert.equal(M.RTT_GUARDED["/christmas-events/florida/this-weekend"], G() + "/this-weekend");
assert.equal(M.RTT_GUARDED["/christmas-events/dunedin-fl/this-weekend"], G("st-petersburg") + "/this-weekend");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Florida", "/christmas-events/florida"], ["Pompano Beach", "/christmas-events/pompano-beach-fl"]])));
assert.ok(h.includes(">Fort Lauderdale and Broward County</a>") && h.includes(G() + '">Florida</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Florida", "/christmas-events/florida"], ["Ocala", "/christmas-events/ocala-fl"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
const h3 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Florida", "/christmas-events/florida"], ["Pensacola", "/christmas-events/pensacola-fl"]])));
assert.ok(h3.includes(">Pensacola and the Emerald Coast</a>"), "a Pensacola event names its region guide: " + h3);
console.log("ok   Florida redirects wait for the guides, breadcrumbs name them");
