// Event explorer wiring (the client script is checked in a real browser). Run: node test/explorer.test.mjs
import { explorerPage, foldPage } from '../src/index.js';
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
t('long blocks fold under their heading; text and structured data stay in the page', () => {
  const ld = '<script type="application/ld+json">{"@graph":[]}</script>';
  const p = `<html><head>${ld}</head><body><section class="rtt-how rtt-how--own" data-own><ul class="rtt-how__who"><li>With our kids: Santa and trains all day long</li></ul><h2 id="rtt-how-h" class="rtt-how__h">How we’d use this guide</h2><ol class="rtt-how__steps"><li>Use the filters to narrow it down</li></ol></section>`
    + `<section class="h rtt-plan rtt-plan--break rtt-pz" id="rtt-break"><p class="rtt-plan__k">Christmas break</p><h2 id="rtt-break-h">Dec 26 to 30</h2><p class="rtt-plan__lede">The week after Christmas.</p><div class="rtt-plan__cols"><div class="rtt-plan__g"><h3>Shows</h3><ul><li>Rockettes through January 4, with plenty more</li></ul></div></div></section>`
    + `<section class="h rtt-plan" id="rtt-days"><details class="rtt-pl__d" data-plan="kids" open><summary>x</summary><p>plan</p></details></section></body></html>`;
  const out = foldPage(p);
  assert.ok(out.includes(ld));
  assert.match(out, /<section class="rtt-how rtt-how--own" data-own><h2 id="rtt-how-h"[^>]*>How we’d use this guide<\/h2><details class="rtt-faqbox rtt-fold">/);
  assert.match(out, /<p class="rtt-plan__lede">The week after Christmas.<\/p><details class="rtt-faqbox rtt-fold" data-open-ad><summary>[\s\S]*?<\/summary><div class="rtt-fold__b"><div data-ad-after class="rtt-plan__cols">/);
  assert.ok(!/data-plan="kids" open/.test(out));
  const txt = (x) => x.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const w of ['With our kids: Santa and trains all day long', 'Use the filters to narrow it down', 'Rockettes through January 4, with plenty more']) assert.ok(txt(out).includes(w));
  assert.equal(foldPage(out), out);
});
t('today and this weekend: open in the HTML from the start, so nothing opens while the reader scrolls (Dec 9)', () => {
  const p = `<html><body><section class="rtt-ag" id="rtt-ag"><h2>Coming up in Chicago</h2><p class="rtt-ag__sum">22 today.</p><ul class="rtt-ag__list"><li>Holiday lights at the park, 5:30 pm, and many more events today</li></ul></section></body></html>`;
  const out = foldPage(p);
  assert.match(out, /<p class="rtt-ag__sum">22 today\.<\/p><details class="rtt-faqbox rtt-fold" data-auto-open open><summary><span class="rtt-faqbox__q">What’s on today and this weekend<\/span>/);
  assert.ok(EX_JS.includes("details[data-auto-open]") && EX_JS.includes("data-auto-done") && EX_JS.includes("prefers-reduced-motion"));
  assert.ok(EX_CSS.includes(".rtt-fold.ex-auto>summary"));
});
t('the towns fold names the page\'s own city', () => {
  const towns = (c) => `<section class="h"><h2 id="near">Christmas events near ${c}</h2><ul><li><a href="/a">Alpha Town</a></li><li><a href="/b">Beta Village</a></li><li><a href="/c">Gamma City</a></li><li><a href="/d">Delta Park</a></li><li><a href="/e">Epsilon Heights</a></li></ul></section>`;
  assert.match(foldPage(towns('Chicago')), /<span class="rtt-faqbox__q">Towns near Chicago<\/span>/);
  const sf = foldPage(towns('St. Louis &amp; Clayton'));
  assert.match(sf, /Towns near St\. Louis &amp; Clayton<\/span>/);
  assert.ok(!foldPage(towns('Boston')).includes('New York'));
});
t('break and sensory sections move above the past events; the emails heading is level 2', () => {
  const sec = (k) => `<section class="h rtt-plan rtt-plan--${k} rtt-pz" id="rtt-${k}"><h2>${k}</h2><p class="rtt-plan__lede">x</p><div class="rtt-plan__cols"><p>Rockettes through January 4, with plenty more</p></div></section>`;
  const p = `<html><body><section class="rtt-pe-ride" id="ev-a"></section><span class="rtt-fp__a" id="past-events"></span> <h2 id="town-past-events">Past</h2><section class="rtt-pe-ride" id="ev-b"></section>${sec('break')}${sec('calm')}<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>Emails</h4></div></section></body></html>`;
  const out = foldPage(p);
  assert.ok(out.indexOf('id="rtt-break"') < out.indexOf('id="past-events"') && out.indexOf('id="rtt-calm"') < out.indexOf('id="past-events"'));
  assert.ok(out.indexOf('id="rtt-break"') < out.indexOf('id="rtt-calm"'));
  assert.equal((out.match(/id="rtt-break"/g) || []).length, 1);
  assert.ok(out.includes('<h4 role="heading" aria-level="2">Emails</h4>'));
  assert.equal(foldPage(out), out);
});
console.log(n, 'passed');
