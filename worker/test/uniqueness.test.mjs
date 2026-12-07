// Rule: every church page the Worker builds from the database is at least 80% unique.
// Each page's 5-word phrases are compared with every other database-built church page on the site (all cities).
// A page under the line fails the build: give it more of its own content (from the church's own site) or make the
// shared template text it repeats more specific. Audit: node --no-warnings tools/ce/page/uniqueness.mjs all
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const ce = (f) => new URL('../../tools/ce/' + f, import.meta.url);
let sqliteOk = true;
try { await import('node:sqlite'); } catch (e) { sqliteOk = false; }
if (!sqliteOk || !existsSync(ce('out/profiles.sql')) || !existsSync(ce('out/videos.sql'))) { console.log('skip uniqueness test (node:sqlite or tools/ce/out not available here)'); process.exit(0); }

const U = await import('../../tools/ce/page/uniqueness.mjs');

// the measure itself
{
  const a = 'one two three four five six seven eight', b = 'one two three four five nine ten eleven';
  const [ra, rb] = U.score([{ id: 'a', text: a }, { id: 'b', text: b }]);
  assert.equal(ra.shingles, 4); assert.equal(ra.unique, 3); assert.equal(ra.pct, 75);   // "one two three four five" is on both
  assert.equal(rb.unique, 3);
  assert.equal(U.visibleText('<p>Hi <b>there</b></p><script>var x="not text"</script><style>.a{}</style>'), 'Hi there');
  assert.equal(U.MIN_UNIQUE, 80);
}

// every page on the site
const pages = await U.sitePages();
assert.ok(pages.length >= 20, 'expected the NYC and Chico pages, got ' + pages.length);
const res = U.score(pages);
const bad = res.filter((r) => r.pct < U.MIN_UNIQUE).map((r) => r.id + ' ' + r.pct + '%');
assert.deepEqual(bad, [], 'pages under ' + U.MIN_UNIQUE + '% unique: ' + bad.join(', '));
for (const id of ['grace-church-new-york-ny', 'trinity-church-wall-street-new-york-ny', 'danish-seamens-church-brooklyn-ny']) assert.ok(pages.some((p) => p.id === id), id + ' is measured');
console.log('uniqueness ok:', pages.length, 'church pages, lowest', Math.min(...res.map((r) => r.pct)) + '%');
