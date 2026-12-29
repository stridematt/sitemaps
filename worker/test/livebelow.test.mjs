// Christmas Live below the globe (Dec 11 2026). Matt: "redesign this page so it tells the story, builds trust, explains
// how it works, and then has internal links to Christmas trains, Christmas events", and drop the spammy city lists.
// Order under the globe: story, trust, How the globe works, at a glance, finale, tips, questions, hub links.
// Run: node test/livebelow.test.mjs
import assert from 'node:assert/strict';
import { liveBelow, LIVE_BELOW_HTML, LIVE_TOP_HTML, LIVE_HUBS_HTML, LIVE_INTRO_P, LIVE_INTRO_HI, LIVE_TAP_CSS, LIVE_TOC_HTML, LIVE_AD_GLOBE, LIVE_AD_GIFTS, liveGifts, liveSchema, liveMeta, LIVE_SEO_TITLE, LIVE_SEO_DESC, LIVE_X_CSS, LIVE_STORY_HTML, LIVE_TRUST_HTML, LIVE_HOW_HTML, LIVE_APP_HTML } from '../src/livelink.js';

const globe = '<div class="rally-globe" id="globe"><canvas class="rs"></canvas><button class="mo">Pause motion</button><script>var g=1;</script></div>';
const findQ = 'Tap a star on the globe or pick a city from the list, then follow the link to that city\'s guide.';
const faq = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': 'x#page', hasPart: [{ '@id': 'x#cities' }, { '@id': 'x#glowing' }, { '@id': 'x#faq' }], mainEntity: { '@id': 'x#glowing' } },
  { '@type': 'ItemList', '@id': 'x#cities', name: 'Christmas around the world, city by city', itemListElement: [] },
  { '@type': 'ItemList', '@id': 'x#glowing', name: 'Cities with Christmas videos on the globe', itemListElement: [{ '@type': 'ListItem', position: 1 }] },
  { '@type': 'FAQPage', '@id': 'x#faq', mainEntity: [
  { '@type': 'Question', name: 'Are these live Christmas webcams?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } },
  { '@type': 'Question', name: 'Where can I watch Christmas live around the world?', acceptedAnswer: { '@type': 'Answer', text: 'Right here.' } },
  { '@type': 'Question', name: 'How do I find Christmas events near me?', acceptedAnswer: { '@type': 'Answer', text: findQ } },
  { '@type': 'Question', name: 'How can we watch Christmas around the world for free?', acceptedAnswer: { '@type': 'Answer', text: 'Right here.' } },
  { '@type': 'Question', name: 'What is Ride with Rally?', acceptedAnswer: { '@type': 'Answer', text: 'A tour.' } }] }] };
const ctas = '<nav id="rlg-ctas" aria-label="More Christmas"><a href="/best-christmas-gifts-for-kids" class="shop"><b>Gifts</b>x</a><a href="/christmas-events-for-kids"><b>Find events near you</b>y</a></nav>';
const glance = '<section id="rlg-glance" aria-labelledby="rlg-glance-h"><h2 id="rlg-glance-h">Christmas Live Around the World at a glance</h2><dl><dt>Cost</dt><dd>Free.</dd></dl></section>';
const ad = '<aside class="rtt-ad rtt-ad--live"></aside>';
const page = '<html><head><script type="application/ld+json">' + JSON.stringify(faq) + '</script></head><body>' + globe + ctas + glance + ad
  + '<section id="rlg-webcams" aria-labelledby="rlg-webcams-h"><h2 id="rlg-webcams-h">Looking for live Christmas webcams?</h2><p>Not a webcam.</p></section>'
  + '<section id="rlg-cities" aria-labelledby="rlg-cities-h"><h2 id="rlg-cities-h">Christmas around the world, city by city</h2><ul><li><a href="/new-york-events/new-york-city/best-christmas-activities">New York</a></li><li><a href="/budapest-events/budapest">Budapest, Hungary</a></li></ul></section>'
  + '<section id="rlg-now" aria-labelledby="rlg-now-h"><h2 id="rlg-now-h">Cities with Christmas videos on the globe</h2><div class="grid"><ul><li><a href="/texas-events/austin">Austin, TX</a></li><li><a href="/x">Boise, ID</a></li></ul></div></section>' + ad
  + '<section id="rlg-about" aria-labelledby="rlg-about-h"> <h2 id="rlg-about-h">How the live Christmas globe works</h2> <p>Rally Takes the Train keeps a guide.</p> <p>Videos play right here. Curious how families celebrate in other places? Read the history of Christmas.</p> '
  + '<h3>Are these live Christmas webcams?</h3> <p>No.</p> <h3>Where can I watch Christmas live around the world?</h3> <p>Right here.</p> '
  + '<h3>How do I find Christmas events near me?</h3> <p>' + findQ.replace("'", '&#39;') + '</p> '
  + '<h3>How can we watch Christmas around the world for free?</h3> <p>Right here.</p> <h3>What is Ride with Rally?</h3> <p>A tour.</p> </section><script>var z=1;</script></body></html>';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const out = liveBelow(page);
