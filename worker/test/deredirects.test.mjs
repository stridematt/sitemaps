// Delaware town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/delaware-regions.md). Run: node test/deredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/delaware-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/wilmington-de", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/wilmington-de", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["dover", "frankford", "greenwood", "harrington", "middletown", "newark", "seaford", "wilmington"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-de"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-de">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-de/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/delaware"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/delaware/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/yuletide-at-winterthur-de", "/christmas-events/dashing-through-downtown-dover-parade-de", "/christmas-events/frankfurter-weihnachtsmarkt-de", "/christmas-events/berlin-de", "/christmas-events/newark-de-lights"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Delaware", "/christmas-events/delaware"], ["Wilmington", "/christmas-events/wilmington-de"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Delaware</a>'), h);
console.log("ok   Delaware redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
