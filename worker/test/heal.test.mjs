import { withDbTotals } from '../src/index.js';
const DB_FLOOR = 0.85;
// Unit tests for the self-healing counts, with fixed dates. Run: node test/heal.test.mjs
import { healHub, healCity, healGuide, rewriteCounts, refToday } from '../src/heal.js';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { DYN } from './paths.mjs';
const live = JSON.parse(readFileSync(new URL('../../tools/truth/live.json', import.meta.url), 'utf8'));
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };

t('count phrases in several languages; dates, times and years are left alone', () => {
  assert.equal(rewriteCounts('Denver 2026: 39 Events, 13 Free', 36, 12), 'Denver 2026: 36 Events, 12 Free');
  assert.equal(rewriteCounts('13 of 39 are free. Starts Dec 13 at 13:00.', 36, 12), '12 of 36 are free. Starts Dec 13 at 13:00.');
  assert.equal(rewriteCounts('Yes. 13 of the 39 events on this page are free', 36, 12), 'Yes. 12 of the 36 events on this page are free');
  assert.equal(rewriteCounts('Advent mit Kindern in Graz: 28 geprüfte Tipps, 8 kostenlos.', 27, 7), 'Advent mit Kindern in Graz: 27 geprüfte Tipps, 7 kostenlos.');
  assert.equal(rewriteCounts('Kostenlos auf dieser Seite: 8 von 28 Veranstaltungen.', 27, 7), 'Kostenlos auf dieser Seite: 7 von 27 Veranstaltungen.');
  assert.equal(rewriteCounts('Voici 128 activités vérifiées dans 2 villes, dont 46 gratuites', 120, 40), 'Voici 120 activités vérifiées dans 2 villes, dont 40 gratuites');
  assert.equal(rewriteCounts('179の都市・地域で1534件（うち無料412件）', 1500, 400, null, { e: 1534, f: 412 }), '179の都市・地域で1500件（うち無料400件）');
  assert.equal(rewriteCounts('野田のクリスマスイベント20選｜0歳から行ける10件', 18, 5, null, { e: 20, f: 6 }), '野田のクリスマスイベント20選｜0歳から行ける10件', 'a subset count stays');
  assert.equal(rewriteCounts('For 1 of the 2 Christmas events for kids in Ann Arbor, yes: they sell tickets', 1, 0), 'For 1 of the 1 Christmas event for kids in Ann Arbor, yes: they sell tickets');
  assert.equal(rewriteCounts('2 family events across Ann Arbor and Dexter, 1 of them free', 1, 0), '1 family event across Ann Arbor and Dexter, none of them free');
  assert.equal(rewriteCounts('A 110-foot tree, 15 minutes, ages 3 to 5, $20, open 5 to 10 pm', 36, 12), 'A 110-foot tree, 15 minutes, ages 3 to 5, $20, open 5 to 10 pm');
  assert.equal(rewriteCounts('36 family events across Denver and 5 nearby towns, 13 of them free', 30, 9), '30 family events across Denver and 5 nearby towns, 9 of them free');
  assert.equal(rewriteCounts('We found 73 confirmed Christmas events for kids', 81, 10), 'We found 81 confirmed Christmas events for kids');
  assert.equal(rewriteCounts('Suomessa: 26 tapahtumaa, joista maksuttomia 3. Avoinna 3.12.', 652, 246), 'Suomessa: 652 tapahtumaa, joista maksuttomia 246. Avoinna 3.12.');
  assert.equal(rewriteCounts('olemme vahvistaneet 26 lasten joulutapahtumaa', 652, 246), 'olemme vahvistaneet 652 lasten joulutapahtumaa');
  assert.equal(rewriteCounts('Ostrava 2026: 14 akcí pro děti, 9 zdarma. Klaun 6. 12. od 10:00, 8 let a víc.', 12, 7), 'Ostrava 2026: 12 akcí pro děti, 7 zdarma. Klaun 6. 12. od 10:00, 8 let a víc.');
  assert.equal(rewriteCounts('Máme 14 vánočních akcí, 9 zdarma', 13, 8), 'Máme 13 vánočních akcí, 8 zdarma');
  assert.equal(rewriteCounts('فعاليات الكريسماس في أبوظبي 2026 للأطفال: 25 فعالية، 10 يناير', 22, 1), 'فعاليات الكريسماس في أبوظبي 2026 للأطفال: 22 فعالية، 10 يناير');
});

t('reference day is UTC-12', () => {
  assert.equal(refToday(Date.UTC(2026, 11, 2, 11, 0)), '2026-12-01');
  assert.equal(refToday(Date.UTC(2026, 11, 2, 13, 0)), '2026-12-02');
});

