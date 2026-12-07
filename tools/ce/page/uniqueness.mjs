// Uniqueness audit for church pages built from the database, the same way the Worker builds them.
// For each page: the share of its 5-word phrases (shingles) of visible text that appear on no other page in the set.
// Rule: every page must be at least MIN% unique, or the audit fails (exit 1) and the builder stops.
// Usage: node --no-warnings tools/ce/page/uniqueness.mjs [city_id|all] [--min 80] [--json] [--show <church_id>]
// Each page is compared with every database-built church page on the site (all out/<city>.sql), not only its own city.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { loadChurchInput } from '../../../worker/src/church-edge.js';
import { renderChurch } from '../../../worker/src/church-page.js';

export const MIN_UNIQUE = 80;
export const SHINGLE = 5;

// Interface, not content: menus, buttons, form fields, the timeline widget, filter chips and the ad labels.
// Everything a reader reads as content (headings, paragraphs, cards, lists, links in text, the FAQ) still counts.
const UI_TAGS = new Set(['nav', 'button', 'select', 'label', 'small', 'audio']);
const UI_CLASS = /\b(cp-tl|cp-tlnote|cp-chips|cp-who|cp-next|cp-pills|cp-stats|cp-bar|cp-tags|cp-acts|cp-wacts|cp-cta|cp-pr|cp-ad)\b/;
const VOID = new Set(['br', 'img', 'input', 'meta', 'link', 'source', 'hr', 'wbr']);
export function stripUi(html) {
  let out = '', depth = 0, stack = [];
  const re = /<(\/?)([a-zA-Z0-9]+)([^>]*)>/g; let last = 0, m;
  while ((m = re.exec(html))) {
    if (!depth) out += html.slice(last, m.index);
    last = re.lastIndex;
    const close = m[1] === '/', tag = m[2].toLowerCase(), attrs = m[3];
    if (VOID.has(tag) || attrs.endsWith('/')) { if (!depth) out += m[0]; continue; }
    if (!close) {
      const ui = UI_TAGS.has(tag) || UI_CLASS.test((attrs.match(/class="([^"]*)"/) || [])[1] || '');
      stack.push(ui); if (ui) depth++; if (!depth) out += m[0];
    } else { const ui = stack.pop(); if (!depth) out += m[0]; if (ui) depth--; }
  }
  if (!depth) out += html.slice(last);
  return out;
}

// Visible text of the page body: no scripts, styles, JSON-LD, comments or attribute values.
export function visibleText(html, { content = false } = {}) {
  if (content) html = stripUi(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' '));
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ').trim();
}
export const words = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}'\s]/gu, ' ').split(/\s+/).filter(Boolean);
export function shingles(t, n = SHINGLE) {
  const w = words(t), s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '));
  return s;
}

// pages: [{id, text}] -> [{id, words, shingles, unique, pct, shared: Map(shingle -> count of other pages)}]
export function score(pages, n = SHINGLE) {
  const sets = pages.map((p) => shingles(p.text, n));
  const seen = new Map();   // shingle -> number of pages containing it
  for (const s of sets) for (const g of s) seen.set(g, (seen.get(g) || 0) + 1);
  return pages.map((p, i) => {
    const s = sets[i]; let u = 0; const shared = [];
    for (const g of s) { if (seen.get(g) === 1) u++; else shared.push(g); }
    return { id: p.id, words: words(p.text).length, shingles: s.size, unique: u, pct: s.size ? Math.round((1000 * u) / s.size) / 10 : 0, shared };
  });
}

// Build every edge church page of a city from the SQL files, exactly as preview.mjs does.
export async function cityPages(city, { content = true } = {}) {
  const ce = (f) => new URL('../' + f, import.meta.url);
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(ce('schema.sql'), 'utf8')); db.exec(readFileSync(ce('out/' + city + '.sql'), 'utf8'));
  db.exec('PRAGMA foreign_keys = OFF');   // videos and profiles cover every city; rows for other cities simply go unused
  for (const f of ['out/videos.sql', 'out/profiles.sql']) if (existsSync(ce(f))) db.exec(readFileSync(ce(f), 'utf8'));
  const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => db.prepare(sql).get(...args) || null, all: async () => ({ results: db.prepare(sql).all(...args) }), _run: () => ({ results: db.prepare(sql).all(...args) }) });
  const d1 = { prepare: (s) => stmt(s), batch: async (l) => l.map((s) => s._run()) };
  const ids = db.prepare(`SELECT church_id FROM ce_churches WHERE city_id=? AND status='live' AND page_path IS NOT NULL AND church_id IN
    (SELECT church_id FROM ce_services WHERE season=2026 AND service_date='2026-12-24' AND verified=1 AND status='live') ORDER BY church_id`).all(city).map((r) => r.church_id);
  const pages = [];
  for (const id of ids) {
    const input = await loadChurchInput(d1, id);
    if (!input) continue;
    const block = renderChurch(input).block;
    pages.push({ id, text: visibleText(block, { content }), all: visibleText(block) });
  }
  return pages;
}

// Every city the builder writes (out/<city_id>.sql), each page compared with every other page on the site.
export async function sitePages() {
  const dir = new URL('../out/', import.meta.url);
  const cities = readdirSync(dir).filter((f) => /^[a-z0-9-]+-[a-z]{2}\.sql$/.test(f)).map((f) => f.slice(0, -4)).sort();
  const all = [];
  for (const c of cities) for (const p of await cityPages(c)) all.push(Object.assign(p, { city: c }));
  return all;
}

if (import.meta.url === 'file://' + process.argv[1]) {
  const a = process.argv.slice(2);
  const opt = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
  const city = a.find((x, i) => !x.startsWith('--') && !(i && a[i - 1].startsWith('--'))) || 'all';
  const min = Number(opt('--min', MIN_UNIQUE));
  // Scores are always site wide; a city argument only narrows what is listed and enforced.
  const pages = await sitePages();
  const res = score(pages).map((r, i) => Object.assign(r, { city: pages[i].city })).filter((r) => city === 'all' || r.city === city).sort((x, y) => x.pct - y.pct);
  const show = opt('--show');
  if (a.includes('--json')) console.log(JSON.stringify(res.map(({ shared, ...r }) => r), null, 1));
  else {
    console.log(`uniqueness, ${city === 'all' ? 'every city' : city}: ${res.length} of ${pages.length} pages on the site, ${SHINGLE}-word phrases, rule ${min}%+`);
    for (const r of res) console.log(`${r.pct >= min ? 'ok  ' : 'FAIL'} ${String(r.pct).padStart(5)}%  ${String(r.words).padStart(5)} words  ${r.id}`);
  }
  if (show) { const r = res.find((x) => x.id === show); if (r) console.log('\nshared phrases on ' + show + ':\n' + r.shared.join('\n')); }
  const bad = res.filter((r) => r.pct < min);
  if (bad.length) { console.error(`\n${bad.length} page(s) under ${min}% unique`); process.exit(1); }
}
