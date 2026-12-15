// 404s with a clear replacement become 301s (src/rescue.js, Dec 6 2026). Run: node test/rescue.test.mjs
import { rescue404 } from '../src/rescue.js';
import assert from 'node:assert/strict';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const PAGES = [
  { slug: 'breakfast-with-santa-castle-rock-co', path: '/christmas-events/breakfast-with-santa-castle-rock-co', kind: 'event', status: 'gone', place_id: 'US-CO/castle-rock', lang: 'en-US' },
  { slug: 'castle-rock-co', path: '/christmas-events/castle-rock-co', kind: 'city', status: 'live', role: 'main', place_id: 'US-CO/castle-rock', lang: 'en-US' },
  { slug: 'kodomo-christmas-hiroshima', path: '/christmas-events/kodomo-christmas-hiroshima', kind: 'city', status: 'live', role: 'main', place_id: 'JP/hiroshima', lang: 'ja-JP' },
  { slug: 'new-hope-pa', path: '/christmas-events/new-hope-pa', kind: 'city', status: 'live', role: 'main', place_id: 'US-PA/new-hope', lang: 'en-US' },
  { slug: 'noel-avec-les-enfants-colmar', path: '/christmas-events/noel-avec-les-enfants-colmar', kind: 'city', status: 'live', role: 'main', place_id: 'FR/colmar', lang: 'fr-FR' },
  { slug: 'christmas-in-colmar-with-kids', path: '/christmas-events/christmas-in-colmar-with-kids', kind: 'city', status: 'live', role: 'main', place_id: 'FR/colmar', lang: 'en-US' },
  { slug: 'weihnachten-mit-kindern-aachen', path: '/christmas-events/weihnachten-mit-kindern-aachen', kind: 'city', status: 'live', role: 'main', place_id: 'DE/aachen', lang: 'de-DE' },
  { slug: 'rochester-mi', path: '/christmas-events/rochester-mi', kind: 'city', status: 'live', role: 'main', place_id: 'US-MI/rochester', lang: 'en-US' },
  { slug: 'new-braunfels-tx', path: '/christmas-events/new-braunfels-tx', kind: 'city', status: 'live', role: 'main', place_id: 'US-TX/new-braunfels', lang: 'en-US' },
];
const db = { prepare: (sql) => ({ bind: (...a) => ({ first: async () => {
  if (/WHERE path=\?1 AND status='live'/.test(sql)) return PAGES.find((p) => p.path === a[0] && p.status === 'live') ? { 1: 1 } : null;
  if (/WHERE slug=\?1/.test(sql)) { const p = PAGES.find((x) => x.slug === a[0]); return p ? { place_id: p.place_id, lang: p.lang } : null; }
  if (/kind='city'/.test(sql)) { const c = PAGES.filter((p) => p.kind === 'city' && p.status === 'live' && p.place_id === a[0]);
    c.sort((x, y) => (y.lang === a[1]) - (x.lang === a[1]) || (/^en/.test(y.lang)) - (/^en/.test(x.lang))); return c[0] ? { path: c[0].path } : null; }
  return null; } }) }) };
const env = { EVENTS_DB: db };
const moves = { to: new Map([['/christmas-events/castle-rock-co', '/colorado-events/castle-rock/best-christmas-activities']]) };

