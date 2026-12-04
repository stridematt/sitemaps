// The hub finder's search help (src/hubsearch.js), run on the stored finder script in a browser-like page (Dec 3 2026).
// Run: node test/hubsearch.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { hubFlagshipJs, xfHash, XN_Z3 } from '../src/index.js';

const FINDER = readFileSync(new URL('./fixtures/hub-finder.js', import.meta.url), 'utf8');
const DATA = readFileSync(new URL('./fixtures/hub-finder-data.json', import.meta.url), 'utf8');
const SKEL = `<article id="rtt-christmas-events-kids"><input id="xn-q"><button id="xn-clear"></button><select id="xn-country"></select>
<span id="xn-region-wrap" hidden><label id="xn-region-label"></label><select id="xn-region"></select></span><ul id="xn-hints"><li></li></ul>
<div id="xn-results"><nav id="xn-trail"></nav><h2 id="xn-head" tabindex="-1"></h2><p id="xn-sub"></p><p id="xn-stat"></p><p id="xn-status"></p><div id="xn-out"></div></div></article>`;
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };

function page(loc) {
  const dom = new JSDOM(`<body>${SKEL}<script type="application/json" id="xn-data">${DATA}</script></body>`, { runScripts: 'outside-only', url: 'https://www.rallytakesthetrain.com/christmas-events-for-kids' });
  const w = dom.window;
  w.requestAnimationFrame = () => 0; w.scrollBy = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = () => ({ matches: false, addEventListener() {} });
  Object.defineProperty(w.navigator, 'languages', { value: ['en-US'] });
  w.fetch = async (u) => ({ ok: !!loc, json: async () => loc });
  w.eval(hubFlagshipJs(FINDER));
  const q = async (text) => {
    const inp = w.document.getElementById('xn-q'); inp.value = text; inp.dispatchEvent(new w.Event('input'));
    await new Promise((r) => setTimeout(r, 20));
    const d = w.document;
    return { head: d.getElementById('xn-head').textContent, top: (d.querySelector('#xn-out [data-xn-top]') || {}).textContent || '',
      links: [...d.querySelectorAll('#xn-out a[data-xn-city]')].map((a) => a.getAttribute('href')), html: d.getElementById('xn-out').innerHTML };
  };
  return q;
}
const HOU = { lat: 29.76, lng: -95.37 };

await t('city names still work exactly as before, and a strong match on what was typed wins', async () => {
  const q = page(HOU);
  assert.match((await q('houston')).top, /Houston/);
  assert.match((await q('Houston TX')).top, /Houston/);
  const sr = await q('santa rosa'); assert.match(sr.top, /Santa Rosa/); assert.ok(!sr.links[0].includes('#'));
  assert.match((await q('london')).top, /London/);
});

await t('"near me" and filler words list the closest guides by approximate location', async () => {
  const q = page(HOU);
  for (const s of ['christmas events near me', 'near me', 'christmas events for kids']) {
    const r = await q(s);
    assert.equal(r.head, 'Christmas events near you', s);
    assert.match(r.links[0], /houston-tx$/, s);
  }
});

await t('a kind of event opens each guide on its filter; trains and Christmas Eve link their own guides', async () => {
  const q = page(HOU);
  const s = await q('santa'); assert.equal(s.head, 'Santa visits near you'); assert.match(s.links[0], /houston-tx#xf-santa$/);
  assert.ok(s.html.includes('Places named'), 'places named Santa still listed');
  assert.match((await q('santa houston')).links[0], /houston-tx#xf-santa$/);
  assert.match((await q('christmas lights dallas')).links[0], /dallas-tx#xf-lights$/);
  assert.match((await q('nutcracker')).links[0], /#xf-show$/);
  const pe = await q('polar express'); assert.ok(pe.html.includes('href="/christmas-train-rides"'));
  assert.ok((await q('christmas eve service')).html.includes('href="/christmas-eve-services-near-me"'));
});

await t('ZIP codes list the closest guides', async () => {
  const q = page(null);
  const z = await q('77002'); assert.equal(z.head, 'Christmas events near 77002'); assert.match(z.links[0], /houston-tx$/);
  assert.match((await q('10001-1234')).links[0], /new-york/);
  assert.equal((await q('santa 60614')).head, 'Santa visits near 60614');
  assert.equal((await q('770')).head, 'Keep typing your ZIP code');
  assert.equal(Object.keys(XN_Z3).length > 800, true);
});

await t('metro names and nicknames go to their cities', async () => {
  const q = page(HOU);
  for (const [s, want] of [['dfw', /dallas-tx/], ['kc', /kansas-city-mo/], ['nola', /new-orleans-la/], ['okc', /oklahoma-city-ok/], ['tampa bay', /tampa-fl/], ['orange county', /anaheim-ca/], ['twin cities', /minneapolis-mn/], ['ft worth', /fort-worth-tx/]])
    assert.match((await q(s)).links[0], want, s);
});

await t('fuzzy matches start with the same letter; no match lists nearby guides', async () => {
  const q = page(HOU);
  assert.match((await q('denvr')).top, /Denver/);
  const x = await q('xyzzy'); assert.match(x.head, /No guide matches/); assert.match(x.links[0], /houston-tx$/);
  const oc = await q('qqqq county'); assert.ok(!/Salt Lake/.test(oc.top));
});

await t('city guides open on the filter named in the link', async () => {
  const h = '<body><button class="rtt-xf__chip" data-xf-type="santa"></button></body>';
  const o = xfHash(h); assert.ok(o.includes('id="rtt-xf-hash"')); assert.equal(xfHash(o), o);
  assert.equal(xfHash('<body>no chips</body>'), '<body>no chips</body>');
  const dom = new JSDOM(o.replace('<button', '<button aria-pressed="false"'), { runScripts: 'dangerously', url: 'https://x.test/c#xf-santa', beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; } });
  const b = dom.window.document.querySelector('button'); let clicks = 0;
  b.addEventListener('click', () => { clicks++; b.setAttribute('aria-pressed', 'true'); });
  await new Promise((r) => setTimeout(r, 700));
  assert.equal(clicks, 1); assert.equal(b.getAttribute('aria-pressed'), 'true');
});

console.log(`\n${n} hub search tests passed`);
