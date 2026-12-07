import test from 'node:test';
import assert from 'node:assert/strict';
import { syncGuideHtml } from '../src/city-guide-edge.js';

const page = `<section class="c2q-hero"><p class="c2q-date">Thursday · 9 churches in NYC and nearby, checked every week</p><p class="c2q-answer">5 churches in NYC and nearby have confirmed 2026 Christmas Eve times, from 1:00 PM to 2:00 PM Eastern Time. old <time datetime="2026-11-07">November 7, 2026</time>.</p><ul class="c2q-stats"><li><b>5</b><span>confirmed for 2026</span></li><li><b>9</b><span>churches listed</span></li><li><b>1:00 PM to 2:00 PM</b><span>first and last service</span></li><li><b>Nov 7</b><span>last verified</span></li></ul></section><meta name="description" content="9 churches in NYC, 5 with 2026 Christmas Eve times posted."><p class="c2q-lead">Highlights from the 3 confirmed 2026 times</p><div class="c2q-hl"><div class="g2"><h3>Afternoon</h3><ul><li><b>3:30 PM</b><span><a href="/churches/calvary-church-new-york-ny">Calvary Church</a> <span class="c2q-note"></span></span></li><li><b>4:00 PM</b><span><a href="/churches/other-church-new-york-ny">Other</a> <span class="c2q-note">x</span></span></li></ul></div><div class="g3"><h3>Evening</h3><ul></ul></div><div class="g4"><h3>Late night</h3><ul></ul></div></div><details class="c2q-all" id="all-times"><summary>See all 3 service times</summary><table><caption>All 3 confirmed Christmas Eve</caption><tbody><tr><td class="tm"><time datetime="2026-12-24T15:30:00-05:00">3:30 PM</time></td><th scope="row"><a href="/churches/calvary-church-new-york-ny">Calvary Church</a></th><td>x</td><td>NYC</td><td class="n"></td></tr><tr><td class="tm"><time datetime="2026-12-24T16:00:00-05:00">4:00 PM</time></td><th scope="row"><a href="/churches/other-church-new-york-ny">Other</a></th><td>x</td><td>NYC</td><td class="n"></td></tr><tr><td class="tm"><time datetime="2026-12-24T17:00:00-05:00">5:00 PM</time></td><th scope="row"><a href="/churches/unknown-church-new-york-ny">Unknown</a></th><td>x</td><td>NYC</td><td class="n"></td></tr></tbody></table></details><script type="application/json" id="c2-map-data">[{"n":"Calvary Church","t":1},{"n":"Other","t":1}]</script><script type="application/ld+json">{"itemListElement":[{"url":"https://x.com/churches/calvary-church-new-york-ny"},{"url":"https://x.com/churches/other-church-new-york-ny"}]}</script><article class="c2-card" id="c1"><h3><a href="/churches/calvary-church-new-york-ny">Calvary Church</a></h3><p class="c2q-tm">3:30 PM</p></article><article class="c2-card" id="c2"><h3><a href="/churches/other-church-new-york-ny">Other</a></h3><p class="c2q-tm">9:00 AM</p></article><article class="c2-card" id="c9" data-f="times"><div class="c2q-c1"><h3>Unknown Kirche</h3><p class="c2q-st ok">✓ 2026 times confirmed</p></div></article><article class="c2-card" id="c3" data-f="dir family"><div class="c2q-c1"><h3 id="c3h">Plymouth Church</h3><p class="c2q-meta">x</p></div><div class="c2q-c2"><p>Contact the church</p></div></article>`;
const churches = [
  { church_id: 'calvary-church-new-york-ny', name: 'Calvary Church', page_path: '/churches/calvary-church-new-york-ny', status: 'live' },
  { church_id: 'other-church-new-york-ny', name: 'Other', page_path: '/churches/other-church-new-york-ny', status: 'live' },
  { church_id: 'plymouth-church-brooklyn-ny', name: 'Plymouth Church', page_path: '/churches/plymouth-church-brooklyn-ny', status: 'live' },
];
const services = [
  { church_id: 'other-church-new-york-ny', start_time: '16:00', title: 'Family Service', family: 1, verified_on: '2026-12-04' },
  { church_id: 'plymouth-church-brooklyn-ny', start_time: '15:00', title: "Children's Service", family: 1 },
  { church_id: 'plymouth-church-brooklyn-ny', start_time: '22:00', title: 'Candlelight Communion', family: 0 },
];

