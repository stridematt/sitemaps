// axe-core (WCAG 2.1/2.2 A and AA plus best practice) at phone width, on composed pages.
// Usage: node tools/ce/audit/axe.mjs /tmp/rv/c_*.html /tmp/rv/g_*.html
// Expected: "violations 1" per page, the moderate "region" note from the site-wide Christmas Live strip (.rtl-ms, in
// Squarespace code injection). Anything else is a real finding.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { launch, open } from './lib/browser.mjs';
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const b = await launch();
for (const f of process.argv.slice(2)) {
  const p = await open(b, f, 390);
  await p.addScriptTag({ content: axe });
  const r = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, ex: v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n')[1]) })));
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log('==', f.split('/').pop(), 'overflow', ov, 'violations', r.length);
  for (const v of r) { console.log(' ', v.impact, v.id, 'x' + v.n, '-', v.help); for (const e of v.ex) console.log('     ', e.slice(0, 220)); }
  await p.close();
}
await b.close();
