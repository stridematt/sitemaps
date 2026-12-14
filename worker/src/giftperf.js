/* Phone speed of the gift pages (Dec 13 2026, Matt: mobile PageSpeed of /best-christmas-gifts-for-kids).

   Measured before (PageSpeed mobile, Dec 13): performance 55, FCP 3.5 s, LCP 6.5 s (the LCP element is the hero's
   lead paragraph, p.rx-lead), TBT 310 ms, CLS 0.013, Speed Index 9.6 s, main thread 4.1 s (Style and Layout 780 ms).
   Nothing a reader sees changes; every word, link and JSON-LD block stays in the served HTML.

   1. The hero photo (figure.rx-ph) carried fetchpriority="high". On a phone it sits under the headline, the lead,
      both buttons and the trust list, a full screen below the fold, so it took bandwidth from the render-blocking CSS
      and the headline fonts while the page was still blank. On a computer it sits beside the text and can be the
      LCP element, but its tag comes about 500 KB into the HTML, so the browser found it late. Now: the tag loses the
      hint, and a preload for the same srcset and sizes, limited to wide screens (min-width:821px, the hero's own
      breakpoint), goes at the top of <head>, so computers start the photo at once and phones fetch it at normal
      priority.
   2. The long bands under the hero (#ages, #top-picks, #categories, #how-to-pick, #story, #faq) and the site footer skip rendering
      until they come near the screen (content-visibility:auto). Their placeholder heights were measured on the live
      page at 390, 412, 768 and 1280px, and "auto" keeps each band's real height once it has been drawn, so the page
      does not jump while scrolling. The CSS is in <head>, so the first layout already uses it, and every forced
      layout the site's scripts make while the page loads (the header and strip position checks) is cheaper.
   3. The cookie banner's language check (site footer code, "rtt-cookie-l10n") read the text of the whole page
      (innerText, a full layout) after every change to the page. The page language does not change, so it is read
      once, the same rewrite mdPerfFix makes on the /christmas-events/ pages (index.js).

   test/giftperf.test.mjs */

export const GIFT_HUB_PATH = "/best-christmas-gifts-for-kids";
const GIFT_GUIDE_RE = /^\/gift-guides\/[a-z0-9-]+$/;

// heights in px of each band, measured on the live page (Dec 13 2026); "auto" remembers the real one after a render
const BANDS = ["ages", "top-picks", "categories", "how-to-pick", "story", "faq"];
const SIZES = {
  phone: { ages: 3190, "top-picks": 1950, categories: 4520, "how-to-pick": 1650, story: 830, faq: 1720 },   // up to 640px
  tablet: { ages: 1660, "top-picks": 1630, categories: 2730, "how-to-pick": 945, story: 482, faq: 1314 },   // 641 to 1023px
  wide: { ages: 1040, "top-picks": 1260, categories: 2240, "how-to-pick": 828, story: 484, faq: 1380 },     // 1024px and up
};
const FOOTER = { phone: 1930, tablet: 1262, wide: 927 };   // the site footer under the page (footer#footer-sections)
const sizeRules =(s) => BANDS.map((b) => `.rhub>section#${b}{contain-intrinsic-size:auto ${s[b]}px}`).join("");
export const GIFT_PERF_CSS = `<style id="rtt-gift-perf">`
  + `.rhub>section:is(${BANDS.map((b) => "#" + b).join(",")}){content-visibility:auto}`
  + `@media (max-width:640px){${sizeRules(SIZES.phone)}}`
  + `@media (min-width:641px) and (max-width:1023px){${sizeRules(SIZES.tablet)}}`
  + `@media (min-width:1024px){${sizeRules(SIZES.wide)}}`
  + `footer#footer-sections{content-visibility:auto;contain-intrinsic-size:auto ${FOOTER.wide}px}`
  + `@media (max-width:640px){footer#footer-sections{contain-intrinsic-size:auto ${FOOTER.phone}px}}`
  + `@media (min-width:641px) and (max-width:1023px){footer#footer-sections{contain-intrinsic-size:auto ${FOOTER.tablet}px}}`
  + `@media print{.rhub>section,footer#footer-sections{content-visibility:visible}}`
  + `</style>`;

