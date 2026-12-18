// The shared finished page, served stale-while-revalidate (sharedPage), the flagship prefetch rules and the page-file
// edge cache. Run: node test/pageswr.test.mjs
import assert from 'node:assert/strict';
import { sharedPage, pageKeys, sharedPageRequest, flagshipPrefetch, sitePrefetch, slimStyles, edgeAsset, EXT_PAGES } from '../src/index.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const FRESH = 5 * 60e3, MAX = 2 * 3600e3;
const P = '/texas-events/houston/best-christmas-activities';
const fr = { path: P, req: new Request('https://www.rallytakesthetrain.com' + P) };
const DAY = '2026-12-03', BUILD = 'testbuild';

function memCache() {
  const m = new Map();
  return { m, match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } };
}
function memKv() {
  const m = new Map(); let writes = 0;
  return { m, get writes() { return writes; },
    getWithMetadata: async (k) => { const v = m.get(k); return v ? { value: v.value, metadata: v.metadata } : { value: null, metadata: null }; },
    put: async (k, value, o) => { writes++; m.set(k, { value, metadata: o && o.metadata }); } };
}
function ctxOf() { const jobs = []; return { jobs, waitUntil: (p) => jobs.push(Promise.resolve(p)), done: () => Promise.all(jobs) }; }
function builder(html = '<html><head></head><body></body></html>page') {
  let calls = 0;
  const f = async () => { calls++; return new Response(html + calls, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'set-cookie': 'crumb=x', 'x-rtt-counts': 'healed' } }); };
  return { f, get calls() { return calls; } };
}
const opt = (cache, now) => ({ cache, now, day: DAY, build: BUILD });

await t('first visit builds the page, saves it in both layers, and keeps no cookie', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf(), b = builder(), now = Date.now();
  const r = await sharedPage(fr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now));
  assert.equal(r.headers.get('x-rtt-page'), 'miss');
  assert.equal(r.headers.get('set-cookie'), null);
  assert.equal(r.headers.get('cache-control'), 'no-cache');
  assert.equal(r.headers.get('x-rtt-counts'), 'healed');
  assert.ok((await r.text()).endsWith('page1'));
  await ctx.done();
  const K = pageKeys(P, DAY, BUILD);
  assert.ok(cache.m.has(K.edge), 'edge copy saved');
  assert.ok(kv.m.has(K.kv), 'shared copy saved');
  assert.equal(kv.m.get(K.kv).metadata.built > 0, true);
  assert.equal(cache.m.get(K.edge).headers.get('set-cookie'), null);
});

await t('a fresh copy in this data center is served with no build and no KV read', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf(), b = builder(), now = Date.now();
  await sharedPage(fr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now)); await ctx.done();
  let kvReads = 0; const kv2 = { ...kv, getWithMetadata: async (...a) => { kvReads++; return kv.getWithMetadata(...a); }, put: kv.put };
  const r = await sharedPage(fr, b.f, ctx, { RTT_ASSETS: kv2 }, opt(cache, now + 60e3));
  assert.equal(r.headers.get('x-rtt-page'), 'hit');
  assert.equal(b.calls, 1); assert.equal(kvReads, 0);
  assert.ok((await r.text()).endsWith('page1'));
});

await t('an older copy is served at once and rebuilt after the response (once, however many visitors)', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf(), b = builder(), now = Date.now();
  await sharedPage(fr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now)); await ctx.done();
  const later = now + FRESH + 1e3, ctx2 = ctxOf();
  // the shared copy is as old as this data center's, so there is nothing fresher to take: serve stale, rebuild
  const r1 = await sharedPage(fr, b.f, ctx2, { RTT_ASSETS: kv }, opt(cache, later));
  const r2 = await sharedPage(fr, b.f, ctx2, { RTT_ASSETS: kv }, opt(cache, later));
  assert.equal(r1.headers.get('x-rtt-page'), 'stale');
  assert.ok((await r1.text()).endsWith('page1'), 'the reader never waits for the rebuild');
  await r2.text();
  await ctx2.done();
  assert.equal(b.calls, 2, 'one rebuild for two readers');
  const r3 = await sharedPage(fr, b.f, ctxOf(), { RTT_ASSETS: kv }, opt(cache, Date.now() + 1e3));
  assert.equal(r3.headers.get('x-rtt-page'), 'hit');
  assert.ok((await r3.text()).endsWith('page2'), 'the next reader gets the rebuilt page');
});

