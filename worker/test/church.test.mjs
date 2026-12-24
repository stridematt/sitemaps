// Church pages from the database: D1 rows in, light HTML + rich JSON-LD out. Run: node test/church.test.mjs
// Uses the real schema and the New York rows (tools/ce) in an in-memory SQLite database shaped like D1.
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { bannerCode, dropPostHeader, loadChurchInput, renderChurchPage, applyChurchPage, churchLayer, churchAssets, tzOffsetMinutes } from '../src/church-edge.js';
import { CHURCH_CSS, CHURCH_JS } from '../src/church-page.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const ce = (f) => new URL('../../tools/ce/' + f, import.meta.url);
// needs node:sqlite (Node 22.13+) and the repo's tools/ce files; where either is missing the test skips instead of blocking a deploy
let DatabaseSync = null;
try { ({ DatabaseSync } = await import('node:sqlite')); } catch (e) { }
if (!DatabaseSync || !existsSync(ce('schema.sql')) || !existsSync(ce('out/new-york-ny.sql')) || !existsSync(ce('out/profiles.sql')) || !existsSync(ce('out/videos.sql'))) { console.log('skip church tests (node:sqlite or tools/ce files not available here)'); process.exit(0); }

// a D1-shaped wrapper over node:sqlite (prepare/bind/first/all, batch)
function d1() {
  const db = new DatabaseSync(':memory:');
  for (const f of ['schema.sql', 'out/new-york-ny.sql', 'out/profiles.sql', 'out/videos.sql']) db.exec(readFileSync(ce(f), 'utf8'));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => db.prepare(sql).get(...args) || null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    _run: () => ({ results: db.prepare(sql).all(...args) }),
  });
  return { db, prepare: (s) => stmt(s), batch: async (list) => list.map((s) => s._run()) };
}
const kvStore = () => { const m = new Map(); return { m, get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); } }; };
const TRIN = 'trinity-church-wall-street-new-york-ny', BART = 'st-bartholomews-church-new-york-ny';
const env = { EVENTS_DB: d1(), RTT_ASSETS: kvStore() };

const SQSP = (body) => '<html><head><title>old</title><meta name="description" content="old"><meta property="og:title" content="old"><link rel="canonical" href="https://www.rallytakesthetrain.com/old"></head><body><article><div class="blog-item-content e-content" itemprop="articleBody">' + body + '</div>\n  <section class="blog-item-comments"><div>c</div></section></article></body></html>';

await t('timezone offsets come from the zone, not a table', () => {
  assert.equal(tzOffsetMinutes('America/New_York', '2026-12-24'), -300);
  assert.equal(tzOffsetMinutes('America/Los_Angeles', '2026-12-24'), -480);
  assert.equal(tzOffsetMinutes('America/Chicago', '2026-07-04'), -300);
});

await t('input is built from D1 rows (services, address, zone, nearby churches, profile)', async () => {
  const i = await loadChurchInput(env.EVENTS_DB, TRIN);
  assert.equal(i.ov.services.length, 5);
  assert.equal(i.ch.postal, '10006');
  assert.equal(i.prof.tzid, 'America/New_York');
  assert.equal(i.prof.tz_offset, '-05:00');
  assert.equal(i.prof.tradition, 'Episcopal');
  assert.ok(i.prof.story && i.prof.stream, 'church profile merged in');
  assert.ok(i.prof.trains.length >= 3 && i.prof.hubs.length === 3, 'city profile shared by every church in the city');
  assert.equal(i.near.length, 3);
  assert.ok(i.near[0].km <= i.near[2].km);
});

