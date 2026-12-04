// The hub finder's search help (src/hubsearch.js), run on the stored finder script in a browser-like page (Dec 3 2026).
// Run: node test/hubsearch.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { hubFlagshipJs, xfHash, XN_Z3, geoShard, hubHouseAdUp, noFilterGate, hubMapTop, hubMapLand } from '../src/index.js';
import { naEvents, naTrains, naServices, naName, naChurches, nfTokens, naRange } from '../src/nearall.js';

const FINDER = readFileSync(new URL('./fixtures/hub-finder.js', import.meta.url), 'utf8');
const DATA = readFileSync(new URL('./fixtures/hub-finder-data.json', import.meta.url), 'utf8');
const SKEL = `<article id="rtt-christmas-events-kids"><input id="xn-q"><button id="xn-clear"></button><select id="xn-country"></select>
<span id="xn-region-wrap" hidden><label id="xn-region-label"></label><select id="xn-region"></select></span><ul id="xn-hints"><li><button data-xn-near>Near me</button></li><li>or try</li><li><button class="xn-hint" data-xn-try="London">London</button></li><li><button class="xn-hint" data-xn-try="Paris">Paris</button></li></ul>
<div id="xn-results"><nav id="xn-trail"></nav><h2 id="xn-head" tabindex="-1"></h2><p id="xn-sub"></p><p id="xn-stat"></p><p id="xn-status"></p><div id="xn-out"></div></div></article>`;
let n = 0;
const NEAR_CALLS = [], FIND_CALLS = [];
const FIND_FIX = { ok: 1, ev: [{ u: '/christmas-events/txu-zoo-lights-houston-tx', nm: 'TXU Energy presents Zoo Lights', city: 'Houston', st: 'TX', mi: 3, s: '2026-11-20', e: '2027-01-03', free: 0 }],
  tr: [], ch: [{ u: '/churches/chapelwood-houston-tx', nm: 'Chapelwood United Methodist', town: 'Houston', st: 'TX', mi: 2, t: ['16:00', '19:30'] }] };
const NEAR_FIX = { ok: 1, day: '2026-12-03', wk: ['2026-12-05', '2026-12-06'], live: { hub: 'houston-tx', city: 'Houston', n: 2, near: false, mi: 0 },
  ev: { n: 5, today: 1, wk: 2, free: 2, list: [
    { u: '/christmas-events/zoo-lights-houston-tx', nm: 'Zoo Lights', city: 'Houston', st: 'TX', mi: 1.2, nx: '2026-12-03', end: '2027-01-04', one: false, w: 1, free: 0 },
    { u: '/christmas-events/santa-breakfast-houston-tx', nm: 'Breakfast with Santa', city: 'Pasadena', st: 'TX', mi: 11, nx: '2026-12-06', end: '2026-12-06', one: true, w: 1, free: 1 },
    { u: '/christmas-events/tree-lighting-katy-tx', nm: 'Katy Tree Lighting', city: 'Katy', st: 'TX', mi: 24, nx: '2026-12-10', end: '2026-12-10', one: true, w: 0, free: 1 },
    { u: '/christmas-events/a', nm: 'A', city: 'Houston', st: 'TX', mi: 3, nx: '2026-12-11', end: '2026-12-11', one: true, w: 0, free: 0 },
    { u: '/christmas-events/b', nm: 'B', city: 'Houston', st: 'TX', mi: 3, nx: '2026-12-12', end: '2026-12-12', one: true, w: 0, free: 0 }] },
  tr: { n: 1, list: [{ u: '/christmas-train-rides/texas/polar-express-rosenberg', nm: 'The Polar Express Train Ride', town: 'Rosenberg', st: 'TX', mi: 32, nx: '2026-12-05', low: 25, free: 0, sold: 0 }] },
  sv: { n: 1, list: [{ u: '/christmas-eve-services/houston-tx', city: 'Houston', st: 'TX', mi: 0, ch: 88, tm: 37 }] },
  ce: { n: 4, fam: 1, cl: 2, late: 1, onl: 0, aft: 1, v: 1, list: [
    { u: '/churches/chapelwood-houston-tx', nm: 'Chapelwood United Methodist', den: 'methodist', town: 'Houston', g: '/christmas-eve-services/houston-tx', city: 'Houston', mi: 2.1, v: 1, fam: 1, cl: 1, late: 0, onl: 0, aft: 1,
      s: [['2026-12-24', '16:00', 'family', 1, 0, 0, 0], ['2026-12-24', '19:30', 'candlelight', 0, 1, 0, 0]] },
    { u: '/churches/st-anne-houston-tx', nm: 'St. Anne Catholic Church', den: 'catholic', town: 'Houston', g: '/christmas-eve-services/houston-tx', city: 'Houston', mi: 3, v: 0, fam: 0, cl: 0, late: 1, onl: 0, aft: 0,
      s: [['2026-12-24', '00:00', 'midnight', 0, 0, 1, 0], ['2026-12-25', '10:00', 'service', 0, 0, 0, 0]] },
    { u: '/churches/c', nm: 'C', den: '', town: 'Bellaire', g: '', city: 'Houston', mi: 6, v: 0, fam: 0, cl: 1, late: 0, onl: 0, aft: 0, s: [['2026-12-24', '18:00', 'candlelight', 0, 1, 0, 0]] },
    { u: '/churches/d', nm: 'D', den: '', town: 'Katy', g: '', city: 'Houston', mi: 20, v: 0, fam: 0, cl: 0, late: 0, onl: 0, aft: 0, s: [['2026-12-24', '', 'service', 0, 0, 0, 0]] }] } };
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };

