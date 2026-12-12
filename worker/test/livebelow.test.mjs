// Christmas Live below the globe (Dec 11 2026): the city list becomes What it is, How it works and tips; the FAQ section is
// renamed and loses its intro and two repeated questions, in the page and in the FAQPage schema; the globe is untouched.
// Run: node test/livebelow.test.mjs
import assert from 'node:assert/strict';
import { liveBelow, LIVE_BELOW_HTML, LIVE_TOP_HTML } from '../src/livelink.js';

const globe = '<div class="rally-globe" id="globe"><canvas class="rs"></canvas><button class="mo">Pause motion</button><script>var g=1;</script></div>';
const faq = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': 'x#page', hasPart: [{ '@id': 'x#cities' }, { '@id': 'x#glowing' }], mainEntity: { '@id': 'x#glowing' } },
  { '@type': 'ItemList', '@id': 'x#cities', name: 'Christmas around the world, city by city', itemListElement: [] },
  { '@type': 'ItemList', '@id': 'x#glowing', name: 'Cities with Christmas videos on the globe', itemListElement: [{ '@type': 'ListItem', position: 1 }] },
  { '@type': 'FAQPage', '@id': 'x#faq', mainEntity: [
  { '@type': 'Question', name: 'Are these live Christmas webcams?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } },
  { '@type': 'Question', name: 'Where can I watch Christmas live around the world?', acceptedAnswer: { '@type': 'Answer', text: 'Right here.' } },
  { '@type': 'Question', name: 'How can we watch Christmas around the world for free?', acceptedAnswer: { '@type': 'Answer', text: 'Right here.' } },
  { '@type': 'Question', name: 'What is Ride with Rally?', acceptedAnswer: { '@type': 'Answer', text: 'A tour.' } }] }] };
const ctas = '<nav id="rlg-ctas" aria-label="More Christmas"><a href="/best-christmas-gifts-for-kids">Gifts</a></nav>';
const page = '<html><head><script type="application/ld+json">' + JSON.stringify(faq) + '</script></head><body>' + globe + ctas
  + '<section id="rlg-cities" aria-labelledby="rlg-cities-h"><h2 id="rlg-cities-h">Christmas around the world, city by city</h2><ul><li><a href="/new-york-events/new-york-city/best-christmas-activities">New York</a></li></ul></section>'
  + '<section id="rlg-now" aria-labelledby="rlg-now-h"><h2 id="rlg-now-h">Cities with Christmas videos on the globe</h2><div class="grid"><ul><li><a href="/texas-events/austin">Austin, TX</a></li><li><a href="/x">Boise, ID</a></li></ul></div></section>'
  + '<section id="rlg-about" aria-labelledby="rlg-about-h"> <h2 id="rlg-about-h">How the live Christmas globe works</h2> <p>Rally Takes the Train keeps a guide.</p> <p>Videos play right here. Curious how families celebrate in other places? Read the history of Christmas.</p> '
  + '<h3>Are these live Christmas webcams?</h3> <p>No.</p> <h3>Where can I watch Christmas live around the world?</h3> <p>Right here.</p> '
  + '<h3>How can we watch Christmas around the world for free?</h3> <p>Right here.</p> <h3>What is Ride with Rally?</h3> <p>A tour.</p> </section></body></html>';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const out = liveBelow(page);

