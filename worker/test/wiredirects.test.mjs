// Wisconsin pass 1 town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/wiredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/madison-wi", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/madison-wi", 10 * 60 * 1000, live), "/wisconsin-events/madison/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "madison-wi": "madison", "verona-wi": "madison", "spring-green-wi": "madison", "green-bay-wi": "green-bay", "appleton-wi": "green-bay",
  "oshkosh-wi": "green-bay", "janesville-wi": "janesville", "lake-geneva-wi": "janesville", "east-troy-wi": "janesville", "brookfield-wi": "milwaukee", "menomonee-falls-wi": "milwaukee" };
for (const [t, g] of Object.entries(want)) {
  const to = `/wisconsin-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 is not merged yet: the state guide's towns and the state page stay
for (const t of ["eau-claire-wi", "baraboo-wi", "kenosha-wi", "racine-wi", "wisconsin"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits for pass 2");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/zoo-lights-madison-wi">x</a>`).includes("best-christmas-activities"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Wisconsin", "/christmas-events/wisconsin"], ["Appleton", "/christmas-events/appleton-wi"]])));
assert.ok(h.includes(">Green Bay and the Fox Cities</a>"), h);
console.log("ok   Wisconsin pass 1 redirects wait for the guides and breadcrumbs name them");
