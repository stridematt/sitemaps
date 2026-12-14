// Runs the bundled Worker in Miniflare with Squarespace and GitHub mocked.
// Usage: npm run bundle && npm test   (page fixtures: FIXTURES=/path/to/saved/html)
import { Miniflare } from 'miniflare';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const ROOT = new URL('../../', import.meta.url).pathname;
import { FIX } from './paths.mjs';
import { refToday } from '../src/heal.js';
import * as M from '../src/index.js';
import { runHealer, goLayer, mdRobots } from '../src/index.js';
const SITE = 'https://www.rallytakesthetrain.com';
const clustersText = readFileSync(ROOT + 'tools/clusters.json', 'utf8');

import { DYN } from './paths.mjs';
import { hubAdsLean } from '../src/hubads.js';
import { hubMotionFix } from '../src/hubperf.js';
import { stripAds } from '../src/topstrip.js';
import { passPrice } from '../src/pass-price.js';
const pages = {
  '/christmas-events-for-kids': 'christmas-events-for-kids.html',
  '/christmas-events/denver-co': DYN + 'christmas-events_denver-co.html',
  '/christmas-events/colorado': DYN + 'christmas-events_colorado.html',
  '/christmas-events/weihnachten-mit-kindern-deutschland': 'christmas-events_weihnachten-mit-kindern-deutschland.html',
  '/christmas-eve-services-near-me': 'christmas-eve-services-near-me.html',
  '/christmas-eve-services/united-states': 'us.html',
};
let githubUp = true;
let liveUp = true;
const liveText = readFileSync(ROOT + 'tools/truth/live.json', 'utf8');
let llmsGithub = true;
let llmsPages = true;
const llmsBody = 'x'.repeat(20000);
const seen = []; // URLs the Worker requested from Squarespace
let pagesUp = true;
// Squarespace's split sitemap (since 2026-11-25): an index of relative file names, then the files.
const sxUrl = (p) => `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>2026-11-20</lastmod>\n  </url>\n`;
const sqsSitemaps = {
  '/sitemap.xml': '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>sitemap0.xml</loc>\n    <lastmod>2026-11-25</lastmod>\n  </sitemap>\n  <sitemap>\n    <loc>sitemap1.xml</loc>\n    <lastmod>2026-11-25</lastmod>\n  </sitemap>\n</sitemapindex>\n',
  '/sitemap0.xml': '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sxUrl('/blog') + sxUrl('/christmas-events/gone-xx') + '</urlset>\n',
  '/sitemap1.xml': '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sxUrl('/christmas-events/denver-co') + '</urlset>\n',
};
const sitemapFix = { generated: '2026-11-25T15:05Z', add: [['/christmas-events/brand-new-xx', '2026-11-24']], remove: ['/christmas-events/gone-xx'] };
let robots = 'User-agent: *\nDisallow: /config\n\nSitemap: https://www.rallytakesthetrain.com/sitemap.xml\n';

async function outbound(req) {
  const u = new URL(req.url);
  if (u.hostname === 'www.rallytakesthetrain.com') seen.push(req.url);
  if (u.pathname.endsWith('/tools/sitemap/fix.json')) return new Response(JSON.stringify(sitemapFix), { headers: { 'content-type': 'text/plain' } });
  if (u.hostname === 'www.rallytakesthetrain.com' && sqsSitemaps[u.pathname]) return new Response(sqsSitemaps[u.pathname], { headers: { 'content-type': 'application/xml' } });
  if (/\/llms(-full)?\.txt$/.test(u.pathname) && u.hostname !== 'www.rallytakesthetrain.com') {
    const up = u.hostname === 'raw.githubusercontent.com' ? llmsGithub : llmsPages;
    if (up === 'bad') return new Response('<html>rate limited</html>', { headers: { 'content-type': 'text/html' } });
    return up ? new Response('# Rally Takes the Train\n' + (u.hostname === 'raw.githubusercontent.com' ? 'GH ' : 'PAGES ') + u.pathname + '\n' + llmsBody, { headers: { 'content-type': 'text/plain' } }) : new Response('down', { status: 503 });
  }
  if (u.pathname.endsWith('/tools/truth/live.json')) return liveUp ? new Response(liveText, { headers: { 'content-type': 'text/plain' } }) : new Response('down', { status: 503 });
  if (u.pathname === '/llms.txt') return new Response('squarespace llms', { headers: { 'content-type': 'text/plain' } });
  if (u.hostname === 'raw.githubusercontent.com') {
    return githubUp ? new Response(clustersText, { headers: { 'content-type': 'text/plain' } }) : new Response('down', { status: 503 });
  }
  if (u.hostname === 'sitemaps.rallytakesthetrain.com') {
    return pagesUp ? new Response(clustersText, { headers: { 'content-type': 'application/json' } }) : new Response('down', { status: 503 });
  }
  if (u.pathname === '/robots.txt') return new Response(robots, { headers: { 'content-type': 'text/plain' } });
  if (u.pathname === '/logo.png') return new Response('PNG', { headers: { 'content-type': 'image/png' } });
  if (u.pathname === '/with-old-tags') {
    return new Response('<html lang="en-US"><head><link rel="alternate" hreflang="fr" href="https://x/old"><title>t</title></head><body><a hreflang="de" href="/x">x</a></body></html>', { headers: { 'content-type': 'text/html' } });
  }
  if (u.pathname === '/api/commerce/cart' || u.pathname === '/s/guide.pdf') return new Response('<html><head><meta name="robots" content="index"></head><body>raw</body></html>', { headers: { 'content-type': 'text/html' } });
  if (u.pathname === '/gift-guides/test-guide') return new Response('<html><head><meta name="robots" content="index"></head><body><script>var x="rtt-aan-fx--rail";</script>guide</body></html>', { headers: { 'content-type': 'text/html; charset=utf-8' } });
  if (u.pathname === '/form' && req.method === 'POST') return new Response('posted ' + (await req.text()), { headers: { 'content-type': 'text/html' } });
  const key = u.pathname.length > 1 ? u.pathname.replace(/\/$/, '') : u.pathname;
  if (pages[key]) return new Response(readFileSync(pages[key].startsWith('/') ? pages[key] : FIX + '/' + pages[key]), { headers: { 'content-type': 'text/html; charset=utf-8' } });
  return new Response('<html><head></head><body>not found</body></html>', { status: 404, headers: { 'content-type': 'text/html' } });
}

