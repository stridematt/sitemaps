// Washington State town pages wait for their guide, then point at it, and event breadcrumbs name the guide. Western
// Australia's "-wa" pages, Washington, PA and Washington, DC never move. Run: node test/waredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/bellevue-wa", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/bellevue-wa", 10 * 60 * 1000, live), "/washington-events/eastside/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "bellevue-wa": "eastside", "north-bend-wa": "eastside", "everett-wa": "north-sound", "bellingham-wa": "north-sound", "kent-wa": "south-king-county",
  "auburn-wa": "south-king-county", "leavenworth-wa": "central-washington", "tri-cities-wa": "central-washington", "shoreline-wa": "seattle", "puyallup-wa": "tacoma",
  "olympia-wa": null, "vancouver-wa": null, "spokane-wa": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/washington-events/${g}/best-christmas-activities` : "/washington-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/washington"], "/washington-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/washington/this-weekend">x</a>').includes('/washington-events/best-christmas-activities/this-weekend"'));
for (const p of ["/christmas-events/perth-wa", "/christmas-events/mandurah-wa", "/christmas-events/bunbury-wa", "/christmas-events/washington-dc"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
// Washington, Pennsylvania is not Washington State: since Pennsylvania pass 2 (Dec 10 2026) it goes to the Pennsylvania state guide
assert.equal(M.RTT_GUARDED["/christmas-events/washington-pa"], "/pennsylvania-events/best-christmas-activities", "washington-pa goes to Pennsylvania");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Washington", "/christmas-events/washington"], ["Kirkland", "/christmas-events/kirkland-wa"]])));
assert.ok(h.includes(">Bellevue and the Eastside</a>") && h.includes('/washington-events/best-christmas-activities">Washington</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Washington", "/christmas-events/washington"], ["Spokane", "/christmas-events/spokane-wa"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Washington redirects wait for the guides, breadcrumbs name them, Western Australia and DC stay put, and Washington, PA goes to the Pennsylvania guide");
