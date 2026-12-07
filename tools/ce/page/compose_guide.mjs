// Local copy of a city guide as the Worker serves it with the database-built design (renderGuidePage + applyChurchPage).
// Usage: node --no-warnings tools/ce/page/compose_guide.mjs <city_id> [variant] <raw.html> <out.html>
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { applyChurchPage } from '../../../worker/src/church-edge.js';
import { renderGuidePage } from '../../../worker/src/city-guide-edge.js';
import { GUIDE_TRADITIONS } from '../../../worker/src/guide-page.js';
const a = process.argv.slice(2); const cid = a[0], variantKey = a.length > 3 ? a[1] : null, rawF = a[a.length - 2], outF = a[a.length - 1];
const ce = (f) => new URL('../' + f, import.meta.url);
const db = new DatabaseSync(':memory:');
db.exec(readFileSync(ce('schema.sql'), 'utf8')); db.exec(readFileSync(ce('out/' + cid + '.sql'), 'utf8'));
if (cid !== 'new-york-ny' && existsSync(ce('out/new-york-ny.sql'))) db.exec(readFileSync(ce('out/new-york-ny.sql'), 'utf8'));   // a guide-only city lists NYC's churches too
db.exec('PRAGMA foreign_keys = OFF');
for (const f of ['out/videos.sql', 'out/profiles.sql']) if (existsSync(ce(f))) db.exec(readFileSync(ce(f), 'utf8'));
const stmt = (sql, args = []) => ({ bind: (...x) => stmt(sql, x), first: async () => db.prepare(sql).get(...args) || null, all: async () => ({ results: db.prepare(sql).all(...args) }), _run: () => ({ results: db.prepare(sql).all(...args) }) });
const env = { EVENTS_DB: { prepare: (s) => stmt(s), batch: async (l) => l.map((s) => s._run()) }, RTT_ASSETS: null };
const city = db.prepare('SELECT * FROM ce_cities WHERE city_id = ?').get(cid);
const prof = JSON.parse((db.prepare("SELECT json FROM ce_profiles WHERE profile_id = ?").get('city:' + cid) || {}).json || '{}');
const variant = variantKey ? { key: variantKey, label: GUIDE_TRADITIONS[variantKey], path: city.guide_path + '-' + variantKey } : null;
const r = await renderGuidePage(env, city, variant, prof);
const out = applyChurchPage(readFileSync(rawF, 'utf8'), r, '');
if (!out) { console.error('apply failed'); process.exit(1); }
writeFileSync(outF, out); console.log('composed guide', cid, variantKey || '', r.count, r.head.title, '|', r.head.description.length);
