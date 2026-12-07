// City guides built from the database (src/guide-page.js, renderGuidePage in src/city-guide-edge.js), the tidy step for every
// NYC-connected guide, and the church page for a church that has not posted its times yet.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const ce = (f) => new URL('../../tools/ce/' + f, import.meta.url);
let DatabaseSync = null; try { ({ DatabaseSync } = await import('node:sqlite')); } catch (e) { }
if (!DatabaseSync || !existsSync(ce('out/new-york-ny.sql')) || !existsSync(ce('out/brooklyn-ny.sql')) || !existsSync(ce('out/profiles.sql'))) { console.log('skip guide page tests (node:sqlite or tools/ce/out not here)'); process.exit(0); }
const { renderGuidePage, renderStatePage, cityGuideLayer, tidyGuidePost, NYC_GUIDE } = await import('../src/city-guide-edge.js');
const { applyChurchPage, renderChurchPage } = await import('../src/church-edge.js');
const { GUIDE_TRADITIONS } = await import('../src/guide-page.js');
const db = new DatabaseSync(':memory:');
for (const f of ['schema.sql', 'out/new-york-ny.sql', 'out/brooklyn-ny.sql', 'out/bronx-ny.sql']) if (existsSync(ce(f))) db.exec(readFileSync(ce(f), 'utf8'));
db.exec('PRAGMA foreign_keys = OFF'); for (const f of ['out/videos.sql', 'out/profiles.sql']) db.exec(readFileSync(ce(f), 'utf8'));
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => db.prepare(sql).get(...args) || null, all: async () => ({ results: db.prepare(sql).all(...args) }), _run: () => ({ results: db.prepare(sql).all(...args) }) });
const env = { EVENTS_DB: { prepare: (s) => stmt(s), batch: async (l) => l.map((s) => s._run()) } };
const city = (id) => db.prepare('SELECT * FROM ce_cities WHERE city_id = ?').get(id);
const prof = (id) => JSON.parse(db.prepare('SELECT json FROM ce_profiles WHERE profile_id = ?').get('city:' + id).json);
const graph = (r) => JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/s.exec(r.block)[1])['@graph'];
let n = 0; const ok = (m) => { n++; console.log('ok  ', m); };
const SQSP = '<html><head><title>old</title><meta name="description" content="old"><link rel="canonical" href="x"></head><body><article data-content-width="narrow"><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large p-name">Old</h1></div><div class="blog-item-meta-wrapper">Written by Kelsey</div></div><div class="blog-item-content e-content"><p>old guide</p></div>\n<section class="blog-item-comments"></section></article><section id="itemPagination" class="item-pagination"><a href="/x">Next</a></section><script type="application/ld+json">{"@type":"Article","author":{"name":"K"}}</script></body></html>';

