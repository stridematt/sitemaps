// The hub on a phone (Dec 13 2026): the night hero's animation no longer forces a layout every frame, the hero does not
// jump while the page arrives, and the long parts below the first screen use content-visibility (src/hubperf.js).
// Run: node test/hubperf.test.mjs
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { existsSync, readFileSync } from 'node:fs';
import { hubPerf, hubMotionFix, HUB_MOTION_FIXES, HUB_PERF_CSS, HUB_PERF_SECTIONS, HUB_PAUSE_CSS } from '../src/hubperf.js';
import { TR_NIGHT_JS } from '../src/trains-night.js';
import { FIX } from './paths.mjs';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };

// the hub's own night script is the train hub's copy with its own root id (tools/trains/build_night.py)
const NIGHT = TR_NIGHT_JS.replace("document.getElementById('rtt-christmas-train-rides')", "document.getElementById('rtt-christmas-events-kids')");
const SORT = "(function () {\n  var C = [];\n  function byName(a, b) { return a.name.localeCompare(b.name, 'en', {sensitivity: 'base'}); }\n  C.sort(byName);\n})();";
const COOKIE = "(function(){\nfunction lang(){\n  var c=null,cs=document.querySelectorAll('main [lang]'),mm=document.querySelector('main')||document.body,need=Math.max(600,0.15*((mm.innerText||mm.textContent||'').length));\n  for(var ci=0;ci<cs.length;ci++){ if((cs[ci].textContent||'').length>=need){ c=cs[ci]; break; } }\n  return c;\n}\n})();";
const BAR = "(function () {\n  function build() {}\n  function rhPad() {}\n  function rhEarly() { if (!document.getElementById('header') || !document.getElementById('sections')) return false; build(); rhPad(); return true; }\n})();";
const page = (body) => `<html><head><title>x</title></head><body><main><section data-test="page-section" class='page-section full-bleed-section section-height--medium vertical-alignment--middle ' data-section-id="1"><div class="content-wrapper"><article class="rtt-lp rtt-xn" id="rtt-christmas-events-kids"><div class="xn-night"></div></article></div></section></main>${body}</body></html>`;
const PAGE = page(`<script>${NIGHT}</script><script id="rtt-cookie-l10n">${COOKIE}</script><script>${SORT}</script><script>${BAR}</script><script src="/x.js"></script>`);
const ALL = HUB_MOTION_FIXES.map(([name]) => name);

