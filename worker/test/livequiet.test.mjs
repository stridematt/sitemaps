// Christmas Live: the page goes quiet behind the player (Dec 18 2026). Run: node test/livequiet.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveQuiet, LQ_JS, LQ_CSS } from '../src/livequiet.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><div class="rally-globe"><button class="card">open</button><video class="pv" id="a"></video><video class="pv" id="b"></video></div></body></html>';
const world = () => {
  const dom = new JSDOM(liveQuiet(page), { runScripts: 'dangerously' }); const w = dom.window, d = w.document, log = [];
  for (const v of d.querySelectorAll('video')) { let paused = v.id === 'b'; Object.defineProperty(v, 'paused', { get: () => paused }); v.pause = () => { paused = true; log.push('pause ' + v.id); }; v.play = () => { paused = false; log.push('play ' + v.id); return Promise.resolve(); }; }
  const open = () => { const m = d.createElement('div'); m.className = 'rgm'; m.innerHTML = '<button class="x">x</button>'; d.body.appendChild(m); return m; };
  return { w, d, log, open, on: () => d.documentElement.classList.contains('rtt-pv-on') };
};

await t('added once; the globe is only hidden where the player fills the screen', () => {
  const out = liveQuiet(page); assert.equal(out.split('id="rtt-lq-js"').length, 2); assert.equal(liveQuiet(out), out);
  assert.equal(LQ_CSS, '<style id="rtt-lq-css">@media (max-width:520px){html.rtt-pv-on .rally-globe{visibility:hidden}}</style>');
  assert.ok(!/`|\$\{|=>/.test(LQ_JS), 'plain ES5');
});
await t('player open: class on, the playing preview is paused; closed: class off, that preview plays again', async () => {
  const { log, open, on } = world(); assert.ok(!on());
  const m = open(); await sleep(20); assert.ok(on()); assert.deepEqual(log, ['pause a'], 'only the one that was playing');
  m.remove(); await sleep(20); assert.ok(!on()); assert.deepEqual(log, ['pause a', 'play a']);
});
await t('the globe is shown again before the player closes, so the card can take focus back', async () => {
  const { d, log, open, on } = world(); const m = open(); await sleep(20); assert.ok(on());
  let seenAtClose = null; m.querySelector('.x').addEventListener('click', () => { seenAtClose = on(); m.remove(); });
  m.querySelector('.x').click(); assert.equal(seenAtClose, false, 'already visible when the player handles its own close');
  await sleep(420); assert.ok(!on()); assert.deepEqual(log, ['pause a', 'play a']);
});
await t('Escape that does not close the player: hidden again', async () => {
  const { w, open, on, log } = world(); open(); await sleep(20);
  w.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape' })); assert.ok(!on()); await sleep(420); assert.ok(on());
  assert.deepEqual(log, ['pause a'], 'the preview stays paused');
});
console.log('\n' + n + ' passed'); process.exit(0);
