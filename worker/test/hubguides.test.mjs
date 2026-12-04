// The hub's plain-HTML city guide section, its structured data, and the finder fixes (Dec 3 2026).
// Run: node test/hubguides.test.mjs
import assert from 'node:assert/strict';
import { hubCityGuides, hubGuideList, hubCityGuidesHtml, hubGuidesLd, hubFlagshipJs, hubFlagshipData, EXT_PAGES } from '../src/index.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const RTT = 'https://www.rallytakesthetrain.com';
const HOU = '/texas-events/houston/best-christmas-activities', AUS = '/texas-events/austin/best-christmas-activities', CHI = '/illinois-events/chicago/best-christmas-activities';
// the hub's own finder data: [name, native, aliases, country, state, events, pages, lat, lng, flag]
const D = {
  c: [['US', 'United States']],
  r: { US: ['State', [['TX', 'Texas', 'texas', 900, 80, ''], ['IL', 'Illinois', 'illinois', 500, 40, '']]] },
  p: [
    ['Houston', '', '', 0, 'TX', 54, 'en:houston-tx', 29.76, -95.37, 0],
    ['Austin', '', '', 0, 'TX', 87, 'en:austin-tx', 30.27, -97.74, 0],
    ['Chicago', '', '', 0, 'IL', 1, 'en:chicago-il', 41.85, -87.65, 0],
    ['Brooklyn', '', '', 0, 'NY', 30, 'en:brooklyn-ny', 40.65, -73.95, 0],
  ],
  mv: { 'houston-tx': HOU, 'austin-tx': AUS, 'chicago-il': CHI },
  fx: [HOU, AUS, CHI],
};
const ld = (cities) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', '@id': RTT + '/christmas-events-for-kids#page', significantLink: [RTT + '/christmas-events/australia'], hasPart: [{ '@id': RTT + '/christmas-events-for-kids#cities' }] },
  { '@type': 'ItemList', '@id': RTT + '/christmas-events-for-kids#cities', name: 'old', numberOfItems: cities.length, itemListElement: cities.map((u, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'WebPage', '@id': RTT + u, name: 'x ' + i } })) },
] })}</script>`;
const page = (extra = '') => `<html><head><title>hub</title>${ld([HOU, '/christmas-events/christmas-in-paris-with-kids', '/christmas-events/brooklyn-ny'])}</head><body>`
  + `<script type="application/json" id="xn-data">${JSON.stringify(D)}</script>`
  + `<div class="rtt-hx" id="rtt-hx"><nav class="rtt-hx__nav" aria-label="On this page"><a href="#by-kind">Kinds of events</a></nav><section class="rtt-hx__sec" id="by-kind"><h2>Christmas events by kind</h2></section></div>${extra}</body></html>`;

t('the guide list comes from the hub data: flagship cities only, with their state, count and place', () => {
  const L = hubGuideList(D);
  assert.deepEqual(L.map((x) => x.url).sort(), [AUS, CHI, HOU].sort());
  const h = L.find((x) => x.url === HOU);
  assert.equal(h.state, 'Texas'); assert.equal(h.stateUrl, '/christmas-events/texas'); assert.equal(h.n, 54); assert.equal(h.lat, 29.76);
  assert.ok(!L.some((x) => x.name === 'Brooklyn'), 'a city with no flagship guide is not listed');
});

t('one plain HTML section, after the kinds of events, linked from the page menu, the same for everyone', () => {
  const o = hubCityGuides(page());
  assert.equal((o.match(/id="city-guides"/g) || []).length, 1);
  assert.ok(o.indexOf('id="city-guides"') > o.indexOf('id="by-kind"'));
  assert.ok(/<a href="#by-kind">[^<]*<\/a><a href="#city-guides">All city guides<\/a>/.test(o));
  for (const u of [HOU, AUS, CHI]) assert.ok(o.includes(`href="${u}"`), u);
  assert.ok(o.includes('href="/christmas-events/texas"') && o.includes('href="/christmas-events/illinois"'));
  assert.ok(/Houston<\/a> <small>54<\/small>/.test(o) && /Chicago<\/a> <small>1<\/small>/.test(o));
  assert.ok(/<h3 class="xn-cg__st"><a href="\/christmas-events\/texas">Texas<\/a><\/h3>/.test(o), 'each state is a heading linking its state guide');
  assert.ok(o.includes('3 in-depth guides, by state') && o.includes('3 in-depth city guides across 2 states'));
  const sec = o.slice(o.indexOf('id="city-guides"'));
  assert.ok(sec.indexOf('>Illinois<') < sec.indexOf('>Texas<'), 'states in A to Z order');
  assert.ok(sec.indexOf('>Austin<') < sec.indexOf('>Houston<'), 'cities in A to Z order');
  assert.ok(!o.includes('xn-cg-near') && !o.includes('xn-cg-js'), 'no closest-to-you line: the search does that now');
  assert.ok(o.indexOf('id="xn-cg-css"') < o.indexOf('</head>'));
  assert.equal(hubCityGuides(o), o, 'added once');
});

t('copy rules: no dashes, no exclamation marks, no banned words, no claim of visiting', () => {
  const sec = hubCityGuidesHtml(hubGuideList(D)).replace(/<[^>]+>/g, ' ');
  assert.ok(!/[–—!]/.test(sec));
  assert.ok(!/magical|unforgettable|in the heart of|we visited|we went to/i.test(sec));
});

t('without the data or the menu block, the page is left alone; with only the FAQ, the section goes before it', () => {
  assert.equal(hubCityGuides('<html><body>x</body></html>'), '<html><body>x</body></html>');
  const faqOnly = page().replace(/<div class="rtt-hx"[\s\S]*?<\/div>/, '<section class="xn-qa" id="faq"><h2>Questions</h2></section>');
  const o = hubCityGuides(faqOnly);
  assert.ok(o.indexOf('id="city-guides"') > 0 && o.indexOf('id="city-guides"') < o.indexOf('id="faq"'));
  const none = page().replace(/<div class="rtt-hx"[\s\S]*?<\/div>/, '');
  assert.equal(hubCityGuides(none), none);
});

t('structured data: the city list is the flagship guides (no held city pages), and each guide is a significant link', () => {
  const big = { ...D, p: [], mv: {}, fx: [] };
  for (const u of EXT_PAGES) { const s = u.split('/').slice(1, 3).join('-'); big.p.push([s, '', '', 0, 'TX', 10, 'en:' + s, 30, -97, 0]); big.mv[s] = u; big.fx.push(u); }
  const L = hubGuideList(big);
  const o = hubGuidesLd(ld([HOU, '/christmas-events/christmas-in-paris-with-kids']), L);
  const J = JSON.parse(o.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const cl = J['@graph'].find((x) => x['@id'].endsWith('#cities')), pg = J['@graph'][0];
  assert.equal(cl.numberOfItems, EXT_PAGES.size); assert.equal(cl.itemListElement.length, EXT_PAGES.size);
  assert.ok(!JSON.stringify(cl).includes('/christmas-events/'), 'no held city page');
  assert.deepEqual(cl.itemListElement.map((x) => x.position), cl.itemListElement.map((_, i) => i + 1));
  const hou = cl.itemListElement.find((x) => x.item['@id'] === RTT + HOU);
  assert.equal(hou.item.name, 'x 0', 'an entry already in the list keeps its own fields');
  for (const u of EXT_PAGES) assert.ok(pg.significantLink.includes(RTT + u), u);
  assert.ok(pg.significantLink.includes(RTT + '/christmas-events/australia'), 'existing links stay');
  assert.equal(hubGuidesLd(ld([HOU]), L.slice(0, 3)), ld([HOU]), 'a short list never replaces the structured data');
});

t('finder: the country menu is sorted, and Near me falls back to the approximate location', () => {
  const src = "function fillCountry() { var g = 1, h = ''; C.forEach(function (c) { h += '<option value=\"' + c.cc + '\">' + esc(c.name) + '</option>'; }); }\n"
    + "function locate(btn) {\n    var fail = function () { state.near = null; state.nearErr = true; state.q = ''; input.value = ''; if (btn) btn.removeAttribute('aria-busy'); render(); reveal(); };\n  }";
  const js = hubFlagshipJs(src);
  assert.ok(js.includes('C.slice().sort(byName).forEach('));
  assert.ok(js.includes("fetch('/christmas-train-rides/near.json', {credentials: 'omit'})") && js.includes('var fail0 = function'));
  // the sorted menu really is sorted
  const C = [{ cc: 'US', name: 'United States' }, { cc: 'AR', name: 'Argentina' }, { cc: 'BZ', name: 'Belize' }];
  const byName = (a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }), esc = (s) => s;
  let h = ''; eval(js.split('\n')[0].replace(/^function fillCountry\(\) \{ var g = 1, h = ''; /, '').replace(/ \}$/, ''));
  assert.deepEqual([...h.matchAll(/value="([A-Z]+)"/g)].map((m) => m[1]), ['AR', 'BZ', 'US']);
  assert.ok(hubFlagshipData({ c: [], p: [] }).fx.length >= EXT_PAGES.size);
});

t('international flagships join automatically, by country, one entry per city with its other language beside it', () => {
  const PEN = '/france-events/paris/best-christmas-activities', PFR = '/noel-avec-les-enfants/paris';
  const DI = { ...D, c: [['US', 'United States'], ['FR', 'France', '', '', 'en:christmas-in-france-with-kids,fr:noel-avec-les-enfants-france']],
    p: [...D.p, ['Paris', '', '', 1, '', 120, 'en:christmas-in-paris-with-kids,fr:noel-avec-les-enfants-paris', 48.85, 2.35, 33], ['Lyon', '', '', 1, '', 40, 'fr:noel-lyon', 45.76, 4.84, 0]],
    mv: { ...D.mv, 'christmas-in-paris-with-kids': PEN, 'noel-avec-les-enfants-paris': PFR }, fx: [...D.fx, PEN, PFR] };
  const L = hubGuideList(DI), p = L.find((x) => x.name === 'Paris');
  assert.equal(L.length, 4, 'Paris once; Lyon has no flagship');
  assert.equal(p.url, PEN); assert.deepEqual(p.alt, [{ url: PFR, lang: 'fr' }]); assert.equal(p.state, 'France'); assert.equal(p.stateUrl, '/christmas-events/christmas-in-france-with-kids');
  const h = hubCityGuidesHtml(L);
  assert.ok(h.includes('by state and country') && h.includes('across 2 states and 1 country'));
  assert.ok(h.indexOf('>Texas<') < h.indexOf('>France<'), 'countries after the states');
  assert.ok(h.includes(`<a class="xn-cg__alt" href="${PFR}" hreflang="fr" lang="fr">en français</a>`));
  const pad = Array.from({ length: 8 }, (_, i) => ({ url: '/x-events/c' + i + '/best-christmas-activities', name: 'C' + i, n: 1, lat: 30, lng: -97, sc: 'TX', state: 'Texas', stateUrl: '/christmas-events/texas' }));
  const o = hubGuidesLd(ld([HOU]), [...L, ...pad]), J = JSON.parse(o.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const cl = J['@graph'].find((x) => x['@id'].endsWith('#cities')), it = cl.itemListElement.find((x) => x.item['@id'] === RTT + PEN).item;
  assert.ok(it.name.endsWith('Paris, France') && it.about.containedInPlace.name === 'France');
  assert.ok(J['@graph'][0].significantLink.includes(RTT + PFR), 'the French guide is a significant link too');
});

console.log(n, 'passed');
