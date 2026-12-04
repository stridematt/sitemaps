// City pages moved to the per-state collections: 301 from the old page (410 when nothing replaced it), links pointed at the new one. Run: node test/moves.test.mjs
import W, { rewriteMoves, loadMoves, movedPage, moveXml, mdAgenda } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const OLD = '/christmas-events/new-york-ny', NEW = '/new-york-events/new-york-city/best-christmas-activities';
const env = { EVENTS_DB: { prepare: (sql) => ({ all: async () => ({ results: /SELECT path FROM/.test(sql) ? [{ path: OLD }] : [{ old: OLD, new: NEW }] }) }) } };
const mv = await loadMoves(env);

await t('the database says which city page moved where', async () => {
  assert.ok(mv.gone.has(OLD));
  assert.equal(mv.to.get(OLD), NEW);
  assert.equal(mv.from.get(NEW), OLD);
});
await t('links to the moved page point at the new one; other pages and event slugs are left alone', async () => {
  const h = `<a href="${OLD}">NYC</a><a href="${OLD}#free">free</a><a href="https://www.rallytakesthetrain.com${OLD}?x=1">x</a>`
    + `<a href="/christmas-events/new-york-ny-santa">ev</a><a href="/christmas-events/brooklyn-ny">bk</a>`
    + `<script type="application/ld+json">{"item":"https://www.rallytakesthetrain.com${OLD}"}</script>`;
  const o = rewriteMoves(h);
  assert.equal((o.match(new RegExp(NEW.replace(/\//g, '\\/'), 'g')) || []).length, 4);
  assert.ok(o.includes('/christmas-events/new-york-ny-santa"'));
  assert.ok(o.includes('/christmas-events/brooklyn-ny"'));
  assert.ok(!o.includes(OLD + '"') && !o.includes(OLD + '#'));
});
await t('the old page answers 301 to the new page, keeping the query', async () => {
  const r = await W.fetch(new Request('https://www.rallytakesthetrain.com' + OLD + '/?utm_source=x'), env, { waitUntil() {} });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('location'), 'https://www.rallytakesthetrain.com' + NEW + '?utm_source=x');
});
await t('a gone page with no replacement answers 410 with a link to the hub', async () => {
  const r = movedPage('GET'); const h = await r.text();
  assert.equal(r.status, 410);
  assert.ok(h.includes('href="/christmas-events-for-kids"'));
  assert.ok(!h.includes(NEW) && !h.includes('new-york'));
  assert.match(h, /noindex/);
});
await t('sitemaps list the moved page once, at its new address', async () => {
  const x = `<urlset><url><loc>https://www.rallytakesthetrain.com${OLD}</loc></url><url><loc>https://www.rallytakesthetrain.com${NEW}</loc></url><url><loc>https://www.rallytakesthetrain.com/christmas-events/boston-ma</loc></url></urlset>`;
  const r = await moveXml(new Response(x, { headers: { 'content-type': 'application/xml' } }));
  const o = await r.text();
  assert.equal((o.match(/<url>/g) || []).length, 2);
  assert.ok(!o.includes(OLD + '<'));
  assert.ok(o.includes('boston-ma'));
});

// Dec 2 2026: only cities move. The moved city's today page stays at the old address, and links to it say so.
const card = '<section class="rtt-pe-ride" id="ev-a" data-cal="{&quot;n&quot;:&quot;Santa A&quot;,&quot;d&quot;:[[&quot;2026-12-05&quot;,&quot;10:00&quot;,&quot;12:00&quot;]]}" data-xf-ty="santa" data-xf-fl=" free "><h3>Santa A</h3></section>';
const cityPage = `<html><head><title>NYC Christmas Events</title><link rel="canonical" href="https://www.rallytakesthetrain.com${NEW}"></head><body><h1 class="entry-title">Christmas Events for Kids in New York City (2026)</h1><script type="application/ld+json">{"startDate":"2026-12-05T10:00:00-05:00"}</script>${card}</body></html>`;
await t('the city page links its today page at the old address', async () => {
  const ag = mdAgenda(cityPage, '2026-12-02', 14 * 60, {}) || '';
  assert.ok(ag.includes(`href="${OLD}/this-weekend"`) && !ag.includes(`${NEW}/this-weekend`));
});
console.log(n, 'passed');