const mf = new Miniflare({
  modules: true,
  scriptPath: new URL('../dist/index.js', import.meta.url).pathname,
  compatibilityDate: '2026-08-01',
  outboundService: outbound,
});

// Dec 7 2026: every page the Worker works on starts its <head> with the one-line no-analytics-for-automated-browsers
// script (noBotAnalytics). getRaw sees it; get() hands the other tests the page without it, as before.
const NOBOT = /<script id="rtt-nobot">[^<]*<\/script>(<script id="rtt-aff-nogate">[^<]*<\/script>)?/;
// Dec 8 2026: affiliate links get data-ke-skip and data-no-rbo (tagged data-aff-ng with what was added); get() undoes it
const AFFNG = / data-ke-skip="" data-no-rbo="" data-aff-ng="kr"| data-ke-skip="" data-aff-ng="k"| data-no-rbo="" data-aff-ng="r"/g;
const getRaw = (p, init) => mf.dispatchFetch(SITE + p, init);
const get = async (p, init) => { const r = await getRaw(p, init); if ([101, 204, 205, 304].includes(r.status) || !(r.headers.get('content-type') || '').includes('text/html')) return r; const t = await r.text(); return new Response(t.replace(NOBOT, '').replace(AFFNG, ''), { status: r.status, headers: r.headers }); };
const head = (html) => html.slice(0, html.indexOf('</head>'));
const altCount = (html) => (head(html).match(/<link rel="alternate" hreflang=/g) || []).length;
const data = JSON.parse(clustersText);
const hub = data.clusters.find((c) => c.name === 'christmas-events-hub');
const hubLinks = hub.pages.reduce((n, p) => n + p.hreflang.length, 0) + 1;
let passed = 0;
const t = async (name, fn) => { await fn(); passed++; console.log('ok  ', name); };

await t('hub page gets every alternate, x-default and html lang en-US', async () => {
  const r = await get('/christmas-events-for-kids');
  const h = await r.text();
  assert.equal(r.headers.get('x-rtt-hreflang'), 'tagged');
  assert.equal(altCount(h), hubLinks);
  assert.match(h.slice(0, 300), /<html[^>]*lang="en-US"/);
  assert.match(head(h), /hreflang="de-DE" href="https:\/\/www\.rallytakesthetrain\.com\/christmas-events\/weihnachten-mit-kindern-deutschland"/);
  assert.match(head(h), /hreflang="x-default" href="https:\/\/www\.rallytakesthetrain\.com\/christmas-events-for-kids"/);
  assert.equal(r.headers.get('content-length'), null);
});

await t('German page gets the same set and html lang de-DE', async () => {
  const h = await (await get('/christmas-events/weihnachten-mit-kindern-deutschland')).text();
  assert.equal(altCount(h), hubLinks);
  // Only the real <html> element changes; the site's own script comment mentioning <html> is left alone.
  assert.match(h.slice(0, 300), /<html[^>]*lang="de-DE"/);
  assert.doesNotMatch(h.slice(0, 300), /en-US/);
});

await t('trailing slash still matches', async () => {
  const r = await get('/christmas-eve-services-near-me/');
  assert.equal(r.headers.get('x-rtt-hreflang'), 'tagged');
  const h = await r.text();
  assert.match(head(h), /hreflang="fr-CA" href="https:\/\/www\.rallytakesthetrain\.com\/messes-de-noel-quebec-canada\/quebec-et-canada-francais"/);
});

const inlineScripts = (html) => [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)].map((m) => [m[1], m[2]]);

// Nov 30 2026: every HTML page now also gets the large-preview robots tag (mdRobots, for Google Discover); nothing else changes
await t('page not in any cluster passes through byte for byte (plus the large-preview robots tag), no header', async () => {
  const r = await get('/christmas-eve-services/united-states');
  assert.equal(r.headers.get('x-rtt-hreflang'), null);
  // Dec 7 2026: plus the one-line no-analytics-for-automated-browsers script first in <head> (noBotAnalytics)
  assert.equal(await r.text(), M.noDeadline(M.cookieL10nLean(M.sitePrefetch(M.siteDiet(M.minText(M.mdCyberOff(M.mdTopBar(M.mdAdNoteFix(mdRobots(readFileSync(FIX + '/us.html', 'utf8')))))), '/christmas-eve-services/united-states')))));   // Dec 13 2026: plus the site-wide prefetch rules (sitePrefetch) and the lighter cookie banner translator (cookieL10nLean)   // Dec 3 2026: plus siteDiet (code injection blocks only where they run)   // Dec 3 2026: and the Dec 1 deadline text swap (noDeadline, deadline.test.mjs)   // plus the side-rail ad note fix (mdAdNoteFix), on every page
});

