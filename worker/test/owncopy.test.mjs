// A page with its own hand-written intro (data-own) keeps it: no template intro, no template description. Run: node test/owncopy.test.mjs
import { mdOwnCopy, mdIntro, mdAudience } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const card = '<section class="rtt-pe-ride" id="ev-a" data-cal=\'{"n":"A","d":[["2026-12-05"]]}\' data-xf-ty="santa"><h3>A</h3></section>';
const page = (lede) => `<html><head><title>NYC Christmas Events for Kids 2026</title><meta name="description" content="Our own words"></head><body><h1>Christmas Events for Kids in New York City (2026)</h1>${lede}${card}</body></html>`;
t('the data-own marker is recognised only on the lede', () => {
  assert.ok(mdOwnCopy('<p class="rtt-post__lede" data-own>Hi</p>'));
  assert.ok(!mdOwnCopy('<p class="rtt-post__lede">Hi</p>'));
  assert.ok(!mdOwnCopy('<p class="rtt-post__lede" data-ownership>Hi</p>'));
});
t('an own-copy page gets no template intro', () => {
  assert.equal(mdIntro(page('<p class="rtt-post__lede" data-own>Matt and Kelsey</p>'), '/christmas-events/new-york-ny'), null);
});
t('an own-copy page keeps its own meta description', () => {
  const out = mdAudience(page('<p class="rtt-post__lede" data-own>Matt and Kelsey</p>'));
  assert.ok(out.includes('<meta name="description" content="Our own words">'));
});
t('control: without the marker the template description is written', () => {
  const out = mdAudience(page('<p class="rtt-post__lede">Template</p>'));
  assert.ok(!out.includes('<meta name="description" content="Our own words">'));
});
console.log(n, 'passed');
