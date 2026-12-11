// Idaho town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/idaho-regions.md). Run: node test/idredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/idaho-events/best-christmas-activities";
const TV = "/idaho-events/boise/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/pocatello-id", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/pocatello-id", 10 * 60 * 1000, live), G);
// Idaho pass 2 (Dec 10 2026): the Treasure Valley towns go to the Boise guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/boise-id", 20 * 60 * 1000, only([G])), G, "Boise falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/nampa-id/this-weekend", 20 * 60 * 1000, only([G])), G + "/this-weekend", "weekend pages fall back too");
  assert.equal(await M.guardedRedirect("/christmas-events/boise-id", 40 * 60 * 1000, only([TV, G])), TV, "then to the Boise guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { boise: TV, meridian: TV, nampa: TV, caldwell: TV, kuna: TV, "coeur-d-alene": G, "idaho-falls": G, pocatello: G };
for (const [t, g] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-id"], g, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-id">x</a>`).includes(`href="${g}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-id/this-weekend"], g + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/idaho"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/idaho/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page, and Indonesian ("-id") pages, stay put
for (const p of ["/christmas-events/winter-garden-aglow-boise-id", "/christmas-events/kuna-new-year-gem-drop-id", "/christmas-events/jakarta-id", "/christmas-events/bali-id"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Idaho", "/christmas-events/idaho"], ["Pocatello", "/christmas-events/pocatello-id"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Idaho</a>'), h);
const hb = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Idaho", "/christmas-events/idaho"], ["Boise", "/christmas-events/boise-id"]])));
assert.ok(hb.includes(G + '">Idaho</a>') && hb.includes(TV + '">Boise and the Treasure Valley</a>'), "a Treasure Valley event names the state and the Boise guide: " + hb);
console.log("ok   Idaho redirects wait for their guides (Boise falls back to the state guide), breadcrumbs name it, and event pages stay put");
const RF = await import("../src/region-footer.js");
const glob = [{ hub: "boise-id", city: "Boise", n: 3 }, { hub: "jakarta-id", city: "Jakarta", n: 9 }, { hub: "bali-id", city: "Bali", n: 5 }];
assert.deepEqual(RF.rfLiveCities({ cities: glob }, "-id", "boise-id").map((c) => c.hub), ["boise-id"], "Indonesian hubs stay off the Idaho list");
console.log("ok   Idaho Christmas Live list leaves Indonesia out");
