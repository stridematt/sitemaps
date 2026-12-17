// An ad between videos in the Christmas Live player (src/liveads.js, Dec 16 2026). Run: node test/liveads.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveAds, LA_JS, LA_CSS, LA_SLOT, LA_CLIENT, LA_LAYOUT_KEY, LA_EVERY, LA_ON } from '../src/liveads.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head><script src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=x"></script></head><body><div class="rally-globe" data-mode="full"></div><footer>f</footer></body></html>';
const out = liveAds(page);

await t('only on the Christmas Live page, once, with the unit exactly as Google gave it', () => {
  assert.equal(LA_ON, true); assert.equal(LA_EVERY, 1, 'between every swipe');
  assert.ok(out.endsWith('</script></body></html>') && liveAds(out) === out);
  assert.equal(liveAds('<html><body>no player here</body></html>'), '<html><body>no player here</body></html>');
  assert.deepEqual([LA_CLIENT, LA_SLOT, LA_LAYOUT_KEY], ['ca-pub-9969492367151468', '8923300643', '-hh+z+68-1u-8p']);
  assert.ok(LA_JS.includes('<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="-hh+z+68-1u-8p" data-ad-client="ca-pub-9969492367151468" data-ad-slot="8923300643"></ins>'));
  assert.ok(!/createElement\("script"\)/.test(LA_JS), 'never loads Google\'s script itself');
  assert.ok(LA_CSS.includes('html.rtt-adfree .rgm .rla,html.rtt-kids-mode .rgm .rla{display:none!important}'));
  assert.ok(!/`|\$\{|=>/.test(LA_JS), 'plain ES5');
});

// a stand-in for the player: a window (.rgm) with a stage and three videos; the one without calc() is on screen
function world(opts = {}) {
  const dom = new JSDOM(opts.pass ? out.replace('<html>', '<html class="rtt-adfree">') : opts.noScript ? out.replace(/<script src="https:\/\/pagead2[^>]*><\/script>/, '') : out, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) { w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p]); if (opts.gate) w.rttAdGate = opts.gate; w.adsbygoogle = []; } });
  const w = dom.window, d = w.document;
  const open = () => { const m = d.createElement('div'); m.className = 'rgm'; m.innerHTML = '<div class="shell"><div class="stage"><div class="top"><button class="x">x</button></div><video class="mv"></video><video class="mv"></video><video class="mv"></video><div class="info"></div></div></div>';
    const vs = [...m.querySelectorAll('video')]; vs.forEach((v, i) => { v.style.transform = i === 0 ? 'translateY(0px)' : 'translateY(calc(' + (i === 1 ? 100 : -100) + '% + 0px))'; v._paused = false; v._t = 1; v._plays = 0;
      Object.defineProperty(v, 'paused', { get() { return this._paused; } }); Object.defineProperty(v, 'currentTime', { get() { return this._t; }, set(x) { this._t = x; } });
      v.pause = function () { this._paused = true; }; v.play = function () { this._paused = false; this._plays++; return Promise.resolve(); }; });
    d.body.appendChild(m); m.setAttribute('aria-label', 'video 1'); return { m, vs }; };
  const next = (pl, k) => { pl.vs.forEach((v, i) => { v.style.transform = i === k % 3 ? 'translateY(0px)' : 'translateY(calc(100% + 0px))'; v._paused = false; v._t = 1; }); pl.m.setAttribute('aria-label', 'video ' + (k + 1)); };
  return { w, d, open, next };
}
await t('the first video has no ad; the next one does: card up, video paused and muted, caption hidden', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30);
  assert.equal(d.querySelector('.rla'), null, 'no ad in front of the first video');
  next(pl, 1); await sleep(200);
  const card = d.querySelector('.rgm .stage > .rla'); assert.ok(card && !card.hidden); assert.ok(pl.m.classList.contains('rla-on'));
  assert.equal(card.querySelectorAll('ins.adsbygoogle[data-ad-slot="8923300643"]').length, 1); assert.equal(w.adsbygoogle.length, 1, 'asked Google once');
  assert.equal(card.querySelector('.rla__k').textContent, 'Advertisement'); assert.match(card.querySelector('.rla__go').textContent, /^Next video/);
  assert.ok(pl.vs[1]._paused && pl.vs[1].muted, 'the video under the card waits'); assert.ok(!pl.vs[0]._paused, 'other videos are not touched');
  assert.equal(w.__ev[0][0], 'live_ad_view'); assert.equal(w.__ev[0][1].ad_number, 1);
});
await t('Next video: the card goes, the video plays from the start with its sound back', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30); next(pl, 1); await sleep(200);
  d.querySelector('.rla__go').click();
  assert.ok(d.querySelector('.rla').hidden && !pl.m.classList.contains('rla-on')); assert.equal(d.querySelector('.rla ins'), null, 'the used unit is cleared');
  assert.ok(!pl.vs[1]._paused && !pl.vs[1].muted && pl.vs[1]._t === 0 && pl.vs[1]._plays === 1);
  assert.equal(w.__ev[1][0], 'live_ad_continue'); assert.equal(w.__ev[1][1].method, 'button');
  next(pl, 2); await sleep(200); assert.ok(!d.querySelector('.rla').hidden, 'and again before the next one'); assert.equal(w.adsbygoogle.length, 2);
});
await t('a computer: the arrows stay; an arrow, the wheel or an arrow key continues instead of skipping the video underneath', async () => {
  assert.ok(!/\.rgm\.rla-on [^{]*\.nav[^{]*\{visibility:hidden/.test(LA_CSS), 'the arrows are not hidden');
  const mk = async () => { const x = world(); const pl = x.open(); const nav = x.d.createElement('button'); nav.className = 'nav next'; pl.m.appendChild(nav); let skipped = 0, wheels = 0; nav.addEventListener('click', () => skipped++); pl.m.addEventListener('wheel', () => wheels++); await sleep(30); x.next(pl, 1); await sleep(200); return { ...x, pl, nav, card: x.d.querySelector('.rla'), skipped: () => skipped, wheels: () => wheels }; };
  { const z = await mk(); z.nav.click(); assert.ok(z.card.hidden && !z.pl.vs[1]._paused); assert.equal(z.skipped(), 0, 'the arrow continued; the player did not skip'); assert.equal(z.w.__ev[1][1].method, 'arrow');
    z.nav.click(); assert.equal(z.skipped(), 1, 'with no card the arrow is the player\'s again'); }
  { const z = await mk(); const wheel = (dy) => { const e = new z.w.Event('wheel', { bubbles: true, cancelable: true }); e.deltaY = dy; z.card.dispatchEvent(e); };
    wheel(60); assert.ok(!z.card.hidden, 'the tail of the swipe that brought this video does not dismiss its ad (card up under half a second)');
    await sleep(520); wheel(60); assert.ok(z.card.hidden, 'a new scroll continues'); assert.equal(z.w.__ev[1][1].method, 'wheel');
    wheel(60); wheel(60); assert.equal(z.wheels(), 0, 'the rest of that same scroll is swallowed, so the video is not skipped');
    await sleep(260); wheel(60); assert.equal(z.wheels(), 1, 'the next scroll is the player\'s again'); }
  { const z = await mk(); let keys = 0; z.d.addEventListener('keydown', () => keys++);
    z.d.dispatchEvent(new z.w.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); assert.equal(keys, 0); assert.ok(z.card.hidden);
    z.d.dispatchEvent(new z.w.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); assert.equal(keys, 1, 'with no card the player gets its keys'); }
  { const z = await mk(); let reached = 0; z.pl.m.addEventListener('click', (e) => { if (!e.target.closest('.nav')) reached++; }); z.card.dispatchEvent(new z.w.Event('click', { bubbles: true })); assert.equal(reached, 0, 'a click on the card does not reach the player (it closes on a click outside the stage)'); }
});
await t('phones: the button is last and thumb sized, the card says to swipe up, and a swipe up outside the ad continues', async () => {
  assert.match(LA_CSS, /@media \(max-width:640px\),\(pointer:coarse\)\{[^@]*\.rla__go\{min-height:58px/); assert.ok(LA_CSS.includes('env(safe-area-inset-bottom)'));
  assert.ok(LA_CSS.includes('.rgm .rla__h1{display:none}.rgm .rla__h2{display:inline}'));
  const { w, d, open, next } = world(); const pl = open(); let reached = 0; ['touchstart', 'touchmove', 'touchend'].forEach((e) => pl.m.addEventListener(e, () => reached++));
  await sleep(30); next(pl, 1); await sleep(200); const card = d.querySelector('.rla');
  assert.equal(card.lastElementChild.previousElementSibling.className, 'rla__go', 'Next video sits at the thumb');
  // Matt: "add remove ads with christmas lifetime pass button to it ... below next video"
  const pass = card.lastElementChild; assert.equal(pass.className, 'rla__pass'); assert.equal(pass.getAttribute('href'), '/ad-free?from=live');
  assert.equal(pass.getAttribute('target'), null, 'same tab: quicker to appear on a phone than a new tab');
  assert.equal(pass.querySelector('b').textContent, 'Remove ads for life'); assert.equal(pass.querySelector('small').textContent, 'Christmas Event Lifetime Pass \u00b7 $29.99');
  assert.match(pass.querySelector('img').getAttribute('src'), /Rally_Takes_The_Train_Christmas\.png$/); assert.equal(pass.querySelector('img').getAttribute('alt'), '');
  assert.match(LA_CSS, /\.rgm \.rla__pass\{[^}]*min-height:56px/); assert.match(LA_CSS, /@media \(max-width:640px\),\(pointer:coarse\)\{[^@]*\.rla__pass\{min-height:60px\}/);
  pass.addEventListener('click', (e) => e.preventDefault()); pass.click();
  assert.ok(!card.hidden); assert.equal(w.__ev[w.__ev.length - 1][0], 'live_ad_pass_click'); assert.equal(reached, 0); assert.match(card.querySelector('.rla__h2').textContent, /Swipe up to keep watching/);
  const touch = (el, type, y) => { const e = new w.Event(type, { bubbles: true }); e.touches = type === 'touchend' ? [] : [{ clientY: y }]; e.changedTouches = [{ clientY: y }]; el.dispatchEvent(e); };
  // a swipe that starts on the ad itself does nothing (that is the reader scrolling or tapping the ad)
  const box = card.querySelector('.rla__box'); touch(box, 'touchstart', 600); touch(box, 'touchend', 300); assert.ok(!card.hidden);
  // a swipe down does nothing; a swipe up on the card continues
  touch(card, 'touchstart', 300); touch(card, 'touchend', 600); assert.ok(!card.hidden);
  touch(card, 'touchstart', 600); touch(card, 'touchmove', 500); touch(card, 'touchend', 480);
  assert.ok(card.hidden && !pl.vs[1]._paused); assert.equal(w.__ev[w.__ev.length - 1][1].method, 'swipe'); assert.equal(reached, 0, 'the player never saw those touches');
});
await t('no fill: the card puts itself away and the video plays', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30);
  const real = w.setTimeout; w.setTimeout = (f, ms) => real(f, ms >= 3000 ? 60 : ms);
  next(pl, 1); await sleep(300);
  assert.ok(d.querySelector('.rla').hidden); assert.ok(!pl.vs[1]._paused); assert.equal(w.__ev[1][1].method, 'no_fill');
});
await t('a filled ad stays until the visitor continues', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30);
  const real = w.setTimeout; w.setTimeout = (f, ms) => real(f, ms >= 3000 ? 120 : ms);
  next(pl, 1); await sleep(40); d.querySelector('.rla ins').appendChild(d.createElement('iframe')); await sleep(250);
  assert.ok(!d.querySelector('.rla').hidden);
});
await t('pass holders, the pass check not answered, or Google\'s script not on the page: no card, the player is left alone', async () => {
  for (const o of [{ pass: true }, { gate: () => {} }, { noScript: true }]) { const { d, open, next } = world(o); const pl = open(); await sleep(30); next(pl, 1); await sleep(150); assert.equal(d.querySelector('.rla'), null, JSON.stringify(Object.keys(o))); assert.ok(!pl.vs[1]._paused); }
});
await t('a player with different markup: nothing runs, nothing throws', async () => {
  const { w, d } = world(); const m = d.createElement('div'); m.className = 'rgm'; m.innerHTML = '<div>new layout</div>'; d.body.appendChild(m); m.setAttribute('aria-label', 'a'); await sleep(30); m.setAttribute('aria-label', 'b'); await sleep(100);
  assert.equal(d.querySelector('.rla'), null);
});
console.log('\n' + n + ' passed');
