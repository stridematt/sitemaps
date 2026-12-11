// Vermont town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/vermont-regions.md). Run: node test/vtredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/vermont-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/montpelier-vt", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/montpelier-vt", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["burlington", "montpelier", "rutland"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-vt"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-vt">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-vt/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/vermont"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/vermont/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/woodstock-wassail-weekend-vt", "/christmas-events/jolabokaflod-burlington-vt"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Vermont", "/christmas-events/vermont"], ["Montpelier", "/christmas-events/montpelier-vt"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Vermont</a>'), h);
console.log("ok   Vermont redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