// The saved page is whatever Squarespace has stored today, which can lag the live counts. So the test is that
// healing settles: one pass brings the page in line, and a second pass on that output changes nothing.
t('city page: healing settles in one pass (a second pass changes nothing)', () => {
  const html = readFileSync(DYN + 'christmas-events_denver-co.html', 'utf8');
  const day = '2026-11-18';
  const once = healCity(html, day, live.pages, '/christmas-events/denver-co') || html;
  assert.equal(healCity(once, day, live.pages, '/christmas-events/denver-co'), null);
});

// Works on any saved copy of the page: what is past on Dec 1 is read from the cards themselves.
const calLast = (tag) => {
  const m = tag.match(/data-cal="([^"]*)"/);
  if (!m) return '';
  try { return (JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&')).d || []).map((r) => r[3] || r[0] || '').sort().pop() || ''; } catch (e) { return ''; }
};
const cardsOf = (h) => [...h.matchAll(/<section class="rtt-pe-ride(?: [^"]*)?"([^>]*)>/g)].map((m) => ({ id: (m[1].match(/\bid="([^"]*)"/) || [])[1], last: calLast(m[1]) }));

t('city page on Dec 1: past events move to a Past section at the bottom, and no count goes down', () => {
  const html = readFileSync(DYN + 'christmas-events_denver-co.html', 'utf8');
  const before = cardsOf(html);
  const past = before.filter((c) => c.last && c.last < '2026-12-01');
  const out = healCity(html, '2026-12-01', live.pages, '/christmas-events/denver-co');
  if (!past.length && out === null) return; // a copy saved after Dec 1 has nothing to move
  const after = [...out.matchAll(/<section class="rtt-pe-ride(?: [^"]*)?"([^>]*)>/g)].map((m) => ({ at: m.index, id: (m[1].match(/\bid="([^"]*)"/) || [])[1] }));
  const cards = after.length;
  assert.equal(cards, before.length, 'every card stays on the page');
  const hi = out.indexOf('id="town-past-events"');
  if (past.length < before.length) {
    assert.ok(hi > 0, 'a Past section is added');
    const below = after.filter((c) => c.at > hi).map((c) => c.id).sort();
    assert.deepEqual(below, past.map((c) => c.id).sort(), 'exactly the ended events are under the Past heading');
    assert.equal((out.match(/id="town-past-events"/g) || []).length, 1, 'one Past heading');
    assert.match(out, new RegExp(`id="town-past-events"[^>]*data-n="${past.length}"`));
    const jump = (out.match(/<p class="rtt-fp__jump"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '';
    const nums = [...jump.matchAll(/<b>(\d+)<\/b>/g)].map((m) => +m[1]);
    assert.equal(nums.reduce((a, b) => a + b, 0), cards, 'jump links add up to every card');
    assert.equal(nums[nums.length - 1], past.length, 'Already happened count');
    const seq = [...out.matchAll(/<p class="rtt-fp__town">[^<]*<\/p>|<section class="rtt-pe-ride[^"]*" id="[^"]*"|<h2 id="[^"]*" class="rtt-fp__h/g)].map((m) => m[0][1] === 'p' ? 'T' : m[0][1] === 'h' ? 'H' : 'c').join('');
    assert.ok(!/T(?=T|H|$)/.test(seq), 'no town label is left without events under it');
  }
  const free = [...out.matchAll(/<section class="rtt-pe-ride[^"]*"[^>]*data-xf-fl="([^"]*)"/g)].filter((m) => m[1].split(' ').includes('free')).length;
  assert.match(out, new RegExp(`<title>${cards} Christmas Events for Kids in Denver, CO 2026: ${free} Free`));
  assert.ok(out.includes(`${free} of ${cards} are free.`));
  assert.ok(out.includes(`data-xf-total="${cards}"`));
  for (const m of out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const again = healCity(out, '2026-12-01', live.pages, '/christmas-events/denver-co');
  assert.ok(again === null || again.replace(/\s+/g, '') === out.replace(/\s+/g, ''), 'healing the result again changes nothing (a copy saved back to Squarespace)');
});

t('state guide: each city section and link says that city’s own counts', () => {
  const html = readFileSync(DYN + 'christmas-events_colorado.html', 'utf8');
  const out = healGuide(html, '2026-11-18', live, '/christmas-events/colorado');
  const den = live.pages['/christmas-events/denver-co'][0];
  assert.ok(out.includes(`See all ${den} events in Denver`));
  assert.ok(out.includes(`${den} Christmas events in and around Denver`));
  assert.ok(out.includes(`${live.guides['/christmas-events/colorado'].e} Christmas events for kids in Colorado`));
});

t('hub: finder data, rows, A to Z and headline all from live.json', () => {
  const html = readFileSync(DYN + 'christmas-events-for-kids.html', 'utf8');
  const out = healHub(html, live, { day: '2026-11-18' });
  const T = live.total;
  const n = (x) => x.toLocaleString('en-US');
  const TC = Object.values(live.countries).filter((g) => g.events > 0).length;
  assert.ok(out.includes(`<title>Christmas Events for Kids Near Me 2026: ${n(T.events)} Events</title>`), 'title gives the exact count');
  const notInHub = Object.entries(live.cities).find(([p, c]) => !c[5] && c[0] > 0 && c[4] && html.includes(`<h4 class="xn-az__st" id="st-`) && html.includes(`<a href="${c[4]}">`) && !html.includes(`href="${p}"`)); // a city with events whose state has an A to Z section
  if (notInHub) assert.ok(out.includes(`href="${notInHub[0]}"`), 'a city missing from the A to Z is listed');
  assert.ok(out.includes(`<h2 class="xn-map__h" id="xn-map-h">${n(T.events)} Christmas events for kids <em>around the world</em></h2>`), 'map heading leads with events');
  assert.ok(out.includes(`${n(T.events)} Christmas events in ${n(T.cities_with_events)} cities</li>`), 'gold legend: events and cities');
  assert.ok(out.includes(`${n(T.cities - T.cities_with_events)} cities we&rsquo;re actively adding</li>`), 'gray legend: cities being added');
  assert.ok(out.includes(`<p class="rtt-lp__lede">${n(T.events)} Christmas events for kids in ${n(T.cities_with_events)} cities across ${TC} countries:`), 'hero line: cities and countries that have events');
  assert.ok(out.includes("rgba(170,176,186,.62)") && !out.includes("rgba(214,226,246,.55)"), 'cities being added are gray on the map');
  assert.ok(out.includes('Last updated November 18, 2026'));
  const text = out.replace(/<script[\s\S]*?<\/script>/g, '').replace(/a light for each of the [\d,]+ cities/g, '');
  const leftover = (text.match(/\b3,2(42|64)\b[^<]{0,20}(cities|city guides)/) || [null])[0];
  assert.equal(leftover, null, 'no old city total left');
  const D = JSON.parse(out.match(/id="xn-data">([\s\S]*?)<\/script>/)[1]);
  const us = D.c.find((c) => c[0] === 'US');
  assert.equal(us[7], live.countries['United States'].events);
});
t('hub: countries live on the site but not on the hub get a row, finder data, and right region counts', () => {
  const html = readFileSync(DYN + 'christmas-events-for-kids.html', 'utf8');
  const L = JSON.parse(JSON.stringify(live));
  L.countries['Chile'] = { events: 27, free: 8, cities: 15, cities_with_events: 15, cc: 'CL', guide: '/christmas-events/navidad-con-ninos-chile' };
  L.cities['/christmas-events/navidad-con-ninos-buin-cl'] = [1, 0, 'Buin', 'Chile', '', 0, []];
  L.total.languages = 103;
  const out = healHub(html, L, { day: '2026-11-19' });
  assert.ok(out.includes('href="/christmas-events/navidad-con-ninos-chile" data-xn-cc="CL"><span class="xn-row__n">Chile</span><span class="rtt-sr">, 27 events in 15 cities</span>'), 'Chile row');
  for (const m of out.matchAll(/<h3 class="xn-grp">[^<]*<span class="xn-grp__n">\((\d+) countr(?:y|ies)\)<\/span><\/h3><ul class="xn-list" role="list">([\s\S]*?)<\/ul>/g)) {
    assert.equal(Number(m[1]), (m[2].match(/<li class="xn-item xn-item--place">/g) || []).length, 'region count matches its rows');
  }
  const D = JSON.parse(out.match(/id="xn-data">([\s\S]*?)<\/script>/)[1]);
  const ci = D.c.findIndex((c) => c[0] === 'CL');
  assert.ok(ci >= 0 && D.c[ci][7] === 27, 'Chile in the finder data');
  assert.ok(D.p.some((p) => p[0] === 'Buin' && p[3] === ci), 'Buin in the finder data');
  assert.ok(out.includes(`setHead('Christmas around the world', "${L.total.events.toLocaleString('en-US')} Christmas events in`), 'results line written on load');
  assert.ok(!/Merry Christmas in (?!103)\d+ languages/.test(out), 'language count');
});

t('hub total: the events directory count, unless it is far below the crawl', () => {
  const base = { generated: 'g1', total: { events: 26000, free: 9000, cities: 4500 } };
  const a = withDbTotals(base, { events: 28212, free: 10348, countries: {}, subs: {}, pages: {}, key: 'k1' });
  assert.equal(a.total.events, 28212); assert.equal(a.total.free, 10348); assert.equal(a.countSource, 'db');
  assert.equal(a.total.cities, 4500, 'cities still come from the crawl');
  assert.notEqual(a.generated, base.generated, 'a new number invalidates healed-page caches');
  const b = withDbTotals(base, { events: Math.floor(DB_FLOOR * 26000) - 1, free: 1, countries: {}, subs: {}, pages: {}, key: 'k2' });
  assert.equal(b.total.events, 26000); assert.equal(b.countSource, 'crawl-guard');
  const c = withDbTotals(base, null);
  assert.equal(c.total.events, 26000); assert.equal(c.countSource, 'crawl');
});
console.log(`\n${n} heal tests passed`);
