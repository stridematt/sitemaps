// Alaska town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/alaska-regions.md). Run: node test/akredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const G = "/alaska-events/best-christmas-activities", live = async () => ({ status: 200 });
const ANC = "/alaska-events/anchorage/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/palmer-ak", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/palmer-ak", 10 * 60 * 1000, live), G);
// Alaska pass 2 (Dec 10 2026): Anchorage, Eagle River and Girdwood go to the Anchorage guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/anchorage-ak", 20 * 60 * 1000, only([G])), G, "Anchorage falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/girdwood-ak/this-weekend", 20 * 60 * 1000, only([G])), G + "/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/anchorage-ak", 40 * 60 * 1000, only([ANC, G])), ANC, "then to the Anchorage guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { anchorage: ANC, "eagle-river": ANC, girdwood: ANC, fairbanks: G, juneau: G, kenai: G, kodiak: G, palmer: G, seward: G, wasilla: G };
for (const [t, g] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ak`], g, t);
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ak/this-weekend`], g + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-ak">x</a>`).includes(`href="${g}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/alaska"], G);
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/zoo-lights-anchorage-ak", "/christmas-events/visit-santa-at-santa-claus-house-north-pole-ak", "/christmas-events/bright-up-the-night-palmer-ak"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Alaska", "/christmas-events/alaska"], ["Palmer", "/christmas-events/palmer-ak"]])));
assert.ok(h.includes(`${G}">Alaska</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step repeats the state guide and drops");
const ha = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Alaska", "/christmas-events/alaska"], ["Anchorage", "/christmas-events/anchorage-ak"]])));
assert.ok(ha.includes(`${ANC}">Anchorage, Eagle River and Girdwood</a>`), "an Anchorage event names the Anchorage guide: " + ha);
console.log("ok   Alaska redirects wait for their guides (Anchorage falls back to the state guide), breadcrumbs name it, and event pages stay put");
