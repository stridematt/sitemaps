// Iowa town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/iowa-regions.md). Run: node test/iaredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/davenport-ia", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/davenport-ia", 10 * 60 * 1000, live), "/iowa-events/quad-cities/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "davenport-ia": "quad-cities", "bettendorf-ia": "quad-cities", "cedar-rapids-ia": "cedar-rapids-iowa-city", "iowa-city-ia": "cedar-rapids-iowa-city",
  "amana-ia": "cedar-rapids-iowa-city", "ankeny-ia": "des-moines", "altoona-ia": "des-moines", "johnston-ia": "des-moines", "waukee-ia": "des-moines",
  "dubuque-ia": null, "ames-ia": null, "cedar-falls-ia": null, "waterloo-ia": null, "council-bluffs-ia": null, "sioux-city-ia": null, "newton-ia": null, "ottumwa-ia": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/iowa-events/${g}/best-christmas-activities` : "/iowa-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/iowa"], "/iowa-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/iowa/this-weekend">x</a>').includes('/iowa-events/best-christmas-activities/this-weekend"'));
// Iowa event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/fejervary-holiday-lights-davenport-ia", "/christmas-events/a-christmas-carol-dubuque-ia", "/christmas-events/des-moines-ia"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " is not guarded");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Iowa", "/christmas-events/iowa"], ["Davenport", "/christmas-events/davenport-ia"]])));
assert.ok(h.includes(">Davenport and the Quad Cities</a>") && h.includes('/iowa-events/best-christmas-activities">Iowa</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Iowa", "/christmas-events/iowa"], ["Dubuque", "/christmas-events/dubuque-ia"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Iowa redirects wait for the guides and breadcrumbs name them");
