// Nevada town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/nevada-regions.md). Run: node test/nvredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/nevada-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/henderson-nv", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/henderson-nv", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["boulder-city", "carson-city", "henderson", "mesquite", "north-las-vegas", "pahrump", "sparks"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nv"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-nv">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-nv/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/nevada"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/nevada/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page, and the city guides, stay put
for (const p of ["/christmas-events/sparks-tree-lighting-ceremony-nv", "/christmas-events/santa-train-carson-city-nv", "/christmas-events/las-vegas-nv", "/christmas-events/reno-nv", "/nevada-events/las-vegas/best-christmas-activities"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Nevada", "/christmas-events/nevada"], ["Henderson", "/christmas-events/henderson-nv"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Nevada</a>'), h);
console.log("ok   Nevada redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
