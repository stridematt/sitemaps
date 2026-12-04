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
  assert.ok(/href="\/churches\/plymouth-church-brooklyn-ny"/.test(card) && /3:00 PM · 10:00 PM/.test(card) && /data-f="family times"/.test(card));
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
  assert.deepEqual(out.filter((n) => n['@type'] === 'Event').map((e) => e.location.name), ['Other']);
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
