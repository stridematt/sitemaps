// Dec 14 2026: the events hub never makes a visitor wait for a build because of its finder's address (?q=, ?k=, ?w=,
// ?f=), and visitors who arrive together while a page has no copy anywhere share one build.
// Workers Logs before: GET /christmas-events-for-kids?q=Spring, CPU 1.56 s, wall 24.8 s.
// Run: node test/hubwait.test.mjs
import assert from 'node:assert/strict';
import { sharedPage, sharedPageRequest, pageKeys } from '../src/index.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const SITE = 'https://www.rallytakesthetrain.com', HUB = '/christmas-events-for-kids';
const DAY = '2026-12-14', BUILD = 'testbuild';
const get = (u, h = {}) => new Request(SITE + u, { headers: h });

function memCache() {
  const m = new Map();
  return { m, match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } };
}
function memKv() {
  const m = new Map();
  return { m, getWithMetadata: async (k) => { const v = m.get(k); return v ? { value: v.value, metadata: v.metadata } : { value: null, metadata: null }; },
    put: async (k, value, o) => { m.set(k, { value, metadata: o && o.metadata }); } };
}
function ctxOf() { const jobs = []; return { jobs, waitUntil: (p) => jobs.push(Promise.resolve(p)), done: () => Promise.all(jobs) }; }
// a build that takes ms milliseconds, like the hub's (3 to 5 s live)
function slowBuilder(ms) {
  let calls = 0;
  const f = async () => { calls++; const c = calls; await new Promise((r) => setTimeout(r, ms)); return new Response('<html><head></head><body>hub</body></html>' + c, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } }); };
  return { f, get calls() { return calls; } };
}

await t('the hub with its finder state in the address uses the shared page, built without the query', async () => {
  for (const q of ['?q=Spring', '?q=Liding%C3%B6', '?q=train%20near%20me', '?k=santa', '?w=wk', '?f=1', '?q=lights&k=lights&w=2026-12-20&f=1', '?q=santa&utm_source=x&gclid=1']) {
    const fr = sharedPageRequest(get(HUB + q), HUB);
    assert.ok(fr, 'shared: ' + q);
    assert.equal(fr.path, HUB);
    assert.equal(new URL(fr.req.url).search, '', 'built with no query: ' + q);
    assert.equal(fr.wide, false, 'the hub keeps its KV copy');
  }
});

await t('any other query on the hub still builds fresh, and previews still skip it', async () => {
  for (const q of ['?x=123', '?q=Spring&x=1', '?format=json', '?q=a&preview=1']) assert.equal(sharedPageRequest(get(HUB + q), HUB), null, q);
  assert.equal(sharedPageRequest(get(HUB + '?q=Spring', { cookie: 'SQ_LANGUAGE_SESSION=fr' }), HUB), null, 'language cookie');
});

await t('the finder params are only dropped on the hub, not on other pages', async () => {
  const P = '/texas-events/houston/best-christmas-activities';
  assert.equal(sharedPageRequest(get(P + '?q=Spring'), P), null);
  assert.equal(sharedPageRequest(get('/christmas-train-rides?q=Spring'), '/christmas-train-rides'), null);
  assert.ok(sharedPageRequest(get(P), P));
});

await t('a ?q= visit gets the hub copy a plain visit made: same page, same key, no build, no wait', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf(), b = slowBuilder(300), now = Date.now(), o = { cache, now, day: DAY, build: BUILD };
  const first = await sharedPage(sharedPageRequest(get(HUB), HUB), b.f, ctx, { RTT_ASSETS: kv }, o); const body = await first.text(); await ctx.done();
  assert.equal(b.calls, 1);
  const t0 = Date.now();
  const r = await sharedPage(sharedPageRequest(get(HUB + '?q=Spring'), HUB), b.f, ctx, { RTT_ASSETS: kv }, { ...o, now: now + 60e3 });
  const ms = Date.now() - t0;
  assert.equal(r.headers.get('x-rtt-page'), 'hit');
  assert.equal(await r.text(), body, 'byte for byte the same page');
  assert.equal(b.calls, 1, 'no build');
  assert.ok(ms < 100, `served in ${ms} ms`);
  console.log(`     ?q=Spring after a plain visit: ${ms} ms (a build here takes 300 ms; live 2 to 6 s, 24.8 s in the logs)`);
});