{
  const r = await renderGuidePage(env, city('new-york-ny'), null, prof('new-york-ny'));
  assert.ok(r.head.title.length <= 60 && /Christmas Eve Services & Mass Times NYC 2026/.test(r.head.title), r.head.title);
  assert.ok(r.head.description.length <= 155, r.head.description);
  assert.equal(r.h1, 'Christmas Eve Services in New York City (2026)');
  const g = graph(r), ev = g.filter((x) => x['@type'] === 'Event');
  assert.equal(ev.length, db.prepare("SELECT count(*) n FROM ce_services s JOIN ce_churches c USING(church_id) WHERE c.city_id IN ('new-york-ny','brooklyn-ny','bronx-ny') AND c.status='live' AND s.verified=1 AND s.season=2026 AND s.service_date IN ('2026-12-24','2026-12-25')").get().n);
  assert.ok(ev.every((e) => /-05:00$/.test(e.startDate) && e.location && e.location.address && e.image && e.organizer && e['@id'].startsWith('https://www.rallytakesthetrain.com/christmas-eve-services/new-york-ny#svc-')), 'same Event ids as the church pages');
  for (const t of ['CollectionPage', 'BreadcrumbList', 'ItemList', 'FAQPage']) assert.ok(g.some((x) => x['@type'] === t), t);
  assert.ok(!/saint-augustine-saint-francis-xavier-roman-catholic|Expatriate Church/.test(r.block), 'hidden duplicates are not listed');
  assert.match(r.block, /data-filter="family"/); assert.match(r.block, /id="cg-n"/, 'churches that have not posted are listed');
  assert.ok(!/[–—!]|magical/i.test(r.block.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')), 'voice');
  const out = applyChurchPage(SQSP, r, '');
  assert.ok(out && !out.includes('itemPagination') && !out.includes('Written by') && !out.includes('"Article"') && (out.match(/<h1\b/g) || []).length === 1, 'no Squarespace post header, footer or Article schema; one h1');
  ok('NYC guide: query-led head, every confirmed service as an Event, no duplicates, no Squarespace chrome');
}
{
  // midnight Masses (Dec 25, 12:00 AM) close Christmas Eve night; the Bronx list's confirmed churches join the NYC guide; the at-a-glance box
  const r = await renderGuidePage(env, city('new-york-ny'), null, prof('new-york-ny'));
  const g = graph(r), ev = g.filter((x) => x['@type'] === 'Event');
  const stp = ev.find((e) => /St. Patrick's Cathedral$/.test(e.name) && /Midnight/.test(e.name));
  assert.ok(stp && stp.startDate === '2026-12-25T00:00:00-05:00' && /^Christmas Eve /.test(stp.name), 'midnight Mass keeps its real start in the schema');
  assert.match(r.block, /<time datetime="2026-12-25T00:00:00-05:00">Midnight<\/time>/);
  assert.ok(r.block.indexOf('>Midnight</time>') > r.block.indexOf('id="cg-p3"') && r.block.indexOf('>Midnight</time>') < r.block.indexOf('id="cg-d"'), 'listed at the end of Christmas Eve, not under Christmas Day');
  if (existsSync(ce('out/bronx-ny.sql'))) assert.match(r.block, /Holy Rosary/, 'confirmed Bronx churches are on the NYC guide');
  assert.match(r.block, /id="cg-next"[^>]*data-from="2026-12-24T06:00:00-05:00"/); assert.match(r.block, /href="#cg-p1"/);
  assert.match(r.block, /to midnight Eastern/);
  ok('NYC guide: midnight Masses on Christmas Eve night, other boroughs, at a glance');
}
{
  // the hierarchy walks up and down: the visible breadcrumb is the BreadcrumbList, a borough guide sits under the NYC guide, a Brooklyn church under both
  const names = (r) => graph(r).find((x) => x['@type'] === 'BreadcrumbList').itemListElement.map((e) => e.name);
  const vis = (html) => [...(/<nav class="cp-crumbs"[\s\S]*?<\/nav>/.exec(html) || [''])[0].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
  const bk = await renderGuidePage(env, city('brooklyn-ny'), null, prof('brooklyn-ny'));
  assert.deepEqual(names(bk), ['Home', 'Christmas Eve services', 'United States', 'New York', 'New York City', 'Brooklyn']);
  assert.deepEqual(vis(bk.block), ['Home', 'Christmas Eve', 'United States', 'New York', 'New York City', 'Brooklyn']);
  const ny = await renderGuidePage(env, city('new-york-ny'), null, prof('new-york-ny'));
  assert.match(ny.block, /class="cg-bl"><a href="\/christmas-eve-services\/brooklyn-ny">/, 'NYC guide links down to the Brooklyn guide');
  const pl = await renderChurchPage(env, 'plymouth-church-brooklyn-ny');
  if (pl) { assert.deepEqual(vis(pl.block), ['Home', 'Christmas Eve', 'United States', 'New York', 'New York City', 'Brooklyn', 'Plymouth Church']); }
  ok('breadcrumbs: same trail on screen and in schema, boroughs under New York City');
}
if (existsSync(ce('out/bronx-ny.sql'))) {
  const sp = prof('state-ny'), r = await renderStatePage(env, sp), g = graph(r);
  assert.ok(r.head.title.length <= 60 && r.head.description.length <= 155, r.head.title + ' | ' + r.head.description);
  const list = g.find((x) => x['@type'] === 'ItemList');
  assert.equal(list.itemListElement.length, sp.cities.length);
  for (const t of ['CollectionPage', 'BreadcrumbList', 'FAQPage']) assert.ok(g.some((x) => x['@type'] === t), t);
  assert.match(r.block, /id="st-m"/); assert.match(r.block, /href="\/christmas-eve-services\/bronx-ny"/);
  assert.ok(!/[–—!]|magical/i.test(r.block.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')), 'voice');
  const out = applyChurchPage(SQSP, r, '');
  assert.ok(out && (out.match(/<h1\b/g) || []).length === 1, 'one h1');
  ok('New York state page: boroughs, midnight Mass, every city guide');
}
{
  const r = await renderGuidePage(env, city('new-york-ny'), { key: 'catholic', label: GUIDE_TRADITIONS.catholic, path: '/christmas-eve-services/new-york-ny-catholic' }, prof('new-york-ny'));
  assert.match(r.head.title, /^Catholic Christmas Eve Mass Times NYC 2026/); assert.match(r.h1, /^Catholic Christmas Eve Mass Times in New York City/);
  assert.ok(r.block.includes('church-of-st-ignatius-loyola-new-york-ny') && !r.block.includes('/churches/grace-church-new-york-ny"'), 'Catholic churches only');
  ok('tradition page: the same city, one tradition, Mass wording');
}
{
  const r = await renderGuidePage(env, city('brooklyn-ny'), null, prof('brooklyn-ny'));
  assert.ok(r.block.includes('/churches/plymouth-church-brooklyn-ny') && r.block.includes('/churches/st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny'), 'NYC churches in Brooklyn are on the Brooklyn guide');
  assert.equal((r.block.match(/St\. Ann (&amp;|and) the Holy Trinity<\/h3>/g) || []).length <= 1, true, 'a church listed in both cities shows once');
  assert.ok(!r.block.includes('/churches/grace-church-new-york-ny'), 'Manhattan churches stay off');
  ok('Brooklyn guide: its own listing plus the NYC church pages in Brooklyn, each church once');
}
{
  const html = SQSP.replace('<p>old guide</p>', '<p>old</p>');
  const on = await cityGuideLayer(html, new URL('https://www.rallytakesthetrain.com/christmas-eve-services/new-york-ny-catholic'), env);
  assert.ok(/^guide-edge:catholic/.test(on.how) && !on.preview, 'switched on (guide_design edge1, listed tradition): served as the page, indexable: ' + on.how);
  const off = await cityGuideLayer(html, new URL('https://www.rallytakesthetrain.com/christmas-eve-services/new-york-ny-baptist'), env);
  assert.ok(!/^guide-edge/.test(off.how), 'a tradition page that is not listed keeps the old design');
  ok('NYC and Brooklyn are switched on; unlisted tradition pages are left alone');
}
{
  assert.ok(NYC_GUIDE.test('/christmas-eve-services/new-york') && NYC_GUIDE.test('/christmas-eve-services/new-york-catholic') && NYC_GUIDE.test('/christmas-eve-services/brooklyn-ny-baptist') && !NYC_GUIDE.test('/christmas-eve-services/chicago-il'));
  const t = tidyGuidePost(SQSP);
  assert.ok(!t.includes('itemPagination') && !t.includes('Written by') && !t.includes('"Article"') && /<h1[^>]*>Old<\/h1>/.test(t));
  ok('every NYC-connected guide loses the post footer, byline and Article schema, and keeps its h1');
}
{
  const r = await renderChurchPage(env, 'christ-church-nyc-new-york-ny');
  assert.ok(r && r.pending && r.svc === 0 && /not posted yet/i.test(r.block) && /Christmas Eve 2026/.test(r.head.title));
  assert.ok(!graph(r).some((x) => x['@type'] === 'Event'), 'no Event for a time nobody has confirmed');
  ok('a church without 2026 times gets an honest page (always noindex in churchLayer)');
}
{
  const src = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
  assert.match(src, /"\/churches\/saint-augustine-saint-francis-xavier-roman-catholic-church-brooklyn-ny": "\/churches\/saint-augustine-saint-francis-xavier-brooklyn-ny"/);
  ok('the duplicate Park Slope page redirects to the one that stays');
}
console.log('# pass', n);