test('drops churches with no verified service, adds missing ones, leaves unknown churches', () => {
  const r = syncGuideHtml(page, { name: 'New York City' }, churches, services, 'America/New_York');
  assert.deepEqual(r.dropped, ['/churches/calvary-church-new-york-ny']);
  assert.equal(r.added, 2);
  assert.ok(!/calvary/i.test(r.html.replace(/<script[\s\S]*?<\/script>/g, '')));
  assert.ok(/plymouth-church-brooklyn-ny/.test(r.html));
  assert.ok(/unknown-church-new-york-ny/.test(r.html));
  assert.equal(r.rows, 4);
  assert.ok(!/id="c1"/.test(r.html));
  assert.ok(/<p class="c2q-tm">4:00 PM<\/p>/.test(r.html));
  assert.ok(/See all 4 service times/.test(r.html) && /All 4 confirmed/.test(r.html));
  assert.ok(!/Calvary/.test(r.html.match(/id="c2-map-data">([\s\S]*?)<\/script>/)[1]));
  assert.ok(!/calvary/.test(r.html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]));
  const trs = r.html.match(/datetime="2026-12-24T(\d\d:\d\d)/g).map((x) => x.slice(-5));
  assert.deepEqual(trs, ['15:00', '16:00', '17:00', '22:00']);
  assert.ok(/<div class="g4">[\s\S]*Plymouth Church/.test(r.html));
});

test('rebuilds a directory card as a times card', () => {
  const r = syncGuideHtml(page, { name: 'New York City' }, churches, services, 'America/New_York');
  const card = /<article class="c2-card" id="c3"[\s\S]*?<\/article>/.exec(r.html)[0];
  assert.ok(/href="\/churches\/plymouth-church-brooklyn-ny"/.test(card) && /3:00 PM · 10:00 PM/.test(card) && /data-f="family late times"/.test(card));
});

test('headline numbers come from the database', () => {
  const r = syncGuideHtml(page, { name: 'New York City', tz: 'America/New_York' }, churches, services, 'America/New_York');
  assert.ok(/<b>3<\/b><span>confirmed for 2026/.test(r.html), 'a confirmed church without a page still counts');
  assert.ok(/<b>3<\/b><span>churches listed/.test(r.html));
  assert.ok(/<b>Dec 4<\/b><span>last verified/.test(r.html));
  assert.ok(/<b>3:00 PM to 10:00 PM<\/b>/.test(r.html));
  assert.ok(/3 churches in NYC and nearby have confirmed 2026 Christmas Eve times, from 3:00 PM to 10:00 PM/.test(r.html));
  assert.ok(/3 churches in NYC, 3 with 2026/.test(r.html));
  assert.ok(/December 4, 2026/.test(r.html));
});

test('is a no-op for a church the DB agrees with', () => {
  const r = syncGuideHtml(page, { name: 'New York City' }, churches.slice(1, 2), [services[0]], 'America/New_York');
  assert.equal(r.added, 0);
});

test('JSON-LD: only entries for dropped churches are removed; the ItemList, @graph and other churches stay', () => {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: 'x' },
    { '@type': 'ItemList', itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'Church', name: 'Calvary Church', url: 'https://x.com/churches/calvary-church-new-york-ny' } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'Church', name: 'Other', url: 'https://x.com/churches/other-church-new-york-ny' } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'Church', name: 'Unknown Kirche' } } ] },
    { '@type': 'Event', name: 'Mass', location: { '@type': 'Church', name: 'Calvary Church' } },
    { '@type': 'Event', name: 'Family', location: { '@type': 'Church', name: 'Other' } } ] };
  const html = page.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const out = JSON.parse(r.html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const list = out.find((n) => n['@type'] === 'ItemList');
  assert.ok(list, 'ItemList kept');
  assert.deepEqual(list.itemListElement.map((e) => e.item.name), ['Other', 'Unknown Kirche', 'Plymouth Church']);
  const evs = out.filter((n) => n['@type'] === 'Event');
  assert.ok(!evs.some((e) => e.location.name === 'Calvary Church'), 'the dropped church has no Event left');
  // every verified time in the table has its Event, including a row the page already had (the site counts read Events, so table, schema and counts agree)
  assert.deepEqual(evs.filter((e) => e.startDate).map((e) => e.location.name + ' ' + e.startDate), ['Other 2026-12-24T16:00:00-05:00', 'Plymouth Church 2026-12-24T15:00:00-05:00', 'Plymouth Church 2026-12-24T22:00:00-05:00']);
  assert.equal(evs.find((e) => e.startDate && e.location.name === 'Plymouth Church').location.url, 'https://www.rallytakesthetrain.com/churches/plymouth-church-brooklyn-ny', 'the Event location is the list entry for that church');
  assert.ok(out.find((n) => n['@type'] === 'CollectionPage'));
});

