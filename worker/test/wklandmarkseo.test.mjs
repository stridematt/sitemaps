// The lowest-CTR big guides (Dec 10 2026) name their landmark first in the title and the towns in the description,
// only while the landmark is on the guide (wk-cities titleTpl, descTpl, needsLandmark). Run: node test/wklandmarkseo.test.mjs
import assert from "node:assert/strict";
import { loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
const M = await import("../src/index.js");
await loadAllMoves(); freezeClock();
const card = (id, d, free) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="${free ? "free" : ""}" data-cal="{&quot;n&quot;:&quot;${id}&quot;,&quot;d&quot;:[[&quot;${d}&quot;,&quot;10:00&quot;,&quot;&quot;,&quot;&quot;]]}"><h3>${id}</h3><a class="rtt-evp-h" href="/christmas-events/${id}-al">x</a></section>`;
const page = (path, city, names) => { const U = "https://www.rallytakesthetrain.com" + path; return `<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body><h1>Christmas Events in ${city} for Kids, Families and Couples (2026): 2 Activities, 1 Free</h1><section class="rtt-conf"><p class="rtt-conf__h">2 Christmas events in ${city}, researched and confirmed</p></section>${names.map((x, i) => card(x, "2026-12-1" + (2 + i), i === 0)).join("")}</body></html>`; };
const seo = (h) => { const g = M.guideSeo(h); return { t: (g.match(/<title>([^<]*)/) || [])[1], d: (g.match(/<meta name="description" content="([^"]*)"/) || [])[1] }; };
const A = "/texas-events/austin/best-christmas-activities";
M.WK_POOL_N.set(A, { day: "2026-12-10", n: 57, fr: 20, at: Date.now() });
const on = seo(page(A, "Austin", ["Austin Trail of Lights", "Other Event"]));
assert.equal(on.t, "Austin Christmas Events 2026: Trail of Lights and 1 More");
assert.match(on.d, /^2 Christmas events in and around Austin for 2026, 1 free, with the Trail of Lights/);
assert.ok(on.d.length <= 158 && on.t.length <= 60);
const off = seo(page(A, "Austin", ["Some Event", "Other Event"]));
assert.ok(!/Trail of Lights/.test(off.t) && !/Trail of Lights/.test(off.d), "no landmark on the guide, no landmark in the title");
for (const [p, city, lm, re] of [["/texas-events/dallas/best-christmas-activities", "DFW", "Dallas Zoo Lights", /^DFW Christmas Events 2026: Dallas Zoo Lights/], ["/louisiana-events/new-orleans/best-christmas-activities", "New Orleans", "The Polar Express Train Ride", /^New Orleans Christmas Events 2026: Polar Express/]]) {
  M.WK_POOL_N.set(p, { day: "2026-12-10", n: 40, fr: 8, at: Date.now() });
  const s = seo(page(p, city, [lm, "Other Event"]));
  assert.match(s.t, re); assert.ok(s.t.length <= 60 && s.d.length <= 158, s.t + " | " + s.d);
}
console.log("ok   landmark titles\n1 passed");
// the flagship guides without a weekend page lead with their season count too (guideSeasonSeo)
{ const names = ["Holiday Lights Walk", "Santa Breakfast", "Tree Lighting", "Train Show", "Ice Rink"];
  const pg = (p, c) => page(p, c, names).replace(/<h1>[^<]*<\/h1>/, `<h1>Christmas Events in ${c} for Kids, Families and Couples (2026): 9 Activities, 3 Free</h1>`);
  for (const [p, c, re] of [["/washington-events/tacoma/best-christmas-activities", "Tacoma", /^Tacoma Christmas Events 2026: 5 Activities for Kids, 1 Free$/], ["/united-kingdom-events/london/best-christmas-activities", "London", /^London Christmas Events 2026: 5 Activities for Kids, 1 Free$/]]) {
    const g = M.guideSeo(pg(p, c)), t = (g.match(/<title>([^<]*)/) || [])[1], d = (g.match(/<meta name="description" content="([^"]*)"/) || [])[1];
    assert.match(t, re, t); assert.match(d, new RegExp(`^All 5 Christmas events (for kids )?in and near ${c} for 2026, 1 free`), d); assert.ok(d.length <= 158);
    assert.match((g.match(/<h1[^>]*>([^<]*)/) || [])[1], /: 5 Activities, 1 Free$/);
  }
  console.log("ok   count-led flagship titles");
}