function page(loc, url) {
  const dom = new JSDOM(`<body>${SKEL}<script type="application/json" id="xn-data">${DATA}</script></body>`, { runScripts: 'outside-only', url: url || 'https://www.rallytakesthetrain.com/christmas-events-for-kids' });
  const w = dom.window;
  w.requestAnimationFrame = () => 0; w.scrollBy = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = () => ({ matches: false, addEventListener() {} });
  Object.defineProperty(w.navigator, 'languages', { value: ['en-US'] });
  w.fetch = async (u) => {
    const g = /^\/rtt\/geo\/us\/([a-z0-9_]{2})\.json$/.exec(String(u));
    if (g) { let t = null; try { t = readFileSync(new URL('../../tools/geo/us/' + g[1] + '.json', import.meta.url), 'utf8'); } catch (e) {} return { ok: !!t, json: async () => JSON.parse(t) }; }
    if (String(u).startsWith('/christmas-events-for-kids/find.json')) { FIND_CALLS.push(String(u)); return { ok: true, json: async () => FIND_FIX }; }
    if (String(u).startsWith('/christmas-events-for-kids/near.json')) { NEAR_CALLS.push(String(u)); return { ok: true, json: async () => NEAR_FIX }; }
    return { ok: !!loc, json: async () => loc };
  };
  w.eval(hubFlagshipJs(FINDER));
  const q = async (text) => {
    const inp = w.document.getElementById('xn-q'); inp.value = text; inp.dispatchEvent(new w.Event('input'));
    await new Promise((r) => setTimeout(r, 40));
    const d = w.document;
    return { head: d.getElementById('xn-head').textContent, top: (d.querySelector('#xn-out [data-xn-top]') || {}).textContent || '',
      links: [...d.querySelectorAll('#xn-out a[data-xn-city]')].map((a) => a.getAttribute('href')), html: d.getElementById('xn-out').innerHTML };
  };
  q.w = w;
  return q;
}
const HOU = { lat: 29.76, lng: -95.37 };

await t('city names still work exactly as before, and a strong match on what was typed wins', async () => {
  const q = page(HOU);
  assert.match((await q('houston')).top, /Houston/);
  assert.match((await q('Houston TX')).top, /Houston/);
  const sr = await q('santa rosa'); assert.match(sr.top, /Santa Rosa/); assert.ok(!sr.links[0].includes('#'));
  assert.match((await q('london')).top, /London/);
});

await t('"near me" and filler words list the closest guides by approximate location', async () => {
  const q = page(HOU);
  for (const s of ['christmas events near me', 'near me', 'christmas events for kids']) {
    const r = await q(s);
    assert.equal(r.head, 'Christmas events near you', s);
    assert.match(r.links[0], /houston-tx$/, s);
  }
});

