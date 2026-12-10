// Mississippi town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/mississippi-regions.md). Run: node test/msredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/mississippi-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/oxford-ms", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/oxford-ms", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["columbus", "gulfport", "hernando", "horn-lake", "jackson", "laurel", "madison", "meridian", "natchez", "olive-branch", "oxford", "ridgeland", "southaven", "tupelo"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ms`], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-ms">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-ms/this-weekend`], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/mississippi"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/mississippi/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/oxford-on-ice-ms", "/christmas-events/gulfport-harbor-lights-winter-festival-ms", "/christmas-events/madison-christmas-parade-ms"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Mississippi", "/christmas-events/mississippi"], ["Oxford", "/christmas-events/oxford-ms"]])));
assert.ok(h.includes(`${G}">Mississippi</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Mississippi redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
