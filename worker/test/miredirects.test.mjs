// Michigan pass 1 (metro Detroit) town pages wait for their guide, then point at it, and breadcrumbs name the guide.
// Run: node test/miredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/royal-oak-mi", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/royal-oak-mi", 10 * 60 * 1000, live), "/michigan-events/oakland-macomb/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "royal-oak-mi": "oakland-macomb", "rochester-mi": "oakland-macomb", "village-of-clarkston-mi": "oakland-macomb", "holly-mi": "oakland-macomb",
  "dearborn-mi": "wayne-county", "dearborn-heights-mi": "wayne-county", "westland-mi": "wayne-county", "lincoln-park-mi": "wayne-county", "brownstown-mi": "wayne-county",
  "clinton-township-mi": "oakland-macomb", "sterling-heights-mi": "oakland-macomb", "grosse-pointe-mi": "wayne-county", "grosse-pointe-farms-mi": "wayne-county" };
for (const [t, g] of Object.entries(want)) {
  const to = `/michigan-events/${g}/best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// pass 2 (Dec 10 2026): West Michigan towns go to the Grand Rapids city guide, every other town and the state page to the state guide
const ST = "/michigan-events/best-christmas-activities", GR = "/michigan-events/grand-rapids/best-christmas-activities";
const want2 = { "kalamazoo-mi": ST, "flint-mi": ST, "battle-creek-mi": ST, "ann-arbor-mi": ST, "howell-mi": ST, "byron-mi": ST, "monroe-mi": ST, "port-huron-mi": ST, "michigan": ST,
  "holland-mi": GR, "allendale-mi": GR, "wyoming-mi": GR, "muskegon-mi": GR };
for (const [t, to] of Object.entries(want2)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// Michigan City, Indiana and the Michigan Avenue events in Chicago are not Michigan town pages
assert.equal(M.RTT_GUARDED["/christmas-events/festival-of-lights-celebration-and-parade-michigan-city-in"], undefined);
assert.ok(!M.redirectLinks(`<a href="/christmas-events/kerstmarkt-holland-mi">x</a>`).includes("grand-rapids"), "event page link untouched");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/royal-oak-cookie-crawl-mi">x</a>`).includes("oakland-macomb"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Michigan", "/christmas-events/michigan"], ["Flint", "/christmas-events/flint-mi"]])));
assert.ok(h2.includes(">Michigan</a>") && !h2.includes(">Flint</a>"), h2);
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Michigan", "/christmas-events/michigan"], ["Westland", "/christmas-events/westland-mi"]])));
assert.ok(h.includes(">Dearborn and Wayne County</a>"), h);
console.log("ok   Michigan pass 1 and 2 redirects wait for the guides and breadcrumbs name them");
