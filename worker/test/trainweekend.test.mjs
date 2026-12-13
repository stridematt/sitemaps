// The Christmas train weekend pages are held out of Google only (Dec 13 2026, Matt: "no index all the /this weekend
// pages on christmas trains please", "just from google"). Run: node test/trainweekend.test.mjs
import assert from 'node:assert/strict';
import { isTrainWeekend, trWeekendPaths } from '../src/trains.js';
import { weekendNoGoogleForTest as weekendNoGoogle } from '../src/index.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const page = (path) => new Response('<html><head><title>x</title></head><body>y</body></html>', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });

await t('which pages: the state weekend page only', () => {
  for (const p of ['/christmas-train-rides/california/this-weekend', '/christmas-train-rides/new-hampshire/this-weekend', '/christmas-train-rides/wyoming/this-weekend/'])
    assert.ok(isTrainWeekend(p), p);
  for (const p of ['/christmas-train-rides', '/christmas-train-rides/california', '/christmas-train-rides/california/holiday-express', '/christmas-train-rides/this-weekend', '/santa-trains/kent/this-weekend', '/christmas-train-rides/california/this-weekend/x'])
    assert.ok(!isTrainWeekend(p), p);
});
await t('the Bing list: 50 states, each one a weekend page, no repeats', () => {
  const w = trWeekendPaths();
  assert.equal(w.length, 50);
  assert.equal(new Set(w).size, 50);
  for (const p of w) assert.ok(isTrainWeekend(p), p);
  for (const s of ['alabama', 'new-york', 'north-carolina', 'west-virginia', 'wyoming']) assert.ok(w.includes('/christmas-train-rides/' + s + '/this-weekend'), s);
});
await t('a weekend page tells Google noindex, follow, in the header and in the page, and names only Googlebot', async () => {
  const r = await weekendNoGoogle(page(), '/christmas-train-rides/texas/this-weekend');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('x-robots-tag'), 'googlebot: noindex, follow');
  const html = await r.text();
  assert.match(html, /<meta name="googlebot" content="noindex, ?follow"/);
  assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), 'Bing and the rest are not told noindex');
});
await t('the state guide and the ride pages are left alone', async () => {
  for (const p of ['/christmas-train-rides/texas', '/christmas-train-rides/texas/polar-express-palestine', '/christmas-train-rides']) {
    const r = await weekendNoGoogle(page(), p);
    assert.equal(r.headers.get('x-robots-tag'), null, p);
    assert.ok(!(await r.text()).includes('googlebot'), p);
  }
});
console.log('\n' + n + ' passed');
