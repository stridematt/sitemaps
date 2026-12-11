// Connecticut town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/connecticut-regions.md). Run: node test/ctredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/stamford-ct", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/stamford-ct", 10 * 60 * 1000, live), "/connecticut-events/fairfield-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "glastonbury-ct": "hartford", "west-hartford-ct": "hartford", "somers-ct": "hartford", "southington-ct": "hartford",
  "stamford-ct": "fairfield-county", "bridgeport-ct": "fairfield-county", "danbury-ct": "fairfield-county", "fairfield-ct": "fairfield-county",
  "new-haven-ct": "new-haven-shoreline", "east-haven-ct": "new-haven-shoreline",
  "meriden-ct": null, "woodbury-ct": null, "new-london-ct": null, "norwich-ct": null, "waterford-ct": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/connecticut-events/${g}/best-christmas-activities` : "/connecticut-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/connecticut"], "/connecticut-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/connecticut/this-weekend">x</a>').includes('/connecticut-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page stay put (Westerly, Rhode Island: see the last check)
for (const p of ["/christmas-events/hubbard-park-festival-of-silver-lights-meriden-ct", "/christmas-events/winterfair-new-havens-holiday-market-ct"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Connecticut", "/christmas-events/connecticut"], ["Stamford", "/christmas-events/stamford-ct"]])));
assert.ok(h.includes(">Stamford and Fairfield County</a>") && h.includes('/connecticut-events/best-christmas-activities">Connecticut</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Connecticut", "/christmas-events/connecticut"], ["Meriden", "/christmas-events/meriden-ct"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Connecticut redirects wait for the guides, breadcrumbs name them, and event pages stay put");
// Dec 10 2026 (Rhode Island PR): Westerly is a Rhode Island town page; it goes to the Rhode Island state guide, never to a Connecticut guide
assert.ok(!String(M.RTT_GUARDED["/christmas-events/westerly-ri"] || "").startsWith("/connecticut-events/"), "Westerly never goes to a Connecticut guide");
