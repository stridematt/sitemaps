// Structured data: each date of a series gets its own Event, without repeating the long description. Run: node test/ldtrim.test.mjs
import { mdLd } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const cal = '{&quot;n&quot;:&quot;Rides&quot;,&quot;d&quot;:[[&quot;2026-12-06&quot;,&quot;10:00&quot;,&quot;17:00&quot;],[&quot;2026-12-13&quot;,&quot;10:00&quot;,&quot;17:00&quot;],[&quot;2026-12-20&quot;,&quot;10:00&quot;,&quot;17:00&quot;]]}';
const long = 'Riding a 1930s subway car is the kind of outing kids remember. ' + 'More detail. '.repeat(40);
const ev = { '@type': 'Event', '@id': 'https://x.test/p#event-rides', name: 'Rides', url: '/christmas-events/rides-new-york-ny', description: long, startDate: '2026-12-06T10:00:00-05:00' };
const html = `<section class="rtt-pe-ride" id="ev-rides" data-cal="${cal}"><h3>Rides</h3><a class="rtt-evp-h" href="/christmas-events/rides-new-york-ny">Rides</a></section><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [ev] })}</script>`;
const g = JSON.parse(mdLd(html).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
t('one Event per date', () => assert.equal(g.length, 3));
t('the first date keeps the full description', () => assert.equal(g[0].description, long));
t('later dates keep one sentence and point at the full event', () => {
  for (const e of g.slice(1)) { assert.equal(e.description, 'Riding a 1930s subway car is the kind of outing kids remember.'); assert.deepEqual(e.superEvent, { '@id': 'https://x.test/p#event-rides' }); }
});
t('every date keeps its own start time', () => assert.deepEqual(g.map((e) => e.startDate.slice(0, 16)), ['2026-12-06T10:00', '2026-12-13T10:00', '2026-12-20T10:00']));
console.log(n, 'passed');
