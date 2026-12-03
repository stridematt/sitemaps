// Applies the generated blocks to the stored HTML of a city page (one hand-built code block).
// applyToHtml(html, facts, B) where B = require('./build_blocks.js'). Throws if an anchor is missing,
// so a page that does not match is never half-edited.
'use strict';
function applyToHtml(h, f, B) {
  const R = B.build(f); if (R.rollup) throw new Error('city has fewer than ' + f.rollupMinVerified + ' verified churches: roll up into a regional page instead');
  if (h.indexOf('id="c2-svc-data"') > -1) throw new Error('blocks already applied');
  const log = [];
  const orig = h;
    // replacements are always functions, so '$1'-style tokens are never interpreted
  const rep = (a, b, label, min) => { const gl = new RegExp(a.source, a.flags.indexOf('g') > -1 ? a.flags : a.flags + 'g'); const n = (h.match(gl) || []).length; if (n < (min === undefined ? 1 : min)) throw new Error('anchor missing: ' + label); h = h.replace(a, b); log.push(label + ':' + n); };
  // timeline replaces the highlights list
  rep(/<div class="c2q-hl">[\s\S]*?(?=<details class="c2q-all")/, R.timeline + '<p class="c2q-lead">' + R.lightText.replace(/&/g, '&amp;') + '</p>', 'timeline');
  rep(/<p class="c2q-lead">Highlights from the[\s\S]*?<\/p>/, '<p class="c2q-lead">Every confirmed Christmas Eve service in ' + f.city + ' on one timeline, in Pacific Time, with sunset marked so you can choose daylight, dusk or after dark. The full table is below.</p>', 'times lead');
  rep(/<details class="c2q-all" id="all-times">/, '<details class="c2q-all" id="all-times" open>', 'details open');
  // Dec 24 table is regenerated from facts so it cannot drift from the timeline or schema
  const fm = t => { const [hh, mm] = t.split(':').map(Number); return (hh === 12 && mm === 0) ? 'Noon' : (hh % 12 || 12) + ':' + String(mm).padStart(2, '0') + ' ' + (hh >= 12 ? 'PM' : 'AM'); };
  const ex = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const trs = R.data.services.filter(x => x.d === f.date).map(x => '<tr><td class="tm"><time datetime="' + x.d + 'T' + x.t + ':00-08:00">' + fm(x.t) + '</time></td><th scope="row">' + (x.p ? '<a href="' + x.p + '">' + ex(x.c) + '</a>' : ex(x.c)) + '</th><td>' + ex(x.n) + '</td><td>' + ex(f.city) + '</td><td class="n">' + ex(x.note || '') + '</td><td>' + ex(x.l || '') + '</td></tr>').join('');
  rep(/<details class="c2q-all"[\s\S]*?<\/details>/, d => d.replace('<th scope="col">Notes</th></tr></thead>', '<th scope="col">Notes</th><th scope="col">Light</th></tr></thead>').replace(/<tbody>[\s\S]*?<\/tbody>/, () => '<tbody>' + trs + '</tbody>'), 'times table');
  // insertions
  rep(/<ul class="c2q-stats">[\s\S]*?<\/ul><\/section>/, m => m + R.nav, 'nav');
  rep(/<section class="c2q-sec" aria-labelledby="c2q-times">[\s\S]*?<\/section>/, m => m + (R.chooser || ''), 'chooser');
  rep(/<section class="c2q-sec" aria-labelledby="c2q-trad">/, m => (R.areas || '') + (R.compare || '') + (R.changes || '') + m, 'areas/compare/changes');
  rep(/<section class="c2q-sec" aria-labelledby="c2q-faq">/, m => (R.print || '') + m, 'print');
  // accordions
  rep(/<section class="c2q-sec" aria-labelledby="c2q-trad">(<h2 id="c2q-trad">[\s\S]*?<\/h2>)([\s\S]*?)<\/section>/, (m, a, b) => '<section class="c2q-sec" aria-labelledby="c2q-trad"><details class="c2q-acc"><summary>' + a + '</summary>' + b + '</details></section>', 'trad acc');
  rep(/<section class="c2q-sec" aria-labelledby="c2q-src">(<h2 id="c2q-src">[\s\S]*?<\/h2>)([\s\S]*?)<\/section>/, (m, a, b) => '<section class="c2q-sec" aria-labelledby="c2q-src"><details class="c2q-acc"><summary>' + a + '</summary>' + b + '</details></section>', 'src acc');
  rep(/<p class="c2q-disc">[\s\S]*?<\/p>/, m => '<details class="c2q-disc-acc"><summary>About this free list and who runs it</summary>' + m + '</details>', 'disc acc');
  // map: confirmed churches only
  rep(/(<script type="application\/json" id="c2-map-data">)([\s\S]*?)(<\/script>)/, (m, a, j, c) => { const d = JSON.parse(j).filter(x => x.t); log.push('map pins:' + d.length); return a + JSON.stringify(d) + c; }, 'map');
  rep(/aria-label="Map of \d+ churches in the Chico area"/, 'aria-label="Map of the ' + R.gate.timedChurches + ' ' + f.city + ' churches with confirmed 2026 services"', 'map label');
  const data = JSON.stringify(R.data).replace(/</g, '\\u003c');
  h += '<style>' + B.CSS + '</style><script type="application/json" id="c2-svc-data">' + data + '</script><script>' + B.SCRIPT + '</script>';
  // integrity: every original id survives and no replacement token leaked into the visible page
  const ids = x => (x.match(/\bid="[^"]+"/g) || []);
  const lost = ids(orig).filter(i => h.indexOf(i) < 0);
  if (lost.length) throw new Error('lost ids: ' + lost.join(','));
  const strip = x => x.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
  const tok = x => (strip(x).match(/\$[0-9&`']/g) || []).length;
  if (tok(h) > tok(orig)) throw new Error('replacement token leaked into page');
  return { html: h, log, report: R };
}
if (typeof module !== 'undefined') module.exports = { applyToHtml };
