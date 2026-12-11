// South Carolina town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/south-carolina-regions.md). Run: node test/scredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/charleston-sc", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/charleston-sc", 10 * 60 * 1000, live), "/south-carolina-events/lowcountry/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "charleston-sc": "lowcountry", "mount-pleasant-sc": "lowcountry", "summerville-sc": "lowcountry", "edisto-beach-sc": "lowcountry", "kiawah-island-sc": "lowcountry",
  "myrtle-beach-sc": "grand-strand", "north-myrtle-beach-sc": "grand-strand", "columbia-sc": "midlands", "lexington-sc": "midlands", "sumter-sc": "midlands",
  "rock-hill-sc": null, "greenville-sc": null, "spartanburg-sc": null, "hilton-head-island-sc": null, "aiken-sc": null, "saint-george-sc": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/south-carolina-events/${g}/best-christmas-activities` : "/south-carolina-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/south-carolina"], "/south-carolina-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/south-carolina/this-weekend">x</a>').includes('/south-carolina-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page, and other states' look-alikes, stay put
for (const p of ["/christmas-events/wild-lights-columbia-sc", "/christmas-events/summerville-christmas-parade-sc", "/christmas-events/greenville-nc"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["South Carolina", "/christmas-events/south-carolina"], ["Mount Pleasant", "/christmas-events/mount-pleasant-sc"]])));
assert.ok(h.includes(">Charleston and the Lowcountry</a>") && h.includes('/south-carolina-events/best-christmas-activities">South Carolina</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["South Carolina", "/christmas-events/south-carolina"], ["Rock Hill", "/christmas-events/rock-hill-sc"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
// North Carolina's guides keep their own breadcrumbs
assert.ok(!/south-carolina/.test(M.crumbTidy('<ol class="rvx-crumb"><li><a href="/north-carolina-events/best-christmas-activities">North Carolina</a></li></ol>')));
console.log("ok   South Carolina redirects wait for the guides, breadcrumbs name them, and event pages stay put");
// Dec 10 2026 (West Virginia PR): Charleston, West Virginia goes to the West Virginia state guide, never to a South Carolina guide
assert.ok(!String(M.RTT_GUARDED["/christmas-events/charleston-wv"] || "").startsWith("/south-carolina-events/"), "Charleston, WV never goes to a South Carolina guide");
