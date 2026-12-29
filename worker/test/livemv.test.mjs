// Mediavine slots between the sections of Christmas Live (Dec 18 2026). Run: node test/livemv.test.mjs
import assert from 'node:assert/strict';
import { liveBelow, LIVE_MV, LIVE_TOP_HTML, LIVE_TRUST_HTML, LIVE_HOW_HTML, LIVE_FINALE_HTML, LIVE_APP_HTML, LIVE_STORY_HTML, LIVE_HUBS_HTML, LIVE_X_CSS } from '../src/livelink.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const page = '<html><head></head><body><div class="rally-globe" data-mode="full"></div><nav id="rlg-ctas"><a href="/x">x</a></nav>'
  + '<section id="rlg-glance" aria-labelledby="rlg-glance-h"><h2 id="rlg-glance-h">At a glance</h2></section>'
  + '<section id="rlg-now" aria-labelledby="rlg-now-h"><h2 id="rlg-now-h">Cities</h2><ul><li>x</li></ul></section>'
  + '<section id="rlg-about" aria-labelledby="rlg-about-h"><h2 id="rlg-about-h">How it works</h2><h3>Q?</h3><p>A.</p></section></body></html>';
const out = liveBelow(page);

t('the slot is the site\'s Mediavine slot, with an id', () => {
  assert.equal(LIVE_MV(1), '<aside class="rtt-ad rtt-ad--mv mv-ad-slot rlg-mv" id="rlg-mv1" aria-label="Advertisement"></aside>');
  assert.ok(LIVE_X_CSS.includes('aside.rtt-ad.rtt-ad--mv.rlg-mv:has(*){margin-top:56px}'), 'room only once it is filled');
});
t('three slots, each once, each between two sections and never inside one', () => {
  for (const k of [1, 2, 3]) assert.equal(out.split(LIVE_MV(k)).length, 2, 'slot ' + k);
  assert.ok(LIVE_TOP_HTML.includes(LIVE_TRUST_HTML + LIVE_MV(1) + LIVE_HOW_HTML), 'after Made by parents');
  assert.ok(LIVE_TOP_HTML.includes(LIVE_FINALE_HTML + LIVE_MV(2) + LIVE_APP_HTML), 'after Christmas Eve');
  assert.ok(out.includes('</section>' + LIVE_MV(3) + LIVE_HUBS_HTML), 'after the questions, before the guides');
  for (const k of [1, 2, 3]) { const i = out.indexOf(LIVE_MV(k)); assert.ok(out.slice(i - 10, i) === '</section>' && out.slice(i + LIVE_MV(k).length).startsWith('<section'), 'slot ' + k + ' sits between sections'); }
});
t('one slot after Matt\'s story, where the Audible and Prime cards were until Dec 29 2026; none inside it', () => {
  const i = out.indexOf(LIVE_STORY_HTML); assert.ok(i > 0);
  assert.ok(!LIVE_STORY_HTML.includes('mv-ad-slot'));
  assert.ok(out.slice(i + LIVE_STORY_HTML.length).startsWith(LIVE_MV(0)) && !out.includes('rtt-live-ad"'), 'a Mediavine slot, no house cards');
});
t('runs once', () => assert.equal(liveBelow(out), out));
console.log('\n' + n + ' passed');
