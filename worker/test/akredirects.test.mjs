// Alaska town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/alaska-regions.md). Run: node test/akredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const G = "/alaska-events/best-christmas-activities", live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/anchorage-ak", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/anchorage-ak", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["anchorage", "eagle-river", "fairbanks", "girdwood", "juneau", "kenai", "kodiak", "palmer", "seward", "wasilla"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ak`], G, t);
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ak/this-weekend`], G + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-ak">x</a>`).includes(`href="${G}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/alaska"], G);
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/zoo-lights-anchorage-ak", "/christmas-events/visit-santa-at-santa-claus-house-north-pole-ak", "/christmas-events/bright-up-the-night-palmer-ak"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Alaska", "/christmas-events/alaska"], ["Anchorage", "/christmas-events/anchorage-ak"]])));
assert.ok(h.includes(`${G}">Alaska</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step repeats the state guide and drops");
console.log("ok   Alaska redirects wait for the guide, breadcrumbs name it, and event pages stay put");