await t('an older hub copy is served at once to a ?q= visit and rebuilt after the response', async () => {
  const cache = memCache(), kv = memKv(), ctx = ctxOf(), b = slowBuilder(300), now = Date.now(), o = { cache, now, day: DAY, build: BUILD };
  await sharedPage(sharedPageRequest(get(HUB), HUB), b.f, ctx, { RTT_ASSETS: kv }, o); await ctx.done();
  const ctx2 = ctxOf(), t0 = Date.now();
  const r = await sharedPage(sharedPageRequest(get(HUB + '?q=Spring'), HUB), b.f, ctx2, { RTT_ASSETS: kv }, { ...o, now: now + 6 * 60e3 });
  const ms = Date.now() - t0;
  assert.equal(r.headers.get('x-rtt-page'), 'stale');
  assert.ok(ms < 100, `served in ${ms} ms`);
  await ctx2.done(); assert.equal(b.calls, 2, 'rebuilt once after the response');
});

await t('visitors who arrive together with no copy anywhere share one build', async () => {
  const cache = memCache(), kv = memKv(), b = slowBuilder(200), now = Date.now(), o = { cache, now, day: DAY, build: BUILD };
  const reqs = ['', '?q=Spring', '?q=Spring', '?q=Spring'].map((q) => sharedPageRequest(get(HUB + q), HUB));
  const ctxs = reqs.map(() => ctxOf()), t0 = Date.now();
  const rs = await Promise.all(reqs.map((fr, i) => sharedPage(fr, b.f, ctxs[i], { RTT_ASSETS: kv }, o)));
  const ms = Date.now() - t0;
  assert.equal(b.calls, 1, 'one build for four visitors');
  const bodies = await Promise.all(rs.map((r) => r.text()));
  assert.ok(bodies.every((x) => x === bodies[0]), 'all get the same page');
  assert.deepEqual(rs.map((r) => r.headers.get('x-rtt-page')).sort(), ['miss', 'miss-shared', 'miss-shared', 'miss-shared']);
  assert.ok(ms < 400, `all four answered in ${ms} ms`);
  await Promise.all(ctxs.map((c) => c.done()));
  assert.ok(cache.m.has(pageKeys(HUB, DAY, BUILD).edge));
  // after it is built the next visitor gets the copy
  const r = await sharedPage(reqs[1], b.f, ctxOf(), { RTT_ASSETS: kv }, { ...o, now: now + 1e3 });
  assert.equal(r.headers.get('x-rtt-page'), 'hit'); assert.equal(b.calls, 1);
});

await t('a failed shared build is not handed to the others: each gets its own answer', async () => {
  const cache = memCache(), kv = memKv(), now = Date.now(), o = { cache, now, day: DAY, build: BUILD };
  let calls = 0; const f = async () => { calls++; await new Promise((r) => setTimeout(r, 50)); return new Response('busy', { status: 503, headers: { 'content-type': 'text/html' } }); };
  const fr = sharedPageRequest(get(HUB), HUB);
  const rs = await Promise.all([sharedPage(fr, f, ctxOf(), { RTT_ASSETS: kv }, o), sharedPage(fr, f, ctxOf(), { RTT_ASSETS: kv }, o)]);
  assert.deepEqual(rs.map((r) => r.status), [503, 503]);
  assert.equal(calls, 2);
  assert.equal(cache.m.size, 0, 'nothing saved');
});

console.log(`\n${n} hub wait tests passed`);
