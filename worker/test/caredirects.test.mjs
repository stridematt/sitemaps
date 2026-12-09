// California pass 1 (Southern California) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/caredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/irvine-ca", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/irvine-ca", 10 * 60 * 1000, live), "/california-events/orange-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "irvine-ca": "orange-county", "hermosa-beach-ca": "long-beach", "pasadena-ca": "san-gabriel-valley", "ontario-ca": "inland-empire",
  "oceanside-ca": "north-county-san-diego", "chula-vista-ca": "chula-vista", "oxnard-ca": "ventura-county", "beverly-hills-ca": "los-angeles", "temecula-ca": "riverside" };
for (const [t, g] of Object.entries(want)) {
  const to = `/california-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// passes 2 and 3 are not merged yet: the Bay Area, the Central Valley and the state page stay
for (const t of ["oakland-ca", "modesto-ca", "california"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits for its pass");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["California", "/christmas-events/california"], ["Irvine", "/christmas-events/irvine-ca"]])));
assert.ok(h.includes(">Orange County</a>"), h);
console.log("ok   California pass 1 redirects wait for the guides and breadcrumbs name them");