await t('a data center with no copy takes the shared copy instead of building', async () => {
  const kv = memKv(), b = builder(), now = Date.now();
  const ctxA = ctxOf(); await sharedPage(fr, b.f, ctxA, { RTT_ASSETS: kv }, opt(memCache(), now)); await ctxA.done();
  const other = memCache(), ctxB = ctxOf();
  const r = await sharedPage(fr, b.f, ctxB, { RTT_ASSETS: kv }, opt(other, now + 30e3));
  assert.equal(r.headers.get('x-rtt-page'), 'shared');
  assert.equal(r.headers.get('content-type'), 'text/html; charset=utf-8');
  assert.equal(r.headers.get('x-rtt-counts'), 'healed');
  assert.ok((await r.text()).endsWith('page1'));
  await ctxB.done();
  assert.equal(b.calls, 1, 'no second build');
  assert.ok(other.m.has(pageKeys(P, DAY, BUILD).edge), 'saved in the second data center');
});

await t('a fresher shared copy wins over an old copy in this data center', async () => {
  const kv = memKv(), b = builder(), now = Date.now(), here = memCache();
  const c1 = ctxOf(); await sharedPage(fr, b.f, c1, { RTT_ASSETS: kv }, opt(here, now)); await c1.done();   // here: page1
  // this data center's copy is 20 minutes old; another data center has since rebuilt the page into KV (page2)
  const K = pageKeys(P, DAY, BUILD), old = here.m.get(K.edge); old.headers.set('x-rtt-built', String(now - 20 * 60e3));
  kv.m.set(K.kv, { value: JSON.stringify({ 'content-type': 'text/html; charset=utf-8' }) + '\npage2', metadata: { built: now - 60e3 } });
  const c2 = ctxOf();
  const r = await sharedPage(fr, b.f, c2, { RTT_ASSETS: kv }, opt(here, now));
  assert.equal(r.headers.get('x-rtt-page'), 'shared');
  assert.equal(await r.text(), 'page2');
  await c2.done(); assert.equal(b.calls, 1, 'no build: the shared copy is fresh');
  assert.equal(await (await here.match(K.edge)).text(), 'page2', 'and it replaced the old copy here');
});

await t('copies older than the limit are never served: the reader waits for a fresh build', async () => {
  const kv = memKv(), b = builder(), now = Date.now(), here = memCache();
  const c1 = ctxOf(); await sharedPage(fr, b.f, c1, { RTT_ASSETS: kv }, opt(here, now)); await c1.done();
  const r = await sharedPage(fr, b.f, ctxOf(), { RTT_ASSETS: kv }, opt(here, Date.now() + MAX + 60e3));
  assert.equal(r.headers.get('x-rtt-page'), 'miss');
  assert.ok((await r.text()).endsWith('page2'));
});

await t('a new day or a new deploy never serves the old page', async () => {
  const a = pageKeys(P, '2026-12-03', 'b1');
  assert.notEqual(a.edge, pageKeys(P, '2026-12-04', 'b1').edge); assert.notEqual(a.kv, pageKeys(P, '2026-12-04', 'b1').kv);
  assert.notEqual(a.edge, pageKeys(P, '2026-12-03', 'b2').edge); assert.notEqual(a.kv, pageKeys(P, '2026-12-03', 'b2').kv);
});

