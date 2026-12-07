// Sideways scrolling, tiny tap targets and tiny text at 320px and 1280px, on composed pages.
// Usage: node tools/ce/audit/overflow.mjs /tmp/rv/*.html   (prints only pages with a problem, then "done")
// "o" is how far the page scrolls sideways (must be 0). "wide" lists elements past the right edge (carousels that scroll
// on purpose show up here with o 0, which is fine). "small" counts block links/buttons under 24px tall. "fs" counts text under 12px.
import { launch, open } from './lib/browser.mjs';
const b = await launch();
for (const w of [320, 1280]) {
  for (const f of process.argv.slice(2)) {
    const p = await open(b, f, w);
    const r = await p.evaluate(() => {
      const o = document.documentElement.scrollWidth - innerWidth;
      const wide = [...document.querySelectorAll('.cp *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 3).map((e) => e.className || e.tagName);
      const small = [...document.querySelectorAll('.cp a, .cp button, .cp select, .cp input')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 24 && getComputedStyle(e).display !== 'inline'; }).length;
      const fs = [...document.querySelectorAll('.cp p, .cp li, .cp span')].filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 12).length;
      return { o, wide, small, fs };
    });
    if (r.o > 0 || r.small || r.fs) console.log(w, f.split('/').pop(), JSON.stringify(r));
    await p.close();
  }
}
console.log('done'); await b.close();