await t('a church with no profile of its own still gets a complete page (scales without editorial work)', async () => {
  const r = await renderChurchPage(env, BART);
  assert.ok(r && r.svc === 4);
  assert.ok(!/Wall Street|trinitychurchnyc|Youth Chorus|Messiah/.test(r.block), 'nothing hard-coded from another church');
  assert.ok(/<h2 id="cp-e">Near St\. Bart&#39;s this Christmas<\/h2>|<h2 id="cp-e">Near [^<]+ this Christmas<\/h2>/.test(r.block), 'nearby events and a city train, under a heading named for the church');
  assert.ok(r.block.includes('/christmas-train-rides/near/new-york-city'));
});

await t('page is light: CSS and JS are shared files, not in the page', async () => {
  const r = await renderChurchPage(env, TRIN);
  assert.ok(!r.inline);
  assert.ok(!r.block.includes('<style>') && !r.block.includes('--ink:#2b2622'));
  const css = /href="(\/rtt\/s\/[0-9a-f]{24}\.css)"/.exec(r.block), js = /src="(\/rtt\/s\/[0-9a-f]{24}\.js)"/.exec(r.block);
  assert.ok(css && js);
  assert.equal(env.RTT_ASSETS.m.get(css[1].slice(7)), CHURCH_CSS);
  assert.equal(env.RTT_ASSETS.m.get(js[1].slice(7)), CHURCH_JS);
  const gz = (await new Response(new Blob([r.block]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()).byteLength;
  console.log('     trinity block', r.block.length, 'bytes,', gz, 'gzipped; shared css', CHURCH_CSS.length, 'js', CHURCH_JS.length);
  assert.ok(r.block.length < 60000);
  assert.equal((await churchAssets(env.RTT_ASSETS)).css, css[1], 'same content, same name');
});

await t('schema is rich: WebPage, BreadcrumbList, Church, an Event per service, FAQPage', async () => {
  const r = await renderChurchPage(env, TRIN);
  const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/s.exec(r.block)[1]);
  const types = ld['@graph'].map((x) => x['@type']);
  for (const k of ['WebPage', 'BreadcrumbList', 'Church', 'FAQPage']) assert.ok(types.includes(k), k);
  const ev = ld['@graph'].filter((x) => x['@type'] === 'Event');
  assert.equal(ev.length, 5);
  assert.ok(ev.every((e) => e.startDate.endsWith('-05:00') && e.location && e.organizer));
  assert.ok(ev.some((e) => e.eventAttendanceMode.includes('Mixed')), 'streamed services are mixed attendance');
  const wp = ld['@graph'].find((x) => x['@type'] === 'WebPage');
  assert.ok(wp.relatedLink.length >= 8, 'internal links to trains and events are in the schema too');
  assert.equal(new Set(ev.map((e) => e['@id'])).size, 5, 'unique ids');
});

await t('applyChurchPage swaps only the post body and the head fields; unexpected markup is left alone', async () => {
  const r = await renderChurchPage(env, TRIN);
  const out = applyChurchPage(SQSP('<p>old hand-built block</p>'), r);
  assert.ok(out && !out.includes('old hand-built block') && out.includes('id="cp-data"'));
  assert.ok(out.includes('<title>Trinity Church Wall Street Christmas Eve Services 2026, NYC</title>'), 'church name first, then the search words and the city');
  assert.ok(out.includes('link rel="canonical" href="https://www.rallytakesthetrain.com/churches/' + TRIN));
  assert.ok(out.includes('<section class="blog-item-comments">'), 'rest of the page intact');
  assert.equal(applyChurchPage('<html><body>no blog markup</body></html>', r), null);
  assert.equal(applyChurchPage(SQSP('x').replace('<section class="blog-item-comments">', '<section class="other">'), r), null);
});

await t('applyChurchPage keeps the night-sky banner style and script that sat in the old item body', async () => {
  const r = await renderChurchPage(env, TRIN);
  const old = '<p>old</p><style id="rtt-xh-css">body.xh-cev{}</style><script id="rtt-xh-js-cev">var x=1;</script>';
  const out = applyChurchPage(SQSP(old), r);
  assert.ok(out.includes('id="rtt-xh-css"') && out.includes('id="rtt-xh-js-cev"') && !out.includes('cev2" hidden'));
  assert.ok(!applyChurchPage(SQSP('<p>old</p>'), r).includes('cev2'), 'nothing added when the old body had no banner code');
});

await t('banner code is read from the city guide page when the old body has none, and passed to the page', async () => {
  const realFetch = globalThis.fetch; let seen = null;
  globalThis.fetch = async (u, o) => { seen = { u: String(u), raw: o && o.headers && o.headers['x-rtt-raw'] }; return new Response('<style id="rtt-xh-css">a{}</style><script id="rtt-xh-js-cev" type="abc123-text/javascript">1</script>'); };
  try {
    const code = await bannerCode(new URL('https://www.rallytakesthetrain.com/churches/x'), null, null);
    assert.ok(code.includes('<style id="rtt-xh-css">') && code.includes('<script id="rtt-xh-js-cev">1</script>'), 'plain script tag, Rocket Loader type removed');
    assert.ok(seen.u.endsWith('/christmas-eve-services/new-york-ny') && seen.raw === '1');
    const r = await renderChurchPage(env, TRIN);
    const out = applyChurchPage(SQSP('<p>old</p>'), r, code);
    assert.ok(out.includes('id="rtt-xh-css"') && !out.includes('cev2" hidden'));
    const g = applyChurchPage(SQSP('<p>old</p>'), r, '<script id="rtt-xh-js-cev">if(!document.querySelector(\'.cev2.c2q\'))return;</script>');
    assert.ok(g.includes("querySelector('.cp')") && !g.includes('c2q\''), 'gate pointed at the church card');
    globalThis.fetch = async () => new Response('nope', { status: 500 });
    assert.equal(await bannerCode(new URL('https://www.rallytakesthetrain.com/churches/x'), null, null), '');
  } finally { globalThis.fetch = realFetch; }
});

await t('calendar: every service has a prefilled Google Calendar link (with the right zone and end), plus an .ics option', async () => {
  const r = await renderChurchPage(env, TRIN);
  assert.match(r.block, /<select id="cp-calsel">/);
  assert.equal((r.block.match(/<option value="\d+">/g) || []).length, 5);
  assert.doesNotMatch(r.block, /<option value="all">/);
  const g = [...r.block.matchAll(/href="(https:\/\/calendar\.google\.com\/calendar\/render\?action=TEMPLATE[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  assert.ok(g.length >= 6, 'one per card plus the picker: ' + g.length);
  const u = new URL(g.find((x) => x.includes('20261224T230000')));
  assert.equal(u.searchParams.get('ctz'), 'America/New_York');
  assert.equal(u.searchParams.get('dates'), '20261224T230000/20261225T000000', 'an 11 PM service ends after midnight, on the next day');
  assert.match(u.searchParams.get('text'), /Candlelight|Eucharist/);
  assert.match(u.searchParams.get('details'), /rallytakesthetrain\.com\/churches\/trinity-church-wall-street-new-york-ny/);
  assert.match(u.searchParams.get('location'), /89 Broadway/);
  assert.match(r.block, /id="cp-allics"/);
  assert.match(CHURCH_JS, /getElementById\('cp-calsel'\)/);
  assert.doesNotMatch(CHURCH_JS, /\(h\+1\)%24/, 'the old end-time bug (an 11 PM service ending at midnight the same day) is gone');
});

await t('removed: bingo, the book-selling train section and the bottom picture; sections start open', async () => {
  const r = await renderChurchPage(env, TRIN);
  assert.doesNotMatch(r.block, /bingo|Bingo|cp-rally|cp-train|Signed copy|signed copy/);
  assert.doesNotMatch(CHURCH_JS + CHURCH_CSS, /bingo|cp-rally|cp-train/);
  const secs = [...r.block.matchAll(/<details class="cp-sec"( open)?>/g)];
  assert.ok(secs.length >= 8);
  assert.equal(secs.filter((m) => m[1]).length, secs.length, 'every section starts open: folded, two ads met with 95px of page between them');
  assert.equal((r.block.match(/class="cp-tease"/g) || []).length, secs.length - 1, 'every section but the times has a teaser');
  assert.ok((r.block.match(/<aside class="rtt-ad rtt-ad--mv mv-ad-slot"/g) || []).length >= 5, 'at least five Mediavine slots');
  assert.doesNotMatch(r.block, /<\/aside>\s*<aside/, 'never two slots side by side');
  assert.doesNotMatch(r.block.replace(/<details class="cp-sec"[\s\S]*?<\/details>/g, ''), /googlesyndication/, 'no AdSense on the page');
  assert.doesNotMatch(r.block, /id="cp-print"|id="cp-exp"/, 'no Print / Expand all row (repeated on every page; browsers print)');
});

await t('checklist is built only from this church\'s data', async () => {
  const t1 = await renderChurchPage(env, TRIN), b1 = await renderChurchPage(env, BART);
  const items = (x) => [...x.block.matchAll(/<input type="checkbox"><span>(.*?)<\/span>/g)].map((m) => m[1]);
  assert.ok(!items(t1).some((x) => /warm coat|quiet book|Bring a friend|weather/.test(x)), 'no filler');
  assert.ok(items(t1).some((x) => /at 11:00 PM is by candlelight/.test(x)), 'candlelight line names the service');
  assert.ok(items(t1).some((x) => /trinitywallstreet\.org|trinitychurchnyc|Before you leave, look at/.test(x)), 'the church\'s own site, by name');
  assert.ok(items(t1).some((x) => /^If you stay home: /.test(x)));
  assert.ok(!items(t1).some((x) => /^Pick your service and add it/.test(x)), 'no line every page repeats');
  assert.ok(!items(b1).some((x) => /Wall Street|trinitychurchnyc/.test(x)), 'nothing from another church');
});

await t('getting there: Google, transit and Apple directions, copy address, train links', async () => {
  const r = await renderChurchPage(env, TRIN);
  const g = r.block.slice(r.block.indexOf('id="cp-p"'));
  assert.match(g, /travelmode=transit/);
  assert.match(g, /maps\.apple\.com\/\?daddr=/);
  assert.match(g, />Directions to Trinity Church Wall Street</);
  assert.match(r.block, /class="cp-pill t">Train</, 'one city train, in the nearby section');
});

await t('videos come from the database: player, ad while watching, subscribe button, VideoObject schema', async () => {
  const i = await loadChurchInput(env.EVENTS_DB, TRIN);
  assert.equal(i.prof.videos.length, 3);
  assert.equal(i.prof.videos[0].id, 'rb84ZE1Jb2A', 'the Christmas Eve service replay leads');
  assert.equal(i.prof.stream.channel_name, 'Trinity Church NYC');
  const r = await renderChurchPage(env, TRIN);
  assert.match(r.block, /id="cp-play" data-id="rb84ZE1Jb2A"/);
  assert.match(r.block, /class="cp-vad" id="cp-vad" hidden>/, 'ad slot waits for play');
  assert.doesNotMatch(r.block, /id="cp-vad"[^>]*>[^<]*<ins/, 'no ad element until the video plays (a hidden slot would break ads)');
  assert.match(r.block, /youtube\.com\/@trinitychurchnyc\?sub_confirmation=1[^>]*>Subscribe to [^<]+</);
  // three from the database, plus the one listed for Trinity in src/church-videos.js
  assert.equal((r.block.match(/class="cp-vi"/g) || []).length, 4);
  assert.match(CHURCH_JS, /youtube-nocookie\.com\/embed\//);
  const ld = JSON.parse(r.block.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1].replace(/\\u003c/g, '<'));
  const vs = ld['@graph'].filter((n) => n['@type'] === 'VideoObject');
  assert.equal(vs.length, 4);
  for (const v of vs) {
    assert.ok(v.name && v.description && v.thumbnailUrl[0].startsWith('https://i.ytimg.com/vi/') && v.uploadDate && /^PT/.test(v.duration) && v.embedUrl.startsWith('https://www.youtube.com/embed/'));
  }
  assert.equal(vs[0].duration, 'PT1H36M40S');
  assert.equal(vs[0].uploadDate, '2022-12-25T07:38:32-08:00');
  const page = ld['@graph'].find((n) => n['@type'] === 'WebPage');
  assert.equal(page.video.length, 4);
});

await t('a church with no videos in the database gets no video block and no VideoObject', async () => {
  const r = await renderChurchPage(env, 'the-first-baptist-church-in-the-city-of-new-york-ny');
  assert.ok(r && r.block);
  assert.doesNotMatch(r.block, /cp-vad|"VideoObject"/);
});

await t('a church that streams twice hands every scheduled broadcast to the player, which picks the one on now', async () => {
  const r = await renderChurchPage(env, BART);
  const D = JSON.parse(r.block.match(/id="cp-data">(.*?)<\/script>/)[1].replace(/\\u003c/g, '<'));
  assert.deepEqual(D.live.l.map((x) => x.v).sort(), ['-VW90V1NFOA', 'Ejp6EWts71w', 'KrH6i9Rv3Vo']);
  assert.match(CHURCH_JS, /function pickLive\(\)/);
  const ld = JSON.parse(r.block.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1].replace(/\\u003c/g, '<'));
  assert.equal(ld['@graph'].filter((n) => n.publication && n.publication['@type'] === 'BroadcastEvent').length, 3);
});

await t('a church that does not post on YouTube still gets a player: its own BoxCast player, or its sermon audio', async () => {
  const p = await renderChurchPage(env, 'plymouth-church-brooklyn-ny');
  assert.match(p.block, /id="cp-play" data-src="https:\/\/boxcast\.tv\/view-embed\//);
  const D = JSON.parse(p.block.match(/id="cp-data">(.*?)<\/script>/)[1].replace(/\\u003c/g, '<'));
  assert.match(D.live.e, /^https:\/\/boxcast\.tv\//);
  const f = await renderChurchPage(env, 'the-first-baptist-church-in-the-city-of-new-york-ny');
  assert.match(f.block, /class="cp-watch"[\s\S]*<audio controls preload="none" src="https:\/\/cpmfiles1\.com\//);
});

await t('share opens a sheet (copy, WhatsApp, Facebook, X, email, text) and the page prints open', async () => {
  assert.match(CHURCH_JS, /wa\.me/);
  assert.match(CHURCH_JS, /facebook\.com\/sharer/);
  assert.match(CHURCH_JS, /twitter\.com\/intent\/tweet/);
  assert.match(CHURCH_JS, /mailto:/);
  assert.match(CHURCH_JS, /sms:/);
  assert.match(CHURCH_JS, /navigator\.share/);
  assert.match(CHURCH_JS, /beforeprint/);
  assert.match(CHURCH_JS, /afterprint/);
  assert.match(CHURCH_CSS, /@media print/);
});

await t('search head: times lead the description, tradition words only come from the data, long names keep the city', async () => {
  const r = await renderChurchPage(env, TRIN);
  assert.match(r.head.description, /^Trinity Church Wall Street on Christmas Eve 2026: 3:00 PM, 5:00 PM/);
  assert.match(r.head.description, /Candlelight, a family service and a Spanish service\./);
  assert.ok(r.head.description.length <= 155, 'fits the snippet: ' + r.head.description.length);
  assert.ok(!/midnight mass|lessons and carols|love feast/i.test(r.head.description), 'no tradition the church does not list');
  assert.ok(r.head.title.length <= 60 && r.head.title.includes('NYC'));
  const answer = r.block.match(/class="cp-answer">(.*?)<\/p>/)[1];
  assert.ok(answer.includes('3:00 PM, 5:00 PM, 7:00 PM, 9:00 PM and 11:00 PM'), 'first screen lists every time');
  const ld = JSON.parse(r.block.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const wp = ld['@graph'].find((n) => n['@type'] === 'WebPage');
  assert.equal(wp.name, r.head.title); assert.equal(wp.description, r.head.description);
  const bart = await renderChurchPage(env, 'st-bartholomews-church-new-york-ny');
  assert.ok(bart && !/Midnight Mass|lessons and carols|love feast/i.test(bart.head.description + bart.head.title) && bart.head.description.length <= 155);
  const ign = await renderChurchPage(env, 'church-of-st-ignatius-loyola-new-york-ny');
  assert.match(ign.head.title, /Christmas Eve Mass/, 'a Catholic church says Mass'); assert.match(ign.h1, /^Christmas Eve Mass at /);
});

await t('Squarespace title, date line and its Article schema are removed; the page has one h1 of its own', async () => {
  const r = await renderChurchPage(env, TRIN);
  const head = '<script type="application/ld+json">{"@type":"Article","author":{"name":"Kelsey"},"datePublished":"2026-11-20"}</script><script type="application/ld+json">{"@type":"WebSite"}</script>';
  const top = '<div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title p-name">Old title</h1></div><div class="blog-item-meta-wrapper"><div><time>Nov 20</time><div>Written by <a>Kelsey</a></div></div></div></div>';
  const page = SQSP('<p>x</p>').replace('<article>', '<article data-content-width="narrow" style="--blog-item-custom-width: 60%;">' + top).replace('</head>', head + '</head>');
  const out = applyChurchPage(page, r);
  assert.ok(!out.includes('Old title') && !out.includes('Nov 20') && !out.includes('Kelsey') && !out.includes('"Article"'));
  assert.ok(out.includes('{"@type":"WebSite"}'), 'other schema kept');
  assert.equal((out.match(/<h1\b/g) || []).length, 1, 'exactly one h1');
  assert.ok(/<h1 class="entry-title[^>]*>Christmas Eve Services at Trinity Church Wall Street, NYC \(2026\)<\/h1>/.test(out) && out.includes('Thu, Dec 24, 2026 ·') && out.includes('<p class="cp-h1 cp-vh" aria-hidden="true">'), 'the banner carries the title; the print title is not a second heading');
  assert.ok(out.includes('data-content-width="full"'));
  const pg = '<section id="itemPagination" class="item-pagination"><a href="/churches/x"><h2 class="item-pagination-title">Christmas Eve at X, New York City (2026)</h2></a></section><footer>keep</footer>';
  const po = dropPostHeader(pg); assert.ok(!po.includes('item-pagination') && po.includes('<footer>keep</footer>'), 'prev/next footer removed');
  const odd = '<div class="blog-item-top-wrapper"><p>unexpected</p></div>';
  assert.equal(dropPostHeader(odd), odd, 'unknown header markup is left alone');
});

await t('nothing changes until a church is flagged edge1; preview needs ?rtt-edge=1; errors fall back', async () => {
  const page = SQSP('<p>old</p>'), u = (q) => new URL('https://www.rallytakesthetrain.com/churches/' + TRIN + q);
  assert.equal((await churchLayer(page, u(''), env, null, 'v')).how, 'skip');
  const pv = await churchLayer(page, u('?rtt-edge=1'), env, null, 'v');
  assert.equal(pv.how, 'edge-preview'); assert.ok(pv.preview && pv.html.includes('id="cp-data"'));
  env.EVENTS_DB.db.exec("UPDATE ce_churches SET design='edge1' WHERE church_id='" + TRIN + "'");
  const live = await churchLayer(page, u(''), env, null, 'v');
  assert.equal(live.how, 'edge'); assert.ok(!live.preview);
  assert.equal((await churchLayer(page, new URL('https://www.rallytakesthetrain.com/christmas-events/x'), env, null, 'v')).how, 'skip');
  assert.equal((await churchLayer(page, new URL('https://www.rallytakesthetrain.com/churches/does-not-exist'), { EVENTS_DB: env.EVENTS_DB }, null, 'v')).how, 'skip');
  const broken = { EVENTS_DB: { prepare: () => { throw new Error('d1 down'); } }, RTT_ASSETS: env.RTT_ASSETS };
  const err = await churchLayer(page, u('?rtt-edge=1'), broken, null, 'v');
  assert.equal(err.how, 'error'); assert.equal(err.html, page, 'original page returned untouched');
});

const live = '/tmp/live_trin.html';
if (existsSync(live)) await t('real saved Squarespace page: body swapped, page gets much smaller', async () => {
  const html = readFileSync(live, 'utf8');
  const r = await renderChurchPage(env, TRIN);
  const out = applyChurchPage(html, r);
  assert.ok(out);
  console.log('     live page', html.length, '->', out.length, 'bytes');
  assert.ok(out.length < html.length - 50000, 'the post body gets much smaller (the banner style and script are carried over)');
  assert.equal((out.match(/application\/ld\+json/g) || []).length >= 2, true);
});

console.log(n + ' church tests passed');

await t('site-wide book videos are not in a church page\'s schema; the page\'s own videos are', async () => {
  const site = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': 'https://x/#org' }, { '@type': 'Book', '@id': 'https://x/#book', subjectOf: [{ '@id': 'https://x/#video-A' }], name: 'Rally' }, { '@type': 'VideoObject', '@id': 'https://x/#video-A', name: 'Book film' }] };
  const r = await renderChurchPage(env, TRIN);
  const out = applyChurchPage(SQSP('old') .replace('</body>', '<script type="application/ld+json">' + JSON.stringify(site) + '</script></body>'), r, '');
  assert.ok(out);
  assert.doesNotMatch(out, /Book film/);
  assert.match(out, /"@type":"Book"/, 'the rest of the site schema stays');
  assert.doesNotMatch(out, /#video-A/, 'no dangling reference');
  assert.match(out, /#video-rb84ZE1Jb2A/, 'the church\'s own video is still there');
});

await t('titles: church name first, 60 characters at most, never cut; a name that says its city does not repeat it', async () => {
  const fb = await renderChurchPage(env, 'the-first-baptist-church-in-the-city-of-new-york-ny');
  assert.equal(fb.head.title, 'First Baptist Christmas Eve Service Times 2026, NYC');
  assert.equal(fb.h1, 'Christmas Eve Services at The First Baptist Church in the City of New York (2026)', 'a name that says New York does not get NYC too');
  const tr = await renderChurchPage(env, TRIN);
  assert.equal(tr.head.title, 'Trinity Church Wall Street Christmas Eve Services 2026, NYC');
});

await t('phone layout: nothing can push the page wider than the screen, and sticky bars respect the site header and the site bottom bar', async () => {
  assert.match(CHURCH_CSS, /\.cp-hero>\*,[^{]*\{min-width:0\}/, 'the visually hidden one-line heading must not set the width of the hero column');
  assert.match(CHURCH_CSS, /\.cp-next\{position:sticky;top:var\(--cp-top,0px\)/);
  assert.match(CHURCH_CSS, /\.cp-bar\{[^}]*bottom:calc\(var\(--cp-bot,0px\) \+ var\(--rtt-anch,0px\)\)/);
  assert.match(CHURCH_JS, /--cp-top/);
  assert.match(CHURCH_JS, /--cp-bot/);
  assert.match(CHURCH_CSS, /@media\(max-width:759px\)\{[^@]*min-height:44px/, 'touch targets are at least 44px on phones');
});

await t('accessibility: no second <main>, each ad landmark has its own name, the share sheet keeps focus', async () => {
  const r = await renderChurchPage(env, TRIN);
  assert.doesNotMatch(r.block, /<main[\s>]/, 'the site already has the page\'s <main>');
  const labels = [...r.block.matchAll(/<aside class="cp-ad" aria-label="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(labels).size, labels.length);
  assert.match(CHURCH_JS, /e\.key==='Tab'/);
  assert.match(CHURCH_CSS, /\.cp :focus-visible\{outline:3px solid/);
});

await t('watch comes first: an open module under the hero with the player, live status, a reminder and the subscribe button', async () => {
  const r = await renderChurchPage(env, TRIN), b = r.block;
  const w = b.indexOf('<section class="cp-watch"'), j = b.indexOf('class="cp-jump"'), s1 = b.indexOf('id="cp-t"');
  assert.ok(w > 0 && w < j && j < s1, 'hero, then watch, then the section links and the services');
  const mod = b.slice(w, b.indexOf('</section>', w));
  assert.doesNotMatch(b.slice(0, w).slice(-200), /<details/, 'not inside a collapsed section');
  assert.match(mod, /<h2 id="cp-w" tabindex="-1">Watch Christmas Eve at Trinity Church Wall Street<\/h2>/);
  assert.match(mod, /id="cp-live" hidden>Live now</);
  assert.match(mod, /id="cp-wstat" role="status">Trinity Church Wall Street streams 3:00 PM/);
  assert.match(mod, /id="cp-pf"><button type="button" class="cp-play" id="cp-play" data-id="rb84ZE1Jb2A"/);
  assert.match(mod, /id="cp-remind" href="https:\/\/calendar\.google\.com/);
  assert.match(mod, /sub_confirmation=1[^>]*>Subscribe to [^<]+</);
  assert.match(b, /<nav class="cp-bar" aria-label="Quick actions"><button type="button" id="cp-barw" class="w">Watch<\/button>/);
  const d = JSON.parse(b.match(/id="cp-data">(.*?)<\/script>/)[1]);
  assert.equal(d.live.ch, 'UCZHjfd7-fmlTSYdvFFfS9qQ');
  assert.equal(d.live.v, '');
  assert.ok(d.svc.some((x) => x.s === 1), 'the client knows which services are streamed');
  assert.match(CHURCH_JS, /embed\/live_stream\?channel=/, 'at service time the channel\'s live broadcast plays in place');
  assert.match(CHURCH_JS, /IntersectionObserver/, 'the playing video stays in view as a small pinned player');
});

await t('a broadcast the church has scheduled on YouTube plays as the live video and is marked as a broadcast in the schema', async () => {
  const run = (q) => env.EVENTS_DB.prepare(q).all().catch(() => {});
  await run("INSERT INTO ce_videos (video_id, church_id, channel_id, title, description, published_at, duration_sec, kind, christmas_year, rank, note, verified_on, source_url) VALUES ('LIVE2026xxx', '" + TRIN + "', 'UCZHjfd7-fmlTSYdvFFfS9qQ', 'Christmas Eve 2026 live', 'Live from Trinity', '2026-12-24T17:00:00-05:00', 5400, 'livestream', 2026, 0, 'Live', '2026-12-20', 'https://www.youtube.com/watch?v=LIVE2026xxx') RETURNING video_id");
  try {
    const r = await renderChurchPage(env, TRIN), d = JSON.parse(r.block.match(/id="cp-data">(.*?)<\/script>/)[1]);
    assert.equal(d.live.v, 'LIVE2026xxx');
    assert.equal(d.live.vs, '2026-12-24T17:00:00-05:00');
    assert.match(r.block, /id="cp-play" data-id="rb84ZE1Jb2A"/, 'before the broadcast the player still offers the replay');
    assert.doesNotMatch(r.block, /class="cp-vi" data-id="LIVE2026xxx"/, 'the scheduled broadcast is not listed among the replays');
    const ld = JSON.parse(r.block.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1].replace(/\\u003c/g, '<'));
    const v = ld['@graph'].find((n) => n['@type'] === 'VideoObject' && n.embedUrl.endsWith('LIVE2026xxx'));
    assert.equal(v.publication.isLiveBroadcast, true);
    assert.equal(v.publication.startDate, '2026-12-24T17:00:00-05:00');
    assert.equal(v.publication.endDate, '2026-12-24T23:30:00.000Z');
  } finally { await run("DELETE FROM ce_videos WHERE video_id = 'LIVE2026xxx' RETURNING video_id"); }
});

await t('phones: the page runs edge to edge, nothing of ours is sticky at the top, and focusing a control cannot zoom the page', async () => {
  const phone = CHURCH_CSS.slice(CHURCH_CSS.indexOf('/* ---------- phones'));
  assert.match(phone, /@media\(max-width:759px\)\{[^@]*\.cp\{[^}]*width:100vw;max-width:100vw;margin-left:calc\(50% - 50vw\)/, 'breaks out of the site template\'s side padding');
  assert.match(phone, /\.cp-next,\.cp-jump\{position:static\}/, 'the site header changes height while scrolling, so bars pinned under it would jump');
  assert.match(CHURCH_CSS, /html:has\(\.cp\)\{overflow-x:hidden\}/, 'the page cannot be dragged sideways');
  assert.match(CHURCH_CSS, /\.cp-cal select\{[^}]*font:700 16px/, 'iOS zooms the page for a control under 16px');
  assert.match(phone, /\.cp-pf\.pin\{top:auto;bottom:/, 'the pinned player sits above the bottom bar on phones');
  const r = await renderChurchPage(env, TRIN);
  assert.match(r.block, /id="cp-next" role="status" aria-live="polite">Next service: <b>3:00 PM<\/b>/, 'the bar has its text from the first byte, so nothing shifts when the script starts');
});

await t('Dec 7 QA: section links clear the site header, the share sheet copy label resets, checkboxes are 24px', async () => {
  assert.match(CHURCH_CSS, /\.cp \[id\]\{scroll-margin-top:calc\(var\(--cp-top,0px\) \+ var\(--cp-nx,0px\) \+ 84px\)\}/, 'desktop: below the header and both sticky bars');
  assert.match(CHURCH_CSS, /@media\(max-width:759px\)\{\s*\.cp \[id\]\{scroll-margin-top:calc\(var\(--cp-top,0px\) \+ 14px\)\}/, 'phones: below the site header');
  assert.match(CHURCH_JS, /t\.textContent='Link copied';setTimeout\(function\(\)\{t\.textContent='Copy link'\}/);
  assert.match(CHURCH_CSS, /\.cp-ck input\{width:24px;height:24px/);
});

