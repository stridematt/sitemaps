// California pass 1 (Southern California) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/caredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/irvine-ca", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/irvine-ca", 10 * 60 * 1000, live), "/california-events/orange-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "irvine-ca": "orange-county", "hermosa-beach-ca": "long-beach", "pasadena-ca": "san-gabriel-valley", "ontario-ca": "inland-empire",
  "oceanside-ca": "north-county-san-diego", "chula-vista-ca": "chula-vista", "oxnard-ca": "ventura-county", "beverly-hills-ca": "los-angeles", "temecula-ca": "riverside",
  // pass 2
  "oakland-ca": "east-bay", "fremont-ca": "east-bay", "walnut-creek-ca": "tri-valley", "livermore-ca": "tri-valley", "monterey-ca": "monterey-bay", "santa-cruz-ca": "monterey-bay",
  "san-rafael-ca": "san-francisco", "mountain-view-ca": "san-jose", "napa-ca": "santa-rosa", "petaluma-ca": "santa-rosa",
  // pass 3
  "roseville-ca": "sacramento", "davis-ca": "sacramento", "clovis-ca": "fresno", "visalia-ca": "fresno", "modesto-ca": "stockton" };
for (const [t, g] of Object.entries(want)) {
  const to = `/california-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// the state guide takes the rest of the state and the state page
for (const t of ["bakersfield-ca", "chico-ca", "palm-springs-ca", "california"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], "/california-events/best-christmas-activities", t);
// a guide (not a town page) is never redirected
assert.equal(M.RTT_GUARDED["/christmas-events/sacramento-ca"], undefined, "the Sacramento base stays");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["California", "/christmas-events/california"], ["Irvine", "/christmas-events/irvine-ca"]])));
assert.ok(h.includes(">Orange County</a>"), h);
console.log("ok   California passes 1 to 3 redirects wait for the guides and breadcrumbs name them");
