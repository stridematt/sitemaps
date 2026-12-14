// Dec 13 2026: the Christmas train hub on phones (PageSpeed mobile). Run: node test/trainsperf.test.mjs
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';
import { TR_NIGHT_JS } from '../src/trains-night.js';
import { TR_CV_JS, TR_CV_CSS } from '../src/trains.js';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };

await t('the snow and train script compiles', () => { new vm.Script(TR_NIGHT_JS); });

await t('an animation frame never reads layout: sizes come from ResizeObserver or a resize, not from each frame', () => {
  const paint = TR_NIGHT_JS.slice(TR_NIGHT_JS.indexOf('function size(f)'), TR_NIGHT_JS.indexOf('function paint('));
  assert.doesNotMatch(paint, /clientWidth|clientHeight|offsetWidth|getBoundingClientRect/);
  const sparkle = TR_NIGHT_JS.slice(TR_NIGHT_JS.indexOf('function sparkle('), TR_NIGHT_JS.indexOf('// ---- one animation loop'));
  assert.match(sparkle, /if \(stW == null\)/, 'the map stage is measured once, then on resize');
  assert.match(TR_NIGHT_JS, /new ResizeObserver\(/);
});

await t('the animation starts only after the page has loaded and the browser is idle', () => {
  assert.match(TR_NIGHT_JS, /function kick\(\) \{ if \(ready && !raf/);
  assert.match(TR_NIGHT_JS, /addEventListener\('load', whenIdle/);
  assert.match(TR_NIGHT_JS, /requestIdleCallback\(go/);
});

await t('below-the-fold sections skip layout until near the screen, never once the reader jumps', () => {
  assert.match(TR_CV_CSS, /content-visibility:auto/);
  assert.match(TR_CV_CSS, /contain-intrinsic-size:auto/);
  for (const id of ['#book-now', '#by-kind', '#states', '#by-town', '#faq']) assert.ok(TR_CV_CSS.includes('html:not(.rtt-cv-off) ' + id), id);
  assert.ok(!/#xm-results/.test(TR_CV_CSS), 'the search results near the top are never skipped');
});

const page = (url) => {
  const dom = new JSDOM(`<!doctype html><html><head></head><body><nav><a id="j" href="#faq">Questions</a><a id="o" href="/other#faq">Other</a></nav><section id="faq">x</section>${TR_CV_JS}</body></html>`, { url, runScripts: 'dangerously' });
  return dom.window;
};
await t('an address with a #section lays every section out at once', () => {
  assert.ok(page('https://www.rallytakesthetrain.com/christmas-train-rides#states').document.documentElement.classList.contains('rtt-cv-off'));
  assert.ok(!page('https://www.rallytakesthetrain.com/christmas-train-rides').document.documentElement.classList.contains('rtt-cv-off'));
});
await t('a jump link on the page turns it off before the jump; a link to another page does not', () => {
  const w = page('https://www.rallytakesthetrain.com/christmas-train-rides'), d = w.document;
  d.addEventListener('click', (e) => e.preventDefault());
  d.getElementById('o').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.ok(!d.documentElement.classList.contains('rtt-cv-off'));
  d.getElementById('j').dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.ok(d.documentElement.classList.contains('rtt-cv-off'));
});
// the footer's cookie banner translator (cookieL10nLean, src/index.js)
const { cookieL10nLean } = await import('../src/index.js');
const FOOT = `<script id="rtt-cookie-l10n">(function(){\nvar T={de:1};function nav(){return null}\nfunction lang(){\n  var h=(document.documentElement.lang||'').toLowerCase().split('-')[0];\n  var c=null,cs=document.querySelectorAll('main [lang]:not([lang^="en"])'),mm=document.querySelector('main')||document.body,need=Math.max(600,0.15*((mm.innerText||mm.textContent||'').length));\n  for(var ci=0;ci<cs.length;ci++){ if((cs[ci].textContent||'').length>=need){ c=cs[ci]; break; } }\n  window.__got=c?c.getAttribute('lang'):'none';\n}\nlang();\n})();</script>`;
const run = (script, body) => new JSDOM(`<!doctype html><html lang="en-US"><body><main>${body}</main>${script}</body></html>`, { runScripts: 'dangerously' }).window.__got;
await t('the cookie banner translator is patched once and still compiles', () => {
  const o = cookieL10nLean(FOOT);
  assert.notEqual(o, FOOT); assert.equal(cookieL10nLean(o), o);
  assert.ok(!o.includes('need=Math.max(600,0.15*((mm.innerText'));
  new vm.Script(o.slice(o.indexOf('>') + 1, o.lastIndexOf('</script>')));
  assert.equal(cookieL10nLean('<p>no script</p>'), '<p>no script</p>');
});
await t('it picks the same page language as before, without reading the page text when no block can count', () => {
  const long = 'Frohe Weihnachten '.repeat(60), en = 'Christmas trains near you. '.repeat(40);
  const cases = [`<p>${en}</p><span lang="de">Berlin</span>`, `<p>${en}</p><div lang="de">${long}</div>`, `<p>${en.repeat(20)}</p><div lang="de">${long}</div>`, `<p>${en}</p>`];
  const got = cases.map((b) => run(cookieL10nLean(FOOT), b));
  assert.deepEqual(got, cases.map((b) => run(FOOT, b)));
  assert.deepEqual(got, ['none', 'de', 'none', 'none'], 'covers both outcomes');
});
console.log(n, 'passed');
