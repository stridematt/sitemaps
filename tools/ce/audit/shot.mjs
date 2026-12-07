// Screenshots of a composed page, to look at it the way a visitor does.
// Usage:
//   node tools/ce/audit/shot.mjs <page.html> <width> <out.png>                 full page, from 500px above the content
//   node tools/ce/audit/shot.mjs <page.html> <width> <out.png> '<selector>'    one element (e.g. '#c2w', '.cp-hero', '#cg-next')
//   add a 5th argument for a query string, e.g. '?rtt-now=2026-12-24T15:10' to see the guide's "Starting soon" box
// Every collapsible section is opened first. Fixed site headers show up mid-page in full-page shots; that is the
// screenshot, not the layout.
import { launch, open } from './lib/browser.mjs';
const [f, w, out, sel, q] = process.argv.slice(2);
const b = await launch();
const p = await open(b, f, +w, q || '');
await p.evaluate(() => document.querySelectorAll('.cp details.cp-sec').forEach((d) => (d.open = true)));
if (sel) { const el = await p.$(sel); if (!el) { console.error('no element', sel); process.exit(1); } await el.screenshot({ path: out }); }
else {
  const el = await p.$('.cp'); const bb = await el.boundingBox(); const top = Math.max(0, bb.y - 500);
  await p.screenshot({ path: out, fullPage: true, clip: { x: 0, y: top, width: +w, height: bb.height + 500 } });
}
console.log('wrote', out); await b.close();