await t('every fix applies once on the hub, every script still compiles', async () => {
  const r = hubPerf(PAGE);
  assert.deepEqual(r.applied.filter((x) => ALL.includes(x)).sort(), [...ALL].sort());
  assert.ok(r.applied.includes('section') && r.applied.includes('css'));
  for (const m of r.html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
  // no layout read in the animation frame any more
  const night = r.html.match(/<script>(\/\* ---- Christmas magic[\s\S]*?)<\/script>/)[1];
  assert.ok(!night.includes('var w = f.host.clientWidth, h = f.host.clientHeight;'));
  assert.ok(!night.includes('var w = stage.clientWidth, h = stage.clientHeight'));
  assert.ok(!/p = track\.getPointAtLength\(d\)/.test(night));
  assert.ok(night.includes('new ResizeObserver'));
  assert.ok(night.includes("classList.toggle('xn-off', !e.isIntersecting)"));
});

await t('run twice: nothing changes the second time', async () => {
  const once = hubPerf(PAGE).html;
  const twice = hubPerf(once);
  assert.equal(twice.html, once);
  assert.deepEqual(twice.applied, []);
});

await t('a piece that is not found skips only its own fix', async () => {
  const changed = PAGE.replace('function kick() { if (!raf && moving()) {', 'function kick() { if (!raf && moving() && 1) {');
  const r = hubPerf(changed);
  assert.ok(!r.applied.includes('start-after-parse'));
  assert.ok(r.applied.includes('snow-size') && r.applied.includes('train-table'));
  // a fix whose second piece is missing is not half applied
  const r2 = hubMotionFix(NIGHT.replace('  function placeTrain() {', '  function placeTrainX() {'));
  assert.ok(!r2.applied.includes('train-table'));
  assert.ok(r2.text.includes('p = track.getPointAtLength(d)'));
});

await t('pages that are not the hub are left alone', async () => {
  const other = `<html><head></head><body><section class='page-section vertical-alignment--middle'></section><script>${NIGHT}</script></body></html>`;
  assert.equal(hubPerf(other).html, other);
});

await t('the hub section gets its class and the style block sits before </head>', async () => {
  const out = hubPerf(PAGE).html;
  assert.ok(out.includes("class='page-section full-bleed-section section-height--medium vertical-alignment--middle rtt-hub-sec'"));
  assert.equal(out.split('id="rtt-hub-perf-css"').length, 2);
  assert.ok(out.indexOf('id="rtt-hub-perf-css"') < out.indexOf('</head>'));
  assert.ok(HUB_PERF_CSS.includes(HUB_PAUSE_CSS));
  // content-visibility only inside @supports, every part has a phone and a wide screen size held with "auto"
  assert.ok(/@supports \(content-visibility:auto\)\{/.test(HUB_PERF_CSS));
  for (const [sel, ph, wd] of HUB_PERF_SECTIONS) {
    assert.ok(HUB_PERF_CSS.includes(`${sel}{content-visibility:auto;contain-intrinsic-size:auto ${ph}px}`), sel);
    assert.ok(HUB_PERF_CSS.includes(`${sel}{contain-intrinsic-size:auto ${wd}px}`), sel);
  }
  // the first screen (the night hero, the finder, the map) is never skipped
  for (const sel of ['#xn-night', '.xn-night', '#find', '#map', '#rtt-christmas-events-kids{']) assert.ok(!HUB_PERF_CSS.includes(sel + '{content-visibility') && !HUB_PERF_CSS.includes(sel + 'content-visibility'), sel);
});

await t('the train is placed from the table where getPointAtLength would put it', async () => {
  // the table function on its own, with a known path: a half circle of radius 100 (length 100 * PI)
  const decl = HUB_MOTION_FIXES.find(([k]) => k === 'train-table')[1][1][1].replace('  function placeTrain() {', '');
  const tl = 100 * Math.PI;
  let calls = 0;
  const at = (s) => ({ x: 100 - 100 * Math.cos(s / 100), y: -100 * Math.sin(s / 100) });
  const track = { getPointAtLength: (s) => { calls++; return at(s); } };
  const pt = new Function('tl', 'track', decl + '\nreturn xnPt;')(tl, track);
  for (const d of [0, 0.7, 1.5, 50, 123.4, 200, tl - 1, tl]) {
    const p = pt(d), q = at(d);
    assert.ok(Math.abs(p.x - q.x) < 0.02 && Math.abs(p.y - q.y) < 0.02, `${d}: ${p.x},${p.y} vs ${q.x},${q.y}`);
  }
  const first = calls;
  pt(10); pt(20); pt(tl);
  assert.equal(calls, first, 'the path is sampled once');
  // past either end it stays on the path's ends
  assert.deepEqual(pt(-5), pt(0));
  const e = pt(tl + 40), z = at(tl);
  assert.ok(Math.abs(e.x - z.x) < 0.02 && Math.abs(e.y - z.y) < 0.02);
});

await t('the cookie banner picks the same language, and measures the page only when a block could count', async () => {
  const fixed = hubMotionFix(COOKIE).text;
  assert.notEqual(fixed, COOKIE);
  const run = (code, blocks, pageText) => {
    let reads = 0;
    const mm = { get innerText() { reads++; return pageText; }, textContent: pageText };
    const cs = blocks.map((len, i) => ({ id: i, textContent: 'x'.repeat(len) }));
    const doc = { querySelectorAll: () => cs, querySelector: () => mm, body: mm };
    const ctx = { document: doc, out: null };
    vm.runInNewContext(code.replace('return c;\n}\n})();', 'return c;\n}\nout = lang();\n})();'), ctx);
    return { pick: ctx.out && ctx.out.id, reads };
  };
  for (const [blocks, len] of [[[], 5000], [[30, 80], 100000], [[700], 1000], [[700], 10000], [[700, 2000], 10000], [[650, 599], 3000]]) {
    const a = run(COOKIE, blocks, 'y'.repeat(len)), b = run(fixed, blocks, 'y'.repeat(len));
    assert.equal(b.pick, a.pick, JSON.stringify(blocks));
    if (!blocks.some((x) => x >= 600)) assert.equal(b.reads, 0, 'no page measure without a long block');
  }
});

await t('the finder sorts the same with one collator', async () => {
  const names = ['Zürich', 'zagreb', 'Ålesund', 'aachen', 'Évry', 'eindhoven', 'São Paulo', 'sao tome', 'Łódź', 'lodz', 'New York City', 'new york', 'Saint-Étienne', 'St. Louis'];
  const fixed = hubMotionFix(SORT).text;
  assert.notEqual(fixed, SORT);
  const byOld = new Function('window', SORT.replace('(function () {', '').replace('  C.sort(byName);\n})();', 'return byName;'))(globalThis);
  const byNew = new Function('window', fixed.replace('(function () {', '').replace('  C.sort(byName);\n})();', 'return byName;'))(globalThis);
  const a = names.map((name) => ({ name })).sort(byOld).map((x) => x.name);
  const b = names.map((name) => ({ name })).sort(byNew).map((x) => x.name);
  assert.deepEqual(b, a);
});

await t('the header bar is built once the first page section is parsed (the hub has no #sections)', async () => {
  const fixed = hubMotionFix(BAR).text;
  const early = (code, ids, sec) => { const ctx = { document: { getElementById: (id) => (ids.includes(id) ? {} : null), querySelector: (q) => (q === '.page-section' && sec ? {} : null) }, out: null };
    vm.runInNewContext(code.replace('return true; }\n})();', 'return true; }\nout = rhEarly();\n})();'), ctx); return ctx.out; };
  assert.equal(early(BAR, ['header'], true), false);
  assert.equal(early(fixed, ['header'], true), true);
  assert.equal(early(fixed, ['header'], false), false);
  assert.equal(early(fixed, [], true), false);
  assert.equal(early(fixed, ['header', 'sections'], false), true);
});

await t('the train hub runs the same fixes on its copy of the night script', async () => {
  const r = hubMotionFix(TR_NIGHT_JS);
  assert.deepEqual(r.applied, ['snow-size', 'map-size', 'train-table', 'start-after-parse', 'pause-offscreen']);
  new vm.Script(r.text);
});

// the saved live hub (CI saves it before the tests; FIXTURES=/path to use another copy)
const saved = FIX + '/christmas-events-for-kids.html';
if (existsSync(saved)) {
  await t('the saved hub page: every fix applies', async () => {
    const r = hubPerf(readFileSync(saved, 'utf8'));
    for (const k of [...ALL, 'section', 'css']) assert.ok(r.applied.includes(k), k);
  });
} else console.log('skip  saved hub page (no fixture at ' + saved + ')');

console.log(`\n${n} hub perf tests passed`);
