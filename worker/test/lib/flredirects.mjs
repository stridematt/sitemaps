// Florida pass 1 (Orlando and Central Florida) town pages wait for their guide, then point at it, and breadcrumbs name the
// guide. Imported by wk-city-seminole-county-fl.test.mjs, so CI runs it without a new line in .github/workflows/worker.yml
// (other states' passes edit that line at the same time).
import assert from "node:assert/strict";
const M = await import("../../src/index.js");
export async function flRedirects() {
  const live = async () => ({ status: 200 });
  assert.equal(await M.guardedRedirect("/christmas-events/oviedo-fl", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
  assert.equal(await M.guardedRedirect("/christmas-events/oviedo-fl", 10 * 60 * 1000, live), "/florida-events/sanford/best-christmas-activities");
  await M.refreshGuards(20 * 60 * 1000, live);
  const want = { "sanford-fl": "sanford", "deland-fl": "sanford", "clermont-fl": "lake-county", "the-villages-fl": "lake-county", "melbourne-fl": "space-coast",
    "kissimmee-fl": "orlando", "winter-park-fl": "orlando", "daytona-beach-fl": "port-orange" };
  for (const [t, g] of Object.entries(want)) {
    const to = `/florida-events/${g}/best-christmas-activities`;
    assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
    assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
    assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  }
  // Dec 10 2026: the Florida finish merged the rest of the state (worker/test/flredirects.test.mjs checks those towns)
  for (const [t, g] of [["lakeland-fl", "/florida-events/lakeland/best-christmas-activities"], ["tallahassee-fl", "/florida-events/tallahassee/best-christmas-activities"], ["ocala-fl", "/florida-events/best-christmas-activities"], ["florida", "/florida-events/best-christmas-activities"]]) assert.equal(M.RTT_GUARDED["/christmas-events/" + t], g, t + " goes to its finish guide");
  const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
  const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Florida", "/christmas-events/florida"], ["Melbourne", "/christmas-events/melbourne-fl"]])));
  assert.ok(h.includes(">Melbourne and the Space Coast</a>"), h);
  console.log("ok   Florida pass 1 redirects wait for the guides and breadcrumbs name them");
}
