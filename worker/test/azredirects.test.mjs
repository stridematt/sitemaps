// Arizona town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/arizona-regions.md). Run: node test/azredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/chandler-az", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/chandler-az", 10 * 60 * 1000, live), "/arizona-events/east-valley/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "chandler-az": "east-valley", "gilbert-az": "east-valley", "tempe-az": "east-valley", "apache-junction-az": "east-valley",
  "glendale-az": "west-valley", "peoria-az": "west-valley", "surprise-az": "west-valley", "litchfield-park-az": "west-valley",
  "oro-valley-az": "tucson", "marana-az": "tucson", "sahuarita-az": "tucson", "fountain-hills-az": "scottsdale", "cave-creek-az": "scottsdale",
  "flagstaff-az": null, "tombstone-az": null, "yuma-az": null, "lake-havasu-city-az": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/arizona-events/${g}/best-christmas-activities` : "/arizona-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/arizona"], "/arizona-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/arizona/this-weekend">x</a>').includes('/arizona-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/mesa-temple-lights-az", "/christmas-events/fantasy-of-lights-boat-parade-tempe-az", "/christmas-events/zoolights-phoenix-az"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Arizona", "/christmas-events/arizona"], ["Gilbert", "/christmas-events/gilbert-az"]])));
assert.ok(h.includes(">Chandler, Gilbert and the East Valley</a>") && h.includes('/arizona-events/best-christmas-activities">Arizona</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Arizona", "/christmas-events/arizona"], ["Flagstaff", "/christmas-events/flagstaff-az"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Arizona redirects wait for the guides, breadcrumbs name them, and event pages stay put");
