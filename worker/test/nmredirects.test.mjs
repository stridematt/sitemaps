// New Mexico town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/new-mexico-regions.md). Run: node test/nmredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const ABQ = "/new-mexico-events/albuquerque/best-christmas-activities", ST = "/new-mexico-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/santa-fe-nm", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/santa-fe-nm", 10 * 60 * 1000, live), ST);
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "belen-nm": ABQ, "bernalillo-nm": ABQ, "corrales-nm": ABQ, "rio-rancho-nm": ABQ, "los-lunas-nm": ABQ, "edgewood-nm": ABQ,
  "santa-fe-nm": ST, "las-cruces-nm": ST, "los-alamos-nm": ST, "carlsbad-nm": ST, "farmington-nm": ST, "roswell-nm": ST };
for (const [t, to] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/new-mexico"], ST);
assert.ok(M.redirectLinks('<a href="/christmas-events/new-mexico/this-weekend">x</a>').includes(ST + '/this-weekend"'));
// event pages whose slugs end like a town page stay put, and Carlsbad, California is not Carlsbad, New Mexico
for (const p of ["/christmas-events/la-luz-de-las-noches-santa-fe-nm", "/christmas-events/christmas-on-the-pecos-boat-tours-carlsbad-nm", "/christmas-events/rio-rancho-winterfest-nm", "/christmas-events/carlsbad-ca"]) {
  assert.notEqual(M.RTT_GUARDED[p], ST, p + " stays");
  assert.ok(!M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${ST}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New Mexico", "/christmas-events/new-mexico"], ["Corrales", "/christmas-events/corrales-nm"]])));
assert.ok(h.includes(">Albuquerque</a>") && h.includes(`${ST}">New Mexico</a>`), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["New Mexico", "/christmas-events/new-mexico"], ["Santa Fe", "/christmas-events/santa-fe-nm"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   New Mexico redirects wait for the guides, breadcrumbs name them, and event pages stay put");