await t('a copy built before AdSense came out is never served as the last page (Dec 18 2026)', async () => {
  const cache = memCache(), ctx = ctxOf(), b = builder(), now = Date.now();
  const r1 = await sharedPage(fr, b.f, ctx, {}, { cache, now, day: DAY, build: 'old', since: 0 }); await r1.text(); await ctx.done();
  const c2 = ctxOf(), r2 = await sharedPage(fr, b.f, c2, {}, { cache, now: now + 60e3, day: DAY, build: 'new', since: now + 1 });
  assert.equal(r2.headers.get('x-rtt-page'), 'miss'); assert.ok((await r2.text()).endsWith('page2')); await c2.done();
});

await t('after a deploy the last page built today is served once while the new one is built (Dec 13 2026)', async () => {
  const cache = memCache(), ctx = ctxOf(), b = builder(), now = Date.now();
  const r1 = await sharedPage(fr, b.f, ctx, {}, { cache, now, day: DAY, build: 'old' }); await r1.text(); await ctx.done();
  const ctx2 = ctxOf();
  // Dec 18 2026: a copy from before AdSense came out is never the "last page" (since; src/adsense-off.js)
  const r2 = await sharedPage(fr, b.f, ctx2, {}, { cache, now: now + 60e3, day: DAY, build: 'new', since: 0 });
  assert.equal(r2.headers.get('x-rtt-page'), 'stale-deploy');
  assert.ok((await r2.text()).endsWith('page1'), 'no visitor waits for the build');
  await ctx2.done(); assert.equal(b.calls, 2, 'rebuilt for the new deploy after the response');
  const r3 = await sharedPage(fr, b.f, ctxOf(), {}, { cache, now: Date.now() + 1e3, day: DAY, build: 'new' });
  assert.equal(r3.headers.get('x-rtt-page'), 'hit'); assert.ok((await r3.text()).endsWith('page2'));
  const r4 = await sharedPage(fr, b.f, ctxOf(), {}, { cache, now: now + 60e3, day: '2026-12-04', build: 'new' });
  assert.equal(r4.headers.get('x-rtt-page'), 'miss', 'a new day still never gets yesterday\'s page'); await r4.text();
});

await t('event and city pages (Dec 13 2026): a cold build is shared in KV, refreshes never write KV, another data center takes it', async () => {
  const kv = memKv(), b = builder(), now = Date.now(), EP = '/christmas-events/winterfest-elkhart-in';
  const efr = sharedPageRequest(new Request('https://www.rallytakesthetrain.com' + EP), EP);
  assert.equal(efr.wide, true); assert.equal(efr.kvCold, true);
  assert.equal(sharedPageRequest(new Request('https://www.rallytakesthetrain.com/our-story'), '/our-story').kvCold, false);
  const here = memCache(), c1 = ctxOf();
  const r1 = await sharedPage(efr, b.f, c1, { RTT_ASSETS: kv }, opt(here, now)); assert.equal(r1.headers.get('x-rtt-page'), 'miss');
  assert.match(r1.headers.get('x-rtt-build-ms'), /^\d+$/); await r1.text(); await c1.done();
  assert.equal(kv.writes, 1, 'the cold build is shared');
  const c2 = ctxOf(); const r2 = await sharedPage(efr, b.f, c2, { RTT_ASSETS: kv }, opt(here, now + FRESH + 60e3));
  assert.equal(r2.headers.get('x-rtt-page'), 'stale'); await r2.text(); await c2.done();
  assert.equal(b.calls, 2); assert.equal(kv.writes, 1, 'the refresh did not write KV');
  const other = memCache(), c3 = ctxOf(); const r3 = await sharedPage(efr, b.f, c3, { RTT_ASSETS: kv }, opt(other, now + 60e3));
  assert.equal(r3.headers.get('x-rtt-page'), 'shared'); assert.ok((await r3.text()).endsWith('page1')); await c3.done();
  assert.equal(b.calls, 2, 'no build in the second data center');
});

