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
// pass 2 (Dec 10 2026): the rest of the state and the old state page go to the state guide, once it is live
const SG = "/wisconsin-events/best-christmas-activities";
for (const t of ["eau-claire-wi", "baraboo-wi", "hudson-wi", "hammond-wi", "la-crosse-wi", "kenosha-wi", "racine-wi", "watertown-wi", "beaver-dam-wi", "wisconsin"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], SG, t + " goes to the state guide");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], SG + "/this-weekend", t + " weekend");
}
// Dec 14 2026: a guide seen live is believed for an hour (GUARD_OK_MS), so "not live" is tested after that hour
assert.equal(await M.guardedRedirect("/christmas-events/kenosha-wi", 81 * 60 * 1000, async () => ({ status: 404 })), null, "Kenosha waits for the state guide");
await M.refreshGuards(90 * 60 * 1000, live);
assert.equal(await M.guardedRedirect("/christmas-events/kenosha-wi", 91 * 60 * 1000, live), SG, "Kenosha goes once the state guide is live");
// pass 1 towns still go to their own guides
assert.equal(M.RTT_GUARDED["/christmas-events/madison-wi"], "/wisconsin-events/madison/best-christmas-activities");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/zoo-lights-madison-wi">x</a>`).includes("best-christmas-activities"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Wisconsin", "/christmas-events/wisconsin"], ["Appleton", "/christmas-events/appleton-wi"]])));
assert.ok(h.includes(">Green Bay and the Fox Cities</a>"), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Wisconsin", "/christmas-events/wisconsin"], ["Eau Claire", "/christmas-events/eau-claire-wi"]])));
assert.ok(h2.includes(`href="${SG}"`) && !h2.includes("eau-claire-wi"), h2);
console.log("ok   Wisconsin redirects (pass 1 and the state guide) wait for the guides and breadcrumbs name them");