await t('tagged pages: every inline script still compiles; only the planned lines differ', async () => {
  const HUBFIX = [["cities: a[5], live: a[6], regs: [], list: []}", "cities: a[5], live: a[6], events: a[7] || 0, regs: [], list: []}"],
    ["plural(n, 'city', 'cities'), 'xn-cta--place');", "(x.events > 0 ? plural(x.events, 'event', 'events') : plural(n, 'city', 'cities')), 'xn-cta--place');"],
    ["fillStyle = dim ? 'rgba(214,226,246,.14)' : 'rgba(214,226,246,.55)'", "fillStyle = dim ? 'rgba(170,176,186,.16)' : 'rgba(170,176,186,.62)'"],
    ...M.HUB_FX_JS_LIST()];   // flagship cities under Near you, linked at their new address (hubFlagshipJs, test/hubflagship.test.mjs)
  // the results line the finder writes on load uses the live totals
  const sh = /setHead\('Christmas around the world', [^;]*?\);/;
  for (const [path, file] of Object.entries(pages)) {
    const r = await get(path);
    const out = await r.text();
    // the stored script that deleted finished events in the browser is removed from city pages on purpose (they now move to a Past section)
    const src0 = readFileSync(file.startsWith('/') ? file : FIX + '/' + file, 'utf8');
    // the events hub: banner blocks out, AdSense on first use of a feature (hubAdsLean, test/hubads.test.mjs)
    // Dec 9 2026: the phone strip's script says "Remove Ads" and opens /ad-free (stripAds, test/topstrip.test.mjs)
    // Dec 11 2026: the ad-free pass's $1 wording reads $4.99 (passPrice, test/passprice.test.mjs)
    const before = inlineScripts(passPrice(stripAds(M.siteDiet(M.noDeadline(path === '/christmas-events-for-kids' ? hubAdsLean(src0) : src0), path))))   // Dec 3 2026: code injection blocks only where they run (siteDiet)
      .filter(([, code]) => !(code.includes('data-rtt-expired') && code.includes('c.remove()') && !out.includes(code)));
    // the address-tap script (goLayer) is added on purpose; it has its own tests in go.test.mjs
    // ...and so is the journey rail on city pages (its own test is in today.test.mjs)
    const after = inlineScripts(out).filter(([attrs]) => !attrs.includes('id="rtt-ft-js"') && !attrs.includes('id="xn-more-js"') && !attrs.includes('id="rtt-rail-fit-js"') && !attrs.includes('id="rtt-xf-hash"') && !attrs.includes('id="rtt-ha-hub"') && !attrs.includes('id="rtt-go-js"') && !attrs.includes('id="rtt-rail-js"') && !attrs.includes('id="rtt-back-name"') && !attrs.includes('id="rtt-ev-from"') && !attrs.includes('id="rtt-md-js"') && !attrs.includes('id="rtt-cta-js"') && !attrs.includes('id="rtt-ag-ld"') && !attrs.includes('id="rtt-alc-js"') && !attrs.includes('id="rtt-perf-js"') && !attrs.includes('id="rtt-prefetch"') && !attrs.includes('id="rtt-prefetch-all"') && !attrs.includes('id="xn-cg-js"') && !attrs.includes('id="rtt-hp-js"'));   // Dec 9 2026: the hub's search pill (hubpill.test.mjs)   // the flagship prefetch rules (pageswr.test.mjs) and the hub's closest-guides script (hubguides.test.mjs, PR #394)   // the mobile perf layer (mdPerf) is checked in today.test.mjs   // the New York format on switched-on cities (MD_PAGES, Denver among them) adds its own scripts, tested in today.test.mjs
    assert.equal(after.length, before.length, path);
    let changed = 0;
    after.forEach(([attrs, code], i) => {
      if (/json/i.test(attrs)) { if (code.trim()) JSON.parse(code); return; } // data blocks may be healed; they must still parse
      if (code !== before[i][1]) {
        // a script whose only change is the live total in the site title is expected and not counted
        const tn = (code.match(/Christmas Events for Kids Near Me 2026: ([\d,]+\+?) Events/) || [])[1];
        if (tn && code === before[i][1].replace(/(Christmas Events for Kids Near Me 2026: )[\d,]+\+?( Events)/g, `$1${tn}$2`)) { new vm.Script(code); return; }
        changed++;
        // the email gates on the filters and map links are switched off on purpose (goLayer)
        const ungate = (x) => x.split('if(XF&&!fgOpen())').join('if(false)').split('function fgHit(x){if(fgOpen())return;').join('function fgHit(x){return;');
        // ...and the sign-up wording no longer promises a confirmation email (mdSignupCopy, its own test in today.test.mjs)
        if (code === M.mdSignupText(ungate(before[i][1]))) { new vm.Script(code); return; }
        if (code === ungate(before[i][1])) { new vm.Script(code); return; }
        let want = M.mdSignupText(ungate(before[i][1])).replace("l.rel='alternate'", "l.rel='x-rtt-hreflang-off'");
        if (code !== want) for (const [a, b] of HUBFIX) want = want.replace(a, b);
        if (code !== want && sh.test(code)) want = want.replace(sh, code.match(sh)[0]);
        // the site title Squarespace puts in its page context carries the live total ("30,179 Events")
        const st = /(Christmas Events for Kids Near Me 2026: )[\d,]+\+?( Events)/g;
        if (code !== want) { const n = (code.match(/Christmas Events for Kids Near Me 2026: ([\d,]+\+?) Events/) || [])[1]; if (n) want = want.replace(st, `$1${n}$2`); }
        if (code !== want) want = want.replace("l.rel='x-rtt-hreflang-off'", "l.rel='alternate'");
        // the share button's text states the page's count ("There are 49 Christmas events for kids...", "12 of them are free"): healed too
        const shareN = (x) => x.replace(/"(?:c_pg|c_ev|fr)": "[^"]*"/g, (m) => m.replace(/\d+/g, 'N'));
        if (code !== want && shareN(code) === shareN(want)) want = code;
        // ...and its event list (D.ev) is rebuilt where the origin's is broken or misses cards (mdShareData, its own test in today.test.mjs)
        const shareEv = (x) => x.replace(/,D=\{"ev": [\s\S]*?, "img": /, ',D={"ev": EV, "img": ');
        if (code !== want && shareEv(shareN(code)) === shareEv(shareN(want))) want = code;
        // the mobile perf layer's two script rewrites (scroll height read once a second, cookie language read once): mdPerf
        if (code !== want && code === M.mdPerfFix(want)) want = code;
        // ...and the side-rail ad note fix in the footer script (mdAdNoteFix, every page)
        if (code !== want && (code === M.mdAdNoteFix(want) || code === M.mdPerfFix(M.mdAdNoteFix(want)))) want = code;
        // the hub's default results heading (hubCopy, test/hubnet.test.mjs): "Christmas events near you"
        const sh2 = /setHead\('Christmas (?:around the world|events near you)', [^;]*?\);/;
        if (code !== want && sh2.test(code)) want = want.replace(sh2, () => code.match(sh2)[0]);
        // Dec 9 2026: the hub's "or try" cities open the site search (hubpill.js), the ones its finder script writes too
        if (code !== want) { const hp = want.replace(/<button type="button" class="xn-hint" data-xn-try="([^"]+)">/g, '<button type="button" class="xn-hint" data-rtt-ss-open data-rtt-ss-how="hub_try" data-rtt-ss-q="$1">'); if (code === hp) want = code; }
        // the footer's cookie banner translator without a page layout per change (cookieL10nLean, every page), with its
        // language read once where the page also gets that (mdPerfFix)
        if (code !== want && (code === M.cookieL10nLean(want) || code === M.mdPerfFix(M.cookieL10nLean(want)) || code === M.cookieL10nLean(M.mdPerfFix(want)))) want = code;
        // Dec 13 2026: the hub's night hero and finder, cheaper on a phone (hubPerf, test/hubperf.test.mjs)
        if (code !== want) { const hm = hubMotionFix(want).text, hp = hm.replace(/<button type="button" class="xn-hint" data-xn-try="([^"]+)">/g, '<button type="button" class="xn-hint" data-rtt-ss-open data-rtt-ss-how="hub_try" data-rtt-ss-q="$1">'); if (code === hm || code === hp) want = code; }
        if (code !== want) { let d = 0; while (d < code.length && code[d] === want[d]) d++; console.log('script differs at', d, '\n  got: ', JSON.stringify(code.slice(Math.max(0, d - 120), d + 240)), '\n  want:', JSON.stringify(want.slice(Math.max(0, d - 120), d + 240))); }   // Dec 9 2026: show where, not 100 KB of script
        assert.equal(code, want, path);
      }
      new vm.Script(code); // throws on a syntax error
    });
    // a page whose sign-up script was ungated (and healed too) may count that script as one more change
    const gated = before.some(([, c]) => c.includes('function fgHit(x){if(fgOpen())return;')) ? 1 : 0;
    // ...and so may the after-signup script whose only change is the wording and the no-confirm redirect (mdSignupText)
    const worded = before.filter(([, c]) => M.mdSignupText(c) !== c && !c.includes('function fgHit(x){if(fgOpen())return;')).length;
    // ...and so may the scripts the mobile perf layer touches (mdPerfFix), on /christmas-events/ pages only
    const perf = path.startsWith('/christmas-events/') ? before.filter(([, c]) => M.mdPerfFix(c) !== c).length : 0;
    const aan = before.filter(([, c]) => M.mdAdNoteFix(c) !== c).length;
    // ...and the hub's scripts made cheaper on a phone (hubPerf, test/hubperf.test.mjs)
    const hperf = path === '/christmas-events-for-kids' ? before.filter(([, c]) => hubMotionFix(c).text !== c).length : 0;
    const cl10n = path.startsWith('/christmas-events/') ? 0 : before.filter(([, c]) => M.cookieL10nLean(c) !== c || M.mdPerfFix(c) !== c).length;
    assert.ok(changed <= (r.headers.get('x-rtt-hreflang') === 'tagged' ? 2 : 1) + gated + worded + perf + aan + hperf + cl10n, path + ' changed ' + changed);
  }
});

await t('HEAD on a clustered page passes through', async () => {
  const r = await get('/christmas-events-for-kids', { method: 'HEAD' });
  assert.equal(r.headers.get('x-rtt-hreflang'), null);
});

await t('old hreflang link tags removed, body anchors untouched', async () => {
  // Temporarily put /with-old-tags into a cluster via a modified data file.
  const h = await (await get('/with-old-tags')).text();
  assert.match(h, /hreflang="fr" href="https:\/\/x\/old"/); // not in a cluster: untouched
});

await t('sitemap on www matches the Python build exactly', async () => {
  const r = await get('/hreflang-sitemap.xml');
  assert.equal(r.headers.get('content-type'), 'application/xml; charset=utf-8');
  const xml = await r.text();
  assert.equal(xml, readFileSync(ROOT + 'hreflang-sitemap.xml', 'utf8'));
});

await t('no analytics from automated browsers: first in <head> on pages, never on Squarespace files or API', async () => {
  const h = await (await getRaw('/christmas-events-for-kids')).text();
  assert.match(h, /<head[^>]*>\s*<script id="rtt-nobot">if\(navigator\.webdriver\)\{window\["ga-disable-G-XZGK9M350Q"\]=true;window\["ga-disable-AW-18500435134"\]=true\}<\/script>/);
  assert.equal((h.match(/id="rtt-nobot"/g) || []).length, 1);
  for (const p of ['/api/commerce/cart', '/s/guide.pdf']) assert.doesNotMatch(await (await getRaw(p)).text(), /rtt-nobot/, p);
});

await t('robots.txt passes through untouched (it has its own route to rally-indexnow)', async () => {
  const r = await get('/robots.txt');
  assert.equal(await r.text(), robots);
  assert.equal(r.headers.get('x-rtt-hreflang'), null);
});

await t('sitemap is built once and reused', async () => {
  const a = await (await get('/hreflang-sitemap.xml')).text();
  const b = await (await get('/hreflang-sitemap.xml')).text();
  assert.equal(a, b);
});

await t('images, POSTs and 404s pass through', async () => {
  const img = await get('/logo.png');
  assert.equal(img.headers.get('content-type'), 'image/png');
  assert.equal(await img.text(), 'PNG');
  assert.equal(img.headers.get('x-rtt-hreflang'), null);
  const post = await get('/form', { method: 'POST', body: 'a=1' });
  assert.equal(await post.text(), 'posted a=1');
  assert.equal(post.headers.get('x-rtt-hreflang'), null);
  const nf = await get('/nope');
  assert.equal(nf.status, 404);
  assert.equal(nf.headers.get('x-rtt-hreflang'), null);
});

await t('site-wide route: Squarespace API and files go straight to the origin; other pages get the page layer', async () => {
  for (const p of ['/api/commerce/cart', '/s/guide.pdf']) {
    const r = await get(p);
    assert.equal(await r.text(), '<html><head><meta name="robots" content="index"></head><body>raw</body></html>', p);
  }
  const g = await get('/gift-guides/test-guide');
  assert.equal(g.status, 200);
  assert.ok((await g.text()).includes('guide'));
});

await t('cache rules: who is cached and who bypasses', async () => {
  const { cachePlan } = await import(new URL('../src/index.js', import.meta.url));
  const R = (url, init = {}) => new Request(url, init);
  const P = SITE + '/christmas-events/houston-tx';
  assert.deepEqual(cachePlan(R(P)), { url: P });
  assert.deepEqual(cachePlan(R(P + '?utm_source=fb&utm_medium=cpc&fbclid=abc')), { url: P });
  assert.deepEqual(cachePlan(R(P + '?offset=12&utm_campaign=x')), { url: P + '?offset=12' });
  assert.deepEqual(cachePlan(R(P, { headers: { cookie: 'crumb=abc; ss_cvr=1; _ga=GA1.1; _fbp=x' } })), { url: P });
  for (const c of ['SiteUserInfo=x', 'SiteUserSecureAuthToken=y', 'a=1; hasCart=true', 'Locked=1', '_acloggedin=1', 'siteUserCrumb=z']) {
    assert.equal(cachePlan(R(P, { headers: { cookie: c } })), null, c);
  }
  for (const q of ['?format=json', '?nochrome=true', '?password=1', '?preview=1']) assert.equal(cachePlan(R(P + q)), null, q);
  assert.equal(cachePlan(R(P, { method: 'POST', body: 'x' })), null);
  assert.equal(cachePlan(R(P, { headers: { authorization: 'Basic x' } })), null);
});

await t('tracking parameters are stripped before Squarespace; signed-in visitors keep the full URL', async () => {
  seen.length = 0;
  await (await get('/christmas-eve-services/united-states?utm_source=news&gclid=1')).arrayBuffer();
  assert.equal(seen.at(-1), SITE + '/christmas-eve-services/united-states');
  await (await get('/christmas-eve-services/united-states?utm_source=news', { headers: { cookie: 'SiteUserInfo=me' } })).arrayBuffer();
  assert.equal(seen.at(-1), SITE + '/christmas-eve-services/united-states?utm_source=news');
});

await t('HTML responses tell browsers to recheck (no-cache); files are left alone', async () => {
  const a = await get('/christmas-eve-services/united-states');
  assert.equal(a.headers.get('cache-control'), 'no-cache');
  await a.arrayBuffer();
  const b = await get('/christmas-events-for-kids');
  assert.equal(b.headers.get('cache-control'), 'no-cache');
  await b.arrayBuffer();
  const img = await get('/logo.png');
  assert.equal(img.headers.get('cache-control'), null);
  await img.arrayBuffer();
});

await t('llms.txt and llms-full.txt are served from GitHub as plain text', async () => {
  const r = await get('/llms.txt');
  const b = await r.text();
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'text/plain; charset=utf-8');
  assert.equal(r.headers.get('x-rtt-llms'), 'github');
  assert.ok(b.startsWith('# Rally Takes the Train\nGH /stridematt/sitemaps/main/llms.txt'));
  const f = await (await get('/llms-full.txt')).text();
  assert.ok(f.includes('GH /stridematt/sitemaps/main/llms-full.txt'));
  const h = await get('/llms.txt', { method: 'HEAD' });
  assert.equal(h.status, 200);
  assert.equal((await h.text()).length, 0);
});

