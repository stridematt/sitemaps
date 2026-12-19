// Christmas Live: Get the app in the player (Dec 18 2026). Run: node test/liveapp.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveApp, LAPP_JS, LAPP_CSS, LAPP_LABEL } from '../src/liveapp.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = (kiHidden) => '<html><head></head><body><div class="rally-globe"><div class="keep"><button class="ki"' + (kiHidden ? ' hidden' : '') + '>Add to Home Screen</button><div class="km" hidden></div></div></div></body></html>';
const world = (kiHidden) => {
  const dom = new JSDOM(liveApp(page(kiHidden)), { runScripts: 'dangerously' });
  const w = dom.window, d = w.document, log = [];
  w.HTMLElement.prototype.scrollIntoView = function () { log.push('scroll:' + this.className); };
  const ki = d.querySelector('.ki'), km = d.querySelector('.km');
  ki.addEventListener('click', () => { log.push('ki'); km.hidden = !km.hidden; km.textContent = km.hidden ? '' : 'Tap the Share button in your browser, then choose Add to Home Screen.'; });
  const player = () => { const m = d.createElement('div'); m.className = 'rgm'; m.innerHTML = '<button class="x">x</button><div class="acts"><a class="fol" href="#">Follow</a><a class="pl" href="/e">Plan a visit</a></div>'; m.querySelector('.x').addEventListener('click', () => { log.push('close'); }); d.body.appendChild(m); return m; };
  return { w, d, log, ki, km, player };
};

await t('added once; plain ES5; styles in the head', () => {
  const out = liveApp(page()); assert.equal(out.split('id="rtt-lapp-js"').length, 2); assert.equal(liveApp(out), out);
  assert.ok(out.indexOf(LAPP_CSS) < out.indexOf('</head>')); assert.ok(!/`|\$\{|=>/.test(LAPP_JS));
  assert.ok(LAPP_CSS.includes('@media (pointer:coarse){.rgm .rlapp-btn{min-height:44px}}'));
});
await t('one button per video, last in the row; no install window: closes the player, opens the steps once, goes to them', async () => {
  const { d, log, km, player } = world(false); const m = player(); await sleep(150);
  const b = m.querySelector('.rlapp-btn'); assert.ok(b && !b.hidden && b.textContent === LAPP_LABEL && b === m.querySelector('.acts').lastElementChild);
  const more = d.createElement('div'); more.className = 'acts'; more.innerHTML = '<a class="pl" href="/y">Plan a visit</a>'; m.appendChild(more); await sleep(150);
  assert.equal(m.querySelectorAll('.rlapp-btn').length, 2);
  b.click(); await sleep(220);
  assert.deepEqual(log, ['close', 'ki', 'scroll:km']); assert.ok(!km.hidden);
  log.length = 0; b.click(); await sleep(220);
  assert.deepEqual(log, ['close', 'scroll:km'], 'steps already open: not pressed again (that would close them)'); assert.ok(!km.hidden);
});
await t('a browser with its own install window: the globe button is pressed and the video stays', async () => {
  const { w, log, player } = world(false); const m = player(); await sleep(150);
  w.dispatchEvent(new w.Event('beforeinstallprompt')); m.querySelector('.rlapp-btn').click(); await sleep(220);
  assert.deepEqual(log, ['ki']);
});
await t('no button where the globe has none (cannot install, or already the app); it appears when the globe button does', async () => {
  const { w, ki, player } = world(true); const m = player(); await sleep(150);
  const b = m.querySelector('.rlapp-btn'); assert.ok(b && b.hidden);
  ki.hidden = false; w.dispatchEvent(new w.Event('beforeinstallprompt')); await sleep(30); assert.ok(!b.hidden);
  ki.hidden = true; w.dispatchEvent(new w.Event('appinstalled')); await sleep(120); assert.ok(b.hidden, 'gone once installed');
});
console.log('\n' + n + ' passed'); process.exit(0);
