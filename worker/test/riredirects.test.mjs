// Rhode Island town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/rhode-island-regions.md). Run: node test/riredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/rhode-island-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/providence-ri", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/providence-ri", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["bristol", "newport", "providence", "south-kingstown", "warwick", "westerly"]) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-ri"], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-ri">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "-ri/this-weekend"], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/rhode-island"], G);
assert.ok(M.redirectLinks('<a href="/christmas-events/rhode-island/this-weekend">x</a>').includes(G + '/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/holiday-lights-spectacular-providence-ri", "/christmas-events/holidays-at-the-newport-mansions-ri", "/christmas-events/festival-of-lights-mystic-ct"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Rhode Island", "/christmas-events/rhode-island"], ["Providence", "/christmas-events/providence-ri"]])));
assert.equal((h.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step: " + h);
assert.ok(h.includes(G + '">Rhode Island</a>'), h);
console.log("ok   Rhode Island redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
