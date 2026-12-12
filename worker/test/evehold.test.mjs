// The whole Christmas Eve directory (church pages and services pages, every country) and every guide's weekend page are
// held out of Google only (EVE_HOLD, weekendNoGoogle): Bing and everyone else keep them. Run: node test/evehold.test.mjs
import assert from 'node:assert/strict';
import { isEveSection, dropEveFromSitemap, eveNoGoogle, weekendNoGoogle, isGuideWeekend, isThinArchive } from '../src/index.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };

t('church pages in every country folder are held, NYC included', () => {
  for (const p of ['/churches/open-table-church-chico-ca', '/churches/trinity-church-in-the-city-of-boston-ma/',
    '/churches/trinity-church-wall-street-new-york-ny', '/kirchen-in-deutschland/st-marien-berlin', '/eglises-france/notre-dame-lyon',
    '/kyrkor-sverige/x', '/churches-uk/st-pauls-london', '/kirker-norge/x', '/kyokai-nihon/x', '/biserici-romania/x', '/churches'])
    assert.equal(isEveSection(p), true, p);
});
t('Christmas Eve services hubs, country and city pages are held, "-1" duplicates too', () => {
  for (const p of ['/christmas-eve-services-near-me', '/christmas-eve-services', '/christmas-eve-services/new-york-ny',
    '/christmas-eve-services-canada/toronto', '/messes-de-noel-france', '/messes-de-noel-france-1', '/messes-de-noel-quebec-canada/quebec-catholic',
    '/christmas-eve-reihai-japan/tokyo-to-catholic', '/gottesdienste-heiligabend-deutschland-1', '/slujbe-de-craciun-romania/bucuresti',
    '/missa-do-galo-brasil/sao-paulo', '/add-christmas-eve-service', '/kirchen-in-deutschland/category/Kirchen+in+Deutschland',
    '/christmas-eve-services-australia/category/Christmas+Eve+Services'])
    assert.equal(isEveSection(p), true, p);
});
t('events, guides, trains, the tracker and the home page are not', () => {
  for (const p of ['/', '/christmas-events-for-kids', '/christmas-events/some-event', '/christmas-train-rides',
    '/new-york-events/new-york-city/best-christmas-activities', '/christmas-eve-tracker', '/blog/churches/x',
    '/how-we-verify-christmas-events', '/museums/x', '/merry-christmas/x'])
    assert.equal(isEveSection(p), false, p);
});
t('guide weekend pages are held; the guides are not', () => {
  for (const p of ['/idaho-events/boise/best-christmas-activities/this-weekend', '/florida-events/best-christmas-activities/this-weekend',
    '/new-york-events/new-york-city/best-christmas-activities/this-weekend/'])
    assert.equal(isGuideWeekend(p), true, p);
  for (const p of ['/idaho-events/boise/best-christmas-activities', '/florida-events/best-christmas-activities', '/christmas-events/boise-id/this-weekend'])
    assert.equal(isGuideWeekend(p), false, p);
});
t('Google\'s sitemap loses the directory, the guide weekend pages and all of /christmas-events/, nothing else', () => {
  const u = p => '<url><loc>https://www.rallytakesthetrain.com' + p + '</loc><lastmod>2026-12-04</lastmod></url>\n';
  const xml = '<urlset>\n' + u('/churches/a-new-york-ny') + u('/christmas-eve-services-near-me') + u('/christmas-events/keep-me')
    + u('/kirchen-in-deutschland/b') + u('/idaho-events/boise/best-christmas-activities') + u('/idaho-events/boise/best-christmas-activities/this-weekend') + '</urlset>';
  const out = dropEveFromSitemap(xml);
  assert.ok(!out.includes('/christmas-events/'));   // Dec 11: nothing in /christmas-events/ is listed for Google
  assert.ok(out.includes('/idaho-events/boise/best-christmas-activities<'));
  assert.ok(!/\/churches\/|christmas-eve-services|kirchen-in-deutschland|this-weekend/.test(out));
  const held = []; dropEveFromSitemap(xml, held);
  assert.deepEqual(held, ['/churches/a-new-york-ny', '/christmas-eve-services-near-me', '/christmas-events/keep-me', '/kirchen-in-deutschland/b',
    '/idaho-events/boise/best-christmas-activities/this-weekend']);   // what /sitemap-bing-events.xml lists
});
t('tag and category archives, empty -1 state collections, placeholder posts and Merry Christmas language pages are held; the hub is not', () => {
  for (const p of ['/blog/tag/alabama', '/blog/tag/loneliness+after+both+parents+die', '/gift-guides/tag/Corgi', '/blog/category/Gift+Ideas',
    '/christmas-history/tag/Christmas+history', '/vermont-events-1', '/new-hampshire-events-1/', '/merry-christmas/blog-post-title-three-y3peb-4lwnz-5pkhf-mr5ya-ncrr8-4scbd'])
    assert.equal(isThinArchive(p), true, p);
  for (const p of ['/merry-christmas/portuguese', '/merry-christmas/czech/', '/merry-christmas'])
    assert.equal(isThinArchive(p), true, 'Merry Christmas language page held: ' + p);
  for (const p of ['/blog/can-i-bring-my-golden-retriever-on-the-train', '/blog/can-i-bring-my-yorkie-on-the-train/'])
    assert.equal(isThinArchive(p), true, 'breed page held: ' + p);
  for (const p of ['/trains-de-noel-france', '/weihnachtszuege-deutschland', '/weihnachtszuege-oesterreich', '/weihnachtszuege-schweiz',
    '/treni-di-natale-italia', '/trains-de-noel/cevennes-thoiras', '/weihnachtszuege/selfkantbahn-gillrath', '/adventzuege/nostalgiebahn-ferlach',
    '/weihnachtszuege-ch/dvzo-bauma', '/treni-di-natale/renon-trenatale', '/santa-trains/nnr-sheringham', '/santa-trains'])
    assert.equal(isThinArchive(p), true, 'Europe or UK train page held: ' + p);
  for (const p of ['/christmas-trains-europe', '/santa-trains-uk', '/christmas-train-rides', '/christmas-train-rides/georgia/holiday-express-blue-ridge',
    '/blog/christmas-train-rides-by-state'])
    assert.equal(isThinArchive(p), false, 'hub or US page stays: ' + p);
  for (const p of ['/dogs-on-trains', '/blog/dogs-on-caltrain', '/blog/dogs-on-amtrak', '/blog/amtrak-pet-fee', '/blog/service-dogs-on-trains', '/blog/big-dogs-on-amtrak'])
    assert.equal(isThinArchive(p), false, 'dogs page stays: ' + p);
  for (const p of ['/blog', '/blog/dog-friendly-train-rides', '/vermont-events', '/vermont-events/best-christmas-activities',
    '/merry-christmas-in-different-languages', '/museums/boise-depot-idaho', '/gift-guides', '/blog/tags-for-kids', '/shop/p/rally-the-corgi-baby-bodysuit'])
    assert.equal(isThinArchive(p), false, p);
});
const page = '<!doctype html><html><head><title>x</title><meta name="robots" content="index, follow"></head><body>hi</body></html>';
const resp = (body, ct = 'text/html; charset=utf-8') => new Response(body, { status: 200, headers: { 'content-type': ct } });
const googleOnly = async (r, label) => {
  const h = await r.text(); n++;
  assert.equal(r.headers.get('x-robots-tag'), 'googlebot: noindex, follow', label);   // Google only: no bare noindex, so Bing and ChatGPT keep the page
  assert.match(h, /<meta name="googlebot" content="noindex, follow">/, label);
  assert.match(h, /<meta name="robots" content="index, follow">/, label);
  assert.doesNotMatch(h, /<meta name="robots"[^>]*noindex/, label);
  console.log('ok   ' + label + ': googlebot noindex only, robots meta untouched');
};
await (async () => {
  const c = await eveNoGoogle(resp(page), '/churches/trinity-church-in-the-city-of-boston-ma');
  assert.equal(c.headers.get('x-rtt-google'), 'held:eve');
  await googleOnly(c, 'church page');
  await googleOnly(await eveNoGoogle(resp(page), '/christmas-eve-services/new-york-ny'), 'services city page');
  await googleOnly(await eveNoGoogle(resp(page), '/kirchen-in-deutschland/st-marien-berlin'), 'German church page');
  await googleOnly(await weekendNoGoogle(resp(page), '/idaho-events/boise/best-christmas-activities/this-weekend'), 'guide weekend page');
  const tg = await eveNoGoogle(resp(page), '/blog/tag/alabama'); assert.equal(tg.headers.get('x-rtt-google'), 'held:thin'); await googleOnly(tg, 'blog tag archive');
  const o = await eveNoGoogle(resp(page), '/christmas-events/some-event'); assert.equal(o.headers.get('x-robots-tag'), null); assert.equal(await o.text(), page); n++;
  const g = await weekendNoGoogle(resp(page), '/idaho-events/boise/best-christmas-activities'); assert.equal(g.headers.get('x-robots-tag'), null); assert.equal(await g.text(), page); n++;
  console.log('ok   event pages and guides untouched');
})();
console.log('\n' + n + ' passed');
