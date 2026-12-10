// New Jersey town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 9 2026; docs/new-jersey-regions.md).
// Run: node test/njredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/newark-nj", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/newark-nj", 10 * 60 * 1000, live), "/new-jersey-events/north-jersey/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "newark-nj": "north-jersey/", "jersey-city-nj": "north-jersey/", "morristown-nj": "north-jersey/", "atlantic-city-nj": "jersey-shore/",
  "red-bank-nj": "jersey-shore/", "point-pleasant-beach-nj": "jersey-shore/", "cherry-hill-nj": "south-jersey/", "vineland-nj": "south-jersey/",
  "princeton-nj": "", "new-brunswick-nj": "", "new-jersey": "" };
for (const [t, g] of Object.entries(want)) {
  const to = `/new-jersey-events/${g}best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// an event page whose slug ends in a town's name is not a town page
assert.ok(M.redirectLinks(`<a href="/christmas-events/happy-holiday-market-jersey-city-nj">x</a>`).includes("happy-holiday-market-jersey-city-nj"));
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New Jersey", "/christmas-events/new-jersey"], ["Hoboken", "/christmas-events/hoboken-nj"]])));
assert.ok(h.includes(">Newark, Jersey City and North Jersey</a>"), h);
console.log("ok   New Jersey redirects wait for the guides and breadcrumbs name them");
