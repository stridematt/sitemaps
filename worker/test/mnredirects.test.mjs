// Minnesota town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/minnesota-regions.md). Run: node test/mnredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/eagan-mn", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/eagan-mn", 10 * 60 * 1000, live), "/minnesota-events/south-metro/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "eagan-mn": "south-metro", "bloomington-mn": "south-metro", "lakeville-mn": "south-metro", "south-saint-paul-mn": "south-metro", "edina-mn": "south-metro",
  "minnetonka-mn": "west-metro", "chaska-mn": "west-metro", "elk-river-mn": "west-metro", "saint-louis-park-mn": "west-metro", "big-lake-mn": "west-metro",
  "roseville-mn": "saint-paul", "woodbury-mn": "saint-paul", "stillwater-mn": "saint-paul", "blaine-mn": "saint-paul",
  "duluth-mn": null, "rochester-mn": null, "saint-cloud-mn": null, "austin-mn": null, "deerwood-mn": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/minnesota-events/${g}/best-christmas-activities` : "/minnesota-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/minnesota"], "/minnesota-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/minnesota/this-weekend">x</a>').includes('/minnesota-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page stay put, and so do the old Minneapolis and Saint Paul addresses' own moves
for (const p of ["/christmas-events/bentleyville-tour-of-lights-duluth-mn", "/christmas-events/woodbury-tree-lighting-celebration-mn", "/christmas-events/holiday-on-main-lakeville-mn"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
assert.equal(M.RTT_GUARDED["/christmas-events/minneapolis-mn"], undefined, "Minneapolis is not a guarded town");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Minnesota", "/christmas-events/minnesota"], ["Eagan", "/christmas-events/eagan-mn"]])));
assert.ok(h.includes(">Eagan, Bloomington and the South Metro</a>") && h.includes('/minnesota-events/best-christmas-activities">Minnesota</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Minnesota", "/christmas-events/minnesota"], ["Duluth", "/christmas-events/duluth-mn"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Minnesota redirects wait for the guides, breadcrumbs name them, and event pages stay put");
