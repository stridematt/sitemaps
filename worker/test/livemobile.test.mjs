// Dec 9 2026: Christmas Live on a phone (src/livelink.js, liveMobile). See the note above LIVE_MOBILE_CSS.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { liveMobile, LIVE_MOBILE_CSS } from '../src/livelink.js';

const page = '<!doctype html><html><head><title>t</title></head><body><header id="rlg-top"></header><div class="rally-globe"></div></body></html>';

test('one style block in <head>, added once', () => {
  const o = liveMobile(page);
  assert.equal(o.split('id="rtt-live-mobile"').length - 1, 1);
  assert.ok(o.indexOf('id="rtt-live-mobile"') < o.indexOf('</head>'));
  assert.equal(liveMobile(o), o, 'running twice changes nothing');
  assert.equal(liveMobile('<p>no head</p>'), '<p>no head</p>');
});

test('see-through panels keep their tint over solid navy, so no star shows through', () => {
  for (const [sel, c] of [['.stats>.stat', 'rgba(255,255,255,.07)'], ['.top>.ytc', 'rgba(255,255,255,.08)'], ['.wrap>.keep', 'rgba(242,193,78,.08)'], ['.wrap>.tick', 'rgba(255,255,255,.06)']])
    assert.ok(LIVE_MOBILE_CSS.includes(`.rally-globe ${sel}`) && LIVE_MOBILE_CSS.includes(`linear-gradient(${c},${c}) #0b1530`), sel);
});

test('phones: 12px floor in the globe, Just posted rows 44px, city links with a 30px tap area that moves nothing', () => {
  const m = LIVE_MOBILE_CSS.slice(LIVE_MOBILE_CSS.indexOf('@media (max-width:799px){'));
  for (const s of ['.rally-globe .stat>span', '.rally-globe .engw .say', '.rally-globe .tile .tag', '.rally-globe .tile .mt', '.rally-globe small', '.rtt-ad .rtt-ad__label']) assert.ok(m.includes(s), s);
  assert.match(m, /\{font-size:12px!important\}/);
  assert.match(LIVE_MOBILE_CSS, /\.rally-globe \.latest button\{min-height:44px;line-height:1\.35\}/);
  assert.match(m, /#rlg-cities ul a,#rlg-now ul a\{display:inline-block;padding:4px 0;margin:-4px 0\}/, 'padding and the same negative margin: tap area grows, layout does not');
});

test('the Worker adds it on the Christmas Live page', () => {
  const src = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
  assert.match(src, /import \{[^}]*\bliveMobile\b[^}]*\} from "\.\/livelink\.js"/);
  assert.match(src, /=== "\/christmas-live-around-the-world"\) \{ try \{ out = liveGifts\(out\); \}[^\n]*try \{ out = liveMobile\(out\); \}/);
});
