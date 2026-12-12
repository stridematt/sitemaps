// Viator side banners on Christmas Live (src/liverails.js, Dec 12 2026). Run: node test/liverails.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveRails, LR_JS, LR_CSS, LR_BOX, LR_MIN_W } from '../src/liverails.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><main>x</main><footer>f</footer></body></html>';
const out = liveRails(page);

await t('added once, before </body>, left is banner1 and right is banner3', () => {
  assert.ok(out.endsWith('</script></body></html>') && liveRails(out) === out);
  assert.match(LR_BOX, /id="rtt-lr-l"[^>]*data-lr-sel="banner1"[\s\S]*id="rtt-lr-r"[^>]*data-lr-sel="banner3"/);
  assert.ok(LR_CSS.includes('@media(min-width:' + LR_MIN_W + 'px)') && LR_CSS.startsWith('<style id="rtt-lr-css">.rtt-lr{display:none}'), 'hidden unless the screen is wide');
  assert.ok(LR_CSS.includes('html.rtt-adfree .rtt-lr,html.rtt-kids-mode .rtt-lr'));
  assert.ok(!/font:\d+ (?:[0-9]|1[01])px/.test(LR_CSS), 'no text under 12px');
});
const run = (opts = {}) => {
  const dom = new JSDOM(opts.pass ? out.replace('<html>', '<html class="rtt-adfree">') : out, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) {
      w.matchMedia = () => ({ matches: opts.wide !== false, addEventListener() {} });
      w.IntersectionObserver = function () { this.observe = () => {}; this.disconnect = () => {}; };
      w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p.placement]);
      if (opts.gate) w.rttAdGate = opts.gate;
    } });
  return dom.window;
};
await t('a wide screen: both Viator tags are written exactly as Viator hands them out, and the script is asked for once', async () => {
  const w = run(); await sleep(80);
  const tags = [...w.document.querySelectorAll('div[data-id="viator-banner"]')];
  assert.deepEqual(tags.map((b) => [b.getAttribute('data-partner-id'), b.getAttribute('data-url'), b.getAttribute('data-banner-width'), b.getAttribute('data-banner-height'), b.getAttribute('data-banner-language'), b.getAttribute('data-banner-selection')]),
    [['P00336553', 'https://www.viator.com/', '120', '600', 'en', 'banner1'], ['P00336553', 'https://www.viator.com/', '120', '600', 'en', 'banner3']]);
  assert.equal(w.document.querySelectorAll('script[src="https://partners.vtrcdn.com/static/scripts/banners/banners.js"]').length, 1);
  assert.ok(w.document.getElementById('rtt-lr-l').contains(tags[0]) && w.document.getElementById('rtt-lr-r').contains(tags[1]));
});
await t('a laptop or phone: nothing is written and nothing is requested', async () => {
  const w = run({ wide: false }); await sleep(80);
  assert.equal(w.document.querySelectorAll('div[data-id="viator-banner"], script[src*="vtrcdn"]').length, 0);
});
await t('a pass holder: nothing is requested and the rails are closed', async () => {
  const w = run({ pass: true }); await sleep(80);
  assert.equal(w.document.querySelectorAll('div[data-id="viator-banner"], script[src*="vtrcdn"]').length, 0);
  assert.ok(w.document.getElementById('rtt-lr-l').hidden && w.document.getElementById('rtt-lr-r').hidden);
});
await t('the site ad gate decides: a gate that never opens means no banner', async () => {
  const w = run({ gate: () => {} }); await sleep(80);
  assert.equal(w.document.querySelectorAll('div[data-id="viator-banner"], script[src*="vtrcdn"]').length, 0);
});
await t('the script is plain ES5 text with no template characters', () => assert.ok(!/`|\$\{|=>/.test(LR_JS)));
console.log('\n' + n + ' passed');
