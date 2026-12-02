// Event explorer wiring (the client script is checked in a real browser). Run: node test/explorer.test.mjs
import { explorerPage } from '../src/index.js';
import { EX_JS, EX_CSS } from '../src/explorer/explorer-assets.js';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
t('explorer-assets.js matches explorer.js and explorer.css (run scripts/build_explorer.mjs after editing them)', () => {
  assert.equal(EX_JS, readFileSync(new URL('../src/explorer/explorer.js', import.meta.url), 'utf8'));
  assert.equal(EX_CSS, readFileSync(new URL('../src/explorer/explorer.css', import.meta.url), 'utf8'));
  assert.ok(!/<\/script/i.test(EX_JS) && !/<\/style/i.test(EX_CSS));
});
const page = `<html><head><title>x</title></head><body><section class="rtt-pe-ride rtt-pz" id="ev-a"></section><script type="x-text/javascript">function city(){ var EVERY_N=2, SLOT='3196233182'; }</script></body></html>`;
t('a page with event cards gets the styles in <head>, the script last in <body>, and wider ad spacing', () => {
  const out = explorerPage(page);
  assert.ok(out.indexOf('<style id="rtt-ex-css">') < out.indexOf('</head>'));
  assert.match(out, /<script data-cfasync="false" id="rtt-ex-js">[\s\S]*<\/script><\/body><\/html>$/);
  assert.ok(out.includes("var EVERY_N=6, SLOT='3196233182'") && !out.includes('EVERY_N=2'));
});
t('the "Watch Christmas live" promo is switched off first thing in <head>', () => {
  const out = explorerPage(page);
  assert.ok(out.startsWith('<html><head><script data-cfasync="false" id="rtt-ex-nolive">window.__rlpOn=1</script><title>'));
});
t('a page without event cards is left alone', () => {
  const p = '<html><head></head><body><p>hi</p></body></html>';
  assert.equal(explorerPage(p), p);
});
const cards = `<html><head></head><body>` + ['a', 'b', 'c'].map((k) => `<section class="rtt-pe-ride" id="ev-${k}"><ul class="rtt-xc"><li>x</li></ul>\n  <a class="rtt-mdl rtt-mdl--preview" href="/christmas-live-around-the-world" data-md-live data-mode="preview"><span class="rtt-mdl__t">Watch what to expect</span></a><a class="rtt-pe-ride__book" href="/christmas-events/${k}">See</a><a class="rtt-alc-go" href="#weekly-emails" data-al-ev="${k}"><span>Emails</span></a><button type="button" class="rtt-shc" data-sh-ev="${k}">Share</button></section>`).join('') + `</body></html>`;
t('the live and email links leave every card and are kept once in a template for the explorer', () => {
  const out = explorerPage(cards);
  assert.equal((out.match(/class="rtt-mdl /g) || []).length, 1);
  assert.equal((out.match(/class="rtt-alc-go"/g) || []).length, 1);
  assert.match(out, /<template id="rtt-ex-tpl"><a class="rtt-mdl [^>]*>[\s\S]*?<\/a><a class="rtt-alc-go"[\s\S]*?<\/a><\/template><script data-cfasync="false" id="rtt-ex-js">/);
  for (const k of ['a', 'b', 'c']) assert.ok(out.includes(`href="/christmas-events/${k}"`) && out.includes(`data-sh-ev="${k}"`));
  assert.ok(EX_JS.includes("getElementById('rtt-ex-tpl')"));
});
console.log(n, 'passed');
