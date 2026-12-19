// Christmas Live: Search events in the player, the plan does not load (Dec 18 2026). Run: node test/livesearch.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveSearch, LS_JS, LS_CSS, LS_LINK, LS_HREF } from '../src/livesearch.js';
import { liveBelow } from '../src/livelink.js';
import { PLAN_LOADER } from '../src/plan.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><div class="rally-globe" data-mode="full"></div></body></html>';

await t('added once, with the hidden link the search handler listens for', () => {
  const out = liveSearch(page);
  assert.equal(out.split('id="rtt-ls-js"').length, 2); assert.equal(out.split('id="rls-open"').length, 2); assert.equal(liveSearch(out), out);
  assert.ok(LS_LINK.includes('data-rtt-ss-open') && LS_LINK.includes('data-rtt-ss-how="live_player"') && LS_LINK.includes(`href="${LS_HREF}"`) && LS_LINK.includes(' hidden'));
  assert.ok(out.indexOf(LS_CSS) < out.indexOf('</head>'));
  assert.ok(!/`|\$\{|=>/.test(LS_JS), 'plain ES5');
  const full = '<html><head></head><body><div class="rally-globe" data-mode="full"></div><nav id="rlg-ctas"><a href="/x">x</a></nav>'
    + '<section id="rlg-glance" aria-labelledby="rlg-glance-h"><h2 id="rlg-glance-h">At a glance</h2></section>'
    + '<section id="rlg-now" aria-labelledby="rlg-now-h"><h2 id="rlg-now-h">Cities</h2><ul><li>x</li></ul></section>'
    + '<section id="rlg-about" aria-labelledby="rlg-about-h"><h2 id="rlg-about-h">How it works</h2><h3>Q?</h3><p>A.</p></section></body></html>';
  const lb = liveBelow(full);
  assert.ok(lb.includes('id="rtt-ls-js"'), 'on the Christmas Live page');
  assert.ok(lb.includes('Search events under each video') && !/Christmas plan\b(?! bar)/.test(lb.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, '')), 'the page copy no longer talks about the Christmas plan');
});
await t('one Search events button per video, before the event link; pressing it closes the player, then opens search', async () => {
  const dom = new JSDOM(liveSearch(page), { runScripts: 'dangerously', pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  let closed = 0, opened = 0, order = [];
  d.getElementById('rls-open').addEventListener('click', (e) => { e.preventDefault(); opened++; order.push('search'); });
  const m = d.createElement('div'); m.className = 'rgm';
  m.innerHTML = '<button class="x">x</button><div class="stage"><div class="info"><div class="acts"><a class="ig" href="#">Follow</a><a class="pl" href="/christmas-events/x">Plan a visit</a></div></div></div>';
  m.querySelector('.x').addEventListener('click', () => { closed++; order.push('close'); });
  d.body.appendChild(m); await sleep(150);
  const acts = m.querySelector('.acts'), b = acts.querySelector('.rls-btn');
  assert.ok(b && b.type === 'button' && b.textContent === 'Search events' && b.nextElementSibling.classList.contains('pl'));
  const more = d.createElement('div'); more.innerHTML = '<div class="acts"><a class="pl" href="/y">Plan a visit</a></div>'; m.querySelector('.stage').appendChild(more); await sleep(150);
  assert.equal(m.querySelectorAll('.rls-btn').length, 2, 'the next video gets its own, the first is not doubled');
  b.click(); await sleep(140);
  assert.deepEqual(order, ['close', 'search']); assert.equal(closed, 1); assert.equal(opened, 1);
  w.close();
});
await t('the Christmas plan does not load on Christmas Live any more', () => {
  const i = PLAN_LOADER.indexOf('window.__rttPlan2=1;'), j = PLAN_LOADER.indexOf('christmas-live-around-the-world');
  assert.ok(i > 0 && j > i && j - i < 60, 'the loader stops first thing on this page');
  assert.ok(/christmas-live-around-the-world\\\/\?\$\/\.test\(location\.pathname\)\)return;/.test(PLAN_LOADER));
  assert.ok(!/christmas-live-around-the-world[^;]*return 1;/.test(PLAN_LOADER), 'no longer forced on');
});
console.log('\n' + n + ' passed'); process.exit(0);
