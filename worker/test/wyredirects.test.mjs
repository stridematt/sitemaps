// Wyoming town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/wyoming-regions.md). Run: node test/wyredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/wyoming-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/cheyenne-wy", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/cheyenne-wy", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["cheyenne", "casper", "laramie", "rock-springs"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-wy`], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-wy">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-wy/this-weekend`], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/wyoming"], G);
for (const p of ["/christmas-events/santa-fly-in-cheyenne-wy", "/christmas-events/skate-with-santa-west-cheyenne-wy"]) assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Wyoming", "/christmas-events/wyoming"], ["Cheyenne", "/christmas-events/cheyenne-wy"]])));
assert.ok(h.includes(`${G}">Wyoming</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step that repeats the state guide drops");
console.log("ok   Wyoming redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