const at = (s) => { const i = out.indexOf(s); assert.ok(i >= 0, s); return i; };

t('the globe and everything above it are byte for byte the same', () => {
  const b = page.indexOf('<body>'), cut = page.indexOf('<nav id="rlg-ctas"'), ob = out.indexOf('<body>');
  assert.equal(out.slice(ob, ob + (cut - b)), page.slice(b, cut));   // the schema in <head> changes on purpose
  assert.ok(out.includes(globe + LIVE_AD_GLOBE + LIVE_X_CSS + LIVE_TOC_HTML + LIVE_STORY_HTML) && out.includes(LIVE_TRUST_HTML + LIVE_HOW_HTML) && out.includes(LIVE_BELOW_HTML + glance), 'story right under the globe; trust and How it works; the glance after the tips');
});
t('the order: story, trust, how it works, glance, finale, tips, questions, hub links', () => {
  const order = ['rlg-story-h', 'rlg-trust-h', 'rlg-how-h', 'rlg-finale-h', 'rlg-app-h', 'rlg-tips-h', 'rlg-glance-h', 'rlg-about-h', 'rlg-hubs-h'].map((id) => at('id="' + id + '"'));
  assert.deepEqual(order, [...order].sort((a, b) => a - b), order.join(' '));
  assert.ok(out.includes('</section>' + LIVE_HUBS_HTML + '<script>var z=1;'), 'hub links right after the questions');
});
t('gone: both city lists, the webcams section, What is, and the old cards', () => {
  for (const s of ['Cities with Christmas videos on the globe', 'Boise, ID', 'city by city', 'Budapest, Hungary', 'New York', 'rlg-webcams', 'What is Christmas Live Around the World?', 'aria-label="More Christmas"', '<b>Find events near you</b>'])
    assert.ok(!out.includes(s), s);
  assert.equal(out.split('<nav id="rlg-ctas"').length - 1, 1, 'one card block');
  assert.ok(!out.includes(ad + ad), 'no two ads back to back');
});
t('the hub links: events and trains first, hubs only, no city or country pages', () => {
  const hrefs = [...LIVE_HUBS_HTML.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(hrefs.slice(0, 3), ['/christmas-events-for-kids', '/christmas-train-rides', '/christmas-trains-europe']);
  assert.equal(hrefs.length, 9);
  assert.equal(new Set(hrefs).size, hrefs.length);
  for (const h of hrefs) assert.ok(h.startsWith('/') && h.split('/').length <= 3 && !/-events\/|\/christmas-events\//.test(h), h);
  assert.ok(!LIVE_HUBS_HTML.includes('class="shop"') && (LIVE_HUBS_HTML.match(/<a href="[^"]+"><b>[^<]+<\/b>[^<]+<span>[^<]+<svg/g) || []).length === 6, 'the six small cards share one shape');
});
t('the FAQ section is renamed, loses its intro, the two repeated questions, and the line about the list', () => {
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  assert.ok(sec.includes('>Questions families ask</h2>') && !sec.includes('How the live Christmas globe works'));
  assert.ok(!sec.includes('Rally Takes the Train keeps a guide') && !sec.includes('history of Christmas'));
  assert.ok(!sec.includes('Are these live Christmas webcams?') && !sec.includes('for free?</h3>'));
  assert.ok(!sec.includes('pick a city from the list') && sec.includes('search for a city by name'));
});
t('the FAQPage schema matches the visible questions and answers, in order', () => {
  const ld = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const f = ld['@graph'].find((x) => x['@type'] === 'FAQPage').mainEntity;
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  const visible = [...sec.matchAll(/<h3>([^<]+)<\/h3><\/summary><p>([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '').replace(/&#39;/g, "'")]);
  assert.deepEqual(f.map((q) => [q.name, q.acceptedAnswer.text]), visible);
});
t('both city ItemLists go with every reference to them; the rest of the graph stays', () => {
  const s = out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  assert.ok(!s.includes('#glowing') && !s.includes('#cities') && !s.includes('city by city'), s);
  const ld = JSON.parse(s);
  const pg = ld['@graph'].find((x) => x['@type'] === 'WebPage');
  assert.deepEqual(pg.hasPart, [{ '@id': 'x#faq' }]);
  assert.equal(pg.mainEntity, undefined);
});
t('voice: no dashes, no exclamation marks, no magic (Matt asked for Holden and Clara by name here, Dec 11 2026)', () => {
  const text = (LIVE_TOP_HTML + LIVE_BELOW_HTML + LIVE_HUBS_HTML).replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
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
  assert.ok(out.includes('Hi, Matt here, CTO of Rally Takes the Train and creator of Christmas Live.') && !out.includes('CTO of Christmas Live') && out.includes('href="/christmas-eve-tracker">Rally\'s Christmas Eve Express</a>'));
});
t('the finale keeps its links and no superlative', () => {
  const fin = out.slice(out.indexOf('id="rlg-finale-h"'), out.indexOf('id="rlg-app-h"'));
  assert.ok(fin.includes('href="/christmas-eve-tracker"') && fin.includes('href="/merry-christmas-in-different-languages"'));
  assert.ok(fin.includes('first year of Christmas Live') && !/first (?:christmas )?live ?stream/i.test(fin));
});
t('every heading appears once, and the new markup is balanced', () => {
  for (const h of ['The story behind Christmas Live', 'Made by parents, safe for kids', 'How the globe works', 'Take Christmas Live with you', "The grand finale: Rally's Christmas Eve Express", 'How we use Christmas Live at home', 'Plan your own Christmas outings'])
    assert.equal(out.split('>' + h + '</h2>').length - 1, 1, h);
  const added = LIVE_TOP_HTML + LIVE_BELOW_HTML + LIVE_HUBS_HTML;
  for (const tag of ['ol', 'ul', 'li', 'section', 'figure', 'p', 'h2', 'h3', 'nav', 'a', 'iframe'])
    assert.equal((added.match(new RegExp('<' + tag + '[ >]', 'g')) || []).length, (added.match(new RegExp('</' + tag + '>', 'g')) || []).length, tag);
});
t('the two YouTube Shorts: the tour in How it works, the Christmas Eve preview in the finale', () => {
  const how = out.slice(at('id="rlg-how-h"'), at('id="rlg-finale-h"')), fin = out.slice(at('id="rlg-finale-h"'), at('id="rlg-app-h"'));
  assert.ok(how.includes('src="https://www.youtube-nocookie.com/embed/IoDVHeMEajg?') && how.indexOf('IoDVHeMEajg') < how.indexOf('<ol class="rlg-steps"'));
  assert.ok(fin.includes('src="https://www.youtube-nocookie.com/embed/8sVoLDLMmd8?'));
  assert.equal((out.match(/<iframe /g) || []).length, 2);
  for (const m of out.matchAll(/<iframe [^>]+>/g)) assert.ok(/title="[^"]{10,}"/.test(m[0]) && m[0].includes('loading="lazy"'), m[0]);
});
t('Take Christmas Live with you: desktop app, home screen, daily notifications; and the same two new FAQs in page and schema', () => {
  const app = out.slice(at('id="rlg-app-h"'), at('id="rlg-tips-h"'));
  for (const s of ['On your computer', 'Add to Home Screen', 'Install app', 'You get one a day at 6:00 pm through December 25', 'Add to Dock']) assert.ok(app.includes(s), s);
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  assert.ok(sec.includes('<h3>Can I download Christmas Live as an app?</h3>') && sec.includes('<h3>How do Christmas Live notifications work?</h3>'));
  assert.ok(sec.indexOf('What is Ride with Rally?') < sec.indexOf('Can I download Christmas Live as an app?'));
});
t('Matt\'s feedback line closes the story; calendar invites and every globe feature are in the FAQ, page and schema alike', () => {
  const story = out.slice(at('id="rlg-story-h"'), at('id="rlg-trust-h"'));
  assert.ok(story.lastIndexOf('</figure>') < story.indexOf('href="mailto:hello@rallytakesthetrain.com"') && story.includes('good or bad'));
  assert.ok(out.includes('<h3>Or a calendar invite</h3>') && out.includes('<b>Matt Cecil</b>') && /<div class="rlg-sign"><img class="rlg-sign__p" src="data:image\/webp;base64,[A-Za-z0-9+\/=]+" width="88" height="88"[^>]* alt="[^"]{20,}">/.test(out));
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  for (const q of ['Can I get a calendar invite instead of notifications?', 'What do the numbers at the top of the globe mean?', 'What are the train carriages under the heading?', 'How do I move around the globe?', 'How does the video player work?', 'How does Rally\'s Christmas passport work?', 'Can I share a city with family and friends?', 'What languages is Christmas Live in?'])
    assert.ok(sec.includes('<h3>' + q + '</h3>'), q);
});
t('every question is a click-to-expand card, nothing left loose', () => {
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  const n = (sec.match(/<h3>/g) || []).length;
  assert.equal((sec.match(/<details class="rlg-faq"><summary><h3>/g) || []).length, n);
  assert.equal((sec.match(/<\/details>/g) || []).length, n);
  assert.ok(sec.includes('id="rlg-faq-css"') && n >= 10);
});
t('the intro above the globe says what it is; the h1 and the rest of the header stay', () => {
  const pg = page.replace('<body>', '<body><header id="rlg-top">\n  <h1>Watch Christmas Live Around the World <em>(2026)</em></h1>\n  <p>Travel around the world with <a href="/christmas-eve-tracker">Rally the corgi</a> and feel the Christmas magic everywhere.</p>\n</header>');
  const o = liveBelow(pg);
  assert.ok(o.includes('<h1>Watch Christmas Live Around the World <em>(2026)</em></h1>\n  ' + LIVE_INTRO_P + LIVE_INTRO_HI + LIVE_TAP_CSS + '\n</header>'));
  // Dec 12 2026: phone tap fixes ride with the intro, once (intro starts clamped, globe pill above the plan bar, zoom hides under a fact card)
  assert.equal(o.split('id="rlg-tap-css"').length, 2);
  assert.ok(LIVE_TAP_CSS.includes('#rlg-top > p:not(.rtl-intro){display:-webkit-box;-webkit-line-clamp:2') && LIVE_TAP_CSS.includes('body:has(.rpl-bar.is-on) a.rg-sc{bottom:') && LIVE_TAP_CSS.includes('.gbox:has(> .fact.in:not([hidden])) > .zm{'));
  assert.equal((LIVE_INTRO_HI.match(/<li>/g) || []).length, 4);
  assert.ok(!o.includes('Christmas magic') && o.split(LIVE_INTRO_P).length === 2);
  const text = LIVE_INTRO_P.replace(/<[^>]+>/g, '');
  assert.ok(!/[–—!]|magic/i.test(text) && /before you go/.test(text) && /parental controls/.test(text) && /Christmas break/.test(text));
  assert.equal(liveBelow(o), o);
});
t('the Audible and Prime cards sit between Matt\'s story and the trust section, once; the song line carries the tag', () => {
  const st = out.indexOf('</section>', at('id="rlg-story-h"')), ad = at('id="rlg-mv0"'), tr = at('id="rlg-trust"');
  assert.ok(st < ad && ad < tr && out.split('id="rlg-mv0"').length === 2 && !out.includes('id="rtt-live-ad"'));
  assert.ok(out.includes('href="https://www.amazon.com/music/prime?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener">Amazon Music Prime</a>'));
  assert.ok(out.indexOf('We Are the World') < out.indexOf('mailto:hello@rallytakesthetrain.com'));
});
t('the winter break question links the museums and the Amtrak trips, and its schema answer is the same words', () => {
  const sec = out.slice(out.indexOf('id="rlg-about"'), out.indexOf('id="rlg-hubs"'));
  assert.ok(sec.includes('<h3>Can my kids watch Christmas Live over winter break?</h3>') && sec.includes('href="/train-museums"') && sec.includes('href="/train-trips-with-kids"'));
  assert.ok(!/verified train museums/i.test(out));
});
t('SEO title and description: lengths, and every title and description tag says the same', () => {
  assert.ok(LIVE_SEO_TITLE.length <= 60 && LIVE_SEO_DESC.length <= 155 && LIVE_SEO_DESC.length >= 120);
  const head = '<head><title>Old</title><meta name="description" content="old" /><meta property="og:title" content="Old"/><meta property="og:description" content="old"/><meta name="twitter:title" content="Old"/><meta name="twitter:description" content="old"/><meta itemprop="name" content="Old"/><meta itemprop="description" content="old"/></head>';
  const o = liveMeta(head);
  assert.equal((o.match(/Watch Christmas Live Around the World \(2026\) \| Free for Kids/g) || []).length, 4);
  assert.equal((o.match(/Watch Christmas around the world from home/g) || []).length, 4);
  assert.ok(!/Old|old/.test(o.replace(/<[^>]*(title|name|property|itemprop)=?/g, '')) && liveMeta(o) === o);
  assert.ok(!/[–—!]|magic/i.test(LIVE_SEO_TITLE + LIVE_SEO_DESC));
});
t('the jump links under the globe each point at a section that exists; the FAQ has its heading block', () => {
  const ids = [...LIVE_TOC_HTML.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, 8);
  for (const id of ids) assert.ok(out.includes('<section id="' + id + '"'), id);
  assert.ok(/<div class="rlg-faq__hd"><span class="rlg-ey">Good to know<\/span><h2 id="rlg-about-h">Questions families ask<\/h2>/.test(out));
});
t('structured data: the page graph gains Matt, the two videos and the links between them, once', () => {
  const U = 'https://www.rallytakesthetrain.com/christmas-live-around-the-world';
  const J = { '@graph': [{ '@type': 'WebPage', '@id': U + '#page', description: 'old', hasPart: [{ '@id': U + '#app' }] }, { '@type': 'WebApplication', '@id': U + '#app' }, { '@type': 'Event', '@id': U + '#eve-live' }, { '@type': 'FAQPage', '@id': U + '#faq', mainEntity: [] }] };
  assert.equal(liveSchema(J), true);
  const g = J['@graph'], by = (id) => g.find((n) => n['@id'] === id), pg = by(U + '#page');
  assert.equal(pg.description, LIVE_SEO_DESC);
  assert.deepEqual(pg.hasPart.map((x) => x['@id']), [U + '#app', U + '#faq', U + '#eve-live', U + '#video-IoDVHeMEajg', U + '#video-8sVoLDLMmd8']);
  assert.equal(pg.author['@id'], 'https://www.rallytakesthetrain.com/#matt');
  assert.equal(by('https://www.rallytakesthetrain.com/#matt').name, 'Matt Cecil');
  assert.equal(by(U + '#app').creator['@id'], 'https://www.rallytakesthetrain.com/#matt');
  for (const v of g.filter((n) => n['@type'] === 'VideoObject')) for (const k of ['name', 'description', 'thumbnailUrl', 'uploadDate', 'duration', 'embedUrl']) assert.ok(v[k], k);
  assert.equal(g.filter((n) => n['@type'] === 'VideoObject').length, 2);
  assert.ok(!JSON.stringify(J).includes('aggregateRating'));
  assert.equal(liveSchema(J), false, 'once');
  assert.equal(liveSchema({ '@graph': [{ '@type': 'WebSite' }] }), false);
});
t('the two Google ad spots: one after the gift card, one right under the globe, each once and gated', () => {
  assert.equal(out.split('id="rtt-live-ad2"').length, 2);
  const g = liveGifts('<html><body><header id="rlg-top"><h1>x</h1></header>' + globe + '</body></html>', true);
  assert.equal(g.split('id="rtt-live-ad1"').length, 2);
  assert.ok(g.indexOf('id="rtt-live-gifts"') < g.indexOf('id="rtt-live-ad1"') && g.indexOf('id="rtt-live-ad1"') < g.indexOf('id="rtt-live-gifts-js"') && g.indexOf('id="rtt-live-gifts-js"') < g.indexOf('class="rally-globe"'));
  for (const ad of [LIVE_AD_GIFTS, LIVE_AD_GLOBE]) {
    assert.ok(ad.includes('data-ad-slot="8923300643"') && ad.includes('data-ad-layout-key="-hh+z+68-1u-8p"') && ad.includes('ca-pub-9969492367151468'));
    assert.ok(ad.includes('rttAdGate') && ad.includes('aria-label="Advertisement"') && ad.includes('html.rtt-adfree'));
    assert.ok(!/class="rtt-ad rtt-ad--(?:top|live|flow|city|ftop)"/.test(ad));
  }
});
t('runs once, and leaves a page without the list alone', () => {
  assert.equal(liveBelow(out), out);
  const other = '<html><body><section id="rlg-about"><h2 id="rlg-about-h">How the live Christmas globe works</h2></section></body></html>';
  assert.equal(liveBelow(other), other);
});
console.log('\n' + n + ' passed');
