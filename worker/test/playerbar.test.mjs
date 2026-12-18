// Mediavine's bottom banner stays in view while the Christmas Live player is open (src/playerbar.js, Dec 18 2026).
// Run: node test/playerbar.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { livePlayerBar, PB_CSS, PB_JS, PB_BOX, PB_STRIP } from '../src/playerbar.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = '<html><head></head><body><main>x</main></body></html>';
const out = livePlayerBar(page);

await t('added once before </body>; the strip is hidden until the class is set and sits one layer under the banner', () => {
  assert.ok(out.endsWith('</script></body></html>') && livePlayerBar(out) === out);
  assert.ok(PB_CSS.includes('#rtt-pb{display:none}') && PB_CSS.includes('z-index:2147483534'));
  assert.ok(PB_CSS.includes('html.rtt-pb .rgm{bottom:calc(var(--rtt-pb-h,0px) + ' + PB_STRIP + 'px)!important;align-content:center}'));
  assert.ok(PB_CSS.includes('html.rtt-adfree #rtt-pb,html.rtt-kids-mode #rtt-pb{display:none!important}'));
  assert.match(PB_BOX, /<span>Advertisement<\/span><a href="\/ad-free">Go ad-free for \$\d+\.\d\d<\/a>/);
  assert.ok(!/video|\.stage|\.mv\b|pause\(|play\(/.test(PB_JS), 'never touches the videos');
  assert.ok(!/`|\$\{|=>/.test(PB_JS), 'plain ES5');
});
// a window 800px tall; the banner is 90px, docked at the bottom unless told otherwise
const run = (opts = {}) => {
  const dom = new JSDOM(opts.pass ? out.replace('<html>', '<html class="rtt-adfree">') : out, { runScripts: 'dangerously', url: 'https://www.rallytakesthetrain.com/christmas-live-around-the-world',
    beforeParse(w) {
      w.innerHeight = 800;
      w.gtag = (a, name, p) => (w.__ev = w.__ev || []).push([name, p.banner_height]);
      const rect = w.Element.prototype.getBoundingClientRect;
      w.Element.prototype.getBoundingClientRect = function () {
        if (this.classList && this.classList.contains('adhesion_wrapper')) { const h = w.__bh == null ? 90 : w.__bh, top = w.__floating ? 300 : 800 - h; return { top, bottom: top + h, height: h, width: 728, left: 0, right: 728 }; }
        return rect.call(this);
      };
    } });
  const w = dom.window, d = w.document;
  const add = (cls) => { const e = d.createElement('div'); e.className = cls; d.body.appendChild(e); return e; };
  return { w, d, H: d.documentElement, add };
};
await t('player open and banner docked: room is made, with the banner height, and one GA4 view', async () => {
  const { w, H, add } = run(); add('adhesion_wrapper'); await sleep(20);
  assert.ok(!H.classList.contains('rtt-pb'), 'not before the player opens');
  const p = add('rgm'); await sleep(30);
  assert.ok(H.classList.contains('rtt-pb'));
  assert.equal(H.style.getPropertyValue('--rtt-pb-h'), '90px');
  p.remove(); await sleep(30);
  assert.ok(!H.classList.contains('rtt-pb'), 'full page again when the player closes');
  add('rgm'); await sleep(30);
  assert.deepEqual(w.__ev, [['live_player_bar_view', 90]]);
});
await t('no banner, a closed banner or a banner that is not at the bottom: the player keeps its full height', async () => {
  let x = run(); x.add('rgm'); await sleep(30); assert.ok(!x.H.classList.contains('rtt-pb'), 'no banner');
  x = run(); x.w.__bh = 0; x.add('adhesion_wrapper'); x.add('rgm'); await sleep(30); assert.ok(!x.H.classList.contains('rtt-pb'), 'closed');
  x = run(); x.w.__floating = 1; x.add('adhesion_wrapper'); x.add('rgm'); await sleep(30); assert.ok(!x.H.classList.contains('rtt-pb'), 'not docked');
});
await t('the banner is closed while the player is open: the room is given back', async () => {
  const { w, H, add } = run(); add('adhesion_wrapper'); add('rgm'); await sleep(30);
  assert.ok(H.classList.contains('rtt-pb'));
  w.__bh = 0; await sleep(1150);
  assert.ok(!H.classList.contains('rtt-pb'));
});
await t('a pass holder: nothing happens', async () => {
  const { H, add } = run({ pass: true }); add('adhesion_wrapper'); add('rgm'); await sleep(30);
  assert.ok(!H.classList.contains('rtt-pb'));
});
await t('on a phone the player row stays stretched, so the full-height shell is never 0 tall', () => {
  assert.ok(PB_CSS.includes('@media(max-width:520px){html.rtt-pb .rgm{align-content:normal!important}html.rtt-pb .rgm .shell{height:100%}}'));
});
await t('the label strip stays when the phone bar script hides fixed bars; pass holders still get none', () => {
  const a = PB_CSS.indexOf('html.rtt-pb #rtt-pb,html.rtt-pb #rtt-pb.rhub-absorbed{display:flex!important}');
  const b = PB_CSS.indexOf('html.rtt-adfree #rtt-pb,html.rtt-kids-mode #rtt-pb{display:none!important}');
  assert.ok(a > 0 && b > a, 'the pass rule comes later, so it wins');
});
console.log('\n' + n + ' passed');
process.exit(0);
