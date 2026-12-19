// Christmas Live: fewer things floating over the page (Dec 18 2026). Run: node test/livecalm.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveCalm, LC_JS, LC_CSS, LC_COOKIE_MS } from '../src/livecalm.js';
import { giftpopInject, GIFTPOP_ON } from '../src/giftpop/index.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><header id="header"><section class="gdpr-cookie-banner"><button>Accept</button></section></header><div class="rib rgl">Share</div></body></html>';

await t('added once; the share bar is hidden on this page', () => {
  const out = liveCalm(page); assert.equal(out.split('id="rtt-lc-js"').length, 2); assert.equal(liveCalm(out), out);
  assert.ok(LC_CSS.includes('.rib.rgl{display:none!important}')); assert.ok(out.indexOf(LC_CSS) < out.indexOf('</head>'));
  assert.ok(!/`|\$\{|=>/.test(LC_JS), 'plain ES5');
});
await t('"Get the book" is not loaded on Christmas Live, and still is elsewhere', () => {
  const h = '<html><head></head><body></body></html>';
  assert.ok(!giftpopInject(h, '/christmas-live-around-the-world').includes('rtt-giftpop0'));
  assert.ok(!giftpopInject(h, '/christmas-live-around-the-world/').includes('rtt-giftpop0'));
  assert.equal(giftpopInject(h, '/christmas-events-for-kids').includes('rtt-giftpop0'), GIFTPOP_ON);   // Dec 19 2026: the pop-up is off everywhere for now
});
const world = (phone, fast) => {
  const dom = new JSDOM(liveCalm(page).replace('<' + LC_COOKIE_MS, '<' + fast), { runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(w) { w.matchMedia = (q) => ({ matches: phone && /max-width:599px/.test(q) }); Object.defineProperty(w.HTMLElement.prototype, 'offsetHeight', { get() { return this.classList.contains('gdpr-cookie-banner') ? 53 : 0; } }); } });
  return dom.window;
};
await t('phones: the unanswered cookie bar is put away after the wait; nothing is recorded', async () => {
  assert.equal(LC_COOKIE_MS, 8000); assert.ok(LC_JS.includes('<' + LC_COOKIE_MS + ')return;'));
  const w = world(true, 900); let resized = 0; w.addEventListener('resize', () => resized++);
  await sleep(1200); assert.ok(!w.document.documentElement.classList.contains('rtt-cc-away'), 'not straight away');
  await sleep(2200); assert.ok(w.document.documentElement.classList.contains('rtt-cc-away')); assert.ok(resized >= 1, 'the header is measured again');
  assert.ok(!/localStorage|cookie=|setItem/.test(LC_JS), 'stores nothing');
  assert.ok(LC_CSS.includes('html.rtt-cc-away .gdpr-cookie-banner,html.rtt-cc-away #rtt-cc{display:none!important}'));
  w.close();
});
await t('computers keep the cookie bar', async () => {
  const w = world(false, 300); await sleep(2400); assert.ok(!w.document.documentElement.classList.contains('rtt-cc-away')); w.close();
});
console.log('\n' + n + ' passed'); process.exit(0);
