// Delaware town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/delaware-regions.md). Run: node test/deredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/delaware-events/best-christmas-activities";
const W = "/delaware-events/wilmington/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/dover-de", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/dover-de", 10 * 60 * 1000, live), G);
// Delaware pass 2 (Dec 10 2026): Wilmington, Newark and Middletown go to the Wilmington guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/wilmington-de", 20 * 60 * 1000, only([G])), G, "Wilmington falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/newark-de/this-weekend", 20 * 60 * 1000, only([G])), G + "/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/wilmington-de", 40 * 60 * 1000, only([W, G])), W, "then to the Wilmington guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { dover: G, frankford: G, greenwood: G, harrington: G, seaford: G, wilmington: W, newark: W, middletown: W };
for (const [t, g] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-de"], g, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-de">x</a>`).includes(`href="${g}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-de/this-weekend"], g + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/delaware"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/delaware/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/yuletide-at-winterthur-de", "/christmas-events/dashing-through-downtown-dover-parade-de", "/christmas-events/frankfurter-weihnachtsmarkt-de", "/christmas-events/berlin-de", "/christmas-events/newark-de-lights"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Delaware", "/christmas-events/delaware"], ["Dover", "/christmas-events/dover-de"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Delaware</a>'), h);
const hw = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Delaware", "/christmas-events/delaware"], ["Wilmington", "/christmas-events/wilmington-de"]])));
assert.ok(hw.includes(W + '">Wilmington and New Castle County</a>'), "a Wilmington event names the Wilmington guide: " + hw);
console.log("ok   Delaware redirects wait for their guides (Wilmington falls back to the state guide), breadcrumbs name it, and event pages stay put");