// the cookie banner's language, read once (same text as mdPerfFix in index.js)
const LANG_FROM = "function run(){\n  var L=lang(); if(!L) return;";
const LANG_TO = "var __rttL;function run(){\n  var L=__rttL!==undefined?__rttL:(__rttL=lang()); if(!L) return;";
export function cookieLangOnce(html) {
  return html.includes(LANG_FROM) ? html.replace(LANG_FROM, () => LANG_TO) : html;
}

const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`)); return m ? m[1] : ""; };

// 1. the hero photo: no high priority on phones, an early preload on computers
export function heroPriority(html) {
  if (html.includes('id="rtt-gift-hero-pl"')) return html;
  const f = html.indexOf('<figure class="rx-ph">');
  if (f < 0) return html;
  const e = html.indexOf("</figure>", f);
  const m = /<img\b[^>]*>/.exec(html.slice(f, e > f ? e : f + 2000));
  if (!m || !/\sfetchpriority="high"/.test(m[0])) return html;
  const tag = m[0], src = attr(tag, "src"), srcset = attr(tag, "srcset"), sizes = attr(tag, "sizes");
  if (!src) return html;
  const at = f + m.index;
  let out = html.slice(0, at) + tag.replace(/\sfetchpriority="high"/, "") + html.slice(at + tag.length);
  const pl = `<link id="rtt-gift-hero-pl" rel="preload" as="image" href="${src}"`
    + (srcset ? ` imagesrcset="${srcset}"` : "") + (sizes ? ` imagesizes="${sizes}"` : "")
    + ` media="(min-width:821px)" fetchpriority="high">`;
  const h = /<head\b[^>]*>/i.exec(out);
  if (!h) return out;
  // after <meta charset> when it is the first thing in <head>, so the charset stays in the first bytes
  const cs = /^\s*<meta charset="[^"]*"\s*\/?>/i.exec(out.slice(h.index + h[0].length));
  const k = h.index + h[0].length + (cs ? cs[0].length : 0);
  return out.slice(0, k) + pl + out.slice(k);
}

/* Age and category guides (Dec 14 2026, Matt: "centered on the header", phone-optimized so they convert, and the main
   gift shopping tool at the top of every page under the header). /gift-guides/best-christmas-{category}-for-{N}-year-olds.
   1. Centered on the hero: the hero card is min(1080px, 100vw - 48px) wide and centered. The guide body was 1140px
      (desktop) with 18px sides on phones, and the "look inside" book band sat at the left. Now all three line up.
   2. The gift finder slot right under the hero (#rgs-top). The gift widget (gifts/public/inject.js) builds the finder in
      it. Its height is reserved here, measured from the built finder, so nothing below jumps when it fills.
   3. Phones: the intro is folded to its first lines behind "Read more" (a checkbox and a label, no script), so the
      finder, Kelsey's note, the quick picks and the gifts come a screen sooner. Every word stays in the HTML. */
export const GUIDE_RE = /^\/gift-guides\/best-christmas-[a-z-]+-for-(?:[1-9]|10)-year-olds$/;
export const GUIDE_CSS = `<style id="rtt-guide-layout">`
  + `.gg2{padding-left:24px;padding-right:24px}`
  + `.gg2-wrap{max-width:1080px;gap:56px}`
  + `.gg2>.rtt-s1{max-width:1080px;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}`
  + `#rgs-top{display:block;max-width:1080px;margin:0 auto 34px;min-height:480px;box-sizing:border-box}`
  + `.rgs-fb{padding:26px 28px;border-radius:24px;background:#fffaf8;border:1px solid #efd9d2;font-family:Nunito,-apple-system,system-ui,sans-serif}`
  + `.rgs-fb__e{margin:0 0 4px;font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#b8443a}`
  + `.rgs-fb__h{margin:0 0 14px;font-size:clamp(1.4rem,3.2vw,2rem);line-height:1.15;color:#2b2622}`
  + `.rgs-fb__r{display:flex;gap:10px;max-width:720px}.rgs-fb__r input{flex:1;min-width:0;min-height:52px;padding:0 16px;font-size:16px;border:2px solid #ecd2cb;border-radius:14px;background:#fff}`
  + `.rgs-fb__r button{min-height:52px;padding:0 22px;border:0;border-radius:14px;background:#b8443a;color:#fff;font-weight:800;font-size:16px}`
  + `@media (max-width:980px){.gg2-wrap{gap:0}}`
  + `@media (max-width:640px){#rgs-top{min-height:700px;margin:0 0 26px}.rgs-fb{padding:18px 14px;border-radius:20px}.rgs-fb__r{flex-direction:column}`
  +   `.gg2-rm-c:not(:checked)+.gg2-intro{max-height:9.6em;overflow:hidden;position:relative}`
  +   `.gg2-rm-c:not(:checked)+.gg2-intro::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3.2em;background:linear-gradient(#fffdf800,var(--paper,#fffdf8))}`
  +   `.gg2-rm{display:inline-flex;align-items:center;min-height:44px;margin:2px 0 14px;font-weight:800;color:var(--red,#b8443a);text-decoration:underline;text-underline-offset:3px;cursor:pointer}`
  +   `.gg2-rm-c:checked~.gg2-rm{display:none}}`
  + `@media (min-width:641px){.gg2-rm{display:none}}`
  + `</style>`;

