// The Alabama state guide's description leads with the state count and the cities Alabama searches name, and its
// confirmed box says "N of Alabama's biggest" (wk-cities descCities, foundTop). Run: node test/wkalseo.test.mjs
import assert from "node:assert/strict";
import { loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
const M = await import("../src/index.js");
await loadAllMoves(); freezeClock();
const AL = (await import("../src/wk-cities/alabama-al.js")).default;
assert.deepEqual(AL.descCities, ["Birmingham", "Huntsville", "Montgomery", "Mobile", "Tuscaloosa", "Dothan"]);
assert.equal(AL.h1Things, "Activities and Things to Do from Huntsville to Mobile");
const path = "/alabama-events/best-christmas-activities", U = "https://www.rallytakesthetrain.com" + path;
const card = (id, d, free) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="${free ? "free" : ""}" data-cal="{&quot;n&quot;:&quot;Event ${id}&quot;,&quot;d&quot;:[[&quot;${d}&quot;,&quot;10:00&quot;,&quot;&quot;,&quot;&quot;]]}"><h3>Event ${id}</h3><a class="rtt-evp-h" href="/christmas-events/${id}-al">x</a></section>`;
const html = `<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body><h1>Christmas Events in Alabama for Kids, Families and Couples (2026): 2 Activities and Things to Do from Huntsville to Mobile, 1 Free</h1><section class="rtt-conf"><p class="rtt-conf__h">2 Christmas events in Alabama, researched and confirmed</p></section>${card("a", "2026-12-12", true)}${card("b", "2026-12-13", false)}</body></html>`;
M.WK_POOL_N.set(path, { day: "2026-12-09", n: 75, fr: 17, at: Date.now() });
const g = M.guideSeo(html);
const desc = (g.match(/<meta name="description" content="([^"]*)"/) || [])[1];
assert.equal(desc, "75 Christmas events across Alabama in 2026, 17 free, in Birmingham, Huntsville, Montgomery, Mobile, Tuscaloosa and Dothan, with dates and prices.");
assert.ok(desc.length <= 158);
assert.match((g.match(/<title>([^<]*)/) || [])[1], /^Alabama Christmas Events 2026: 75 /);
assert.match((g.match(/<h1[^>]*>([^<]*)/) || [])[1], /: 75 Activities and Things to Do from Huntsville to Mobile, 17 Free$/);
assert.ok(g.includes(">2 of Alabama’s biggest Christmas events, researched and confirmed"), "the confirmed box explains its smaller number");
assert.ok(g.includes('<meta property="og:image" content="https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,g_auto,w_1200,h_630/'), "shared links get a picture");
assert.equal((g.match(/property="og:image"/g) || []).length, 1);
assert.ok(g.includes('<meta name="twitter:image"'));
// another state guide is untouched
const va = html.replace(/alabama/g, "virginia").replace(/Alabama/g, "Virginia").replace(/-al"/g, '-va"');
M.WK_POOL_N.set("/virginia-events/best-christmas-activities", { day: "2026-12-09", n: 280, fr: 90, at: Date.now() });
const gv = M.guideSeo(va);
assert.match((gv.match(/<meta name="description" content="([^"]*)"/) || [])[1], /^All 280 Christmas events/);
assert.ok(gv.includes(">2 Christmas events in Virginia, researched and confirmed"));
assert.ok(!gv.includes('property="og:image"'));
console.log("ok   Alabama state guide SEO\n1 passed");
