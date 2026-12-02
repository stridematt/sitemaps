// Shared scripts and styles moved out of big pages into cached files. Run: node test/assets.test.mjs
import { externalize, serveAsset, EXT_SEEN } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const store = new Map(); let puts = 0;
const kv = { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => { puts++; store.set(k, v); } };
const big = (s) => s + ' '.repeat(1600);
const page = `<html><head><style id="a-css" media="screen">${big('.a{color:red}')}</style>
<style>${big('.bg{background:url(img/x.png)}')}</style><style>${big(`.q{background:url('https://x.com/a.png')} .d{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E")}`)}</style><style>.tiny{}</style>
<script type="application/ld+json">${big('{"@type":"Event"}')}</script>
<script id="data" type="application/json">${big('{"x":1}')}</script>
<script async data-cfasync="false">${big('window.A=1;')}</script>
<script type="module" async>${big('import("/x.js");')}</script>
<script src="/ext.js"></script></head><body>
<svg><style>${big('.s{}')}</style></svg><noscript><style>${big('.n{}')}</style></noscript>
<!-- <script>${big('commented()')}</script> --><p>Body text</p><script>${big('var icon="<svg viewBox=0><path/></svg>"; var c="<!-- x -->";')}</script><script>${big('document.write("x")')}</script></body></html>`;

await t('large scripts and styles become files, in place, with the same attributes', async () => {
  const { html, moved } = await externalize(page, kv);
  assert.equal(moved, 6, 'absolute https: and data: urls move; a script with <svg> or <!-- in its text moves');
  assert.match(html, /<link rel="stylesheet" href="\/rtt\/s\/[0-9a-f]{24}\.css" id="a-css" media="screen">/);
  assert.match(html, /<script data-cfasync="false" src="\/rtt\/s\/[0-9a-f]{24}\.js"><\/script>/, 'async dropped: an inline script ran in place');
  assert.match(html, /<script type="module" async src="\/rtt\/s\/[0-9a-f]{24}\.js"><\/script>/, 'module keeps its attributes');
  assert.ok(html.indexOf('/rtt/s/') < html.indexOf('<p>Body text</p>') && html.lastIndexOf('/rtt/s/') > html.indexOf('<p>Body text</p>'), 'order kept');
  assert.equal(store.size, 6);
});
await t('structured data, JSON, small blocks, relative CSS urls, SVG, noscript and comments stay inline', async () => {
  const { html } = await externalize(page, kv);
  for (const s of ['application/ld+json">', 'type="application/json">', '.tiny{}', 'url(img/x.png)', '<svg><style>', '<noscript><style>', 'commented()', '<script src="/ext.js"></script>']) assert.ok(html.includes(s), s);
});
await t('a file is stored once and served with a long cache', async () => {
  const before = puts; EXT_SEEN.clear();
  const { html } = await externalize(page, kv);
  assert.equal(puts, before, 'already in KV: no new writes');
  const href = html.match(/\/rtt\/s\/[0-9a-f]{24}\.js/)[0];
  const r = await serveAsset(href, kv, 'GET');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /javascript/);
  assert.match(r.headers.get('cache-control'), /immutable/);
  assert.match(await r.text(), /window\.A=1/);
  assert.equal((await serveAsset('/rtt/s/../x.js', kv, 'GET')).status, 404);
  assert.equal((await serveAsset('/rtt/s/000000000000000000000000.js', kv, 'GET')).status, 404);
});
await t('a block that cannot be stored stays inline, unchanged', async () => {
  EXT_SEEN.clear();
  const bad = { get: async () => null, put: async () => { throw new Error('kv down'); } };
  const { html, moved } = await externalize(page, bad);
  assert.equal(moved, 0);
  assert.equal(html, page);
});
console.log(n, 'passed');
