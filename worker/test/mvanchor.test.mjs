// Floating bars keep clear of Mediavine's bottom banner (Dec 18 2026). Run: node test/mvanchor.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { mvAnchor, MVA_JS, MVA_GAP } from '../src/mv-anchor.js';
import { mvInject } from '../src/mediavine.js';
import { LIVE_TAP_CSS } from '../src/livelink.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><p>x</p></body></html>';

await t('added once, before </body>, wherever the Mediavine helper is; not on the homepage', () => {
  const out = mvAnchor(page); assert.equal(out.split('id="rtt-mva-js"').length, 2); assert.equal(mvAnchor(out), out);
  assert.ok(!/`|\$\{|=>/.test(MVA_JS), 'plain ES5');
  assert.equal(mvInject(page, '/christmas-events').split('id="rtt-mva-js"').length, 2);
  assert.ok(!mvInject(page, '/').includes('rtt-mva-js'));
});
await t('writes the banner height while it is docked, 0 again when it goes, and leaves a page with no banner alone', async () => {
  const dom = new JSDOM(mvAnchor(page), { runScripts: 'dangerously', pretendToBeVisual: true });
  const w = dom.window, d = w.document, H = d.documentElement;
  Object.defineProperty(w, 'innerHeight', { value: 664 });
  await sleep(560); assert.equal(H.style.getPropertyValue('--rtt-anch'), '', 'no banner: nothing written');
  const a = d.createElement('div'); a.className = 'adhesion_wrapper'; let box = { top: 614, bottom: 664, height: 50, width: 390 };
  a.getBoundingClientRect = () => box; d.body.appendChild(a);
  await sleep(560); assert.equal(H.style.getPropertyValue('--rtt-anch'), '50px'); assert.equal(H.style.getPropertyValue('--rtt-anch-gap'), MVA_GAP + 'px');
  H.style.setProperty('--rtt-anch', '0px');   // the old AdSense watcher writing over it
  await sleep(560); assert.equal(H.style.getPropertyValue('--rtt-anch'), '50px', 'put back on the next tick');
  box = { top: 0, bottom: 0, height: 0, width: 0 };   // the visitor closed the banner
  await sleep(560); assert.equal(H.style.getPropertyValue('--rtt-anch'), '0px'); assert.equal(H.style.getPropertyValue('--rtt-anch-gap'), '0px');
  w.close();
});
await t('Christmas Live: the "Scroll down for the live globe" pill rides above the banner', () => {
  const a = LIVE_TAP_CSS.indexOf('a.rg-sc{bottom:calc(18px + var(--rtt-anch,0px) + var(--rtt-anch-gap,0px))!important}');
  const b = LIVE_TAP_CSS.indexOf('body:has(.rpl-bar.is-on) a.rg-sc{bottom:calc(84px');
  assert.ok(a > 0 && b > a, 'the plan bar rule still comes after and wins');
});
console.log('\n' + n + ' passed'); process.exit(0);
