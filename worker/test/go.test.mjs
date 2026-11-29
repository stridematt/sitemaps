// Address taps lead to the event page, and the email gates are off (goLayer). Run: node test/go.test.mjs
import { goLayer } from '../src/index.js';
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { DYN } from './paths.mjs';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const GATE = '<script>var FGK=1;if(XF&&!fgOpen()){lock()}\nfunction fgHit(x){if(fgOpen())return;var el=1;}</script>';
const CARD = '<section class="rtt-pe-ride" data-cal="x"><a class="rtt-map" href="https://www.google.com/maps/search/?api=1&amp;query=1" data-map data-ke-skip>1 Main St</a><a href="/christmas-events/ev-a" data-rtt-evp="ev-a">See</a></section>';

t('gates switched off, script added once before </body>', () => {
  const html = `<html><body>${CARD}${GATE}</body></html>`;
  const out = goLayer(html, 'en-US');
  assert.ok(out);
  assert.ok(!out.includes('if(XF&&!fgOpen())') && out.includes('if(false){lock()}'));
  assert.ok(out.includes('function fgHit(x){return;var el=1;}'));
  assert.equal(out.split('id="rtt-go-js"').length, 2);
  assert.ok(out.indexOf('id="rtt-go-js"') < out.lastIndexOf('</body>'));
  assert.ok(out.includes('data-l="en-US"') && out.includes('data-cfasync="false"'));
  assert.equal(goLayer(out, 'en-US'), null, 'second pass changes nothing');
});

t('event page gets the script; pages with nothing to do are left alone', () => {
  assert.ok(goLayer('<html><body><section class="rvx-list"><h2 id="rvx-name">X</h2></section></body></html>', ''));
  assert.equal(goLayer('<html><body><p>hello</p></body></html>', 'en'), null);
  assert.equal(goLayer('', 'en'), null);
});

t('language attribute is sanitised', () => {
  const out = goLayer(`<body>${CARD}</body>`, 'de-DE"><script>');
  assert.ok(out.includes('data-l="de-DEscript"'));
});

t('the injected script parses', () => {
  const out = goLayer(`<body>${CARD}</body>`, 'en');
  const js = out.slice(out.indexOf('<script id="rtt-go-js"'));
  const code = js.slice(js.indexOf('>') + 1, js.indexOf('</script>'));
  new Function(code);
  assert.ok(!/<\/script/i.test(code) && !code.includes('<!--'), 'nothing that would end the script early');
});

const city = `${DYN}/christmas-events_denver-co.html`;
if (existsSync(city)) t('saved Denver page: gates off, every address link still there', () => {
  const html = readFileSync(city, 'utf8');
  const out = goLayer(html, 'en-US');
  assert.ok(out && !out.includes('if(XF&&!fgOpen())') && !out.includes('function fgHit(x){if(fgOpen())return;'));
  assert.equal((out.match(/data-map[ >]/g) || []).length, (html.match(/data-map[ >]/g) || []).length);
  assert.equal(out.length - html.length < 20000, true);
});
console.log(`${n} go tests passed`);
