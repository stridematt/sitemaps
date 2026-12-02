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
console.log(n, 'passed');
