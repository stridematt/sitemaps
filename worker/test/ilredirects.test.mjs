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
// pass 2 (Dec 10 2026): the downstate towns and the old state page go to the state guide
const SG = "/illinois-events/best-christmas-activities";
for (const t of ["champaign-il", "springfield-il", "peoria-il", "rockford-il", "decatur-il", "belleville-il", "carbondale-il", "illinois"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], SG, t + " goes to the state guide");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], SG + "/this-weekend", t + " weekend");
}
assert.ok(M.crumbTidy(`<ol class="rvx-crumb"><li><a href="/christmas-events-for-kids">Christmas Events</a></li><li><a href="/christmas-events/illinois">Illinois</a></li><li><a href="${SG}">x</a></li></ol>`).includes(">Illinois</a>"), "state guide crumb");
// Israel shares "-il" (Nazareth, Haifa, Jerusalem): its pages are never touched
for (const s of ["nazareth-lights-christmas-market-il", "ymca-christmas-fair-jerusalem-king-david-street-il", "nazareth-il", "haifa-il"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + s], undefined, s + " stays put");
{ const { rfLiveCities } = await import("../src/region-footer.js");
  const got = rfLiveCities({ cities: [{ hub: "nazareth-il", city: "Nazareth", n: 9 }, { hub: "jerusalem-il", city: "Jerusalem", n: 7 }, { hub: "peoria-il", city: "Peoria", n: 2 }, { hub: "chicago-il", city: "Chicago", n: 5 }] }, "-il", "peoria-il").map((c) => c.hub);
  assert.deepEqual(got, ["peoria-il", "chicago-il"], "Illinois live chips leave Israel out"); }
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/geneva-christmas-walk-il">x</a>`).includes("fox-valley"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Illinois", "/christmas-events/illinois"], ["Geneva", "/christmas-events/geneva-il"]])));
assert.ok(h.includes(">St. Charles and the Fox Valley</a>"), h);
console.log("ok   Illinois pass 1 and pass 2 redirects wait for the guides and breadcrumbs name them");
