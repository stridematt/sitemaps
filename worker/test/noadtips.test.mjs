// Dec 9 2026: no ad-free tip on or beside a Google ad (noAdTips in src/index.js, run by siteDiet on every page)
import assert from "node:assert/strict";
import { siteDiet } from "../src/index.js";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const PILL = '<a class="rtt-af-link" href="/ad-free">Hide ads for $1 →</a>';
const page = `<html><head><title>x</title></head><body>
<script>(function(){var b=d.createElement('aside');b.innerHTML='<p class="rtt-ad__label">Advertisement${PILL}</p><ins class="adsbygoogle" data-ad-slot="1"></ins>';})();</script>
<script>(function(w,d){var state='guest';if(state!=='member'){[].forEach.call(d.querySelectorAll('.rtt-ad__label'),function(p){var a=d.createElement('a');a.className='rtt-af-link';p.appendChild(a)})}})(window,document);</script>
<!-- RTT auto ad note v6 (Nov 27, 2026, owner request). A message next to every AdSense AUTO ad. -->
<script>(function(w,d){ var CSS='.rtt-aan{max-width:760px}'; })(window,document);</script>
<!-- /RTT auto ad note v6 -->
<div class="rtt-house-ad" data-slides="gifts"></div>
<a href="/ad-free">Go ad-free</a>
</body></html>`;
for (const p of ["/museums/cincinnati-railroad-club", "/blog/some-post", "/christmas-events/chicago-il"]) {
  const o = siteDiet(page, p);
  t(`${p}: the auto ad note block is gone`, () => { assert.ok(!o.includes("auto ad note v6")); assert.ok(!o.includes("var CSS='.rtt-aan{")); });
  t(`${p}: no "Hide ads for $1" pill in ad labels`, () => { assert.ok(!o.includes(PILL)); assert.ok(o.includes('<p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle"')); });
  t(`${p}: the label script no longer adds a pill`, () => assert.ok(o.includes("if(false){[].forEach.call(d.querySelectorAll('.rtt-ad__label')")));
  t(`${p}: a style hides any pill or note that arrives another way, once`, () => assert.equal(o.split('id="rtt-no-ad-tips"').length - 1, 1));
  t(`${p}: the house ad and the plain /ad-free link stay`, () => { assert.ok(o.includes('class="rtt-house-ad"')); assert.ok(o.includes('<a href="/ad-free">Go ad-free</a>')); });
  t(`${p}: running it twice changes nothing`, () => assert.equal(siteDiet(o, p), o));
}
console.log(`noadtips: ${passed} passed`);