test('JSON-LD: a church card the list lacks is added to the ItemList, positions renumbered', () => {
  const ld = { '@graph': [ { '@type': 'ItemList', numberOfItems: 2, itemListElement: [
    { '@type': 'ListItem', position: 1, item: { '@type': 'Church', name: 'Calvary Church', url: 'https://x.com/churches/calvary-church-new-york-ny' } },
    { '@type': 'ListItem', position: 2, item: { '@type': 'Church', name: 'Other', url: 'https://x.com/churches/other-church-new-york-ny' } } ] } ] };
  const html = page.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const list = JSON.parse(r.html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'][0];
  const names = list.itemListElement.map((e) => e.item.name);
  assert.ok(names.includes('Other') && names.includes('Plymouth Church') && names.includes('Unknown Kirche') && !names.includes('Calvary Church'));
  assert.equal(list.numberOfItems, names.length);
  assert.deepEqual(list.itemListElement.map((e) => e.position), names.map((_, i) => i + 1));
});

test('JSON-LD: a name typed with an HTML entity or a curly apostrophe is the same church (no duplicate list entries)', () => {
  const ld = { '@graph': [ { '@type': 'ItemList', numberOfItems: 3, itemListElement: [
    { '@type': 'ListItem', position: 1, item: { '@type': 'Church', name: "St. Bartholomew's Church", address: { streetAddress: '325 Park Avenue' } } },
    { '@type': 'ListItem', position: 2, item: { '@type': 'Church', name: 'St. Bartholomew&#x27;s Church' } },
    { '@type': 'ListItem', position: 3, item: { '@type': 'Church', name: 'Other', url: 'https://x.com/churches/other-church-new-york-ny' } } ] } ] };
  const card = '<article class="c2-card" id="c9" data-f="dir"><h3 id="c9h">St. Bartholomew&#x27;s Church</h3><p class="c2q-st">last year</p></article>';
  const html = page.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>').replace('<details class="c2q-all"', card + '<details class="c2q-all"');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const list = JSON.parse(r.html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'][0];
  const barts = list.itemListElement.filter((e) => /Bartholomew/.test(e.item.name));
  assert.equal(barts.length, 1);
  assert.equal(barts[0].item.name, "St. Bartholomew's Church");
  assert.ok(barts[0].item.address, 'the fuller entry is the one kept');
  assert.equal(list.numberOfItems, list.itemListElement.length);
});

