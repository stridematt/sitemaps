// "With our kids" weather on hand-written city pages. Run: node test/kidswx.test.mjs
import { kidsWeatherHtml, kidsWeather } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
// a page in New York time (UTC-5), with its own intro and the kids line
const page = `<html><head><title>NYC Christmas Events 2026</title><meta property="og:latitude" content="40.7128"><meta property="og:longitude" content="-74.006"></head><body><h1 class="entry-title">Christmas Events in New York City for Kids, Families and Couples (2026)</h1><p class="rtt-post__lede" data-own>Hi</p><ul class="rtt-how__who"><li><strong>With our kids:</strong> trains.</li><li><strong>With the whole family:</strong> x</li></ul><script type="application/ld+json">{"startDate":"2026-12-05T10:00:00-05:00"}</script></body></html>`;
// a cold, dry day forecast for the next 3 days, hourly
const now = Date.now(), ts = [];
for (let h = -6; h < 72; h++) ts.push({ time: new Date(Math.floor(now / 3600000) * 3600000 + h * 3600000).toISOString(), data: { instant: { details: { air_temperature: 1 + (h % 24 > 12 ? 4 : 0), wind_speed: 3 } }, next_1_hours: { summary: { symbol_code: 'partlycloudy_day' }, details: { precipitation_amount: 0 } } } });
const wx = { properties: { meta: { updated_at: new Date(now).toISOString() }, timeseries: ts } };
await t('the weather box names the city, the day and what to dress the kids in', () => {
  const box = kidsWeatherHtml(page, wx, true);
  assert.ok(box && box.includes('here’s the weather in New York City so you know how to dress them'));
  assert.match(box, /If you’re bringing the kids (today|this afternoon or tonight|tomorrow)/);
  assert.match(box, /\d+°<span> (\/ \d+°|now · \d+° tonight)<\/span>/);
  assert.ok(box.includes('Dress the kids') && box.includes('MET Norway'));
});
await t('no forecast: no box', () => { assert.equal(kidsWeatherHtml(page, null, true), null); });
await t('a page without its own intro is left alone', async () => {
  const p = page.replace(' data-own', '');
  assert.equal(await kidsWeather(p, '/christmas-events/new-york-ny', { waitUntil() {} }, {}), p);
});
// the same forecast read at three times of day in New York (UTC-5): 10 am, 3 pm and 9 pm
const at = (h) => { const d = new Date(now); d.setUTCHours(h + 5, 0, 0, 0); return d.getTime(); };
const real = Date.now;
await t('morning: today, high and low; good until noon', () => {
  Date.now = () => at(10); try {
    const box = kidsWeatherHtml(page, wx, true);
    assert.ok(box.includes('bringing the kids today,'));
    assert.match(box, /\d+°<span> \/ \d+°<\/span>/);
    assert.equal(Date.parse(box.match(/data-until="([^"]+)"/)[1]), at(11));
  } finally { Date.now = real; }
});
await t('afternoon: the temperature now and tonight, not a "high" for a day that is half over; good until 7 pm or the next forecast', () => {
  Date.now = () => at(15); try {
    const box = kidsWeatherHtml(page, wx, true);
    assert.ok(box.includes('bringing the kids this afternoon or tonight,'));
    assert.match(box, /\d+°<span> now · \d+° tonight<\/span>/);
    assert.equal(Date.parse(box.match(/data-until="([^"]+)"/)[1]), at(16));
  } finally { Date.now = real; }
});
await t('evening: tomorrow; good until midnight at the latest', () => {
  Date.now = () => at(21); try {
    const box = kidsWeatherHtml(page, wx, true);
    assert.ok(box.includes('bringing the kids tomorrow,'));
    assert.ok(Date.parse(box.match(/data-until="([^"]+)"/)[1]) <= at(22));
  } finally { Date.now = real; }
});
console.log(n, 'passed');

// Dec 2 2026: the explorer script mentions class="rtt-kwx" in its own text; that must not count as "box already there"
{
  const { kidsWeather: KW } = await import('../src/index.js');
  const page = '<html><head></head><body><p class="rtt-post__lede" data-own>x</p><ul><li><strong>With our kids:</strong> trains.</li></ul>'
    + '<script>var m = t.match(/<span class="rtt-kwx"[\\s\\S]*?/);</script>'
    + '<script type="application/ld+json">{"startDate":"2026-12-05T13:00:00-08:00"}</script></body></html>';
  globalThis.caches = globalThis.caches || { default: { match: async () => undefined, put: async () => {} } };
  const out = await KW(page, '/christmas-events/los-angeles-ca', { waitUntil() {} }, {}).catch(() => page);
  // with no coordinates the box can't be built, but the reason must not be "already"
  const src = (await import('node:fs')).readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
  if (!/\/<span class="rtt-kwx" data-kwx="\/\.test\(html\)/.test(src)) throw new Error('kidsWeather must check the box tag, not any mention of class="rtt-kwx"');
  console.log('kidswx: script text no longer counts as an existing box');
}
