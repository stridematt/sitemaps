// Maryland town pages wait for their guide, then point at it, and breadcrumbs name the guide (Dec 10 2026; docs/maryland-regions.md).
// Run: node test/mdredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const RF = await import("../src/region-footer.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/bethesda-md", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/bethesda-md", 10 * 60 * 1000, live), "/maryland-events/dc-suburbs/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "towson-md": "baltimore/", "catonsville-md": "baltimore/", "monkton-md": "baltimore/", "bethesda-md": "dc-suburbs/", "bowie-md": "dc-suburbs/",
  "greater-upper-marlboro-md": "dc-suburbs/", "annapolis-md": "annapolis-columbia/", "columbia-md": "annapolis-columbia/", "ellicott-city-md": "annapolis-columbia/",
  "frederick-md": "", "bel-air-md": "", "salisbury-md": "", "maryland": "" };
for (const [t, g] of Object.entries(want)) {
  const to = `/maryland-events/${g}best-christmas-activities`;
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// event pages whose slugs end in a town's name are not town pages; the Baltimore guide's old base is not a town page either
assert.ok(M.redirectLinks(`<a href="/christmas-events/holiday-lights-in-downtown-frederick-md">x</a>`).includes("holiday-lights-in-downtown-frederick-md"));
assert.equal(M.RTT_GUARDED["/christmas-events/baltimore-md"], undefined, "Baltimore keeps its own move");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Maryland", "/christmas-events/maryland"], ["Rockville", "/christmas-events/rockville-md"]])));
assert.ok(h.includes(">Bethesda, Rockville and the DC Suburbs</a>"), h);
// "-md" is Moldova too: a Maryland guide's Christmas Live chips leave Moldovan cities out
const chips = RF.rfLiveCities({ cities: [{ hub: "chisinau-md", city: "Chisinau", n: 9 }, { hub: "baltimore-md", city: "Baltimore", n: 3 }] }, "-md", "baltimore-md");
assert.deepEqual(chips.map((c) => c.hub), ["baltimore-md"]);
console.log("ok   Maryland redirects wait for the guides, breadcrumbs name them, Moldova stays out");
