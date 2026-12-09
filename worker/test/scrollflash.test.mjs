// Dec 9 2026 (Matt: /christmas-events-for-kids "is flashing a little bit on scroll"). Measured on the live hub at phone
// width (390px) and on a computer, one scroll down and back up:
// - the section bar's train dot moved with `left` and a 0.25s transition that restarted on every scroll frame, inside a
//   fixed bar with backdrop-filter: layout and a fresh blur of the bar on every frame, logged as layout shifts;
// - the bar rewrote its "3 of 9" counter on every frame, which woke the FareHarbor tagger's page-wide observer, which
//   re-wrote rel, data-ke-skip and data-no-rbo on every booking link: about 1,000 attribute writes per scroll;
// - on a computer the bell docked in the header took its classes off and put them back on every frame (about 1,500
//   class changes per scroll), with a forced layout in between.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { TR_FH_TRACK } from '../src/trains.js';

const src = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const rails = ['var MD_RAIL = `', 'var MD_RAIL_EV = `', 'var MD_RAIL_HUB = `'].map((start) => {
  const i = src.indexOf(start); assert.ok(i > -1, start);
  return src.slice(i, src.indexOf('</script>`;', i));
});

test('section bar (city, event and hub copies): the train dot moves with transform, never left', () => {
  for (const r of rails) {
    const rules = r.match(/\.rhj__train\{[^}]*\}/g);
    assert.ok(rules && rules.length >= 2);
    for (const x of rules) {
      assert.doesNotMatch(x, /left:calc\(var\(--rhj-p/, 'no layout property follows the scroll');
      assert.doesNotMatch(x, /transition:[^;}]*\bleft\b/, 'no left transition');
    }
    assert.match(r, /\.rhj__train\{[^}]*transform:translate3d\(calc\(var\(--rhj-p,0\) \* 100%\),0,0\);transition:transform/);
    assert.match(r, /\.rhj__train\{[^}]*pointer-events:none/, 'the wide moving box never covers the stops');
    assert.match(r, /\.rhj__train::before\{content:"";[^}]*border-radius:50%/, 'the dot itself');
  }
});

test('section bar: progress and the "3 of 9" counter are written only when they change', () => {
  for (const r of rails) {
    assert.match(r, /if\(pv!==lastP\)\{lastP=pv;rail\.style\.setProperty\('--rhj-p',pv\)\}/);
    assert.match(r, /if\(ct!==lastC\)\{lastC=ct;cEl\.textContent=ct\}/);
    assert.doesNotMatch(r, /\n    cEl\.textContent=\(h\+1\)/);
  }
});

test('FareHarbor tagger: tags booking links once, and a text change elsewhere writes nothing', async () => {
  const js = TR_FH_TRACK.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
  const dom = new JSDOM('<!doctype html><body><p id="c">1 of 9</p><a id="fh" href="https://fareharbor.com/embeds/book/x/items/1/">Book</a></body>', { runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  w.eval(js);
  const a = d.getElementById('fh');
  assert.equal(a.getAttribute('target'), '_blank');
  assert.equal(a.getAttribute('rel'), 'noopener sponsored');
  assert.ok(a.hasAttribute('data-ke-skip') && a.hasAttribute('data-no-rbo'));
  const writes = [];
  new w.MutationObserver((ms) => ms.forEach((m) => writes.push(m.attributeName))).observe(d.body, { subtree: true, attributes: true });
  for (let i = 2; i < 30; i++) d.getElementById('c').textContent = i + ' of 9';  // what the section bar does while scrolling
  await new Promise((r) => w.requestAnimationFrame(() => setTimeout(r, 20)));
  assert.deepEqual(writes, [], 'no attribute writes from a counter change');
  // a link added later (a partner widget) is still tagged, once
  const b = d.createElement('a'); b.href = 'https://fareharbor.com/embeds/book/y/items/2/'; d.body.appendChild(b);
  await new Promise((r) => w.requestAnimationFrame(() => setTimeout(r, 20)));
  assert.equal(b.getAttribute('rel'), 'noopener sponsored');
  assert.ok(b.hasAttribute('data-no-rbo'));
  assert.equal(writes.filter((x) => x === 'data-no-rbo').length, 1, 'only the new link is written, the first one is left alone');
  dom.window.close();
});

test('bell docked in the header: a scroll moves its top only, the full fit runs when the pill changes', () => {
  const b = readFileSync(new URL('../src/bell/bell.js', import.meta.url), 'utf8');
  assert.match(b, /function inHeader\(scrolling\)/);
  assert.match(b, /if \(head && scrolling && hk && wrap\.classList\.contains\("hd"\) && hk === /);
  assert.match(b, /requestAnimationFrame\(function \(\) \{ sc = 0; inHeader\(1\); \}\)/);
  const fast = b.slice(b.indexOf('if (head && scrolling && hk'), b.indexOf('hk = "";\n    if (head) {'));
  assert.doesNotMatch(fast, /classList\.(add|remove|toggle)/, 'no class changes on a scroll frame');
  const built = readFileSync(new URL('../src/bell/bell-assets.js', import.meta.url), 'utf8');
  assert.ok(built.length > 1000 && /scripts\/build_bell\.mjs/.test(built), 'bell-assets.js rebuilt from bell.js');
});

test('the language copies of the section bar still find the counter line they translate', () => {
  for (const l of ['de', 'es', 'fr', 'it', 'nl', 'pt']) {
    const c = readFileSync(new URL(`../src/${l}-client.js`, import.meta.url), 'utf8');
    const m = c.match(/\["(var ct=\(h\+1\)\+' of '\+stops\.length;)", "var ct=\(h\+1\)\+' [a-z]+ '\+stops\.length;"\]/);
    assert.ok(m, l + ': translates the counter');
    for (const r of rails) assert.equal(r.split(m[1]).length - 1, 1, l + ': the English line is in every bar exactly once');
  }
});
