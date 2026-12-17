// Christmas Lifetime Pass side banners on Christmas Live (src/liverails.js, Dec 16 2026). Run: node test/liverails.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveRails, LR_JS, LR_CSS, LR_BOX, LR_MIN_W, LR_NAME, LR_POINTS, LR_IMG, LR_HREF } from '../src/liverails.js';
import { PROMO } from '../src/pass-promo.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><main>x</main><footer>f</footer></body></html>';
const out = liveRails(page);

await t('added once, before </body>; both sides are the pass banner, with Rally in the wreath and few words', () => {
  assert.ok(out.endsWith('</script></body></html>') && liveRails(out) === out);
  const d = new JSDOM(LR_BOX).window.document, rails = [...d.querySelectorAll('aside.rtt-lr')];
  assert.deepEqual(rails.map((a) => a.id), ['rtt-lr-l', 'rtt-lr-r']);
  for (const a of rails) {
    assert.equal(a.querySelector('a').getAttribute('href'), LR_HREF); assert.equal(LR_HREF, '/ad-free');
    assert.equal(a.querySelector('img').getAttribute('src'), LR_IMG); assert.match(LR_IMG, /Rally_Takes_The_Train_Christmas\.png$/);
    assert.equal(a.querySelector('.rtt-lr__n').textContent, LR_NAME); assert.equal(LR_NAME, 'Christmas Lifetime Pass');
    assert.deepEqual([...a.querySelectorAll('li')].map((l) => l.textContent), LR_POINTS); assert.equal(LR_POINTS.length, 3);
    assert.equal(a.querySelector('.rtt-lr__p').textContent, (PROMO.code ? PROMO.now : PROMO.was) + 'one time');
    assert.ok(a.textContent.trim().split(/\s+/).length <= 20, 'not too much text');
    assert.ok(!/[–—!]|magical|viator|commission/i.test(a.textContent));
  }
  assert.ok(!/viator|vtrcdn/i.test(LR_BOX + LR_JS + LR_CSS), 'nothing of Viator is left');
  assert.ok(LR_CSS.includes('@media(min-width:' + LR_MIN_W + 'px)') && LR_CSS.startsWith('<style id="rtt-lr-css">.rtt-lr{display:none}'), 'hidden unless the screen is wide');
  assert.ok(LR_CSS.includes('html.rtt-adfree .rtt-lr,html.rtt-kids-mode .rtt-lr'));
  assert.ok(!/font:\d+ (?:[0-9]|10)(?:\.\d+)?px/.test(LR_CSS), 'no text under 11px');
});
const run = (opts = {}) => {
  const dom = new JSDOM(opts.pass ? out.replace('<html>', '<html class="rtt-adfree">') : out, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) {
      w.matchMedia = () => ({ matches: opts.wide !== false, addEventListener() {} });
      w.IntersectionObserver = function (cb) { this.observe = (el) => { if (el.tagName === 'ASIDE') cb([{ isIntersecting: true }]); }; this.disconnect = () => {}; };
      w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p.placement]);
      if (opts.gate) w.rttAdGate = opts.gate;
    } });
  return dom.window;
};
await t('a wide screen: both banners show, nothing is requested from anyone else, views and clicks are counted', async () => {
  const w = run(); await sleep(80); const d = w.document;
  assert.ok(d.getElementById('rtt-lr-l').classList.contains('is-on') && d.getElementById('rtt-lr-r').classList.contains('is-on'));
  assert.equal(d.querySelectorAll('script[src]').length, 0);
  assert.deepEqual(w.__ev, [['pass_banner_view', 'live_rail_left'], ['pass_banner_view', 'live_rail_right']]);
  const a = d.querySelector('#rtt-lr-r a'); a.addEventListener('click', (e) => e.preventDefault()); a.click();
  assert.deepEqual(w.__ev[2], ['pass_banner_click', 'live_rail_right']);
});
await t('a laptop or phone: the rails stay closed', async () => {
  const w = run({ wide: false }); await sleep(80);
  assert.ok(!w.document.getElementById('rtt-lr-l').classList.contains('is-on')); assert.equal(w.__ev, undefined);
});
await t('a pass holder never sees an offer for the pass', async () => {
  const w = run({ pass: true }); await sleep(80);
  assert.ok(w.document.getElementById('rtt-lr-l').hidden && w.document.getElementById('rtt-lr-r').hidden);
});
await t('the pass check decides: while it has not said "no pass", no banner', async () => {
  const w = run({ gate: () => {} }); await sleep(80);
  assert.ok(!w.document.getElementById('rtt-lr-l').classList.contains('is-on'));
});
await t('the script is plain ES5 text with no template characters', () => assert.ok(!/`|\$\{|=>/.test(LR_JS)));
console.log('\n' + n + ' passed');
