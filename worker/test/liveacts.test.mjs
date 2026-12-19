// Christmas Live player on phones: one row of buttons (Dec 18 2026). Run: node test/liveacts.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveActs, LACTS_CSS, LACTS_JS } from '../src/liveacts.js';
import { liveApp } from '../src/liveapp.js';
const page = '<html><head></head><body></body></html>';
const out = liveActs(page);
assert.equal(out.split('id="rtt-lacts-css"').length, 2); assert.equal(liveActs(out), out); assert.ok(out.indexOf(LACTS_CSS) < out.indexOf('</head>'));
assert.ok(LACTS_CSS.startsWith('<style id="rtt-lacts-css">@media (max-width:520px){') && LACTS_CSS.endsWith('}</style>'), 'phones only');
assert.ok(/\.rgm \.info \.acts\{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;[^}]*touch-action:pan-x/.test(LACTS_CSS), 'one line that slides; vertical swipes stay with the player');
assert.ok(LACTS_CSS.includes('.rgm .info .acts>*{flex:none;height:44px;min-height:44px;'), '44px tap targets');
assert.ok(LACTS_CSS.includes('.rgm .info .acts>[hidden]{display:none}'), 'a hidden Get the app stays hidden');
assert.equal(liveApp(page).split('id="rtt-lacts-css"').length, 2, 'on the page with Get the app');
assert.ok(!/`|\$\{|=>/.test(LACTS_JS), 'plain ES5'); assert.equal(out.split('id="rtt-lacts-js"').length, 2);
{
  // a sideways drag on the row is kept from the player; an up or down swipe from the row, and anything elsewhere, is not
  const dom = new JSDOM(liveActs('<html><head></head><body><div class="rgm"><div class="stage"><div class="info"><p class="cap">c</p><div class="acts"><a class="fol">Follow</a><a class="pl">Plan</a></div></div></div></div></body></html>'), { runScripts: 'dangerously' });
  const w = dom.window, d = w.document, m = d.querySelector('.rgm'), acts = d.querySelector('.acts'), seen = [];
  let sw = 575; Object.defineProperty(acts, 'scrollWidth', { get: () => sw }); Object.defineProperty(acts, 'clientWidth', { get: () => 390 });
  for (const n of ['touchstart', 'touchmove', 'touchend']) m.addEventListener(n, () => seen.push(n));
  const fire = (el, n, x, y) => { const e = new w.Event(n, { bubbles: true }); e.touches = n === 'touchend' ? [] : [{ clientX: x, clientY: y }]; el.dispatchEvent(e); };
  const drag = (el, x1, y1) => { seen.length = 0; fire(el, 'touchstart', 300, 500); fire(el, 'touchmove', 300 + (x1 - 300) / 2, 500 + (y1 - 500) / 2); fire(el, 'touchmove', x1, y1); fire(el, 'touchend'); return seen.join(' '); };
  assert.equal(drag(acts.firstElementChild, 80, 505), 'touchstart', 'sideways on the row: the player sees the start and nothing more');
  assert.equal(drag(acts.firstElementChild, 305, 240), 'touchstart touchmove touchmove touchend', 'upward from the row: all of it');
  assert.equal(drag(d.querySelector('.cap'), 80, 505), 'touchstart touchmove touchmove touchend', 'sideways anywhere else: the player still changes video');
  sw = 300;
  assert.equal(drag(acts.firstElementChild, 80, 505), 'touchstart touchmove touchmove touchend', 'a row that fits (nothing to slide) is left alone');
  w.close();
}
console.log('ok   one row of buttons on phones\n\n1 passed');
