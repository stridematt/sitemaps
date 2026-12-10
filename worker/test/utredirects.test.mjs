// Utah town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/utah-regions.md). Run: node test/utredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/utah-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/logan-ut", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/logan-ut", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["american-fork", "centerville", "clearfield", "draper", "herriman", "logan", "murray", "north-ogden", "ogden", "orem", "pleasant-grove", "provo", "saint-george", "springville", "syracuse", "tooele"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-ut"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-ut">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-ut/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/utah"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/utah/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page, and the Salt Lake City guide, stay put
for (const p of ["/christmas-events/ogden-christmas-village-ut", "/christmas-events/zoo-lights-at-zootah-logan-ut", "/christmas-events/salt-lake-city-ut", "/utah-events/salt-lake-city/best-christmas-activities"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Utah", "/christmas-events/utah"], ["Logan", "/christmas-events/logan-ut"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Utah</a>'), h);
console.log("ok   Utah redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
