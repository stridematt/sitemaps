// The Christmas Eve section is held out of Google only (EVE_HOLD): Bing and everyone else keep it. Run: node test/evehold.test.mjs
import assert from 'node:assert/strict';
import { isEveSection, dropEveFromSitemap, eveNoGoogle } from '../src/index.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };

t('church pages and every Christmas Eve services page are in the held section', () => {
  for (const p of ['/churches/trinity-church-wall-street-new-york-ny', '/churches/plymouth-church-brooklyn-ny/', '/christmas-eve-services-near-me', '/christmas-eve-services', '/christmas-eve-services/new-york-ny', '/christmas-eve-services-canada/toronto', '/messes-de-noel-france']) assert.equal(isEveSection(p), true, p);
});
t('events, trains, the hub and the home page are not', () => {
  for (const p of ['/', '/christmas-events-for-kids', '/christmas-events/some-event', '/christmas-train-rides', '/new-york-events/new-york-city/best-christmas-activities', '/churches', '/blog/churches/x']) assert.equal(isEveSection(p), false, p);
});
t('the sitemap loses only those urls', () => {
  const u = p => '<url><loc>https://www.rallytakesthetrain.com' + p + '</loc><lastmod>2026-12-04</lastmod></url>\n';
  const xml = '<urlset>\n' + u('/churches/a-new-york-ny') + u('/christmas-eve-services-near-me') + u('/christmas-events/keep-me') + u('/christmas-eve-services/new-york-ny') + '</urlset>';
  const out = dropEveFromSitemap(xml);
  assert.ok(out.includes('/christmas-events/keep-me'));
  assert.ok(!/churches|christmas-eve-services/.test(out));
  const held = []; dropEveFromSitemap(xml, held);
  assert.deepEqual(held, ['/churches/a-new-york-ny', '/christmas-eve-services-near-me', '/christmas-eve-services/new-york-ny']);   // what /sitemap-bing-events.xml lists
});
const page = '<!doctype html><html><head><title>x</title><meta name="robots" content="index, follow"></head><body>hi</body></html>';
const resp = (body, ct = 'text/html; charset=utf-8') => new Response(body, { status: 200, headers: { 'content-type': ct } });
await (async () => {
  const r = await eveNoGoogle(resp(page), '/churches/trinity-church-wall-street-new-york-ny'); const h = await r.text(); n++;
  assert.equal(r.headers.get('x-rtt-google'), 'held:eve');
  assert.equal(r.headers.get('x-robots-tag'), 'googlebot: noindex, follow');   // Google only: no bare noindex, so Bing and ChatGPT keep the page
  assert.match(h, /<meta name="googlebot" content="noindex, follow">/);
  assert.match(h, /<meta name="robots" content="index, follow">/);
  assert.doesNotMatch(h, /<meta name="robots"[^>]*noindex/);
  console.log('ok   church page: googlebot noindex only, robots meta untouched');
  const e = await eveNoGoogle(resp(page), '/christmas-eve-services-near-me'); assert.equal(e.headers.get('x-robots-tag'), 'googlebot: noindex, follow'); n++;
  const o = await eveNoGoogle(resp(page), '/christmas-events/some-event'); assert.equal(o.headers.get('x-robots-tag'), null); assert.equal(await o.text(), page); n++;
  console.log('ok   services hub held; event pages untouched');
})();
console.log('\n' + n + ' passed');