const CAT_WORD = { "train-gifts": "train gift", books: "book", "stem-toys": "STEM toy", "art-gifts": "art gift", "outdoor-toys": "outdoor toy", games: "game", "stocking-stuffers": "stocking stuffer" };
// what the slot holds until the widget builds the finder in it: a plain search that works with no script at all
export function finderSlot(age, cat) {
  const what = CAT_WORD[cat] || "gift";
  return '<div id="rgs-top" data-top="1">'
    + '<form class="rgs-fb" action="/best-christmas-gifts-for-kids" method="get" role="search">'
    + '<p class="rgs-fb__e">Gift finder</p><h2 class="rgs-fb__h">Find the perfect ' + what + ' for ' + (String(age) === "8" ? "an " : "a ") + age + ' year old</h2>'
    + '<input type="hidden" name="age" value="' + age + '">'
    + '<div class="rgs-fb__r"><input type="text" name="q" maxlength="200" aria-label="What do they love?" placeholder="e.g. loves dinosaurs and Bluey">'
    + '<button type="submit">Find gifts</button></div></form></div>';
}

export function guideLayout(html, path) {
  const pm = GUIDE_RE.exec(path || "") ? /best-christmas-([a-z-]+)-for-(\d+)-year-olds$/.exec(path) : null;
  const cat = pm ? pm[1] : "gifts", age = pm ? pm[2] : "";
  let out = String(html);
  if (out.includes('id="rtt-guide-layout"') || !/<div\b[^>]*\bclass="gg2 rtt-gg"/.test(out)) return out;
  const h = out.indexOf("</head>");
  if (h < 0) return out;
  out = out.slice(0, h) + GUIDE_CSS + out.slice(h);
  // the finder slot: first thing inside the guide body, right under the hero
  const g = /<div\b[^>]*\bclass="gg2 rtt-gg"[^>]*>/.exec(out);
  if (g && !out.includes('id="rgs-top"')) {
    const k = g.index + g[0].length;
    out = out.slice(0, k) + finderSlot(age, cat) + out.slice(k);
  }
  // phones: "Read more" for the intro (a hidden checkbox before it, its label before Kelsey's note)
  const i = out.indexOf('<div class="gg2-intro"');
  const kel = out.indexOf('<aside class="gg2-kelsey"', i);
  if (i > 0 && kel > i && !out.includes('class="gg2-rm-c"')) {
    out = out.slice(0, i) + '<input type="checkbox" id="gg2-rm" class="gg2-rm-c" hidden>' + out.slice(i, kel)
      + '<label for="gg2-rm" class="gg2-rm">Read more</label>' + out.slice(kel);
  }
  return out;
}

export function giftPerf(html, path) {
  if (!html) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  const hub = p === GIFT_HUB_PATH;
  if (!hub && !GIFT_GUIDE_RE.test(p)) return html;
  let out = cookieLangOnce(String(html));
  if (!hub) return GUIDE_RE.test(p) ? guideLayout(out, p) : out;
  out = heroPriority(out);
  if (!out.includes('id="rtt-gift-perf"') && out.includes('class="rhub"')) {
    const h = out.indexOf("</head>");
    if (h > 0) out = out.slice(0, h) + GIFT_PERF_CSS + out.slice(h);
  }
  return out;
}