await t('llms.txt: a bad GitHub answer is skipped for the GitHub Pages copy', async () => {
  llmsGithub = 'bad';
  const r = await get('/llms.txt');
  assert.ok((await r.text()).includes('PAGES /llms.txt'));
  llmsGithub = true;
});

await t('llms.txt: both sources down, the last good copy is served', async () => {
  llmsGithub = false; llmsPages = false;
  const r = await get('/llms.txt');
  assert.equal(r.headers.get('x-rtt-llms'), 'saved');
  assert.ok((await r.text()).startsWith('# Rally Takes the Train'));
  llmsGithub = true; llmsPages = true;
});


await t('hub: counts healed from live.json, hreflang still tagged', async () => {
  const r = await get('/christmas-events-for-kids');
  const h = await r.text();
  assert.equal(r.headers.get('x-rtt-hreflang'), 'tagged');
  assert.ok(['healed', 'hit'].includes(r.headers.get('x-rtt-counts')), r.headers.get('x-rtt-counts'));
  const live = JSON.parse(liveText);
  assert.ok(h.includes(`<li><b>${live.total.events.toLocaleString('en-US')}</b>Christmas events</li>`));
  assert.match(h, /events: a\[7\] \|\| 0/);
  assert.equal(altCount(h), hubLinks);
  // Dec 3 2026: the hub is a shared finished page (sharedPage): the second request comes from this data center's copy
  const r2 = await get('/christmas-events-for-kids');
  assert.equal(r2.headers.get('x-rtt-page'), 'hit');
  assert.equal(await r2.text(), h);
});