await t('the padded header layout data loses its indentation and nothing else (slimStyles)', async () => {
  const pad = ' '.repeat(1750), v = `{\n${pad}&quot;layout&quot;: &quot;navRight&quot;,\n${pad}&quot;action&quot;: {\n${pad}  &quot;href&quot;: &quot;/subscribe-1&quot;\n${pad}}\n}`;
  const h = `<header data-current-styles="${v}" class="x">a\n   b</header><div data-current-styles="{&quot;a&quot;:1}"></div>`;
  const o = slimStyles(h);
  assert.ok(o.length < h.length / 10);
  const m = o.match(/data-current-styles="([^"]*)"/);
  assert.deepEqual(JSON.parse(m[1].replace(/&quot;/g, '"')), { layout: 'navRight', action: { href: '/subscribe-1' } });
  assert.ok(o.includes('class="x">a\n   b</header>'), 'text outside the attribute is untouched');
  assert.ok(o.includes('data-current-styles="{&quot;a&quot;:1}"'));
  assert.equal(slimStyles(o), o); assert.equal(slimStyles('<p>x</p>'), '<p>x</p>');
});

await t('errors and non-HTML answers go back unchanged and are never saved', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf();
  const r = await sharedPage(fr, async () => new Response('down', { status: 503, headers: { 'content-type': 'text/html' } }), ctx, { RTT_ASSETS: kv }, opt(cache, Date.now()));
  assert.equal(r.status, 503); await ctx.done();
  assert.equal(cache.m.size, 0); assert.equal(kv.m.size, 0);
});

await t('works without KV (this data center only)', async () => {
  const cache = memCache(), ctx = ctxOf(), b = builder(), now = Date.now();
  const r = await sharedPage(fr, b.f, ctx, {}, opt(cache, now)); await r.text(); await ctx.done();
  const r2 = await sharedPage(fr, b.f, ctx, {}, opt(cache, now + 1e3));
  assert.equal(r2.headers.get('x-rtt-page'), 'hit');
});

await t('the hub is shared like the flagship guides; every other page is shared without a KV copy', async () => {
  const U = 'https://www.rallytakesthetrain.com';
  assert.ok(sharedPageRequest(new Request(U + '/christmas-events-for-kids', { headers: { cookie: 'SiteUserInfo=1' } }), '/christmas-events-for-kids'));
  assert.equal(sharedPageRequest(new Request(U + '/christmas-events/brooklyn-ny'), '/christmas-events/brooklyn-ny').wide, true);
  assert.equal(sharedPageRequest(new Request(U + '/christmas-events-for-kids', { headers: { cookie: 'SQ_LANGUAGE_SESSION=fr' } }), '/christmas-events-for-kids'), null);
});

await t('a wide page (Dec 13 2026) is shared from this data center only: no KV read, no KV write', async () => {
  const cache = memCache(), ctx = ctxOf(), b = builder(), now = Date.now();
  let reads = 0, writes = 0; const kv = { getWithMetadata: async () => { reads++; return { value: null, metadata: null }; }, put: async () => { writes++; } };
  const wfr = { path: '/our-story', wide: true, req: new Request('https://www.rallytakesthetrain.com/our-story') };
  const r1 = await sharedPage(wfr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now)); assert.equal(r1.headers.get('x-rtt-page'), 'miss'); await r1.text(); await ctx.done();
  const r2 = await sharedPage(wfr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now + 60e3)); assert.equal(r2.headers.get('x-rtt-page'), 'hit'); await r2.text();
  const r3 = await sharedPage(wfr, b.f, ctx, { RTT_ASSETS: kv }, opt(cache, now + FRESH + 60e3)); assert.equal(r3.headers.get('x-rtt-page'), 'stale'); await r3.text(); await ctx.done();
  assert.equal(reads, 0); assert.equal(writes, 0); assert.equal(b.calls, 2);
});

