// Georgia town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/georgia-regions.md). Run: node test/garedirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/roswell-ga", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/roswell-ga", 10 * 60 * 1000, live), "/georgia-events/north-metro/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "roswell-ga": "north-metro", "alpharetta-ga": "north-metro", "cumming-ga": "north-metro", "duluth-ga": "north-metro", "lawrenceville-ga": "north-metro",
  "marietta-ga": "northwest-metro", "kennesaw-ga": "northwest-metro", "villa-rica-ga": "northwest-metro",
  "macon-ga": "middle-georgia", "warner-robins-ga": "middle-georgia", "perry-ga": "middle-georgia", "dublin-ga": "middle-georgia",
  "decatur-ga": "atlanta", "sandy-springs-ga": "atlanta", "bogart-ga": "athens", "commerce-ga": "athens",
  "augusta-ga": null, "columbus-ga": null, "valdosta-ga": null, "newnan-ga": null, "bowdon-ga": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/georgia-events/${g}/best-christmas-activities` : "/georgia-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/georgia"], "/georgia-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/georgia/this-weekend">x</a>').includes('/georgia-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/newnan-christmas-parade-ga", "/christmas-events/macon-christmas-light-extravaganza-ga", "/christmas-events/decatur-tree-lighting-ga", "/christmas-events/perry-christmas-parade-ga"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Georgia", "/christmas-events/georgia"], ["Roswell", "/christmas-events/roswell-ga"]])));
assert.ok(h.includes(">Roswell, Alpharetta and Cumming</a>") && h.includes('/georgia-events/best-christmas-activities">Georgia</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Georgia", "/christmas-events/georgia"], ["Augusta", "/christmas-events/augusta-ga"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Georgia redirects wait for the guides, breadcrumbs name them, and event pages stay put");
