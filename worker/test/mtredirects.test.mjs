// Montana town pages wait for the state guide, then point at it, event breadcrumbs name it, and Malta's "-mt" pages stay put
// (Dec 10 2026, docs/montana-regions.md). Run: node test/mtredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const { rfLiveCities } = await import("../src/region-footer.js");
const live = async () => ({ status: 200 });
const G = "/montana-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/missoula-mt", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/missoula-mt", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["billings", "bozeman", "missoula", "great-falls", "helena", "butte", "kalispell"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-mt`], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-mt">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-mt/this-weekend`], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/montana"], G);
// Malta's event pages end in "-mt" too: they stay put, links to them are untouched
for (const p of ["/christmas-events/christmas-in-the-capital-valletta-mt", "/christmas-events/santas-magical-night-in-qala-mt", "/christmas-events/bethlehem-fgajnsielem-mt", "/christmas-events/valletta-mt"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
// Montana's guide never offers Malta's Christmas Live videos
const lc = rfLiveCities({ cities: [{ hub: "valletta-mt", city: "Valletta", n: 9 }, { hub: "missoula-mt", city: "Missoula", n: 2 }, { hub: "qala-mt", city: "Qala", n: 3 }] }, "-mt", "missoula-mt");
assert.deepEqual(lc.map((c) => c.hub), ["missoula-mt"], "Malta left out of -mt");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Montana", "/christmas-events/montana"], ["Missoula", "/christmas-events/missoula-mt"]])));
assert.ok(h.includes(`${G}">Montana</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step that repeats the state guide drops");
console.log("ok   Montana redirects wait for the state guide, breadcrumbs name it, and Malta's -mt pages stay put");
