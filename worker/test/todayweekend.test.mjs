// Hand-written city pages go after "today" and "this weekend" searches. Run: node test/todayweekend.test.mjs
import { mdAudience, mdTodayHead, mdAfterOwnBox, mdOwnCopy, mdCity } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const page = (own) => `<html><head><title>NYC Christmas Events for Kids 2026: 53 Events, 23 Free</title><meta name="description" content="Our own words"><meta property="og:title" content="x"></head><body><h1 class="entry-title">Christmas Events for Kids in New York City (2026)</h1><p class="rtt-post__lede${own ? ' rtt-ha-in" data-own' : '"'}>Hi</p><section class="rtt-how rtt-how--own"><ul><li>a</li></ul><section class="inner"></section></section><nav id="rtt-big"></nav><section class="rtt-pe-ride" id="ev-a" data-cal='{"n":"A","d":[["2026-12-05"]]}' data-xf-ty="santa"><h3>A</h3></section></body></html>`;
t('an extra class on the lede still counts as hand-written', () => assert.ok(mdOwnCopy(page(true))));
t('own page: title and main heading say today and this weekend', () => {
  const o = mdAudience(page(true));
  assert.match(o, /<title>NYC Christmas Events Today &amp; This Weekend: Kids, Families, Couples<\/title>/);
  assert.match(o, /<h1 class="entry-title">Christmas Events in New York City Today and This Weekend for Kids, Families and Couples \(2026\)<\/h1>/);
});
t('other pages keep the kids, families and couples title', () => {
  const o = mdAudience(page(false));
  assert.match(o, /<title>NYC Christmas Events 2026: \d+ for Kids, Families &amp; Couples<\/title>/);
});
t('the agenda heading names today and the weekend', () => {
  const ag = (w) => `<section class="rtt-ag"><h2 class="rtt-ag__h" id="h">Coming up in New York City</h2><h3 class="rtt-ag__d">${w} <span>x</span></h3></section>`;
  assert.match(mdTodayHead(ag('This weekend')), />Christmas events in New York City today and this weekend</);
  assert.match(mdTodayHead(ag('Next weekend')), />Christmas events in New York City today and next weekend</);
});
t('the agenda goes right after the intro box (nested sections counted)', () => {
  const h = page(true), at = mdAfterOwnBox(h);
  assert.ok(h.slice(0, at).endsWith('<section class="inner"></section></section>'));
  assert.equal(mdAfterOwnBox(page(true).replace(' rtt-how--own', '')), -1);
});
t('own page: the Article data names both writers and carries the description', () => {
  const p = page(true).replace('</head>', '<script type="application/ld+json">{"url":"x","author":"Kelsey Cecil","@context":"http://schema.org","@type":"Article"}</script></head>');
  const j = JSON.parse([...mdAudience(p).matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((x) => x[1]).find((x) => x.includes('"Article"')));
  assert.deepEqual(j.author.map((a) => a.name), ['Kelsey Cecil', 'Matt Cecil']);
  assert.ok(j.description); // today's list when there is one, else the page's own description
});
t('the city is still read as the city after the H1 says today and this weekend', () => {
  assert.equal(mdCity(mdAudience(page(true))), 'New York City');
});
console.log(n, 'passed');
