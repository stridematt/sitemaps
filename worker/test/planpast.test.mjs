import assert from "node:assert";
import { planPast } from "../src/index.js";
const cal = (d) => `data-cal="{&quot;n&quot;:&quot;x&quot;,&quot;d&quot;:[[&quot;${d}&quot;,&quot;&quot;,&quot;&quot;,&quot;&quot;]]}"`;
const card = (id, d, slug) => `<section class="rtt-pe-ride" id="${id}" ${cal(d)}><a href="/christmas-events/${slug}">x</a></section>`;
const page = `<p>top</p><section class="h rtt-plan" id="rtt-days"><details class="rtt-pl__d" data-plan="kids" open><summary>k</summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Saturday, December 5, downtown.</p><ol class="rtt-pl__l"><li><b><a href="#ev-a" data-card="">A</a></b></li><li><b>Lunch</b></li><li><b><a href="#ev-b" data-card="">B</a></b></li></ol></div></details></section>`
  + `<section class="h rtt-plan rtt-plan--calm" id="rtt-calm"><div class="rtt-plan__cols"><div class="rtt-plan__g"><h3>Quiet</h3><ul><li><a href="/christmas-events/a-slug">A page</a></li></ul></div><div class="rtt-plan__g"><h3>Other</h3><ul><li><a href="#ev-b">B</a></li></ul></div></div></section>`
  + `<section class="h rtt-plan rtt-plan--train" id="rtt-trains"><ul><li><a href="#ev-a">A train</a></li></ul></section>`
  + card("ev-a", "2026-12-05", "a-slug") + card("ev-b", "2026-12-20", "b-slug");
assert.equal(planPast(page, "2026-12-04"), page);                       // nothing over: unchanged
const o = planPast(page, "2026-12-06");
assert.ok(!o.includes('<li><b><a href="#ev-a"') && o.includes('href="#ev-b" data-card'));   // ended stop out, live stop stays
assert.ok(o.includes("<li><b>Lunch</b></li>"));                          // stops with no card stay
assert.ok(!o.includes("<h3>Quiet</h3>") && o.includes("<h3>Other</h3>")); // emptied list goes with its heading
assert.ok(o.includes('<li><a href="#ev-a">A train</a></li>'));           // trains untouched
assert.ok(o.includes('class="rtt-pl__past"') && planPast(o, "2026-12-06") === o);   // past day noted once
assert.equal((o.match(/<section class="rtt-pe-ride/g) || []).length, 2);
console.log("ok plan past");
