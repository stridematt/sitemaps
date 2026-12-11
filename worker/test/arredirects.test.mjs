// Arkansas town pages wait for their guide, then point at it, event breadcrumbs name the guide, and Argentina's "-ar" pages
// stay put (Dec 10 2026, docs/arkansas-regions.md). Run: node test/arredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const RF = await import("../src/region-footer.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/fayetteville-ar", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/fayetteville-ar", 10 * 60 * 1000, live), "/arkansas-events/northwest-arkansas/best-christmas-activities");
// Arkansas pass 2 (Dec 10 2026): Fort Smith goes to its new region guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  const FS = "/arkansas-events/fort-smith/best-christmas-activities", ST = "/arkansas-events/best-christmas-activities";
  assert.equal(await M.guardedRedirect("/christmas-events/fort-smith-ar", 12 * 60 * 1000, only([ST])), ST, "Fort Smith falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/fort-smith-ar/this-weekend", 12 * 60 * 1000, only([ST])), ST + "/this-weekend", "its weekend page falls back too");
  assert.equal(await M.guardedRedirect("/christmas-events/fort-smith-ar", 18 * 60 * 1000, only([FS, ST])), FS, "then to the Fort Smith guide");
}
await M.refreshGuards(30 * 60 * 1000, live);
const G = (k) => `/arkansas-events/${k}/best-christmas-activities`, S = "/arkansas-events/best-christmas-activities";
const want = { "fayetteville-ar": G("northwest-arkansas"), "springdale-ar": G("northwest-arkansas"), "rogers-ar": G("northwest-arkansas"), "bentonville-ar": G("northwest-arkansas"),
  "benton-ar": G("little-rock"), "bryant-ar": G("little-rock"), "conway-ar": G("little-rock"), "maumelle-ar": G("little-rock"), "north-little-rock-ar": G("little-rock"),
  "fort-smith-ar": G("fort-smith"), "jonesboro-ar": S, "hot-springs-ar": S, "searcy-ar": S, "marion-ar": S, "west-memphis-ar": S, "paragould-ar": S };
for (const [t, to] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/arkansas"], S);
assert.ok(M.redirectLinks('<a href="/christmas-events/arkansas/this-weekend">x</a>').includes(S + '/this-weekend"'));
// Argentina's -ar pages, event pages whose slugs end like a town page and the old Little Rock town page stay put
for (const p of ["/christmas-events/navidad-con-ninos-buenos-aires-ar", "/christmas-events/navidad-con-ninos-cordoba-ar", "/christmas-events/navidad-con-ninos-rosario-ar",
  "/christmas-events/el-cascanueces-teatro-colon-buenos-aires-ar", "/christmas-events/krismas-dubai-ar", "/christmas-events/van-buren-christmas-parade-ar", "/christmas-events/little-rock-ar"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
assert.ok(!M.redirectLinks('<a href="/christmas-events/navidad-con-ninos-mendoza-ar">x</a>').includes("arkansas-events"), "Argentine links untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Arkansas", "/christmas-events/arkansas"], ["Springdale", "/christmas-events/springdale-ar"]])));
assert.ok(h.includes(">Fayetteville and Northwest Arkansas</a>") && h.includes(S + '">Arkansas</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Arkansas", "/christmas-events/arkansas"], ["Jonesboro", "/christmas-events/jonesboro-ar"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
// Christmas Live chips: Arkansas guides never offer Argentina's videos
const L = { cities: [{ hub: "buenos-aires-ar", city: "Buenos Aires", n: 4 }, { hub: "navidad-con-ninos-cordoba-ar", city: "Cordoba", n: 2 }, { hub: "rosario-ar", city: "Rosario", n: 1 },
  { hub: "mar-del-plata-ar", city: "Mar del Plata", n: 1 }, { hub: "little-rock-ar", city: "Little Rock", n: 3 }, { hub: "fayetteville-ar", city: "Fayetteville", n: 1 }] };
assert.deepEqual(RF.rfLiveCities(L, "-ar").map((c) => c.hub), ["little-rock-ar", "fayetteville-ar"]);
console.log("ok   Arkansas redirects wait for the guides, breadcrumbs name them, and Argentina's -ar pages stay put");