test('a verified church with no page of its own is shown without a link, counted once, and never dropped', () => {
  const ch = churches.concat([
    { church_id: 'fifth', name: "Fifth Avenue Presbyterian Church", page_path: null, status: 'live', street: '7 West 55th Street', locality: 'New York', region: 'NY', postal_code: '10019', website: 'https://www.fapc.org' },
    { church_id: 'danish', name: "Danish Seamen's Church", page_path: null, status: 'live' } ]);
  const sv = services.concat([{ church_id: 'fifth', start_time: '19:30', title: 'Christmas Eve Early Evening Service', family: 0, verified_on: '2026-12-03' }]);
  const cards = '<article class="c2-card" id="c7" data-f="dir family t-presbyterian"><div class="c2q-c1"><h3 id="c7h">Fifth Avenue Presbyterian Church</h3><p class="c2q-st">Last year\'s times</p></div><div class="c2q-c2"><p class="c2q-tm">5:00 PM</p></div></article>' +
    '<article class="c2-card" id="c8" data-f="times"><div class="c2q-c1"><h3 id="c8h">Danish Seamen&#x27;s Church</h3><p class="c2q-st ok">ok</p></div><div class="c2q-c2"><p class="c2q-tm">2:00 PM</p></div></article>';
  const html = page.replace('<details class="c2q-all"', cards + '<details class="c2q-all"');
  const before = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const r = syncGuideHtml(html, { name: 'New York City' }, ch, sv, 'America/New_York');
  assert.equal(r.rows, before.rows + 1);
  const row = r.html.match(/<tr>(?:(?!<\/tr>)[\s\S])*Fifth Avenue Presbyterian Church[\s\S]*?<\/tr>/)[0];
  assert.match(row, /<th scope="row">Fifth Avenue Presbyterian Church<\/th>/);
  assert.match(row, /2026-12-24T19:30/);
  const card = r.html.match(/<article class="c2-card" id="c7"[\s\S]*?<\/article>/)[0];
  assert.match(card, /c2q-st ok/);
  assert.doesNotMatch(r.html, /Christmas Eve Christmas Eve/);
  assert.match(card, /data-f="t-presbyterian times"/, 'tradition filter word kept; "family" only if the database says so');
  assert.match(card, /<p class="c2q-tm">7:30 PM<\/p>/);
  assert.match(card, /href="https:\/\/www\.fapc\.org"[^>]*>Church website/);
  assert.doesNotMatch(card, /href="null|href="undefined/);
  assert.match(r.html, /id="c8"/, 'an unverified church with no page is left exactly as it was');
  const conf = (h) => +(/<b>(\d+)<\/b><span>confirmed for 2026/.exec(h) || [])[1];
  if (conf(before.html)) assert.equal(conf(r.html), conf(before.html) + 1, 'counted once, not twice');
  // running it again changes nothing more (no second row for the same church and time)
  const again = syncGuideHtml(r.html, { name: 'New York City' }, ch, sv, 'America/New_York');
  assert.equal(again.rows, r.rows);
});

test('every place the page states its church count is recounted, and the map label matches its pins', () => {
  const extra = '<p aria-live="polite">Showing all 35 churches.</p><button>Show all 35 churches</button><p>The 35 churches on this page come from 9 traditions.</p><div id="c2-map" aria-label="Map of 27 churches in the New York City area"></div>';
  const html = page.replace('<details class="c2q-all"', extra + '<details class="c2q-all"');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const n = (r.html.match(/<article class="c2-card"[\s\S]*?<\/article>/g) || []).length;
  assert.ok(n > 0);
  assert.match(r.html, new RegExp('Showing all ' + n + ' churches\\.'));
  assert.match(r.html, new RegExp('Show all ' + n + ' churches'));
  assert.match(r.html, new RegExp('The ' + n + ' churches on this page'));
  const pins = JSON.parse(r.html.match(/id="c2-map-data">([\s\S]*?)<\/script>/)[1]).length;
  assert.match(r.html, new RegExp('aria-label="Map of ' + pins + ' church'));
});

