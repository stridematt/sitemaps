// The hub's finder data moves to its own file and the finder still runs on it (Dec 3 2026).
// Run: node test/hubdata.test.mjs
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { hubDataOut, siteDiet, serveAsset } from '../src/index.js';

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const kvOf = () => { const m = new Map(); return { m, get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); } }; };
const D = { c: [['US', 'United States']], p: Array.from({ length: 900 }, (_, i) => ['City ' + i, '', '', 0, 'TX', i, 'en:c' + i]) };
const RL = '08c5a607686737a74e0d31aa-text/javascript';
const FINDER = `
(function () {
  var root = document.getElementById('rtt-christmas-events-kids'), dataEl = document.getElementById('xn-data');
  if (!root || !dataEl) return;
  var D; try { D = JSON.parse(dataEl.textContent); } catch (e) { return; }
  window.__ran = D.p.length;
})();`;
const page = `<html><head><title>x</title></head><body><div id="rtt-christmas-events-kids"></div><script type="application/json" id="xn-data">${JSON.stringify(D)}</script> <script type="${RL}">${FINDER}</script></body></html>`;

await t('data leaves the page, stored under its hash, finder wrapped', async () => {
  const kv = kvOf();
  const r = await hubDataOut(page, kv);
  assert.ok(r.moved > 20000);
  const m = r.html.match(/<script type="application\/json" id="xn-data" data-src="(\/rtt\/s\/([0-9a-f]{24})\.json)"><\/script>/);
  assert.ok(m, 'empty data block with data-src');
  assert.ok(r.html.includes(`<link rel="preload" href="${m[1]}" as="fetch"`));
  assert.equal(kv.m.get(m[2] + '.json'), JSON.stringify(D));
  assert.ok(r.html.includes(`<script type="${RL}">(function(){var el=document.getElementById('xn-data');function run(){`));
  assert.ok(r.html.length < page.length - 20000);
  // the wrapped finder fetches the file, fills the block and runs the original code
  const script = r.html.match(/<script type="08c5[^"]*">([\s\S]*?)<\/script>/)[1];
  const el = { textContent: '', getAttribute: (k) => (k === 'data-src' ? m[1] : null) };
  const win = {};
  const ctx = { window: win, setTimeout, document: { getElementById: (id) => (id === 'xn-data' ? el : id === 'rtt-christmas-events-kids' ? {} : null) },
    fetch: async (u) => ({ ok: true, text: async () => kv.m.get(u.split('/').pop()) }) };
  win.fetch = ctx.fetch; ctx.window = win;
  vm.runInNewContext(script, ctx);
  await new Promise((s) => setTimeout(s, 20));
  assert.equal(win.__ran, 900);
});

await t('idempotent and safe: second pass, small data, or no finder changes nothing', async () => {
  const kv = kvOf();
  const once = (await hubDataOut(page, kv)).html;
  assert.equal((await hubDataOut(once, kv)).html, once);
  const small = `<script type="application/json" id="xn-data">{"c":[]}</script><script>${FINDER}</script>`;
  assert.equal((await hubDataOut(small, kv)).html, small);
  const noFinder = page.replace(FINDER, 'var a=1;');
  assert.equal((await hubDataOut(noFinder, kv)).html, noFinder);
});

await t('a file that cannot be stored leaves the page as it was', async () => {
  const kv = { get: async () => { throw new Error('down'); }, put: async () => {} };
  const other = page.replace('City 0"', 'Town 0"');
  assert.ok((await hubDataOut(other, kv)).html === other);
});

await t('json files are served with a json type', async () => {
  const kv = kvOf(); kv.m.set('0123456789abcdef01234567.json', '{"a":1}');
  const r = await serveAsset('/rtt/s/0123456789abcdef01234567.json', kv, 'GET');
  assert.equal(r.status, 200); assert.match(r.headers.get('content-type'), /application\/json/);
  assert.equal(await r.text(), '{"a":1}');
});

await t('organizer script: off the hub, kept on events and organizer pages', async () => {
  const s = '<script id="rtt-org-l10n">var x=1;</script>';
  assert.equal(siteDiet(s, '/christmas-events-for-kids'), '');
  assert.equal(siteDiet(s, '/christmas-events/united-kingdom'), s);
  assert.equal(siteDiet(s, '/christmas-events'), s);
  assert.equal(siteDiet(s, '/verify-your-christmas-event'), s);
});

console.log(`\n${n} hub data tests passed`);