await t('site-wide prefetch rules: added once, prefetch only, same-site pages only', async () => {
  const h = '<html><head><title>x</title></head><body></body></html>';
  const o = sitePrefetch(h);
  assert.equal(sitePrefetch(o), o, 'added once');
  const m = o.match(/<script type="speculationrules" id="rtt-prefetch-all">([\s\S]*?)<\/script>/);
  assert.ok(m && o.indexOf(m[0]) < o.indexOf('</head>'));
  const J = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(J), ['prefetch'], 'no prerender');
  assert.equal(J.prefetch[0].eagerness, 'moderate');
  const conds = J.prefetch[0].where.and, pats = conds.filter((c) => c.not && c.not.href_matches).map((c) => c.not.href_matches);
  const re = (pat) => new RegExp('^' + pat.split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
  const blocked = (p) => pats.some((x) => re(x).test(p));
  for (const p of ['/', '/our-story', '/christmas-events/denver-co', '/christmas-train-rides/california']) assert.ok(!blocked(p), p);
  for (const p of ['/cart', '/checkout', '/__rtt/book/amazon', '/rtt/s/a.js', '/s/x.pdf', '/christmas-train-rides/go/x', '/sitemap.xml']) assert.ok(blocked(p), p);
  assert.match(conds.at(-1).not.selector_matches, /href\*='\?'/);
});

await t('prefetch rules: added once, prefetch only, and they match every flagship guide', async () => {
  const h = '<html><head><title>x</title></head><body></body></html>';
  const o = flagshipPrefetch(h);
  assert.equal(flagshipPrefetch(o), o, 'added once');
  const m = o.match(/<script type="speculationrules" id="rtt-prefetch">([\s\S]*?)<\/script>/);
  assert.ok(m && o.indexOf(m[0]) < o.indexOf('</head>'));
  const J = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(J), ['prefetch'], 'no prerender');
  assert.equal(J.prefetch[0].eagerness, 'moderate');
  const res = J.prefetch.map((r) => { assert.equal(r.eagerness, 'moderate'); const pat = r.where.and[0].href_matches;
    return new RegExp('^' + pat.split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$'); });
  const re = { test: (p) => res.some((r) => r.test(p)) };
  for (const p of EXT_PAGES) assert.ok(re.test(p), p);
  assert.ok(!re.test('/christmas-events/brooklyn-ny'));
  assert.ok(!re.test('/christmas-events-for-kids'));
});

await t('page files: the first request reads KV, the next one comes from this data center', async () => {
  const cache = memCache(), ctx = ctxOf();
  let reads = 0; const kv = { get: async (k) => { reads++; return k === 'aaaaaaaaaaaaaaaaaaaaaaaa.css' ? 'a{color:red}' : null; } };
  const du = new URL('https://www.rallytakesthetrain.com/rtt/s/aaaaaaaaaaaaaaaaaaaaaaaa.css');
  const r1 = await edgeAsset(du, 'GET', { RTT_ASSETS: kv }, ctx, cache); assert.equal(await r1.text(), 'a{color:red}'); await ctx.done();
  const r2 = await edgeAsset(du, 'GET', { RTT_ASSETS: kv }, ctx, cache);
  assert.equal(await r2.text(), 'a{color:red}'); assert.equal(r2.headers.get('x-rtt-asset'), 'hit'); assert.equal(reads, 1);
  assert.match(r2.headers.get('cache-control'), /immutable/);
  const h = await edgeAsset(du, 'HEAD', { RTT_ASSETS: kv }, ctx, cache); assert.equal(await h.text(), '');
  const miss = await edgeAsset(new URL('https://www.rallytakesthetrain.com/rtt/s/bbbbbbbbbbbbbbbbbbbbbbbb.css'), 'GET', { RTT_ASSETS: kv }, ctx, cache);
  assert.equal(miss.status, 404); await ctx.done(); assert.equal(cache.m.size, 1, 'a missing file is not saved');
});

console.log(n, 'passed');