await t('city page: served as is when nothing is stale today, else healed exactly as runHealer does; state guide is healed', async () => {
  const r = await get('/christmas-events/denver-co');
  const h = await r.text();
  const saved = readFileSync(DYN + 'christmas-events_denver-co.html', 'utf8');
  const want = runHealer('city', saved, JSON.parse(liveText), '/christmas-events/denver-co', refToday());
  // then the address-tap layer (goLayer) runs on every Christmas events page as it goes out
  const gl = (x) => mdRobots(goLayer(x, (h.match(/id="rtt-go-js" data-cfasync="false" data-l="([^"]*)"/) || [])[1] || '') || x);
  assert.equal(r.headers.get('x-rtt-go'), 'on');
  // the hub-search filter link script (xfHash, test/hubsearch.test.mjs) is added on purpose
  if (want === null) assert.equal(h.replace(/<script data-cfasync="false" id="rtt-xf-hash">[\s\S]*?<\/script>/, ''), M.noDeadline(M.cookieL10nLean(M.sitePrefetch(M.siteDiet(M.minText(gl(saved)), '/christmas-events/denver-co')))));
  // the New York format script carries some functions' own source, which the bundle minifies: compare everything else
  else { const noMd = (x) => M.noDeadline(x).replace(/<meta name="googlebot" content="noindex, follow">\n?/, '' /* Dec 9 2026: city pages are held from Google (eventNoGoogle), tested in eventnoindex.test.mjs */).replace(/<script id="rtt-md-js">[\s\S]*?<\/script>/, '').replace(/<script data-cfasync="false" id="rtt-xf-hash">[\s\S]*?<\/script>/, '').replace(/(datetime="\d{4}-\d{2}-\d{2}T)\d{2}:\d{2}/g, '$100:00').replace(/\b\d{1,2}:\d{2} (am|pm)\b/g, '0:00 $1').replace(/\d{1,2}(?:\u00a0| )h(?:\u00a0| )\d{2}/g, '0 h 00'); assert.ok(['healed', 'hit'].includes(r.headers.get('x-rtt-counts')), r.headers.get('x-rtt-counts')); const A1 = noMd(h); let B1 = noMd(M.mdPerf(M.siteDiet(M.minText(M.mdCyberOff(M.mdTopBar(M.mdAdNoteFix(gl(want))))), '/christmas-events/denver-co'))); if (A1 !== B1) B1 = noMd(M.mdPerf(M.siteDiet(M.minText(M.mdCyberOff(M.mdTopBar(M.mdAdNoteFix(gl(runHealer('city', saved, JSON.parse(liveText), '/christmas-events/denver-co', refToday())))))), '/christmas-events/denver-co')));   /* the page says the time of day: a minute can turn over between the two renders */ if (A1 !== B1) { let i = 0; while (i < A1.length && A1[i] === B1[i]) i++; console.log('city page differs at', i, '\n served:', JSON.stringify(A1.slice(i - 200, i + 200)), '\n expected:', JSON.stringify(B1.slice(i - 200, i + 200))); } assert.ok(A1 === B1, 'served city page matches runHealer'); }
  const g = await get('/christmas-events/colorado');
  const gh = await g.text();
  assert.ok(['healed', 'hit'].includes(g.headers.get('x-rtt-counts')));
  assert.match(gh, /See all \d+ events in Denver/);
});

await t('signed-in visitors get their own healed copy (never cached); unknown pages are never healed', async () => {
  const r = await get('/christmas-events/colorado', { headers: { cookie: 'SiteUserInfo=me' } });
  assert.equal(r.headers.get('x-rtt-counts'), 'healed-private');
  assert.match(r.headers.get('cache-control') || '', /private|no-store/);
  await r.arrayBuffer();
  // the hub (like the flagship guides) is the same shared page for signed-in visitors: built without their cookies
  const hb = await get('/christmas-events-for-kids', { headers: { cookie: 'SiteUserInfo=me' } });
  assert.ok(['hit', 'stale', 'shared', 'miss'].includes(hb.headers.get('x-rtt-page')));
  assert.equal(hb.headers.get('set-cookie'), null);
  await hb.arrayBuffer();
  const e = await get('/christmas-events/some-event-page-co');
  assert.equal(e.headers.get('x-rtt-counts'), null);
  await e.arrayBuffer();
});
await t('split sitemap: index with full URLs, files cleaned, new pages listed, raw untouched', async () => {
  const idx = await (await get('/sitemap.xml')).text();
  assert.ok(idx.includes('<loc>https://www.rallytakesthetrain.com/sitemap0.xml</loc>'));
  assert.ok(idx.includes('<loc>https://www.rallytakesthetrain.com/sitemap1.xml</loc>'));
  assert.ok(idx.includes('<loc>https://www.rallytakesthetrain.com/sitemap-new-pages.xml</loc>'));
  assert.doesNotMatch(idx, /<loc>sitemap/);
  const s0 = await get('/sitemap0.xml');
  assert.match(s0.headers.get('content-type'), /xml/);
  const s0t = await s0.text();
  assert.ok(s0t.includes('/blog</loc>') && !s0t.includes('gone-xx'));
  assert.ok(!s0t.includes('brand-new-xx'), 'additions only go in the new-pages file');
  assert.ok((await (await get('/sitemap1.xml')).text()).includes('/christmas-events/denver-co</loc>'));
  const np = await (await get('/sitemap-new-pages.xml')).text();
  assert.ok(np.includes('<loc>https://www.rallytakesthetrain.com/christmas-events/brand-new-xx</loc>') && np.includes('<lastmod>2026-11-24</lastmod>'));
  assert.ok(!idx.includes('sitemap-today-pages.xml'));   // Dec 3 2026: today pages are held out of Google, so the index Google reads leaves their file out
  const tp = await (await get('/sitemap-today-pages.xml')).text();
  assert.ok(tp.includes('/christmas-events/denver-co/this-weekend</loc>') && !(await (await get('/sitemap1.xml')).text()).includes('/this-weekend</loc>'));
  const raw = await (await get('/sitemap.xml', { headers: { 'x-rtt-raw': '1' } })).text();
  assert.equal(raw, sqsSitemaps['/sitemap.xml']);
});

await mf.dispose();

const script = new URL('../dist/index.js', import.meta.url).pathname;
const persist = '/tmp/rtt-hreflang-test-cache-' + process.pid;
const fresh = (cachePersist) => new Miniflare({ modules: true, scriptPath: script, compatibilityDate: '2026-08-01', outboundService: outbound, cachePersist });


githubUp = false; pagesUp = true;
const mf2 = fresh(persist);
await t('GitHub down: GitHub Pages copy is used (and saved)', async () => {
  const r = await mf2.dispatchFetch(SITE + '/christmas-events-for-kids');
  assert.equal(r.headers.get('x-rtt-hreflang'), 'tagged');
  assert.equal(altCount(await r.text()), hubLinks);
  await new Promise((res) => setTimeout(res, 500));
});
await mf2.dispose();

githubUp = false; pagesUp = false;
const mf4 = fresh(persist);
await t('both sources down: last saved copy keeps pages tagged', async () => {
  const r = await mf4.dispatchFetch(SITE + '/christmas-events-for-kids');
  assert.equal(r.headers.get('x-rtt-hreflang'), 'tagged');
  assert.equal(altCount(await r.text()), hubLinks);
});
await mf4.dispose();

const mf5 = fresh(undefined);
await t('both sources down and nothing saved: site still works, untagged', async () => {
  const r = await mf5.dispatchFetch(SITE + '/christmas-events-for-kids');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('x-rtt-hreflang'), null);
  // plus the flagship prefetch rules (flagshipPrefetch, Dec 3 2026), which go on the hub whatever the data sources do
  // the hub's house-ad move (hubHouseAdUp, test/hubsearch.test.mjs) is added on purpose
  // the network's numbers, this weekend and the Dataset (hubnet.js, Dec 3 2026) go on the hub whenever totals are known
  // from any source; they are tested in test/hubnet.test.mjs, so they are taken back out here
  const ldOf = (h) => (h.match(/<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?christmas-events-for-kids#page(?:(?!<\/script>)[\s\S])*?<\/script>/) || [''])[0];
  const unNet = (h, e) => { const la = ldOf(h), le = ldOf(e); if (la && le && h.includes('id="xn-num-css"')) h = h.replace(la, () => le); return h.replace(/<style id="xn-num-css">[\s\S]*?<\/style>/, '').replace(/<link rel="alternate" type="text\/markdown" href="\/christmas-events-for-kids\.md"[^>]*>/, '').replace(/<div class="xn-num" id="by-the-numbers">[\s\S]*?<\/p><\/div>/, '').replace(/<section class="rtt-hx__sec xn-wk" id="this-weekend"[\s\S]*?<\/section>/, '').replace('<a href="#this-weekend">This weekend</a>', '').replace(/<script data-cfasync="false" id="xn-wk-js">[\s\S]*?<\/script>/, ''); };
  const exp5 = M.noDeadline(M.flagshipPrefetch(M.siteDiet(M.minText(M.mdCyberOff(M.mdTopBar(M.mdAdNoteFix(mdRobots(hubAdsLean(readFileSync(FIX + '/christmas-events-for-kids.html', 'utf8'))))))), '/christmas-events-for-kids')));
  const act5 = unNet((await r.text()).replace(AFFNG, '').replace(/<script id="rtt-aff-nogate">[^<]*<\/script>/, '').replace(/<script data-cfasync="false" id="rtt-ha-hub">[\s\S]*?<\/script>/, ''), exp5);
  if (!act5.includes('id="xn-how-css"')) assert.equal(act5, exp5);
  else {
    // the hub's copy (hubCopy, test/hubnet.test.mjs) rewrites words in place, so here the page must keep every section
    // and its heading, with nothing lost
    const ids = (h) => [...h.matchAll(/<(?:section|h1|h2)\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]).join(',');
    assert.equal(ids(act5), ids(exp5));
    // Dec 9 2026: 3% (was 2%): the search pill's styles (hubpill.js) and the hub's links straight to the guides (longer addresses, PR #996)
    assert.ok(Math.abs(act5.length - exp5.length) < exp5.length * 0.03, act5.length + ' vs ' + exp5.length);
    assert.equal((act5.match(/<details>/g) || []).length - (exp5.match(/<details>/g) || []).length, (act5.match(/<summary>(?:What Christmas events are on this weekend|Are there free Christmas events) near me\?<\/summary>/g) || []).length);
  }
  const sm = await mf5.dispatchFetch(SITE + '/hreflang-sitemap.xml');
  assert.equal(sm.headers.get('x-rtt-hreflang'), null);
});
await mf5.dispose();
githubUp = true; pagesUp = true;

// Existing hreflang link tags on a clustered page are replaced, not doubled.
githubUp = true;
const modified = JSON.parse(clustersText);
modified.clusters.push({ name: 'test', x_default: SITE + '/with-old-tags', pages: [
  { url: SITE + '/with-old-tags', hreflang: ['en'] }, { url: SITE + '/nope', hreflang: ['de'] }] });
const modText = JSON.stringify(modified);
const mf3 = new Miniflare({ modules: true, scriptPath: new URL('../dist/index.js', import.meta.url).pathname, compatibilityDate: '2026-08-01',
  outboundService: async (req) => new URL(req.url).hostname === 'raw.githubusercontent.com' ? new Response(modText) : outbound(req) });
await t('existing hreflang link tags replaced, anchors in body kept', async () => {
  const h = await (await mf3.dispatchFetch(SITE + '/with-old-tags')).text();
  assert.doesNotMatch(h, /https:\/\/x\/old/);
  assert.equal(altCount(h), 3);
  assert.match(h, /<a hreflang="de" href="\/x">/);
});
await mf3.dispose();

// The hub total from the events directory (D1 binding EVENTS_DB), end to end in the Workers runtime.
const mfEvents = new Miniflare({ modules: true, scriptPath: new URL('../dist/index.js', import.meta.url).pathname, compatibilityDate: '2026-08-01',
  d1Databases: ['EVENTS_DB'], outboundService: outbound });
const eventsDb = await mfEvents.getD1Database('EVENTS_DB');
// the live schema the count query reads: events by page, pages by place, places by country (see DB_SQL in src/index.js)
await eventsDb.exec("CREATE TABLE events (event_id TEXT, status TEXT, first_date TEXT, end_date TEXT, is_free INTEGER, slug TEXT, country TEXT, cc TEXT)");
await eventsDb.exec("CREATE TABLE pages (slug TEXT, place_id TEXT)");
await eventsDb.exec("CREATE TABLE places (place_id TEXT, country_iso2 TEXT, subdivision_iso TEXT)");
await eventsDb.exec("CREATE TABLE rtt_counts_cache (k TEXT PRIMARY KEY, v TEXT, at INTEGER)");
await eventsDb.exec("INSERT INTO pages VALUES ('denver-co', 'p-denver')");
await eventsDb.exec("INSERT INTO places VALUES ('p-denver', 'US', 'US-CO')");
const crawlTotal = JSON.parse(liveText).total.events;
const dbRows = [];
for (let i = 0; i < crawlTotal + 7; i++) dbRows.push(`('RTT-${i}','live','2099-12-01','',${i % 3 === 0 ? 1 : 0},'denver-co','','co')`);
// an event that already happened still counts (the total never drops as dates pass); a gone page and a repeat id do not
dbRows.push("('RTT-past','live','2000-01-01','2000-01-02',1,'denver-co','','co')", "('RTT-gone','gone','2099-12-01','',1,'denver-co','','co')", "('RTT-0','live','2099-12-01','',1,'denver-co','','co')");
for (let i = 0; i < dbRows.length; i += 500) await eventsDb.exec(`INSERT INTO events VALUES ${dbRows.slice(i, i + 500).join(',')}`);
await t('hub shows the events directory count (unique live events, past ones included)', async () => {
  const r = await mfEvents.dispatchFetch(SITE + '/christmas-events-for-kids');
  const h = await r.text();
  assert.equal(r.headers.get('x-rtt-count-source'), 'db');
  assert.match(h, new RegExp(`${(crawlTotal + 8).toLocaleString('en-US')} Christmas events`));
});
await mfEvents.dispose();

// The scheduler in the runtime: the cron starts GitHub jobs and the status page reports it.
const ghCalls = [];
const mfSched = new Miniflare({ modules: true, scriptPath: new URL('../dist/index.js', import.meta.url).pathname, compatibilityDate: '2026-08-01',
  kvNamespaces: ['SCHEDULER_KV'], bindings: { GH_DISPATCH_TOKEN: 'test-token' },
  outboundService: async (req) => {
    const u = new URL(req.url);
    if (u.hostname === 'api.github.com') {
      if (u.pathname.endsWith('/dispatches')) { ghCalls.push({ path: u.pathname, body: await req.json(), auth: req.headers.get('authorization') }); return new Response(null, { status: 204 }); }
      return new Response(JSON.stringify({ workflow_runs: [] }));
    }
    return outbound(req);
  } });
await t('scheduler: the cron starts the due GitHub job and the status page shows it', async () => {
  const w = await mfSched.getWorker();
  await w.scheduled({ cron: '*/10 * * * *', scheduledTime: new Date('2026-11-27T06:20:00Z') });
  assert.equal(ghCalls.length, 1);
  assert.match(ghCalls[0].path, /workflows\/hreflang\.yml\/dispatches$/);
  assert.deepEqual(ghCalls[0].body, { ref: 'main', inputs: { mode: 'full' } });
  assert.equal(ghCalls[0].auth, 'Bearer test-token');
  const r = await mfSched.dispatchFetch(SITE + '/christmas-rtt-scheduler.json');
  const st = await r.json();
  assert.equal(st.tokenSet, true);
  assert.equal(st.jobs['hreflang-full'].action, 'started');
  assert.doesNotMatch(JSON.stringify(st), /test-token/);
  assert.equal(r.headers.get('x-robots-tag'), 'noindex');
});
await mfSched.dispose();

console.log(`\n${passed} tests passed`);
