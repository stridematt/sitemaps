// North Dakota town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/north-dakota-regions.md). Run: node test/ndredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
const G = "/north-dakota-events/best-christmas-activities";
assert.equal(await M.guardedRedirect("/christmas-events/fargo-nd", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/fargo-nd", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["fargo", "west-fargo", "bismarck", "grand-forks", "minot"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-nd`], G, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-nd">x</a>`).includes(`href="${G}"`), t + " link");
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-nd/this-weekend`], G + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/north-dakota"], G);
for (const p of ["/christmas-events/santa-fly-in-fargo-nd", "/christmas-events/skate-with-santa-west-fargo-nd"]) assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["North Dakota", "/christmas-events/north-dakota"], ["Fargo", "/christmas-events/fargo-nd"]])));
assert.ok(h.includes(`${G}">North Dakota</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step that repeats the state guide drops");
console.log("ok   North Dakota redirects wait for the state guide, breadcrumbs name it, and event pages stay put");
