// A page with its own hand-written intro (data-own) keeps it: no template intro, no template description. Run: node test/owncopy.test.mjs
import { mdOwnCopy, mdIntro, mdAudience, mdFaqLocal } from '../src/index.js';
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
t('own page: generated FAQ answers start in Matt and Kelsey\'s voice, other pages do not', () => {
  const faq = (own) => `<html><head><title>NYC Christmas Events for Kids 2026</title></head><body><h1 class="entry-title">Christmas Events for Kids in New York City (2026)</h1><p class="rtt-post__lede"${own ? ' data-own' : ''}>Hi</p><section class="rtt-pe-ride" id="ev-a" data-cal="{&quot;n&quot;:&quot;Santa A&quot;,&quot;d&quot;:[[&quot;2099-12-05&quot;]]}" data-xf-ty="santa" data-xf-fl=" free "><h3>Santa A</h3></section><div class="rtt-post__faq"><details><summary>Where can kids meet Santa in New York City?</summary><p>old</p></details></div></body></html>`;
  assert.match(mdFaqLocal(faq(true)) || '', /<p>Santa is the first thing we plan around/);
  assert.doesNotMatch(mdFaqLocal(faq(false)) || '', /we plan around/);
});
console.log(n, 'passed');
