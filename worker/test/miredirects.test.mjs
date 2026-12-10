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
// pass 2 is not merged yet: the state page and the towns outside metro Detroit stay
for (const t of ["kalamazoo-mi", "flint-mi", "battle-creek-mi", "ann-arbor-mi", "howell-mi", "michigan"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], undefined, t + " waits for pass 2");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/royal-oak-cookie-crawl-mi">x</a>`).includes("oakland-macomb"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Michigan", "/christmas-events/michigan"], ["Westland", "/christmas-events/westland-mi"]])));
assert.ok(h.includes(">Dearborn and Wayne County</a>"), h);
console.log("ok   Michigan pass 1 redirects wait for the guides and breadcrumbs name them");
