// Louisiana town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/louisiana-regions.md). Run: node test/laredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/slidell-la", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/slidell-la", 10 * 60 * 1000, live), "/louisiana-events/northshore/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "metairie-la": "new-orleans", "kenner-la": "new-orleans", "chalmette-la": "new-orleans", "laplace-la": "new-orleans", "gretna-la": "new-orleans",
  "bossier-city-la": "shreveport", "haughton-la": "shreveport", "minden-la": "shreveport",
  "slidell-la": "northshore", "mandeville-la": "northshore", "covington-la": "northshore", "madisonville-la": "northshore", "hammond-la": "northshore",
  "lafayette-la": "acadiana", "new-iberia-la": "acadiana", "morgan-city-la": "acadiana", "houma-la": "acadiana", "lake-charles-la": "acadiana",
  "natchitoches-la": null, "monroe-la": null, "ruston-la": null, "alexandria-la": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/louisiana-events/${g}/best-christmas-activities` : "/louisiana-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/louisiana"], "/louisiana-events/best-christmas-activities");
// event pages whose slugs end like a town page, and the city guides' old bases, stay put
for (const p of ["/christmas-events/ruston-christmas-parade-la", "/christmas-events/kenners-magical-christmas-village-la", "/christmas-events/new-orleans-la", "/christmas-events/shreveport-la", "/christmas-events/baton-rouge-la"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Louisiana", "/christmas-events/louisiana"], ["Mandeville", "/christmas-events/mandeville-la"]])));
assert.ok(h.includes(">Slidell, Mandeville and the Northshore</a>") && h.includes('/louisiana-events/best-christmas-activities">Louisiana</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Louisiana", "/christmas-events/louisiana"], ["Ruston", "/christmas-events/ruston-la"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Louisiana redirects wait for the guides, breadcrumbs name them, and event pages stay put");
