// The "Watch Christmas Eve live" section of a city guide, built from the same D1 rows as the church pages.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
let DatabaseSync; try { ({ DatabaseSync } = await import('node:sqlite')); } catch (e) { }
const ce = (f) => new URL('../../tools/ce/' + f, import.meta.url);
if (!DatabaseSync || !existsSync(ce('out/videos.sql'))) { console.log('skip guide watch tests'); process.exit(0); }
const { guideWatch, injectGuideWatch } = await import('../src/guide-watch.js');
const db = new DatabaseSync(':memory:');
for (const f of ['schema.sql', 'out/new-york-ny.sql', 'out/profiles.sql', 'out/videos.sql']) db.exec(readFileSync(ce(f), 'utf8'));
const q = (sql, ...a) => db.prepare(sql).all(...a);
const C = 'new-york-ny', IN = "church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?)";
const profiles = {}; for (const x of q("SELECT profile_id, json FROM ce_profiles WHERE kind = 'church' AND profile_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?)", C)) profiles[x.profile_id] = JSON.parse(x.json);
const build = () => guideWatch({ cityName: 'New York City', city: { guide_path: '/christmas-eve-services/new-york-ny' }, churches: q('SELECT * FROM ce_churches WHERE city_id = ?', C),
  services: q("SELECT church_id, start_time, title FROM ce_services WHERE service_date = '2026-12-24' AND status = 'live' AND verified = 1 AND start_time IS NOT NULL AND " + IN, C),
  videos: q("SELECT * FROM ce_videos WHERE status = 'live' AND " + IN + ' ORDER BY rank, published_at DESC', C), profiles, streams: q('SELECT * FROM ce_streams WHERE ' + IN, C), date: '2026-12-24', off: -300, tzLabel: 'Eastern' });
const page = '<html><head></head><body><section class="c2q-hero"><div class="c2q-cta"><a class="c2q-btn p" href="#c2q-times">See the times</a></div></section><section class="c2q-sec" aria-labelledby="c2q-times"><h2 id="c2q-times">x</h2></section><section class="c2q-sec" aria-labelledby="c2q-day"><h2 id="c2q-day">Christmas Day</h2></section></body></html>';
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };

await t('NYC guide gets a watch section after the times, with every streamed service and one replay per church', async () => {
  const h = injectGuideWatch(page, build());
  assert.ok(h.indexOf('id="c2w"') > h.indexOf('c2q-times') && h.indexOf('id="c2w"') < h.indexOf('c2q-day'));
  assert.match(h, /<style id="c2w-css">/); assert.ok(h.indexOf('c2w-css') < h.indexOf('</head>'));
  assert.match(h, /href="#c2w">Watch live<\/a>/);
  const D = JSON.parse(h.match(/id="c2w-data">(.*?)<\/script>/)[1]);
  const bart = D.svc.filter((s) => s.c === "St. Bartholomew's Church").map((s) => s.t + ' ' + s.v);
  assert.deepEqual(bart, ['16:00 Ejp6EWts71w', '19:00 -VW90V1NFOA']);
  assert.ok(D.svc.filter((s) => s.c === 'Plymouth Church').every((s) => /^https:\/\/boxcast\.tv\/view-embed\//.test(s.e)));
  const sec = h.slice(h.indexOf('id="c2w"'), h.indexOf('c2q-day'));
  // every schedule button names the church and stays on Rally
  const btns = [...sec.matchAll(/<a class="c2w-btn[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(([a, href, l]) => [a, href, l.replace(/<[^>]+>/g, '')]);
  assert.ok(btns.length >= 15);
  for (const [, href, label] of btns) { assert.match(href, /^https:\/\/www\.rallytakesthetrain\.com\/churches\//); assert.doesNotMatch(label, /^(Church site|On Facebook|Watch here)$/); }
  assert.ok(btns.some(([, , l]) => l === "Stream from Holy Trinity") && btns.some(([, , l]) => l === 'Watch Trinity'));
  const ld = JSON.parse(h.match(/<script type="application\/ld\+json">(\{"@context"[^<]*?c2w[^<]*?|\{"@context":"https:\/\/schema.org","@graph":\[\{"@type":"VideoObject"[\s\S]*?)<\/script>/)[1]);
  const vs = ld['@graph'];
  assert.ok(vs.length >= 10 && vs.every((v) => v['@type'] === 'VideoObject' && v.thumbnailUrl && v.uploadDate && v.embedUrl));
  assert.ok(vs.filter((v) => v.publication && v.publication.isLiveBroadcast).length >= 4);
  assert.doesNotMatch(h.slice(h.indexOf('id="c2w"'), h.indexOf('c2q-day')).replace(/https?:[^"' )]+/g, ''), /magical|[–—]|!<|! /);
});

await t('running twice adds nothing more', async () => {
  const w = build(), a = injectGuideWatch(page, w), b = injectGuideWatch(a, w);
  assert.equal(a, b);
});
console.log('# pass', n);
