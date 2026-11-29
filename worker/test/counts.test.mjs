// Unit tests for the site-wide totals (homepage, Merry Christmas page, "List your event" page, llms.txt).
// Every page states the same numbers as the hub: events, cities with events, countries with events.
// No saved pages needed. Run: node test/counts.test.mjs
import assert from 'node:assert/strict';
import { healHome, healLlms, healList } from '../src/heal.js';
import { healerFor } from '../src/index.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };

const live = {
  total: { events: 30179, cities_with_events: 3939, cities: 4767, countries: 116 },
  countries: {
    France: { events: 1483, cities: 90, cities_with_events: 82, free: 768 },
    Japan: { events: 1377, cities: 180, cities_with_events: 179, free: 369 },
    'United Kingdom': { events: 1102, cities: 200, cities_with_events: 196, free: 401 },
    Atlantis: { events: 0, cities: 3, cities_with_events: 0, free: 0 },
  },
  pages: {}, guides: {},
};
const TC = 3; // countries with events > 0

t('which pages get the site-wide totals', () => {
  for (const p of ['/', '/home', '/merry-christmas-in-different-languages']) assert.equal(healerFor(p, live), 'home');
  assert.equal(healerFor('/list-your-christmas-event', live), 'list');
  assert.equal(healerFor('/christmas-events-for-kids', live), 'hub');
  assert.equal(healerFor('/homeschool-christmas', live), null, 'other pages pass through');
  assert.equal(healerFor('/', null), null, 'no data, no healing');
});

t('homepage: stale "more than N cities across N countries" lines get the live totals', () => {
  const html = '<p>Find <a href="/christmas-events-for-kids">Christmas events for kids</a> in more than 1,900 cities across 43 countries.</p>'
    + '<meta content="Christmas events for kids in 1,900 cities across 43 countries">'
    + '<li>Santa visits, tree lightings and holiday shows for kids, in more than 1,900 cities across 43 countries</li>'
    + '<p>Christmas events for kids in 43 countries</p><span data-rh-season-fact>1,900 cities</span>';
  const out = healHome(html, live);
  assert.ok(out.includes('30,179 <a href="/christmas-events-for-kids">Christmas events for kids</a> in 3,939 cities across 3 countries'));
  assert.ok(out.includes('30,179 Christmas events for kids in 3,939 cities across 3 countries'));
  assert.ok(out.includes('holiday shows for kids: 30,179 events in 3,939 cities across 3 countries'));
  assert.ok(out.includes('Christmas events for kids in 3 countries'));
  assert.ok(out.includes('data-rh-season-fact>3,939 cities'));
  assert.ok(!/1,900|43 countries/.test(out));
  assert.equal(healHome(out, live), null, 'a page that already says the live totals is left alone');
});

t('Merry Christmas page: "dozens of countries", with or without the link', () => {
  const html = '<p>guides to <a href="/christmas-events-for-kids">Christmas events for kids</a> in dozens of countries, including</p><p>Christmas events for kids in dozens of countries</p>';
  const out = healHome(html, live);
  assert.ok(out.includes(`<a href="/christmas-events-for-kids">Christmas events for kids</a> in ${TC} countries, including`));
  assert.ok(out.includes(`<p>Christmas events for kids in ${TC} countries</p>`));
  assert.ok(!out.includes('dozens'));
});

t('llms.txt: totals, city guides, "as of" line and country lines follow the live data', () => {
  const sv = { total: { churches: 20907, cities: 1839 }, guides: { '/christmas-eve-services/united-states': { churches: 7451, cities: 740 } } };
  const text = [
    'Rally lists 26,000 Christmas events for kids in 1,900 cities across 43 countries.',
    '4,431 city guides in 46 countries (as of November 10, 2026)',
    'As of November 10, 2026, 795 cities have confirmed 2026 events and the rest open as hosts post their dates.',
    '- [France](/christmas-events/noel-avec-les-enfants-france): Christmas events for kids in France for 2026: 1,429 family events in 80 cities, 700 free, with dates.',
    '- [Atlantis](/x): Christmas events for kids in Atlantis for 2026: 5 family events in 1 city, 1 free, with dates.',
    'Find 1,034 Christmas events for kids in 150 UK cities, 300 free.',
    'Christmas Eve church services at 12,122 churches in 1,106 cities.',
    '- [United States](https://www.rallytakesthetrain.com/christmas-eve-services/united-states): service times, 7419 churches listed in 741 cities',
  ].join('\n');
  const out = healLlms(text, live, sv);
  assert.ok(out.includes('30,179 Christmas events for kids in 3,939 cities across 3 countries'));
  assert.ok(/4,767 city guides in 116 countries \(as of [A-Z][a-z]+ \d{1,2}, \d{4}\)/.test(out));
  assert.ok(/As of [A-Z][a-z]+ \d{1,2}, \d{4}, 3,939 cities have confirmed 2026 events \(30,179 events in all\)/.test(out));
  assert.ok(out.includes('Christmas events for kids in France for 2026: 1,483 family events in 82 cities, 768 free'));
  assert.ok(out.includes('in Atlantis for 2026: 5 family events in 1 city, 1 free'), 'a country with no live events keeps its line');
  assert.ok(out.includes('Find 1,102 Christmas events for kids in 196 UK cities, 401 free'));
  assert.ok(out.includes('Christmas Eve church services at 20,907 churches in 1,839 cities'));
  assert.ok(out.includes('7,451 churches listed in 740 cities'));
  assert.ok(!/1,900|43 countries|4,431|795 cities|12,122|7419/.test(out));
});

t('llms.txt: with no live data the file is served as it is', () => {
  const text = 'Rally lists 26,000 Christmas events for kids in 1,900 cities across 43 countries.';
  assert.equal(healLlms(text, { total: {}, countries: {} }, null), text);
});

t('"List your event" page: title, description and body counts', () => {
  const html = '<title>List Your Christmas Event for Free 2026: Reach Local Families</title>'
    + '<meta name="description" content="List your Christmas event for kids free in a guide parents use in 1,900+ cities. Free listing, Verified badge and a link to your site. Takes about 2 minutes.">'
    + '<p>Rally covers cities in 43 countries.</p><p>City guides in 43 countries</p>';
  const out = healList(html, live);
  assert.ok(out.includes('<title>List Your Christmas Event Free: Reach Families in 3,939 Cities</title>'));
  assert.ok(out.includes('Free listing in a guide to 30,179 Christmas events in 3,939 cities. Reach local families, get a Verified badge and a link to your site. Takes 2 minutes.'));
  assert.ok(out.includes(`covers 3,939 cities in ${TC} countries`));
  assert.ok(out.includes(`City guides in ${TC} countries`));
  assert.equal(healList(out, live), null, 'stable once healed');
});

console.log(`\n${n} count tests passed`);
