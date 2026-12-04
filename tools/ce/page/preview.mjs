// Local preview of a church page, built exactly as the Worker builds it (same loader, same renderer), from the SQL files.
// Usage: node --no-warnings tools/ce/page/preview.mjs <church_id> [city.sql ...]   -> tools/ce/page/out/<church_id>.html
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { loadChurchInput } from '../../../worker/src/church-edge.js';
import { renderChurch } from '../../../worker/src/church-page.js';
const id = process.argv[2];
if (!id) { console.error('usage: node --no-warnings tools/ce/page/preview.mjs <church_id> [out/<city>.sql ...]'); process.exit(1); }
const ce = (f) => new URL('../' + f, import.meta.url);
const db = new DatabaseSync(':memory:');
const cityFile = process.argv.length > 3 ? process.argv.slice(3) : readdirSync(ce('out/')).filter((f) => f.endsWith('.sql') && f !== 'profiles.sql' && readFileSync(ce('out/' + f), 'utf8').includes("'" + id + "'")).map((f) => 'out/' + f).slice(0, 1);
if (!cityFile.length) { console.error(id + ': not found in tools/ce/out/*.sql'); process.exit(1); }
const files = ['schema.sql', ...cityFile, 'out/profiles.sql'];
for (const f of files) db.exec(readFileSync(ce(f), 'utf8'));
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => db.prepare(sql).get(...args) || null, all: async () => ({ results: db.prepare(sql).all(...args) }), _run: () => ({ results: db.prepare(sql).all(...args) }) });
const d1 = { prepare: (s) => stmt(s), batch: async (l) => l.map((s) => s._run()) };
const input = await loadChurchInput(d1, id);
if (!input) { console.error(id + ': no verified Dec 24 services in the database'); process.exit(1); }
const r = renderChurch(input);   // no assets -> CSS and JS inline, so the file opens by itself
const out = new URL('./out/', import.meta.url); mkdirSync(out, { recursive: true });
writeFileSync(new URL(id + '.html', out), r.page); writeFileSync(new URL(id + '.block.html', out), r.block);
console.log('wrote', id, r.svc, 'services,', r.block.length, 'bytes');
