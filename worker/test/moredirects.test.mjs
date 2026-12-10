// Missouri town pages wait for their guide, then point at it, and breadcrumbs name the guide. Run: node test/moredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/lees-summit-mo", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/lees-summit-mo", 10 * 60 * 1000, live), "/missouri-events/kansas-city-suburbs/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const G = (k) => k ? `/missouri-events/${k}/best-christmas-activities` : "/missouri-events/best-christmas-activities";
const want = { "lees-summit-mo": "kansas-city-suburbs", "independence-mo": "kansas-city-suburbs", "excelsior-springs-mo": "kansas-city-suburbs",
  "saint-charles-mo": "st-louis", "ballwin-mo": "st-louis", "ozark-mo": "springfield", "nixa-mo": "springfield",
  "branson-mo": "", "joplin-mo": "", "columbia-mo": "", "hannibal-mo": "", "missouri": "" };
for (const [t, g] of Object.entries(want)) {
  const to = G(g);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
}
// the old city pages are already gone (Kansas City, St. Louis, Springfield moved earlier) and other states' look-alikes stay
// Dec 10 2026: other states' look-alike towns may now go to their own state's guides (Illinois sends Springfield to its state
// guide); what matters here is that none of them goes to a Missouri guide
for (const t of ["springfield-il", "independence-ky", "liberty-tx"]) assert.ok(!/missouri-events/.test(M.RTT_GUARDED["/christmas-events/" + t] || ""), t);
// Dec 10 2026: Missouri City, Texas now goes to a Texas guide (the Texas finish); it must never go to a Missouri guide
assert.ok(!/missouri-events/.test(M.RTT_GUARDED["/christmas-events/missouri-city-tx"] || ""), "missouri-city-tx");
// Dec 10 2026: Columbia, South Carolina now goes to its own guide (South Carolina autopilot); it must not go to Missouri
assert.equal(M.RTT_GUARDED["/christmas-events/columbia-sc"], "/south-carolina-events/midlands/best-christmas-activities");
// event pages whose slugs end like a town are not touched
assert.ok(!M.redirectLinks(`<a href="/christmas-events/lane-of-lights-excelsior-springs-mo">x</a>`).includes("kansas-city-suburbs"), "event page link untouched");
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Missouri", "/christmas-events/missouri"], ["Liberty", "/christmas-events/liberty-mo"]])));
assert.ok(/>Lee(&#39;|'|&rsquo;)s Summit and the Kansas City Suburbs<\/a>/.test(h), h);
console.log("ok   Missouri redirects wait for the guides and breadcrumbs name them");