await t('a kind of event opens each guide on its filter; trains and Christmas Eve link their own guides', async () => {
  const q = page(HOU);
  const s = await q('santa'); assert.equal(s.head, 'Santa visits near you'); assert.match(s.links[0], /houston-tx#xf-santa$/);
  assert.ok(s.html.includes('Places named'), 'places named Santa still listed');
  assert.match((await q('santa houston')).links[0], /houston-tx#xf-santa$/);
  assert.match((await q('christmas lights dallas')).links[0], /dallas-tx#xf-lights$/);
  assert.match((await q('nutcracker')).links[0], /#xf-show$/);
  const pe = await q('polar express'); assert.ok(pe.html.includes('href="/christmas-train-rides"'));
  assert.ok((await q('christmas eve service')).html.includes('href="/christmas-eve-services-near-me"'));
});

await t('ZIP codes list the closest guides', async () => {
  const q = page(null);
  const z = await q('77002'); assert.equal(z.head, 'Christmas events near 77002'); assert.match(z.links[0], /houston-tx$/);
  assert.match((await q('10001-1234')).links[0], /new-york/);
  assert.equal((await q('santa 60614')).head, 'Santa visits near 60614');
  assert.equal((await q('770')).head, 'Keep typing your ZIP code');
  assert.equal(Object.keys(XN_Z3).length > 800, true);
});

await t('metro names and nicknames go to their cities', async () => {
  const q = page(HOU);
  for (const [s, want] of [['dfw', /dallas-tx/], ['kc', /kansas-city-mo/], ['nola', /new-orleans-la/], ['okc', /oklahoma-city-ok/], ['tampa bay', /tampa-fl/], ['orange county', /anaheim-ca/], ['twin cities', /minneapolis-mn/], ['ft worth', /fort-worth-tx/]])
    assert.match((await q(s)).links[0], want, s);
});

await t('fuzzy matches start with the same letter; no match lists nearby guides', async () => {
  const q = page(HOU);
  assert.match((await q('denvr')).top, /Denver/);
  const x = await q('xyzzy'); assert.match(x.head, /No guide matches/); assert.match(x.links[0], /houston-tx$/);
  const oc = await q('qqqq county'); assert.ok(!/Salt Lake/.test(oc.top));
});

await t('city guides open on the filter named in the link', async () => {
  const h = '<body><button class="rtt-xf__chip" data-xf-type="santa"></button></body>';
  const o = xfHash(h); assert.ok(o.includes('id="rtt-xf-hash"')); assert.equal(xfHash(o), o);
  assert.equal(xfHash('<body>no chips</body>'), '<body>no chips</body>');
  const dom = new JSDOM(o.replace('<button', '<button aria-pressed="false"'), { runScripts: 'dangerously', url: 'https://x.test/c#xf-santa', beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; } });
  const b = dom.window.document.querySelector('button'); let clicks = 0;
  b.addEventListener('click', () => { clicks++; b.setAttribute('aria-pressed', 'true'); });
  await new Promise((r) => setTimeout(r, 2700));
  assert.equal(clicks, 1); assert.equal(b.getAttribute('aria-pressed'), 'true');
});

await t('a U.S. town with no guide lists the guides closest to it; real typos keep their guess', async () => {
  const q = page({ lat: 39.1, lng: -84.5 });
  const w = await q('Owosso, Mi'); assert.equal(w.head, 'Christmas events near Owosso, MI'); assert.ok(w.links.length > 3);
  const f = await q('Felton CA'); assert.equal(f.head, 'Christmas events near Felton, CA'); assert.match(f.links[0], /santa-cruz-ca/);
  assert.ok((await q('Felton')).html.includes('data-xn-try="Felton, '), 'other towns named Felton offered');
  assert.equal((await q('bar harbor me')).head, 'Christmas events near Bar Harbor, ME');
  assert.equal((await q('Newcastle Indiana')).head, 'Christmas events near New Castle, IN');
  assert.equal((await q('healdsberg')).head, 'Christmas events near Healdsburg, CA');
  assert.match((await q('Roanoke Alabama 36274')).head, /near Roanoke, AL$/);
  assert.match((await q('Modests')).top, /Modesto/);
  assert.ok(!/Baton Rouge/.test((await q('bar harbor')).top + (await q('bar harbor')).html.slice(0, 300)));
  const k = await q('santa owosso mi'); assert.equal(k.head, 'Christmas events near Owosso, MI'); assert.match(k.links[0], /#xf-santa$/);
});

await t('/rtt/geo/us/<xx>.json comes from GitHub once and is kept', async () => {
  const store = new Map(); const cache = { match: async (k) => store.get(k) && store.get(k).clone(), put: async (k, r) => { store.set(k, r); } };
  const ctx = { waitUntil: (p) => p }; let calls = 0;
  const get = async (u) => { calls++; return u.endsWith('/wa.json') ? new Response('{"waxahachie":[["Waxahachie","TX",32.4,-96.84,3]]}') : new Response('nope', { status: 404 }); };
  const a = await geoShard('/rtt/geo/us/wa.json', 'GET', ctx, cache, get);
  assert.equal(a.status, 200); assert.match(a.headers.get('cache-control'), /max-age=604800/); assert.ok((await a.json()).waxahachie);
  await new Promise((r) => setTimeout(r, 5));
  const b = await geoShard('/rtt/geo/us/wa.json', 'GET', ctx, cache, get); assert.equal(b.status, 200); assert.equal(calls, 1);
  assert.equal((await geoShard('/rtt/geo/us/zz.json', 'GET', ctx, cache, get)).status, 404);
  assert.equal((await geoShard('/rtt/geo/us/../x', 'GET', ctx, cache, get)).status, 404);
});

await t('hub: the house ad moves above the search box, also when it arrives late', async () => {
  const page = '<html><head></head><body><article id="rtt-christmas-events-kids"><div id="xn-night"></div><div id="find"></div><aside class="rtt-ad rtt-ad--ftop"></aside></article></body></html>';
  const h = hubHouseAdUp(page); assert.ok(h.includes('id="rtt-ha-hub"')); assert.equal(hubHouseAdUp(h), h);
  assert.equal(hubHouseAdUp('<body>other page</body>'), '<body>other page</body>');
  const dom = new JSDOM(h, { runScripts: 'dangerously' }); const d = dom.window.document;
  const ad = d.createElement('div'); ad.className = 'rtt-house-ad rtt-house-ad--auto'; d.querySelector('aside').after(ad);
  await new Promise((r) => setTimeout(r, 20));
  assert.deepEqual([...d.getElementById('rtt-christmas-events-kids').children].map((e) => e.id || e.className.split(' ')[0]), ['xn-night', 'rtt-house-ad', 'find', 'rtt-ad']);
});

await t('flagship guides: the link picks the explorer\'s Type of event menu', async () => {
  const o = xfHash('<body><select class="ex-sel"><option value="">Every kind</option><option value="santa">Santa</option></select><button class="rtt-xf__chip" data-xf-type="santa" aria-pressed="false" hidden></button></body>');
  const dom = new JSDOM(o, { runScripts: 'dangerously', url: 'https://x.test/g#xf-santa', beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; } });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(dom.window.document.querySelector('select').value, 'santa');
  const none = new JSDOM(o, { runScripts: 'dangerously', url: 'https://x.test/g#xf-parade', beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; } });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(none.window.document.querySelector('select').value, '');
  // the explorer menu arrives late and the old chip is hidden: the hidden chip is never clicked (that opens the sign-up)
  const late = new JSDOM(xfHash('<body><div id="x"></div><button class="rtt-xf__chip" data-xf-type="santa" aria-pressed="false" style="display:none"></button></body>'), { runScripts: 'dangerously', url: 'https://x.test/g#xf-santa', pretendToBeVisual: true, beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; } });
  const ld = late.window.document; let hits = 0; ld.querySelector('button').addEventListener('click', () => hits++);
  await new Promise((r) => setTimeout(r, 300));
  ld.getElementById('x').innerHTML = '<select class="ex-sel"><option value=""></option><option value="santa"></option></select>';
  await new Promise((r) => setTimeout(r, 400));
  assert.equal(hits, 0); assert.equal(ld.querySelector('select').value, 'santa');
});

await t('the Unlock the filters gate is off on every page', async () => {
  const s = "var XF=document.querySelector('.rtt-xf[data-xf]');if(XF&&!fgOpen()){lock();} function fgHit(x){if(fgOpen())return;fgModal('');}";
  const o = noFilterGate(s);
  assert.ok(o.includes('if(false){lock();}') && o.includes('function fgHit(x){return;fgModal'));
  assert.equal(noFilterGate(o), o); assert.equal(noFilterGate('plain'), 'plain');
});

await t('every place result shows events, Christmas trains and Christmas Eve services around it', async () => {
  const q = page(HOU);
  const r = await q('houston'); await new Promise((x) => setTimeout(x, 30));
  const o = (await q('houston')).html;
  assert.ok(o.includes('Christmas events around Houston'), 'events heading');
  assert.ok(o.includes('href="/christmas-events/zoo-lights-houston-tx"') && o.includes('On now, through Jan 4'));
  assert.ok(o.includes('Sun, Dec 6') && o.includes('Free'));
  assert.ok(o.includes('Christmas trains near Houston') && o.includes('/christmas-train-rides/texas/polar-express-rosenberg') && o.includes('from $25'));
  assert.ok(o.includes('Christmas Eve services near Houston') && o.includes('Chapelwood United Methodist'));
  assert.ok(o.includes('See all ') && o.includes(' events in the Houston guide'));
  assert.ok(o.indexOf('xn-top') < o.indexOf('Christmas events around Houston'), 'under the best match');
  // Christmas Live opens on the closest city with videos, right after the events (Dec 4 2026)
  assert.ok(o.includes('href="/christmas-live-around-the-world?city=houston-tx"') && o.includes('Watch Christmas happen live in Houston') && o.includes('2 videos'), 'live card');
  assert.ok(o.indexOf('Watch Christmas happen live') > o.indexOf('Christmas events around Houston') && o.indexOf('Watch Christmas happen live') < o.indexOf('Christmas trains near Houston'), 'live card after the events');
  const z = await q('77002'); await new Promise((x) => setTimeout(x, 30));
  assert.ok((await q('77002')).html.includes('Christmas events around 77002'));
  await q('santa houston'); assert.ok(NEAR_CALLS.some((u) => u.includes('kind=santa')));
  const tq = await q('polar express houston'); await new Promise((x) => setTimeout(x, 30));
  const th = (await q('polar express houston')).html; assert.ok(th.indexOf('Christmas trains near Houston') < th.indexOf('around Houston'), 'trains first for a train search');
});

await t('near.json: events soonest first within 25 miles, weekend and free counts; trains and services', async () => {
  const me = { lat: 29.76, lng: -95.37 };
  const rows = [
    { slug: 'far', name: 'Far Lights', lat: 31, lng: -95.4, s: '2026-12-01', e: '2026-12-31', nocc: 0 },
    { slug: 'zoo', name: 'Zoo Lights', lat: 29.72, lng: -95.39, s: '2026-11-20', e: '2027-01-04', free: 0, nocc: 0, kind: 'lights' },
    { slug: 'brk', name: 'Breakfast with Santa', lat: 29.69, lng: -95.2, s: '2026-12-06', e: '2026-12-06', free: 1, nocc: 1, nx: '2026-12-06', wkocc: 1, kind: 'santa' },
    { slug: 'done', name: 'Past series', lat: 29.7, lng: -95.3, s: '2026-11-01', e: '2026-12-20', nocc: 3, nx: null },
    { slug: 'brk', name: 'dup', lat: 29.69, lng: -95.2, s: '2026-12-06', e: '2026-12-06', nocc: 0 }];
  const ev = naEvents(rows, me, '2026-12-03', ['2026-12-05', '2026-12-06'], '');
  assert.deepEqual(ev.list.map((x) => x.u), ['/christmas-events/zoo', '/christmas-events/brk']);
  assert.equal(ev.wk, 2); assert.equal(ev.free, 1); assert.equal(ev.today, 1);
  assert.deepEqual(naEvents(rows, me, '2026-12-03', ['2026-12-05', '2026-12-06'], 'santa').list.map((x) => x.u), ['/christmas-events/brk']);
  const T = { uniq: [{ name: 'Far', lat: 40, lng: -80, page: '/x' }, { name: 'Polar', town: 'Rosenberg', st: 'TX', lat: 29.55, lng: -95.8, page: '/p', start: '2026-11-20', end: '2026-12-23', price_low: 25 }, { name: 'Over', lat: 29.7, lng: -95.4, page: '/o', end: '2026-11-30' }] };
  const tr = naTrains(T, me, '2026-12-03'); assert.deepEqual(tr.list.map((x) => x.u), ['/p']); assert.equal(tr.list[0].nx, '2026-12-03');
  const sv = naServices([{ name: 'Houston', slug: 'houston', st: 'TX', lat: 29.76, lng: -95.37 }, { name: 'Nowhere', slug: 'nowhere', st: 'TX', lat: 29.8, lng: -95.3 }], { cities: { '/christmas-eve-services/houston-tx': [88, 37] } }, me);
  assert.deepEqual(sv.list, [{ u: '/christmas-eve-services/houston-tx', city: 'Houston', st: 'TX', mi: 0, ch: 88, tm: 37 }]);
});

await t('quick selectors: Santa, Trains, This weekend and Free work with or without a place', async () => {
  const q = page(HOU); const d = q.w.document;
  await new Promise((r) => setTimeout(r, 30));
  const chips = [...d.querySelectorAll('.xn-what [data-xn-k], .xn-what [data-xn-t]')].map((b) => b.firstChild.textContent);
  assert.equal(d.querySelector('[data-xn-t="free"] .xn-cnt').textContent, '2', 'free count from near.json');
  assert.equal(d.querySelector('[data-xn-k="train"] .xn-cnt').textContent, '1');
  assert.deepEqual(chips, ['Santa', 'Lights', 'Parades', 'Shows', 'Markets', 'Trains', 'Christmas Eve', 'Free']);
  assert.ok(d.querySelector('.xn-when').nextElementSibling === d.getElementById('xn-hints'), 'When right above Near me');
  assert.deepEqual([...d.querySelectorAll('.xn-when [data-xn-w]')].map((b) => b.textContent), ['Any time', 'Today', 'Tomorrow', 'This weekend', 'Next weekend']);
  assert.equal(d.querySelector('[data-xn-try]').textContent, 'Houston', 'nearby guides replace London and Paris');
  assert.ok(![...d.querySelectorAll('[data-xn-try]')].some((b) => b.textContent === 'London'));
  const click = async (sel) => { d.querySelector(sel).dispatchEvent(new q.w.MouseEvent('click', { bubbles: true })); await new Promise((r) => setTimeout(r, 40)); };
  NEAR_CALLS.length = 0;
  await click('[data-xn-k="santa"]');
  assert.equal(d.getElementById('xn-head').textContent, 'Santa visits near you');
  assert.ok(NEAR_CALLS.some((u) => u.includes('kind=santa')));
  assert.equal(d.querySelector('[data-xn-k="santa"]').getAttribute('aria-pressed'), 'true');
  NEAR_CALLS.length = 0;
  await click('[data-xn-w="wk"]');
  assert.equal(d.getElementById('xn-head').textContent, 'Santa visits near you this weekend');
  assert.ok(NEAR_CALLS.some((u) => /from=\d{4}-\d\d-\d\d&to=\d{4}-\d\d-\d\d/.test(u)), 'near.json gets the weekend');
  assert.ok(d.getElementById('xn-out').innerHTML.includes('Santa visits around you this weekend'));
  const h = await q('houston'); assert.match(h.links[0], /#xf-santa$/);
  await click('[data-xn-k="santa"]'); await click('[data-xn-w="any"]');
  assert.ok(!(await q('houston')).links[0].includes('#'));
  await q(''); await click('[data-xn-k="train"]');
  assert.ok(d.getElementById('xn-out').innerHTML.includes('href="/christmas-train-rides"'));
  await click('[data-xn-k="train"]');
  assert.equal(d.getElementById('xn-out').innerHTML.includes('Christmas train rides near you'), false, 'back to the start');
});

await t('near.json polish: one-day events today drop after 9 pm, kind counts, train names read once, no train prices', async () => {
  const me = { lat: 29.76, lng: -95.37 }, wk = ['2026-12-05', '2026-12-06'];
  const rows = [{ slug: 'tl', name: 'Tree Lighting', lat: 29.76, lng: -95.37, s: '2026-12-03', e: '2026-12-03', nocc: 0 }, { slug: 'sb', name: 'Breakfast with Santa', lat: 29.76, lng: -95.37, s: '2026-12-06', e: '2026-12-06', nocc: 0 }];
  assert.deepEqual(naEvents(rows, me, '2026-12-03', wk, '', 600).list.map((x) => x.u), ['/christmas-events/tl', '/christmas-events/sb']);
  const late = naEvents(rows, me, '2026-12-03', wk, '', 1290); assert.deepEqual(late.list.map((x) => x.u), ['/christmas-events/sb']);
  assert.equal(late.kinds.santa, 1); assert.equal(naEvents(rows, me, '2026-12-03', wk, '', 600).kinds.lights, 1);
  assert.equal(naName('The Christmas Train at The Christmas Train at Victory Camp'), 'The Christmas Train at Victory Camp');
  assert.equal(naName('North Pole Express at Heart of Dixie Railroad Museum'), 'North Pole Express at Heart of Dixie Railroad Museum');
  const tr = naTrains({ uniq: [{ name: 'X', lat: 29.7, lng: -95.4, page: '/x', price_low: 3, end: '2026-12-20' }] }, me, '2026-12-03');
  assert.equal(tr.list[0].low, undefined);
});

await t('Christmas Eve: churches near the place with their own times, filters, and the city guide one tap away', async () => {
  const q = page(HOU); const d = q.w.document;
  await q('houston'); await new Promise((r) => setTimeout(r, 30));
  const o = d.getElementById('xn-out').innerHTML;
  assert.ok(o.includes('Christmas Eve services near Houston') && o.includes('4 churches with times, 1 family, 2 candlelight, 1 late night'));
  assert.ok(o.includes('href="/churches/chapelwood-houston-tx"') && o.includes('4 pm family · 7:30 pm candlelight') && o.includes('Methodist') && o.includes('Checked on its site'));
  assert.ok(o.includes('midnight · Dec 25 10 am'));
  assert.ok(o.includes('Every church in the Houston Christmas Eve guide'));
  assert.equal(d.querySelector('[data-xn-k="eve"] .xn-cnt').textContent, '4');
  d.querySelector('[data-xn-cef="late"]').dispatchEvent(new q.w.MouseEvent('click', { bubbles: true }));
  const l = d.querySelector('[data-xn-cel]').innerHTML; assert.ok(l.includes('St. Anne') && !l.includes('Chapelwood'));
  assert.ok(!d.querySelector('[data-xn-cef="onl"]'), 'no Online button when no church streams');
});

await t('near.json: churches from the service rows, closest first, with what they offer', async () => {
  const me = { lat: 29.76, lng: -95.37 };
  const rows = [
    { id: 'a', name: 'A Church', page: '/churches/a', den: 'catholic', lat: 29.77, lng: -95.37, guide: '/christmas-eve-services/houston-tx', city: 'Houston', d: '2026-12-24', t: '16:00', kind: 'family', fam: 1, v: 1 },
    { id: 'a', name: 'A Church', page: '/churches/a', lat: 29.77, lng: -95.37, d: '2026-12-24', t: '23:00', kind: 'service' },
    { id: 'b', name: 'B Church', page: null, guide: '/christmas-eve-services/houston-tx', lat: 29.9, lng: -95.4, d: '2026-12-24', t: '19:00', kind: 'candlelight', cl: 1 },
    { id: 'far', name: 'Far', lat: 31.5, lng: -95.4, d: '2026-12-24', t: '19:00' }];
  const c = naChurches(rows, me);
  assert.deepEqual(c.list.map((x) => x.u), ['/churches/a', '/christmas-eve-services/houston-tx']);
  assert.equal(c.list[0].s.length, 2); assert.equal(c.list[0].late, 1); assert.equal(c.list[0].aft, 1); assert.equal(c.list[0].v, 1);
  assert.deepEqual([c.n, c.fam, c.cl, c.late, c.v], [2, 1, 1, 1, 1]);
});

await t('search by name: events, trains and churches named like what was typed, above the place results', async () => {
  const q = page(HOU); const d = q.w.document;
  FIND_CALLS.length = 0;
  await q('zoo lights houston'); await new Promise((r) => setTimeout(r, 400));
  const f = d.getElementById('xn-find'); assert.ok(f && f.nextElementSibling === d.getElementById('xn-out'), 'above the results');
  assert.ok(f.innerHTML.includes('Events named') && f.innerHTML.includes('/christmas-events/txu-zoo-lights-houston-tx') && f.innerHTML.includes('On now, through Jan 3'));
  assert.ok(f.innerHTML.includes('Churches named') && f.innerHTML.includes('Christmas Eve 4 pm, 7:30 pm'));
  assert.ok(FIND_CALLS.some((u) => /q=zoo%20lights%20houston&lat=29\.\d&lng=-95\.\d/.test(u)), 'with the place in view');
  FIND_CALLS.length = 0;
  await q('houston'); await new Promise((r) => setTimeout(r, 400));
  assert.equal(FIND_CALLS.length, 0, 'a plain city name does not ask'); assert.equal(d.getElementById('xn-find').innerHTML, '');
  await q('zoo lights'); await new Promise((r) => setTimeout(r, 400));
  assert.ok(d.getElementById('xn-find').innerHTML.includes('Zoo Lights'), 'a kind-only search asks too');
  assert.deepEqual(nfTokens('The Polar Express in Galveston, TX!'), ['polar', 'express', 'galveston', 'tx']);
});

await t('dates typed in the box: saturday, dec 13, christmas eve, tonight', async () => {
  const q = page(HOU); const d = q.w.document;
  NEAR_CALLS.length = 0;
  await q('houston dec 13'); await new Promise((r) => setTimeout(r, 30));
  assert.match((await q('houston dec 13')).top, /Houston/);
  assert.ok(NEAR_CALLS.some((u) => u.includes('from=2026-12-13&to=2026-12-13')));
  assert.ok(d.getElementById('xn-out').innerHTML.includes('around Houston on Sun, Dec 13'));
  NEAR_CALLS.length = 0;
  await q('christmas eve'); await new Promise((r) => setTimeout(r, 30));
  assert.ok(NEAR_CALLS.some((u) => u.includes('kind=eve') && u.includes('from=2026-12-24')));
  assert.equal(d.getElementById('xn-head').textContent, 'Christmas Eve services near you on Thu, Dec 24');
  NEAR_CALLS.length = 0;
  await q('santa saturday'); await new Promise((r) => setTimeout(r, 30));
  assert.ok(NEAR_CALLS.some((u) => u.includes('kind=santa') && /from=2026-\d\d-\d\d/.test(u)));
  assert.match(d.getElementById('xn-head').textContent, /^Santa visits near you on Sat, /);
});

await t('near.json dates: events and trains on the days picked', async () => {
  const me = { lat: 29.76, lng: -95.37 }, wk = ['2026-12-05', '2026-12-06'];
  const rows = [
    { slug: 'run', name: 'Zoo Lights', lat: 29.76, lng: -95.37, s: '2026-11-20', e: '2027-01-03', nocc: 0 },
    { slug: 'one', name: 'Parade', lat: 29.76, lng: -95.37, s: '2026-12-05', e: '2026-12-05', nocc: 0 },
    { slug: 'list', name: 'Nutcracker', lat: 29.76, lng: -95.37, s: '2026-12-04', e: '2026-12-28', nocc: 8, nx: '2026-12-04', nxr: '2026-12-13' },
    { slug: 'off', name: 'Off', lat: 29.76, lng: -95.37, s: '2026-12-04', e: '2026-12-28', nocc: 8, nx: '2026-12-04', nxr: null }];
  const rg = naRange('2026-12-13', '2026-12-13', '2026-12-03');
  const ev = naEvents(rows, me, '2026-12-03', wk, '', 600, rg);
  assert.deepEqual(ev.list.map((x) => [x.u.split('/').pop(), x.nx]), [['run', '2026-12-13'], ['list', '2026-12-13']]);
  assert.equal(naRange('2026-12-01', '', '2026-12-03').from, '2026-12-03', 'never before today');
  assert.equal(naRange('2026-12-05', '2027-02-01', '2026-12-03').to, '2026-12-21', 'at most 16 days');
  const T = { uniq: [{ name: 'Exact', lat: 29.7, lng: -95.4, page: '/e', exact: true, dates: ['2026-12-12', '2026-12-19'] }, { name: 'Span', lat: 29.7, lng: -95.4, page: '/s', start: '2026-11-20', end: '2026-12-23' }] };
  assert.deepEqual(naTrains(T, me, '2026-12-03', rg).list.map((x) => x.u), ['/s']);
  assert.deepEqual(naTrains(T, me, '2026-12-03', naRange('2026-12-12', '2026-12-13', '2026-12-03')).list.map((x) => x.u + x.nx), ['/e2026-12-12', '/s2026-12-12']);
});

await t('the choices are in the address: shared links open the same results; generic words do not trigger a name search', async () => {
  const q = page(HOU, 'https://www.rallytakesthetrain.com/christmas-events-for-kids?k=santa&w=wk&f=1');
  const d = q.w.document; await new Promise((r) => setTimeout(r, 40));
  assert.equal(d.getElementById('xn-head').textContent, 'Free Santa visits near you this weekend');
  assert.equal(d.querySelector('[data-xn-k="santa"]').getAttribute('aria-pressed'), 'true');
  assert.equal(d.querySelector('[data-xn-w="wk"]').getAttribute('aria-pressed'), 'true');
  d.querySelector('[data-xn-k="lights"]').dispatchEvent(new q.w.MouseEvent('click', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 30));
  assert.match(q.w.location.search, /k=lights/); assert.match(q.w.location.search, /w=wk/); assert.match(q.w.location.search, /f=1/);
  const q2 = page(HOU); const d2 = q2.w.document; FIND_CALLS.length = 0;
  await q2('santa this weekend'); await new Promise((r) => setTimeout(r, 400));
  assert.equal(FIND_CALLS.length, 0); assert.equal(d2.getElementById('xn-find').innerHTML, '');
  await q2('breakfast with santa'); await new Promise((r) => setTimeout(r, 400));
  assert.ok(FIND_CALLS.length > 0, 'a specific name still asks');
});

await t('the map: countries with the most events as text links, and the world outline as a lazy cached image', async () => {
  const D = { c: [['US', 'United States', '', '', 'en:united-states', 3000, 2000, 12400], ['DE', 'Germany', '', '', 'en:christmas-in-germany-with-kids,de:weihnachten', 300, 280, 3100], ['GB', 'United Kingdom', '', '', 'en:united-kingdom', 200, 190, 2200], ['JP', 'Japan', '', '', 'en:japan,ja:x', 100, 90, 1900], ['ZZ', 'Nowhere', '', '', 'en:nowhere', 1, 0, 0], ['XX', 'No English', '', '', 'fr:x', 5, 5, 50]] };
  const svg = '<svg class="xn-map__land" viewBox="0 0 1080 408" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + '<path d="M0 0L1 1"/>'.repeat(600) + '</svg>';
  const page = `<html><head></head><body><section class="xn-map" id="map"><div class="stage">${svg}<canvas></canvas></div><ul class="xn-map__legend"></ul><div id="xn-map-out" aria-live="polite"></div></section><script type="application/json" id="xn-data">${JSON.stringify(D)}</script></body></html>`;
  const o = hubMapTop(page);
  assert.ok(o.includes('<p class="xn-map__top">Most Christmas events: <a href="/christmas-events/united-states">United States</a> <small>12,400</small>'));
  assert.ok(o.indexOf('href="/christmas-events/christmas-in-germany-with-kids"') > o.indexOf('united-states'), 'biggest first, English guide');
  const line = o.slice(o.indexOf('xn-map__top">'), o.indexOf('</p>', o.indexOf('xn-map__top">'))); assert.ok(!line.includes('Nowhere') && !line.includes('No English'));
  assert.ok(o.indexOf('xn-map__top') < o.indexOf('id="xn-map-out"') && o.indexOf('id="xn-map-top-css"') < o.indexOf('</head>'));
  assert.equal(hubMapTop(o), o);
  let saved = null;
  const r = await hubMapLand(o, {}, async (kv, k, v) => { saved = [k, v]; return true; }, async () => 'feedfacefeedfacefeedface');
  assert.ok(r.html.includes('<img class="xn-map__land" src="/rtt/s/feedfacefeedfacefeedface.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">'));
  assert.ok(!r.html.includes('<path'), 'the outline left the page');
  assert.equal(saved[0], 'feedfacefeedfacefeedface.svg'); assert.ok(saved[1].startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 408" preserveAspectRatio="none"><g fill="rgba(160,184,224,.13)"'));
  const keep = await hubMapLand(o, {}, async () => false, async () => 'x'); assert.equal(keep.html, o, 'not stored, nothing changes');
});

console.log(`\n${n} hub search tests passed`);
