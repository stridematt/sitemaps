// Kentucky town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/kentucky-regions.md). "-ky" is also the Cayman Islands: Cayman pages stay put. Run: node test/kyredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const RF = await import("../src/region-footer.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/lexington-ky", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/lexington-ky", 10 * 60 * 1000, live), "/kentucky-events/lexington/best-christmas-activities");
// Kentucky pass 3 (Dec 10 2026): Bowling Green goes to its new guide once it answers 200; until then, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  const BG = "/kentucky-events/bowling-green/best-christmas-activities", ST = "/kentucky-events/best-christmas-activities";
  assert.equal(await M.guardedRedirect("/christmas-events/bowling-green-ky", 12 * 60 * 1000, only([ST])), ST, "Bowling Green falls back to the state guide while its guide is not live");
  assert.equal(await M.guardedRedirect("/christmas-events/bowling-green-ky/this-weekend", 12 * 60 * 1000, only([ST])), ST + "/this-weekend", "its weekend page falls back too");
  assert.equal(await M.guardedRedirect("/christmas-events/bowling-green-ky", 18 * 60 * 1000, only([BG, ST])), BG, "then to the Bowling Green guide");
}
await M.refreshGuards(30 * 60 * 1000, live);
const want = { "lexington-ky": "lexington", "frankfort-ky": "lexington", "danville-ky": "lexington",
  "jeffersontown-ky": "louisville", "saint-matthews-ky": "louisville", "crestwood-ky": "louisville", "la-grange-ky": "louisville",
  "simpsonville-ky": "louisville", "shepherdsville-ky": "louisville",
  "bowling-green-ky": "bowling-green", "owensboro-ky": null, "elizabethtown-ky": null, "radcliff-ky": null, "bardstown-ky": null,
  "hopkinsville-ky": null, "henderson-ky": null, "paducah-ky": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/kentucky-events/${g}/best-christmas-activities` : "/kentucky-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
for (const t of ["hebron-ky", "union-ky"]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], "/ohio-events/cincinnati/best-christmas-activities", t);
assert.equal(M.RTT_GUARDED["/christmas-events/kentucky"], "/kentucky-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/kentucky/this-weekend">x</a>').includes('/kentucky-events/best-christmas-activities/this-weekend"'));
// Cayman Islands pages and Kentucky event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/camana-bay-holiday-market-ky", "/christmas-events/santa-photos-at-camana-bay-ky", "/christmas-events/west-bay-ky",
  "/christmas-events/southern-lights-holiday-festival-lexington-ky", "/christmas-events/light-up-la-grange-ky", "/christmas-events/lawrenceburg-christmas-market-ky"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
// Christmas Live chips on Kentucky guides never offer Cayman Islands hubs
const G = [{ hub: "camana-bay-ky", city: "Camana Bay", n: 9 }, { hub: "lexington-ky", city: "Lexington", n: 2 }, { hub: "george-town-ky", city: "George Town", n: 5 }];
assert.deepEqual(RF.rfLiveCities({ cities: G }, "-ky", "lexington-ky").map((c) => c.hub), ["lexington-ky"]);
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Kentucky", "/christmas-events/kentucky"], ["Frankfort", "/christmas-events/frankfort-ky"]])));
assert.ok(h.includes(">Lexington and the Bluegrass</a>") && h.includes('/kentucky-events/best-christmas-activities">Kentucky</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Kentucky", "/christmas-events/kentucky"], ["Owensboro", "/christmas-events/owensboro-ky"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Kentucky redirects wait for the guides, breadcrumbs name them, and the Cayman Islands' pages stay put");
