// Hawaii town pages wait for the state guide, then point at it, and event breadcrumbs name it (Dec 10 2026,
// docs/hawaii-regions.md). Run: node test/hiredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const G = "/hawaii-events/best-christmas-activities", live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/honolulu-hi", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/honolulu-hi", 10 * 60 * 1000, live), G);
await M.refreshGuards(20 * 60 * 1000, live);
for (const t of ["aiea", "ewa-beach", "haleiwa", "hawaii-kai", "hilo", "honolulu", "kailua", "kaneohe", "kapolei", "kauai", "mililani", "ocean-view", "pearl-city", "waianae", "waipahu"]) {
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-hi`], G, t);
  assert.equal(M.RTT_GUARDED[`/christmas-events/${t}-hi/this-weekend`], G + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}-hi">x</a>`).includes(`href="${G}"`), t + " link");
}
assert.equal(M.RTT_GUARDED["/christmas-events/hawaii"], G);
// event pages whose slugs end like a town page stay put
for (const p of ["/christmas-events/haleiwa-christmas-parade-hi", "/christmas-events/the-nutcracker-honolulu-hi", "/christmas-events/hawaii-kai-marina-hi"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
  assert.ok(M.redirectLinks(`<a href="${p}">x</a>`).includes(`href="${p}"`), p + " link stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Hawaii", "/christmas-events/hawaii"], ["Honolulu", "/christmas-events/honolulu-hi"]])));
assert.ok(h.includes(`${G}">Hawaii</a>`), h);
assert.equal((h.match(/<li>/g) || []).length, 2, "the town step repeats the state guide and drops");
console.log("ok   Hawaii redirects wait for the guide, breadcrumbs name it, and event pages stay put");
