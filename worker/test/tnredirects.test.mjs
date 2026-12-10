// Tennessee town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 9 2026, state
// autopilot; docs/tennessee-regions.md). Run: node test/tnredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/chattanooga-tn", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/chattanooga-tn", 10 * 60 * 1000, live), "/tennessee-events/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "franklin-tn": "nashville", "murfreesboro-tn": "nashville", "lebanon-tn": "nashville", "mount-juliet-tn": "nashville", "hendersonville-tn": "nashville",
  "germantown-tn": "memphis", "collierville-tn": "memphis", "bartlett-tn": "memphis", "arlington-tn": "memphis",
  "farragut-tn": "knoxville", "maryville-tn": "knoxville", "sevierville-tn": "knoxville",
  "chattanooga-tn": null, "clarksville-tn": null, "johnson-city-tn": null, "cookeville-tn": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/tennessee-events/${g}/best-christmas-activities` : "/tennessee-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/tennessee"], "/tennessee-events/best-christmas-activities");
assert.equal(M.RTT_GUARDED["/christmas-events/lebanon-tn/this-weekend"], "/tennessee-events/nashville/best-christmas-activities/this-weekend");
// other states' towns of the same name stay put
for (const p of ["/christmas-events/arlington-tx", "/christmas-events/franklin-ma", "/christmas-events/columbia-sc", "/christmas-events/springfield-mo", "/christmas-events/lebanon-oh", "/christmas-events/bristol-va"]) {
  assert.ok(M.RTT_GUARDED[p] === undefined || !M.RTT_GUARDED[p].startsWith("/tennessee-events/"), p + " stays out of Tennessee");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Tennessee", "/christmas-events/tennessee"], ["Germantown", "/christmas-events/germantown-tn"]])));
assert.ok(h.includes(">Memphis</a>") && h.includes('/tennessee-events/best-christmas-activities">Tennessee</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Tennessee", "/christmas-events/tennessee"], ["Chattanooga", "/christmas-events/chattanooga-tn"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Tennessee redirects wait for the guides, breadcrumbs name them, and same-name towns elsewhere stay put");