t('the globe and everything above it are byte for byte the same; the story and How it works come right after it', () => {
  const b = page.indexOf('<body>'), cut = page.indexOf('<nav id="rlg-ctas"'), ob = out.indexOf('<body>');
  assert.equal(out.slice(ob, ob + (cut - b)), page.slice(b, cut));   // the schema in <head> changes on purpose
  assert.ok(out.includes(globe + LIVE_TOP_HTML + ctas), 'story and How it works sit between the globe and the cards');
  assert.ok(out.indexOf('rlg-story-h') < out.indexOf('rlg-how-h') && out.indexOf('rlg-how-h') < out.indexOf('rlg-ctas'));
});
t('the bare city list is gone; What it is, How it works and the tips are in its place', () => {
  assert.ok(!out.includes('Cities with Christmas videos on the globe') && !out.includes('Boise, ID'));
  assert.ok(out.includes('What is Christmas Live Around the World?') && out.includes('How the globe works') && out.includes('How to get the most out of Christmas Live'));
  assert.ok(out.indexOf('rlg-what-h') < out.indexOf('rlg-finale-h') && out.indexOf('rlg-finale-h') < out.indexOf('rlg-tips-h') && out.indexOf('rlg-tips-h') < out.indexOf('rlg-about'));
  assert.ok(out.includes('New York'), 'the hand-picked city list stays');
});
t('the FAQ section is renamed, loses its intro and the two repeated questions', () => {
  const sec = out.slice(out.indexOf('id="rlg-about"'));
  assert.ok(sec.includes('>Questions families ask</h2>') && !sec.includes('How the live Christmas globe works'));
  assert.ok(!sec.includes('Rally Takes the Train keeps a guide') && !sec.includes('history of Christmas'));
  assert.ok(!sec.includes('Are these live Christmas webcams?') && !sec.includes('for free?</h3>'));
  assert.ok(sec.includes('<h3>Where can I watch Christmas live around the world?</h3>') && sec.includes('<h3>What is Ride with Rally?</h3>'));
});
t('the FAQPage schema matches the visible questions, in order', () => {
  const ld = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const names = ld['@graph'].find((x) => x['@type'] === 'FAQPage').mainEntity.map((q) => q.name);
  const visible = [...out.slice(out.indexOf('id="rlg-about"')).matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(names, visible);
  assert.ok(ld['@graph'].some((x) => x['@type'] === 'WebPage'), 'the rest of the graph stays');
});
t('the ItemList of the removed city list goes, with every reference to it; the hand-picked list stays', () => {
  const s = out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  assert.ok(!s.includes('#glowing') && !s.includes('Cities with Christmas videos on the globe'), s);
  const ld = JSON.parse(s);
  assert.ok(ld['@graph'].some((x) => x['@id'] === 'x#cities'));
  const page = ld['@graph'].find((x) => x['@type'] === 'WebPage');
  assert.deepEqual(page.hasPart, [{ '@id': 'x#cities' }]);
  assert.equal(page.mainEntity, undefined);
  assert.ok(!out.includes('Cities with Christmas videos on the globe'));
});
t('voice: no dashes, no exclamation marks, no magic (Matt asked for Holden and Clara by name here, Dec 11 2026)', () => {
  const text = (LIVE_TOP_HTML + LIVE_BELOW_HTML).replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  assert.ok(!/[–—]| - /.test(text), 'dash');
  assert.ok(!text.includes('!'), 'exclamation');
  assert.ok(!/magic|unforgettable|nestled|boasts|in the heart of|whimsical|must-see|bustling|vibrant|delve/i.test(text), 'banned word');
  assert.ok(text.includes('Holden and Clara') && !/\b(?:age|aged|years old)\b/i.test(text), 'kids named as Matt asked, never aged');
});
t('the story: Matt\'s intro and four photos from R2 with fixed sizes, his captions and links', () => {
  const imgs = [...out.matchAll(/<img src="([^"]+)" srcset="([^"]+)"[^>]*width="(\d+)" height="(\d+)" loading="lazy"[^>]*alt="([^"]+)">/g)];
  assert.equal(imgs.length, 4);
  for (const m of imgs) { assert.match(m[1], /^\/rtt\/img\/extra\/live-story-[a-z0-9-]+-1200\.webp$/); assert.match(m[2], /-640\.webp 640w, .*-1200\.webp 1200w$/); assert.ok(m[5].length > 20); }
  for (const href of ['/christmas-events/lakehouse-winter-wonderland-at-lake-san-marcos-ca', '/christmas-train-rides', 'https://www.amazon.com/dp/B0BLJG8VKL', '/christmas-events/lightscape-encinitas-ca'])
    assert.ok(out.includes('href="' + href + '"'), href);
  assert.ok(out.includes('Our son Holden at') && out.includes('he loves riding every year') && out.includes('doing content moderation before videos go live on the globe') && out.includes('Doing quality assurance with our own kids'));
  assert.ok(out.includes('Hi, Matt here, CTO of Christmas Live.') && out.includes('href="/christmas-eve-tracker">Rally\'s Christmas Eve Express</a>'));
});
t('the Christmas Eve finale and the learning side sit between What it is and the tips, with their links', () => {
  assert.ok(out.indexOf('rlg-what-h') < out.indexOf('rlg-finale-h') && out.indexOf('rlg-finale-h') < out.indexOf('rlg-tips-h'));
  const fin = out.slice(out.indexOf('rlg-finale-h'), out.indexOf('rlg-tips-h'));
  assert.ok(fin.includes('href="/christmas-eve-tracker"') && fin.includes('href="/merry-christmas-in-different-languages"'));
  assert.ok(fin.includes('first year of Christmas Live') && !/first (?:christmas )?live ?stream/i.test(fin));
});
t('every new heading appears once, and the new markup is balanced', () => {
  for (const h of ['The story behind Christmas Live', 'How the globe works', 'What is Christmas Live Around the World?', "The grand finale: Rally's Christmas Eve Express", 'How to get the most out of Christmas Live'])
    assert.equal(out.split('>' + h + '</h2>').length - 1, 1, h);
  const added = LIVE_TOP_HTML + LIVE_BELOW_HTML;
  for (const tag of ['ol', 'ul', 'li', 'section', 'figure', 'p', 'h2', 'h3'])
    assert.equal((added.match(new RegExp('<' + tag + '[ >]', 'g')) || []).length, (added.match(new RegExp('</' + tag + '>', 'g')) || []).length, tag);
});
t('runs once, and leaves a page without the list alone', () => {
  assert.equal(liveBelow(out), out);
  const other = '<html><body><section id="rlg-about"><h2 id="rlg-about-h">How the live Christmas globe works</h2></section></body></html>';
  assert.equal(liveBelow(other), other);
});
console.log('\n' + n + ' passed');
