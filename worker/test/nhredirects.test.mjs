// New Hampshire town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/new-hampshire-regions.md). Run: node test/nhredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/new-hampshire-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/manchester-nh", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/manchester-nh", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["bedford", "concord", "conway", "hooksett", "hudson", "jackson", "lee", "manchester", "nashua", "portsmouth", "rochester"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nh"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-nh">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nh/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/new-hampshire"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/new-hampshire/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/gift-of-lights-loudon-nh", "/christmas-events/astronaut-santa-day-concord-nh", "/christmas-events/breakfast-with-santa-bedford-nh"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New Hampshire", "/christmas-events/new-hampshire"], ["Manchester", "/christmas-events/manchester-nh"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">New Hampshire</a>'), h);
console.log("ok   New Hampshire redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
