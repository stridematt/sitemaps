// South Dakota town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/south-dakota-regions.md). Run: node test/sdredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/south-dakota-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/sioux-falls-sd", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/sioux-falls-sd", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["sioux-falls", "rapid-city", "brookings", "mitchell", "aberdeen", "pierre"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-sd`], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-sd">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-sd/this-weekend`], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/south-dakota"], G);
for (const p of ["/christmas-events/winter-wonderland-at-the-falls-sioux-falls-sd", "/christmas-events/parade-of-trees-box-elder-sd"]) assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["South Dakota", "/christmas-events/south-dakota"], ["Sioux Falls", "/christmas-events/sioux-falls-sd"]])));
assert.ok(h.includes(`${G}">South Dakota</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step that repeats the state guide drops");
console.log("ok   South Dakota redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
