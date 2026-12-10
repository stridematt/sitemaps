// Idaho town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/idaho-regions.md). Run: node test/nvredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/idaho-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/boise-id", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/boise-id", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["boise", "caldwell", "coeur-d-alene", "idaho-falls", "kuna", "meridian", "nampa", "pocatello"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-id"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-id">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-id/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/idaho"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/idaho/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page, and Indonesian ("-id") pages, stay put
for (const p of ["/christmas-events/winter-garden-aglow-boise-id", "/christmas-events/kuna-new-year-gem-drop-id", "/christmas-events/jakarta-id", "/christmas-events/bali-id"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Idaho", "/christmas-events/idaho"], ["Boise", "/christmas-events/boise-id"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Idaho</a>'), h);
console.log("ok   Idaho redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
const RF = await import("../src/region-footer.js");
const glob = [{ hub: "boise-id", city: "Boise", n: 3 }, { hub: "jakarta-id", city: "Jakarta", n: 9 }, { hub: "bali-id", city: "Bali", n: 5 }];
assert.deepEqual(RF.rfLiveCities({ cities: glob }, "-id", "boise-id").map((c) => c.hub), ["boise-id"], "Indonesian hubs stay off the Idaho list");
console.log("ok   Idaho Christmas Live list leaves Indonesia out");
