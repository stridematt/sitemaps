// Nebraska town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/nebraska-regions.md). Run: node test/neredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/kearney-ne", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/kearney-ne", 10 * 60 * 1000, live), "/nebraska-events/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "bellevue-ne": "omaha", "papillion-ne": "omaha", "la-vista-ne": "omaha", "lincoln-ne": "lincoln",
  "fremont-ne": null, "grand-island-ne": null, "kearney-ne": null, "nebraska-city-ne": null, "north-platte-ne": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/nebraska-events/${g}/best-christmas-activities` : "/nebraska-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/nebraska"], "/nebraska-events/best-christmas-activities");
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/zoo-lights-powered-by-les-lincoln-ne", "/christmas-events/christmas-at-the-codys-north-platte-ne", "/christmas-events/nebraska-city-ne-x"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Nebraska", "/christmas-events/nebraska"], ["Lincoln", "/christmas-events/lincoln-ne"]])));
assert.ok(h.includes(">Lincoln</a>") && h.includes('/nebraska-events/best-christmas-activities">Nebraska</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Nebraska", "/christmas-events/nebraska"], ["Kearney", "/christmas-events/kearney-ne"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Nebraska redirects wait for the guides, breadcrumbs name them, and event pages stay put");
