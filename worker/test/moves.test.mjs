// City pages moved to the per-state collections: 410 for the old page, links pointed at the new one. Run: node test/moves.test.mjs
import { rewriteMoves, loadMoves, movedPage, moveXml } from '../src/index.js';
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
await t('the old page answers 410 with a link to the hub and none to the new page', async () => {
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
console.log(n, 'passed');
