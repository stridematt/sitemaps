// An ad between videos in the Christmas Live player (src/liveads.js, Dec 16 2026). Run: node test/liveads.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveAds, LA_JS, LA_CSS, LA_MV_SLOT, LA_MIN_STAGE, LA_GAPS, LA_AUTO_MS, LA_ON } from '../src/liveads.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head><script src="https://scripts.mediavine.com/tags/rally-takes-the-train.js"></script></head><body><div class="rally-globe" data-mode="full"></div><footer>f</footer></body></html>';
const out = liveAds(page);

await t('only on the Christmas Live page, once, with the site\'s Mediavine slot and nothing of AdSense left', () => {
  assert.equal(LA_ON, true); assert.deepEqual(LA_GAPS, [2, 3], 'two videos, ad, three videos, ad, and round again');
  assert.ok(LA_JS.includes('GAPS=w.__rttLaGaps||[2,3],since=0,gi=0'), 'the cadence is in the served script');
  assert.ok(out.endsWith('</script></body></html>') && liveAds(out) === out);
  assert.equal(liveAds('<html><body>no player here</body></html>'), '<html><body>no player here</body></html>');
  assert.equal(LA_MV_SLOT, '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>');
  assert.ok(LA_JS.includes(LA_MV_SLOT) && LA_MIN_STAGE >= 560);
  assert.ok(LA_JS.includes('stage.clientHeight<' + LA_MIN_STAGE + ')return 0;') && !LA_JS.includes('LA_MIN_STAGE'), 'the height limit is a number in the served script');
  assert.ok(!/adsbygoogle|ca-pub|googlesyndication|data-ad-slot/.test(LA_JS + LA_CSS), 'no AdSense in what is served');
  assert.ok(!/createElement\("script"\)/.test(LA_JS), 'never loads an ad script itself');
  assert.match(LA_CSS, /\.rgm \.rla \.rla__box\{[^}]*max-height:none;overflow:visible/, 'the ad is never cropped');
  assert.ok(LA_CSS.includes('html.rtt-adfree .rgm .rla,html.rtt-kids-mode .rgm .rla{display:none!important}'));
  assert.ok(!/`|\$\{|=>/.test(LA_JS), 'plain ES5');
});

// a stand-in for the player: a window (.rgm) with a stage and three videos; the one without calc() is on screen
function world(opts = {}) {
  const dom = new JSDOM(opts.pass ? out.replace('<html>', '<html class="rtt-adfree">') : opts.noScript ? out.replace(/<script src="https:\/\/scripts\.mediavine[^>]*><\/script>/, '') : out, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) { w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p]); if (opts.gate) w.rttAdGate = opts.gate; if (!opts.real) w.__rttLaGaps = [1]; } });   // the older tests step one video at a time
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
  assert.equal(card.querySelectorAll('.rla__box > aside.rtt-ad.rtt-ad--mv.mv-ad-slot').length, 1, 'one Mediavine slot, for Mediavine to fill');
  assert.equal(card.querySelector('.rla__k').textContent, 'Advertisement'); assert.match(card.querySelector('.rla__go').textContent, /^Next video/);
  assert.ok(pl.vs[1]._paused && pl.vs[1].muted, 'the video under the card waits'); assert.ok(!pl.vs[0]._paused, 'other videos are not touched');
  assert.equal(w.__ev[0][0], 'live_ad_view'); assert.equal(w.__ev[0][1].ad_number, 1);
});
await t('Next video: the card goes, the video plays from the start with its sound back', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30); next(pl, 1); await sleep(200);
  d.querySelector('.rla__go').click();
  assert.ok(d.querySelector('.rla').hidden && !pl.m.classList.contains('rla-on')); const slot = d.querySelector('.rla .mv-ad-slot'); assert.ok(slot, 'the slot stays in the card');
  assert.ok(!pl.vs[1]._paused && !pl.vs[1].muted && pl.vs[1]._t === 0 && pl.vs[1]._plays === 1);
  assert.equal(w.__ev[1][0], 'live_ad_continue'); assert.equal(w.__ev[1][1].method, 'button');
  next(pl, 2); await sleep(200); assert.ok(!d.querySelector('.rla').hidden, 'and again before the next one'); assert.equal(d.querySelector('.rla .mv-ad-slot'), slot, 'the same slot, not a new one'); assert.equal(d.querySelectorAll('.mv-ad-slot').length, 1);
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
  assert.deepEqual([...card.children].slice(-3).map((e) => e.className.split(' ')[0]), ['rla__go', 'rla__pass', 'rla__find'], 'Next video, the pass, then the search bar');
  // Matt: "add remove ads with christmas lifetime pass button to it ... below next video"
  const pass = card.querySelector('.rla__pass'); assert.equal(pass.className, 'rla__pass'); assert.equal(pass.getAttribute('href'), '/ad-free?from=live');
  assert.equal(pass.getAttribute('target'), null, 'same tab: quicker to appear on a phone than a new tab');
  assert.equal(pass.querySelector('b').textContent, 'Remove ads for life'); assert.equal(pass.querySelector('small').textContent, 'Christmas Event Lifetime Pass \u00b7 $29.99');
  assert.match(pass.querySelector('img').getAttribute('src'), /Rally_Takes_The_Train_Christmas\.png$/); assert.equal(pass.querySelector('img').getAttribute('alt'), '');
  assert.match(LA_CSS, /\.rgm \.rla__pass\{[^}]*min-height:56px/); assert.match(LA_CSS, /@media \(max-width:640px\),\(pointer:coarse\)\{[^@]*\.rla__pass\{min-height:60px\}/);
  pass.addEventListener('click', (e) => e.preventDefault()); pass.click();
  assert.ok(!card.hidden); assert.equal(w.__ev[w.__ev.length - 1][0], 'live_ad_pass_click'); assert.equal(reached, 0); assert.match(card.querySelector('.rla__h2').textContent, /Swipe up to keep watching/);
  const touch = (el, type, y) => { const e = new w.Event(type, { bubbles: true }); e.touches = type === 'touchend' ? [] : [{ clientY: y }]; e.changedTouches = [{ clientY: y }]; el.dispatchEvent(e); };
  // a swipe that starts on the ad itself does nothing (that is the reader scrolling or tapping the ad)
  const box = card.querySelector('.rla__box'); const unit = w.document.createElement('div'); unit.className = 'adunit'; box.firstElementChild.appendChild(unit); touch(unit, 'touchstart', 600); touch(unit, 'touchend', 300); assert.ok(!card.hidden);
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
  next(pl, 1); await sleep(40); d.querySelector('.rla .mv-ad-slot').appendChild(d.createElement('iframe')); await sleep(250);
  assert.ok(!d.querySelector('.rla').hidden);
  // the next card finds the ad already there: no waiting timer is even started
  d.querySelector('.rla__go').click(); let long = 0; w.setTimeout = (f, ms) => { if (ms >= 3000) long++; return real(f, ms); };
  next(pl, 2); await sleep(200); assert.ok(!d.querySelector('.rla').hidden); assert.equal(long, 0);
});
await t('two empty tries in a row: no more cards on this page view, and the videos just play', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30);
  const real = w.setTimeout; w.setTimeout = (f, ms) => real(f, ms >= 3000 ? 60 : ms);
  next(pl, 1); await sleep(300); next(pl, 2); await sleep(300);
  assert.deepEqual(w.__ev.filter((e) => e[0] === 'live_ad_continue').map((e) => e[1].method), ['no_fill', 'no_fill']);
  next(pl, 0); await sleep(200); assert.ok(d.querySelector('.rla').hidden, 'no third card'); assert.ok(!pl.vs[0]._paused);
  assert.equal(w.__ev.filter((e) => e[0] === 'live_ad_view').length, 2);
});
await t('pass holders, the pass check not answered, or Mediavine\'s script not on the page: no card, the player is left alone', async () => {
  for (const o of [{ pass: true }, { gate: () => {} }, { noScript: true }]) { const { d, open, next } = world(o); const pl = open(); await sleep(30); next(pl, 1); await sleep(150); assert.equal(d.querySelector('.rla'), null, JSON.stringify(Object.keys(o))); assert.ok(!pl.vs[1]._paused); }
});
await t('a player with different markup: nothing runs, nothing throws', async () => {
  const { w, d } = world(); const m = d.createElement('div'); m.className = 'rgm'; m.innerHTML = '<div>new layout</div>'; d.body.appendChild(m); m.setAttribute('aria-label', 'a'); await sleep(30); m.setAttribute('aria-label', 'b'); await sleep(100);
  assert.equal(d.querySelector('.rla'), null);
});
await t('the cadence: 2 swipes, ad, 3 swipes, ad, 2 swipes, ad, 3 swipes, ad', async () => {
  const { d, open, next } = world({ real: true }); const pl = open(); await sleep(30);
  const seen = [];
  for (let k = 1; k <= 10; k++) {
    next(pl, k); await sleep(120);
    const card = d.querySelector('.rgm .stage > .rla');
    if (card && !card.hidden) { seen.push(k); card.querySelector('.rla__go').click(); await sleep(30); }
  }
  assert.deepEqual(seen, [2, 5, 7, 10]);
});
await t('the first ad is loaded while the first video plays: card built out of sight, put away once filled, then shown as usual', async () => {
  assert.ok(LA_CSS.includes('.rgm .rla.rla--warm{opacity:.01;pointer-events:none;z-index:0}'));
  const { w, d, open, next } = world({ real: true }); const pl = open(); await sleep(450);
  assert.equal(d.querySelector('.rgm .stage > .rla'), null, 'Dec 18 2026: not before the first video is playing');
  pl.vs[0].dispatchEvent(new w.Event('playing')); await sleep(420);
  const card = d.querySelector('.rgm .stage > .rla'); assert.ok(card, 'built while video 1 plays');
  assert.ok(card.classList.contains('rla--warm') && !card.hidden && card.getAttribute('aria-hidden') === 'true');
  assert.ok(!pl.m.classList.contains('rla-on') && !pl.vs[0].paused, 'video 1 is not touched');
  assert.equal(card.querySelectorAll('.rla__box .mv-ad-slot').length, 1);
  const f = d.createElement('iframe'); Object.defineProperty(f, 'offsetHeight', { get: () => 250 }); card.querySelector('.mv-ad-slot').appendChild(f); await sleep(260);
  assert.ok(card.hidden && !card.classList.contains('rla--warm') && !card.hasAttribute('aria-hidden'), 'put away once the ad is in');
  next(pl, 1); await sleep(120); assert.ok(card.hidden, 'cadence unchanged: nothing on the first swipe');
  next(pl, 2); await sleep(120); assert.ok(!card.hidden && pl.m.classList.contains('rla-on') && !card.classList.contains('rla--warm'));
  assert.equal(d.querySelectorAll('.rla').length, 1); assert.equal(card.querySelectorAll('.mv-ad-slot').length, 1, 'still one slot');
});
await t('pass holders: nothing is loaded early', async () => {
  const { d, open } = world({ real: true, pass: true }); open(); await sleep(520); assert.equal(d.querySelector('.rla'), null);
});
await t('the third button, Search Christmas Events: closes the player, then opens the site search', async () => {
  const { w, d, open, next } = world(); const pl = open(); await sleep(30); next(pl, 1); await sleep(120);
  const card = d.querySelector('.rgm .stage > .rla'), b = card.querySelector('.rla__find');
  assert.ok(b && b.type === 'button' && b.textContent.replace(/\u203a/, '').trim() === 'Search Christmas Events');
  const a = d.createElement('a'); a.id = 'rls-open'; a.href = '/christmas-events-for-kids'; d.body.appendChild(a);
  const order = []; a.addEventListener('click', (e) => { e.preventDefault(); order.push('search'); });
  let x = pl.m.querySelector('.x'); if (!x) { x = d.createElement('button'); x.className = 'x'; pl.m.appendChild(x); }
  x.addEventListener('click', () => order.push('close'));
  b.click(); await sleep(140); assert.deepEqual(order, ['close', 'search']);
  assert.match(LA_CSS, /@media \(max-height:900px\)\{[^@]*\.rla__box\{margin:-36px 0\}[^@]*\.rla__find\{min-height:44px\}/);
});
await t('the card carries on by itself 2 seconds after its ad is in, unless the visitor does something', async () => {
  assert.equal(LA_AUTO_MS, 2000); assert.ok(LA_JS.includes('AUTO=2000,'));
  const fill = (w, card) => { const f = w.document.createElement('iframe'); Object.defineProperty(f, 'offsetHeight', { get: () => 250 }); card.querySelector('.mv-ad-slot').appendChild(f); };
  const vis = (d) => Object.defineProperty(d, 'hidden', { configurable: true, get: () => false });   // the test page counts as on screen
  let { w, d, open, next } = world(); vis(d); let pl = open(); await sleep(30); next(pl, 1); await sleep(120);
  let card = d.querySelector('.rgm .stage > .rla'); assert.ok(!card.hidden);
  await sleep(700); assert.ok(!card.hidden && !card.classList.contains('rla--auto'), 'no ad yet: the count has not started');
  fill(w, card); await sleep(350); assert.ok(card.classList.contains('rla--auto'), 'counting'); assert.ok(!card.hidden);
  await sleep(2100); assert.ok(card.hidden && !pl.m.classList.contains('rla-on'), 'gone after two seconds'); assert.ok(!pl.vs[1].paused, 'and the video plays');
  w.close();
  ({ w, d, open, next } = world()); vis(d); pl = open(); await sleep(30); next(pl, 1); await sleep(120);
  card = d.querySelector('.rgm .stage > .rla'); fill(w, card); await sleep(400); assert.ok(card.classList.contains('rla--auto'));
  w.dispatchEvent(new w.Event('pointerdown')); await sleep(2400);
  assert.ok(!card.hidden && !card.classList.contains('rla--auto'), 'a touch or click: the card waits for them');
  card.querySelector('.rla__go').click(); await sleep(40); assert.ok(card.hidden);
  w.close();
});
await (async () => {
  // phones, second pass: the swipe hint is kept, the label clears the top bar, no ring for a focus the script made
  assert.match(LA_CSS, /\(pointer:coarse\) and \(min-height:650px\) and \(max-height:780px\)\{[^@]*\.rla__box\{margin:-24px 0\}[^@]*\.rla__h\{display:block/);
  assert.ok(LA_CSS.includes('@media (pointer:coarse){.rgm .rla-auto:focus-visible,.rgm .rla .rla-auto:focus-visible{outline:none}}'));
  assert.ok(LA_JS.includes('function foc(el)') && LA_JS.includes('foc(card.querySelector(".rla__go"))') && LA_JS.includes('foc(m.querySelector(".x"))'));
  console.log('ok   phones: hint kept, label clear, no ring after a touch');
})();
console.log('\n' + n + ' passed');