test('JSON-LD: an Event on the night for a known church at a time the database does not have is removed; Christmas Day stays', () => {
  const ld = { '@graph': [
    { '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1, item: { '@type': 'Church', name: 'Plymouth Church' } }] },
    { '@type': 'Event', name: 'old time', startDate: '2026-12-24T22:30:00-05:00', location: { '@type': 'Church', name: 'Plymouth Church' } },
    { '@type': 'Event', name: 'right time', startDate: '2026-12-24T22:00:00-05:00', location: { '@type': 'Church', name: 'Plymouth Church' } },
    { '@type': 'Event', name: 'christmas day', startDate: '2026-12-25T11:00:00-05:00', location: { '@type': 'Church', name: 'Plymouth Church' } },
    { '@type': 'Event', name: 'not ours', startDate: '2026-12-24T14:00:00-05:00', location: { '@type': 'Church', name: 'Unknown Kirche' } } ] };
  const html = page.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const evs = JSON.parse(r.html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].filter((n) => n['@type'] === 'Event');
  const names = evs.map((e) => e.name);
  assert.ok(!names.includes('old time'));
  assert.ok(names.includes('right time') && names.includes('christmas day') && names.includes('not ours'));
  const ply = evs.filter((e) => e.location.name === 'Plymouth Church' && e.startDate.startsWith('2026-12-24')).map((e) => e.startDate.slice(11, 16)).sort();
  assert.deepEqual(ply, ['15:00', '22:00'], 'exactly the database times, once each');
});

test('an older pageless row with the same name as a church that has a page does not double its times or unlink its card', () => {
  const ply = churches.find((c) => /Plymouth/.test(c.name));
  const ch = churches.concat([{ church_id: 'plymouth-old', name: 'Plymouth Church', page_path: null, status: 'live' }]);
  const sv = services.concat(services.filter((x) => x.church_id === ply.church_id).map((x) => Object.assign({}, x, { church_id: 'plymouth-old' })));
  const a = syncGuideHtml(page, { name: 'New York City' }, churches, services, 'America/New_York');
  const b = syncGuideHtml(page, { name: 'New York City' }, ch, sv, 'America/New_York');
  assert.equal(b.rows, a.rows);
  assert.equal(b.html, a.html);
  const card = /<article class="c2-card" id="c3"[\s\S]*?<\/article>/.exec(b.html)[0];
  assert.match(card, /<h3[^>]*><a href="\/churches\/plymouth-church-brooklyn-ny">/);
});

test('a verified church with its own page and no card on the guide gets a card, once, ahead of the directory cards', () => {
  const ch = churches.concat([{ church_id: 'sasfx', name: 'Saint Augustine - Saint Francis Xavier', page_path: '/churches/saint-augustine-saint-francis-xavier-brooklyn-ny', status: 'live', street: '116 6th Avenue', locality: 'Brooklyn', region: 'NY', postal_code: '11217', website: 'https://sasfx.org/christmas-mass-times', denomination: 'catholic' }]);
  const sv = services.concat([{ church_id: 'sasfx', start_time: '17:00', title: 'Christmas Eve Vigil Mass', family: 0, verified_on: '2026-12-07' }, { church_id: 'sasfx', start_time: '23:00', title: 'Prelude and Midnight Mass', family: 0, verified_on: '2026-12-07' }]);
  const dir = '<article class="c2-card" id="c20" data-f="dir t-lutheran"><div class="c2q-c1"><h3 id="c20h">Some Lutheran Church</h3><p class="c2q-st">Last year</p></div></article>';
  const ld = { '@graph': [{ '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1, item: { '@type': 'Church', name: 'Plymouth Church' } }] }] };
  const html = page.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>').replace('<details class="c2q-all"', dir + '<details class="c2q-all"');
  const r = syncGuideHtml(html, { name: 'New York City' }, ch, sv, 'America/New_York');
  const cards = r.html.match(/<article class="c2-card"[\s\S]*?<\/article>/g);
  const i = cards.findIndex((c) => /Saint Augustine/.test(c)), j = cards.findIndex((c) => /Some Lutheran/.test(c));
  assert.ok(i > -1 && i < j, 'added before the directory cards');
  assert.match(cards[i], /data-f="late t-catholic times"/);
  assert.match(cards[i], /<h3 id="c\d+h"><a href="\/churches\/saint-augustine-saint-francis-xavier-brooklyn-ny">Saint Augustine - Saint Francis Xavier<\/a><\/h3>/);
  assert.match(cards[i], /<p class="c2q-tm">5:00 PM · 11:00 PM<\/p>/);
  assert.match(cards[i], /c2q-st ok/);
  const ids = cards.map((c) => / id="(c\d+)"/.exec(c)[1]);
  assert.equal(new Set(ids).size, ids.length, 'card ids stay unique');
  const nodes = []; const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === 'object') { nodes.push(n); Object.values(n).forEach(walk); } };
  [...r.html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)].forEach((m) => walk(JSON.parse(m[1])));
  const list = nodes.find((n) => n['@type'] === 'ItemList');
  assert.ok(list.itemListElement.some((e) => e.item.name === 'Saint Augustine - Saint Francis Xavier'), 'in the schema list');
  const again = syncGuideHtml(r.html, { name: 'New York City' }, ch, sv, 'America/New_York');
  assert.equal(again.html, r.html, 'running it again adds nothing');
});

test('the "All N" filter button is recounted with the cards', () => {
  const html = page.replace('<details class="c2q-all"', '<div class="c2-chips"><button type="button" data-f="all" aria-pressed="true">All 35</button></div><details class="c2q-all"');
  const r = syncGuideHtml(html, { name: 'New York City' }, churches, services, 'America/New_York');
  const n = (r.html.match(/<article class="c2-card"[\s\S]*?<\/article>/g) || []).length;
  assert.match(r.html, new RegExp('data-f="all" aria-pressed="true">All ' + n + '<'));
});
