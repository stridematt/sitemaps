// Local copy of a live church page as the Worker serves it: the raw Squarespace page (from the .squarespace.com host,
// saved to a file) with this repo's renderer applied exactly as churchLayer does. For audits (axe, screenshots, schema).
// Usage: node --no-warnings tools/ce/page/compose.mjs <church_id> <raw.html> <banner-source.html> <out.html>
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { loadChurchInput, applyChurchPage } from '../../../worker/src/church-edge.js';
import { renderChurch, renderPending } from '../../../worker/src/church-page.js';
const [id, rawF, xhF, outF] = process.argv.slice(2);
const ce = (f) => new URL('../' + f, import.meta.url);
const db = new DatabaseSync(':memory:');
db.exec(readFileSync(ce('schema.sql'), 'utf8'));
const city = ['new-york-ny', 'chico-ca'].find((c) => readFileSync(ce('out/' + c + '.sql'), 'utf8').includes("'" + id + "'"));
db.exec(readFileSync(ce('out/' + city + '.sql'), 'utf8')); db.exec('PRAGMA foreign_keys = OFF');
for (const f of ['out/videos.sql', 'out/profiles.sql']) if (existsSync(ce(f))) db.exec(readFileSync(ce(f), 'utf8'));
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => db.prepare(sql).get(...args) || null, all: async () => ({ results: db.prepare(sql).all(...args) }), _run: () => ({ results: db.prepare(sql).all(...args) }) });
const d1 = { prepare: (s) => stmt(s), batch: async (l) => l.map((s) => s._run()) };
const input = await loadChurchInput(d1, id, { pending: true });
const r = input.ov.services.length ? renderChurch(input) : renderPending(input);
const xh = readFileSync(xhF, 'utf8'), css = /<style id="rtt-xh-css"[^>]*>[\s\S]*?<\/style>/.exec(xh), js = /<script id="rtt-xh-js-cev"[^>]*>([\s\S]*?)<\/script>/.exec(xh);
const code = css && js ? css[0] + '<script id="rtt-xh-js-cev">' + js[1] + '</script>' : '';
const out = applyChurchPage(readFileSync(rawF, 'utf8'), r, code);
if (!out) { console.error('apply failed'); process.exit(1); }
writeFileSync(outF, out); console.log('composed', id, out.length);
