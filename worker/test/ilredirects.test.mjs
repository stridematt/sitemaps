// Illinois pass 1 (Chicagoland) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/ilredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/evanston-il", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/evanston-il", 10 * 60 * 1000, live), "/illinois-events/north-shore/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "evanston-il": "north-shore", "lake-forest-il": "north-shore", "schaumburg-il": "northwest-suburbs", "palatine-il": "northwest-suburbs",
  "wheaton-il": "dupage-county", "oak-park-il": "dupage-county", "geneva-il": "fox-valley", "woodstock-il": "fox-valley",
  "romeoville-il": "joliet-southwest-suburbs", "orland-park-il": "joliet-southwest-suburbs", "gurnee-il": "waukegan", "aurora-il": "naperville" };
for (const [t, g] of Object.entries(want)) {
  const to = `/illinois-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 is not merged yet: downstate towns and the state page stay
for (const t of ["champaign-il", "springfield-il", "peoria-il", "illinois"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits for pass 2");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/geneva-christmas-walk-il">x</a>`).includes("fox-valley"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Illinois", "/christmas-events/illinois"], ["Geneva", "/christmas-events/geneva-il"]])));
assert.ok(h.includes(">St. Charles and the Fox Valley</a>"), h);
console.log("ok   Illinois pass 1 redirects wait for the guides and breadcrumbs name them");
