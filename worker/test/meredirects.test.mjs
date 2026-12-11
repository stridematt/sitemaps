// Maine town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/maine-regions.md). Run: node test/meredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/maine-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/portland-me", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/portland-me", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["bangor", "boothbay", "kittery", "portland"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-me"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-me">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-me/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/maine"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/maine/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/gardens-aglow-boothbay-me", "/christmas-events/the-polar-express-train-ride-portland-me", "/christmas-events/kotor-me", "/christmas-events/podgorica-me", "/christmas-events/portland-or"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Maine", "/christmas-events/maine"], ["Portland", "/christmas-events/portland-me"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Maine</a>'), h);
console.log("ok   Maine redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
