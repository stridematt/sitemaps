// Kansas town pages wait for their guide, then point at it, and event breadcrumbs name the guide (Dec 10 2026,
// docs/kansas-regions.md). Run: node test/ksredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const live = async () => ({ status: 200 });
assert.equal(await M.guardedRedirect("/christmas-events/overland-park-ks", 1, async () => ({ status: 404 })), null, "no redirect before the guide is live");
assert.equal(await M.guardedRedirect("/christmas-events/overland-park-ks", 10 * 60 * 1000, live), "/kansas-events/johnson-county/best-christmas-activities");
await M.refreshGuards(20 * 60 * 1000, live);
const G = (k) => `/kansas-events/${k}/best-christmas-activities`, S = "/kansas-events/best-christmas-activities";
const want = { "overland-park-ks": G("johnson-county"), "olathe-ks": G("johnson-county"), "kansas-city-ks": G("johnson-county"), "leavenworth-ks": G("johnson-county"),
  "derby-ks": G("wichita"), "hutchinson-ks": G("wichita"), "newton-ks": G("wichita"), "lawrence-ks": G("topeka"),
  "mcpherson-ks": S, "manhattan-ks": S, "emporia-ks": S, "hays-ks": S };
for (const [t, to] of Object.entries(want)) {
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t], to, t);
  assert.ok(M.redirectLinks(`<a href="/christmas-events/${t}">x</a>`).includes(`href="${to}"`), t + " link");
  assert.equal(M.RTT_GUARDED["/christmas-events/" + t + "/this-weekend"], to + "/this-weekend", t + " weekend");
}
assert.equal(M.RTT_GUARDED["/christmas-events/kansas"], S);
assert.ok(M.redirectLinks('<a href="/christmas-events/kansas/this-weekend">x</a>').includes(S + '/this-weekend"'));
// event pages whose slugs end like a town page, Missouri's Kansas City and the old Wichita and Topeka town pages stay put
for (const p of ["/christmas-events/derby-christmas-parade-ks", "/christmas-events/kansas-city-mo", "/christmas-events/wichita-ks", "/christmas-events/topeka-ks", "/christmas-events/arkansas-city-ks"]) {
  assert.equal(M.RTT_GUARDED[p], undefined, p + " stays");
}
const page = (crumbs) => `<ol class="rvx-crumb">${crumbs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ol>`;
const h = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Kansas", "/christmas-events/kansas"], ["Olathe", "/christmas-events/olathe-ks"]])));
assert.ok(h.includes(">Overland Park and Johnson County</a>") && h.includes(S + '">Kansas</a>'), h);
const h2 = M.crumbTidy(M.redirectLinks(page([["Christmas Events", "/christmas-events-for-kids"], ["Kansas", "/christmas-events/kansas"], ["McPherson", "/christmas-events/mcpherson-ks"]])));
assert.equal((h2.match(/<li>/g) || []).length, 2, "a town the state guide took in drops its repeated step");
// Arkansas guides keep their own breadcrumbs
assert.ok(!/kansas-events\/best/.test(M.crumbTidy('<ol class="rvx-crumb"><li><a href="/arkansas-events/little-rock/best-christmas-activities">Little Rock</a></li></ol>')));
console.log("ok   Kansas redirects wait for the guides, breadcrumbs name them, and event pages stay put");
