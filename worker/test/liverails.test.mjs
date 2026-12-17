// Christmas Lifetime Pass side banners on Christmas Live (src/liverails.js, Dec 16 2026). Run: node test/liverails.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveRails, LR_JS, LR_CSS, LR_BOX, LR_MIN_W, LR_NAME, LR_POINTS, LR_IMG, LR_HREF, LR_MOBILE, LR_MOBILE_MAX } from '../src/liverails.js';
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
    assert.equal(a.querySelector('.rtt-lr__n').textContent, LR_NAME); assert.equal(LR_NAME, 'Christmas Event Lifetime Pass');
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
// phones (Matt: "add a mobile version where it is right above live")
const livePage = '<html><head></head><body><main><div id="gifts">g</div>\n\n<div class="rally-globe" data-mode="full"></div>\n</main><footer>f</footer></body></html>';
const lout = liveRails(livePage);
await t('phones: one flat card sits right above the live block, closed until the script opens it', () => {
  assert.ok(lout.includes(LR_MOBILE + '<div class="rally-globe" data-mode="full"></div>'), 'directly before the live block'); assert.equal(liveRails(lout), lout);
  assert.ok(!out.includes('id="rtt-lr-m"'), 'no live block, no card');
  const a = new JSDOM(LR_MOBILE).window.document.querySelector('aside#rtt-lr-m');
  assert.ok(a.hidden); assert.equal(a.querySelector('a').getAttribute('href'), LR_HREF); assert.equal(a.querySelector('img').getAttribute('src'), LR_IMG);
  assert.equal(a.querySelector('.rtt-lrm__n').textContent, LR_NAME); assert.equal(a.querySelector('.rtt-lrm__l').textContent, LR_POINTS.join(' \u00b7 '));
  assert.match(a.querySelector('.rtt-lrm__b').textContent, /^Get the pass \u00b7 \$29\.99/); assert.ok(a.textContent.trim().split(/\s+/).length <= 20, 'not too much text');
  assert.equal(LR_MOBILE_MAX, 767); assert.ok(LR_CSS.includes('.rtt-lrm{display:none}@media(max-width:767px){#rtt-lr-m.rtt-lrm.is-on{display:block!important'), 'wins over the phone rule that hides what sits before the live block');
  assert.ok(LR_CSS.includes('html.rtt-adfree .rtt-lrm,html.rtt-kids-mode .rtt-lrm{display:none!important}')); assert.match(LR_CSS, /\.rtt-lrm__b\{[^}]*min-height:48px/);
});
const runM = (opts = {}) => {
  const dom = new JSDOM(opts.pass ? lout.replace('<html>', '<html class="rtt-adfree">') : lout, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) {
      w.matchMedia = (q) => ({ matches: /max-width/.test(q) ? opts.phone !== false : false, addEventListener() {} });
      w.IntersectionObserver = function (cb) { this.observe = (el) => { if (el.tagName === 'ASIDE') cb([{ isIntersecting: true }]); }; this.disconnect = () => {}; };
      w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p.placement]);
      if (opts.gate) w.rttAdGate = opts.gate;
    } });
  return dom.window;
};
await t('on the real page the card goes before the small script that precedes the live block, so the phone rule that hides the ads there still reaches them', () => {
  const real = '<html><head></head><body><div id="rtt-live-gifts">g</div><script data-cfasync="false" id="rtt-live-gifts-js">var x=1</script>\n\n<div class="rally-globe" data-mode="full"></div></body></html>';
  const o = liveRails(real);
  assert.ok(o.includes('<div id="rtt-live-gifts">g</div>' + LR_MOBILE + '<script data-cfasync="false" id="rtt-live-gifts-js">var x=1</script>\n\n<div class="rally-globe"'));
});
await t('a phone: the card opens, the rails stay closed, the view and the tap are counted', async () => {
  const w = runM(); await sleep(80); const d = w.document, m = d.getElementById('rtt-lr-m');
  assert.ok(!m.hidden && m.classList.contains('is-on')); assert.ok(!d.getElementById('rtt-lr-l').classList.contains('is-on'));
  assert.deepEqual(w.__ev, [['pass_banner_view', 'live_mobile_top']]);
  const a = m.querySelector('a'); a.addEventListener('click', (e) => e.preventDefault()); a.click(); assert.deepEqual(w.__ev[1], ['pass_banner_click', 'live_mobile_top']);
});
await t('a phone, pass holder or pass check not answered: the card stays closed', async () => {
  for (const o of [{ pass: true }, { gate: () => {} }]) { const w = runM(o); await sleep(80); assert.ok(!w.document.getElementById('rtt-lr-m').classList.contains('is-on')); }
});
await t('a computer: the card stays closed', async () => { const w = runM({ phone: false }); await sleep(80); assert.ok(w.document.getElementById('rtt-lr-m').hidden); });
await t('the script is plain ES5 text with no template characters', () => assert.ok(!/`|\$\{|=>/.test(LR_JS)));
console.log('\n' + n + ' passed');
