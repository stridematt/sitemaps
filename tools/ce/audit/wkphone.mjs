// Weekend pages at phone and desktop widths: sideways scrolling (and which element causes it), tap targets under 44px
// in the weekend content, and text under 12px. Usage: node tools/ce/audit/wkphone.mjs /tmp/wk/*.html
import { launch, open } from './lib/browser.mjs';
const b = await launch();
const widths = (process.env.W || '320,390,1280').split(',').map(Number);
for (const w of widths) {
  for (const f of process.argv.slice(2)) {
    const p = await open(b, f, w);
    const r = await p.evaluate((w) => {
      const o = document.documentElement.scrollWidth - innerWidth;
      const name = (e) => (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : e.tagName.toLowerCase());
      const wide = o > 0 ? [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed'; })
        .filter((e) => !e.closest('[style*="overflow"], .rtt-wk__scroll') ).slice(0, 4).map((e) => name(e) + ':' + Math.round(e.getBoundingClientRect().right)) : [];
      const root = document.querySelector('.rtt-wk') || document.body;
      const tap = [...root.querySelectorAll('a, button, select, input, summary')].filter((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        return r.width && r.height && cs.visibility !== 'hidden' && cs.display !== 'inline' && (r.height < 44 && r.width < 44 || r.height < 24); });
      const fs = [...root.querySelectorAll('p, li, span, a, button, small, time, figcaption, label')].filter((e) => e.offsetParent && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12);
      const tk = {}; for (const e of tap) { const k = name(e); tk[k] = (tk[k] || 0) + 1; }
      const fk = {}; for (const e of fs) { const k = name(e) + '@' + getComputedStyle(e).fontSize; fk[k] = (fk[k] || 0) + 1; }
      return { o, wide, tap: tap.length, tk, fs: fs.length, fk };
    }, w);
    console.log(JSON.stringify({ w, f: f.split('/').pop(), ...r }));
    await p.close();
  }
}
await b.close();
