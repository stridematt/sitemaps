// Colorado town pages wait for their guide, then point at it, and event breadcrumbs name the guide. Colombia's "-co" event
// pages never move. Run: node test/coredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/boulder-co", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/boulder-co", 10 * 60 * 1000, live), "/colorado-events/boulder-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "boulder-co": "boulder-county", "longmont-co": "boulder-county", "fort-collins-co": "northern-colorado", "estes-park-co": "northern-colorado",
  "littleton-co": "south-metro", "castle-rock-co": "south-metro", "golden-co": "west-metro", "georgetown-co": "west-metro", "colorado-springs-co": "pikes-peak",
  "manitou-springs-co": "pikes-peak", "lakewood-co": "denver", "englewood-co": "denver", "brighton-co": "aurora", "centennial-co": "aurora",
  "pueblo-co": null, "canon-city-co": null, "grand-junction-co": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/colorado-events/${g}/best-christmas-activities` : "/colorado-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/colorado"], "/colorado-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/colorado/this-weekend">x</a>').includes('/colorado-events/best-christmas-activities/this-weekend"'));
for (const p of ["/christmas-events/bogota-co", "/christmas-events/navidad-es-cultura-bogota-co", "/christmas-events/medellin-co", "/christmas-events/zoo-lights-denver-co"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Colorado", "/christmas-events/colorado"], ["Loveland", "/christmas-events/loveland-co"]])));
assert.ok(h.includes(">Fort Collins and Northern Colorado</a>") && h.includes('/colorado-events/best-christmas-activities">Colorado</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Colorado", "/christmas-events/colorado"], ["Pueblo", "/christmas-events/pueblo-co"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Colorado redirects wait for the guides, breadcrumbs name them, and Colombia's pages stay put");