await t('a removed event goes to its city guide, after the city moved to its flagship guide', async () => {
  assert.equal(await rescue404('/christmas-events/breakfast-with-santa-castle-rock-co', env, null, moves), '/colorado-events/castle-rock/best-christmas-activities');
});
await t('a city spelled in the address: hiroshima-jp, new-hope-pa-christmas-events', async () => {
  assert.equal(await rescue404('/christmas-events/hiroshima-jp', env, null, moves), '/christmas-events/kodomo-christmas-hiroshima');
  assert.equal(await rescue404('/christmas-events/new-hope-pa-christmas-events', env, null, moves), '/christmas-events/new-hope-pa');
});
await t('a country code that is also a state (de), and an event whose address ends with its city', async () => {
  assert.equal(await rescue404('/christmas-events/aachen-de', env, null, moves), '/christmas-events/weihnachten-mit-kindern-aachen');
  assert.equal(await rescue404('/christmas-events/ben-sharkey-christmas-show-rochester-mi', env, null, moves), '/christmas-events/rochester-mi');
});
await t('a weekend page that does not exist goes to the live page it hangs off', async () => {
  assert.equal(await rescue404('/christmas-events/noel-avec-les-enfants-colmar/this-weekend', env, null, moves), '/christmas-events/noel-avec-les-enfants-colmar');
});
await t('old Gruene addresses go to New Braunfels', async () => {
  assert.equal(await rescue404('/texas-christmas-gruene-new-braunfels-cowboy-kringle/', env, null, moves), '/christmas-events/new-braunfels-tx');
});
await t('blog tag pages for a state go to its train guide; others stay 404', async () => {
  assert.equal(await rescue404('/blog/tag/New%20York', env, null, moves), '/blog/christmas-train-ride-new-york');
  assert.equal(await rescue404('/blog/tag/Wisconsin', env, null, moves), '/blog/christmas-train-ride-wisconsin');
  assert.equal(await rescue404('/blog/tag/Santa', env, null, moves), null);
});
await t('cut-off hub addresses; too short or ambiguous stays 404', async () => {
  assert.equal(await rescue404('/christmas-train-rid', env, null, moves), '/christmas-train-rides');
  assert.equal(await rescue404('/christmas-live-around-the-', env, null, moves), '/christmas-live-around-the-world');
  assert.equal(await rescue404('/christmas-', env, null, moves), null);
});
await t('near-a-city train pages: the state guide when it has run out of rides (no redirect while it still has enough)', async () => {
  const r = await rescue404('/christmas-train-rides/near/milwaukee', env, null, moves);
  assert.ok(r === null || r === '/blog/christmas-train-ride-wisconsin', String(r));
  assert.equal(await rescue404('/christmas-train-rides/near/atlantis', env, null, moves), '/christmas-train-rides');
});
await t('junk stays 404: /null, quotes, unknown places', async () => {
  assert.equal(await rescue404('/christmas-events/null', env, null, moves), null);
  assert.equal(await rescue404("/christmas-events/'+CL+'upload/x.jpg", env, null, moves), null);
  assert.equal(await rescue404('/christmas-events/c2FudGEtcG', env, null, moves), null);
  assert.equal(await rescue404('/christmas-events/atlantis-zz', env, null, moves), null);
});
await t('Google Alerts links with "&" where "?" belongs go to the page before the tags (Dec 15 2026)', async () => {
  assert.equal(await rescue404('/christmas-events/rochester-hills-mi/this-weekend&source=alertsmail&hl=en&gl=US&msgid=MzC0NTk0N' + 'x'.repeat(300), env, null, moves), '/christmas-events/rochester-hills-mi/this-weekend');
  assert.equal(await rescue404('/michigan-events/oakland-macomb/best-christmas-activities/&source=alertsmail', env, null, moves), '/michigan-events/oakland-macomb/best-christmas-activities');
  assert.equal(await rescue404('/christmas-events/rock-n-roll', env, null, moves), null);
});
await t('a new-style weekend address for a city whose weekend page has not moved yet goes to the old one (Dec 15 2026)', async () => {
  const mv = { to: new Map([['/christmas-events/greensboro-nc', '/north-carolina-events/greensboro/best-christmas-activities']]),
    from: new Map([['/north-carolina-events/greensboro/best-christmas-activities', '/christmas-events/greensboro-nc']]) };
  assert.equal(await rescue404('/north-carolina-events/greensboro/best-christmas-activities/this-weekend', env, null, mv), '/christmas-events/greensboro-nc/this-weekend');
  assert.equal(await rescue404('/north-carolina-events/nowhere/best-christmas-activities/this-weekend', env, null, mv), null);
});
console.log(`${n} passed`);
