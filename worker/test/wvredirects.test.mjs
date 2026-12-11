// West Virginia town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/west-virginia-regions.md). Run: node test/wvredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/west-virginia-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/charleston-wv", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/charleston-wv", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["charleston", "huntington", "martinsburg", "princeton", "wheeling"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-wv"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-wv">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-wv/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/west-virginia"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/west-virginia/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/charleston-christmas-parade-wv", "/christmas-events/oglebay-festival-of-lights-wheeling-wv"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["West Virginia", "/christmas-events/west-virginia"], ["Charleston", "/christmas-events/charleston-wv"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">West Virginia</a>'), h);
console.log("ok   West Virginia redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
// the other Charleston (South Carolina) and Virginia's old state page keep their own targets, never West Virginia's guide
for (const p of ["/christmas-events/charleston-sc", "/christmas-events/virginia"]) { assert.notEqual(M.RTT_GUARDED[p], G, p); assert.ok(!M.redirectLinks(`<a href="${p}">x</a>`).includes(G), p + " link"); }
