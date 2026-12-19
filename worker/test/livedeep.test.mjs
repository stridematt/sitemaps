// Christmas Live: a city link opens on the globe (Dec 18 2026). Run: node test/livedeep.test.mjs
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { liveDeep, LD_HEAD } from '../src/livedeep.js';

const page = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>x</title></head><body><header id="rlg-top"><h1>Intro</h1></header><aside id="rtt-live-ad1"></aside><div class="rally-globe"></div></body></html>';
const out = liveDeep(page);
assert.equal(out.split('id="rtt-ld-js"').length, 2); assert.equal(liveDeep(out), out);
assert.ok(out.indexOf(LD_HEAD) === out.indexOf('<head>') + 6, 'the first thing in the head, so it is decided before anything is drawn');
assert.ok(LD_HEAD.includes('html.rtt-deep #rlg-top,html.rtt-deep #rlg-find,html.rtt-deep #rtt-live-ad1{display:none!important}'));
const cls = (url) => { const d = new JSDOM(out, { runScripts: 'dangerously', url }); const on = d.window.document.documentElement.classList.contains('rtt-deep'); d.window.close(); return on; };
const B = 'https://www.rallytakesthetrain.com/christmas-live-around-the-world';
assert.equal(cls(B + '?city=beverly-hills-ca'), true);
assert.equal(cls(B + '?city=beverly-hills-ca&utm_source=sms&utm_medium=share'), true, 'the share links carry tracking after the city');
assert.equal(cls(B + '?utm_source=x&city=paris'), true);
assert.equal(cls(B), false, 'the plain page keeps its intro');
assert.equal(cls(B + '?utm_source=x'), false);
assert.equal(cls(B + '?city='), false); assert.equal(cls(B + '?city=%3Cscript%3E'), false, 'only a plain city id counts');
assert.equal(cls(B + '?capacity=abc'), false, 'another word ending in city does not count');
console.log('ok   a city link opens on the globe\n\n1 passed'); process.exit(0);
