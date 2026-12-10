// Oklahoma town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/oklahoma-regions.md). Run: node test/okredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/broken-arrow-ok", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/broken-arrow-ok", 10 * 60 * 1000, live), "/oklahoma-events/tulsa/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const want = { "tulsa-ok": "tulsa", "broken-arrow-ok": "tulsa", "owasso-ok": "tulsa", "sapulpa-ok": "tulsa", "bartlesville-ok": "tulsa",
  "edmond-ok": "oklahoma-city", "yukon-ok": "oklahoma-city", "midwest-city-ok": "oklahoma-city", "norman-ok": "oklahoma-city", "el-reno-ok": "oklahoma-city", "shawnee-ok": "oklahoma-city",
  "ardmore-ok": null, "enid-ok": null, "lawton-ok": null, "muskogee-ok": null, "ponca-city-ok": null, "stillwater-ok": null };
for (const [t, g] of Object.entries(want)) {
  const to = g ? `/oklahoma-events/${g}/best-christmas-activities` : "/oklahoma-events/best-christmas-activities";
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/oklahoma"], "/oklahoma-events/best-christmas-activities");
assert.ok(M.redirectLinks('<a href="/christmas-events/oklahoma/this-weekend">x</a>').includes('/oklahoma-events/best-christmas-activities/this-weekend"'));
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/botanic-garden-of-lights-tulsa-ok", "/christmas-events/owasso-christmas-parade-ok", "/christmas-events/holiday-in-the-park-lawton-ok"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Oklahoma", "/christmas-events/oklahoma"], ["Broken Arrow", "/christmas-events/broken-arrow-ok"]])));
assert.ok(h.includes(">Tulsa and Green Country</a>") && h.includes('/oklahoma-events/best-christmas-activities">Oklahoma</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Oklahoma", "/christmas-events/oklahoma"], ["Enid", "/christmas-events/enid-ok"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
console.log("ok   Oklahoma redirects wait for the guides, breadcrumbs name them, and event pages stay put");
