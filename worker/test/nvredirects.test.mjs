// Nevada town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/nevada-regions.md). Run: node test/nvredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/nevada-events/best-christmas-activities";
const LV = "/nevada-events/las-vegas/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/mesquite-nv", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/mesquite-nv", 10 * 60 * 1000, live), G);
// Nevada pass 2 (Dec 10 2026): Henderson, North Las Vegas and Boulder City go to the Las Vegas city guide; if it is not live, to the state guide
{ const only = (ok) => async (u) => ({ status: ok.some((g) => u.includes(g + "?")) ? 200 : 404 });
  assert.equal(await M.guardedRedirect("/christmas-events/henderson-nv", 20 * 60 * 1000, only([G])), G, "Henderson falls back to the state guide while Las Vegas does not answer");
  assert.equal(await M.guardedRedirect("/christmas-events/henderson-nv", 40 * 60 * 1000, only([LV, G])), LV, "then to the Las Vegas guide");
}
await M.refreshGuards(60 * 60 * 1000, live);
const want = { "carson-city": G, mesquite: G, pahrump: G, sparks: G, henderson: LV, "north-las-vegas": LV, "boulder-city": LV };
for (const [t, g] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nv"], g, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-nv">x</a>`).includes(`href="${g}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nv/this-weekend"], g + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/nevada"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/nevada/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page, and the city guides, stay put
for (const p of ["/christmas-events/sparks-tree-lighting-ceremony-nv", "/christmas-events/santa-train-carson-city-nv", "/christmas-events/las-vegas-nv", "/christmas-events/reno-nv", "/nevada-events/las-vegas/best-christmas-activities"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Nevada", "/christmas-events/nevada"], ["Pahrump", "/christmas-events/pahrump-nv"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Nevada</a>'), h);
const hh = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Nevada", "/christmas-events/nevada"], ["Henderson", "/christmas-events/henderson-nv"]])));
assert.ok(hh.includes(LV + '">Las Vegas</a>'), "a Henderson event names the Las Vegas guide: " + hh);
console.log("ok   Nevada redirects wait for their guides (Henderson, North Las Vegas and Boulder City to Las Vegas), breadcrumbs name it, and event pages stay put");
