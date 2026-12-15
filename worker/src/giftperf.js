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

import { seoSwap } from "./hubnet.js";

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
  + `#rgs-top{display:block;max-width:1080px;margin:0 auto 34px;min-height:520px;box-sizing:border-box}`
  + `.rgs-fb{padding:26px 28px;border-radius:24px;background:#fffaf8;border:1px solid #efd9d2;font-family:Nunito,-apple-system,system-ui,sans-serif}`
  + `.rgs-fb__e{margin:0 0 4px;font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#b8443a}`
  + `.rgs-fb__h{margin:0 0 14px;font-size:clamp(1.4rem,3.2vw,2rem);line-height:1.15;color:#2b2622}`
  + `.rgs-fb__r{display:flex;gap:10px;max-width:720px}.rgs-fb__r input{flex:1;min-width:0;min-height:52px;padding:0 16px;font-size:16px;border:2px solid #ecd2cb;border-radius:14px;background:#fff}`
  + `.rgs-fb__r button{min-height:52px;padding:0 22px;border:0;border-radius:14px;background:#b8443a;color:#fff;font-weight:800;font-size:16px}`
  + `@media (max-width:980px){.gg2-wrap{gap:0}}`
  + `@media (max-width:640px){#rgs-top{min-height:750px;margin:0 0 26px}.rgs-fb{padding:18px 14px;border-radius:20px}.rgs-fb__r{flex-direction:column}`
  +   `.gg2-rm-c:not(:checked)+.gg2-intro{max-height:9.6em;overflow:hidden;position:relative}`
  +   `.gg2-rm-c:not(:checked)+.gg2-intro::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3.2em;background:linear-gradient(#fffdf800,var(--paper,#fffdf8))}`
  +   `.gg2-rm{display:inline-flex;align-items:center;min-height:44px;margin:2px 0 14px;font-weight:800;color:var(--red,#b8443a);text-decoration:underline;text-underline-offset:3px;cursor:pointer}`
  +   `.gg2-rm-c:checked~.gg2-rm{display:none}}`
  + `@media (min-width:641px){.gg2-rm{display:none}}`
  // 4. speed: parts below the first screen are not laid out until they come near it (content-visibility, as the hub's
  //    bands). Heights measured on the live 6 year old guide (Dec 14 2026) at 390px and 1303px; "auto" keeps each part's
  //    real height once drawn, so nothing jumps while scrolling. Gift cards from the third on.
  + `.gg2-list>li.gg2-item:nth-child(n+3),#rtt-look-inside,.gg2-narrow,aside#rtt-live-promo,.gg2-shop,.gg2-tblwrap,footer#footer-sections{content-visibility:auto}`
  + `.gg2-list>li.gg2-item:nth-child(n+3){contain-intrinsic-size:auto 990px}#rtt-look-inside{contain-intrinsic-size:auto 1220px}.gg2-narrow{contain-intrinsic-size:auto 1660px}`
  + `aside#rtt-live-promo{contain-intrinsic-size:auto 472px}.gg2-shop{contain-intrinsic-size:auto 224px}.gg2-tblwrap{contain-intrinsic-size:auto 378px}footer#footer-sections{contain-intrinsic-size:auto 900px}`
  + `@media (max-width:640px){.gg2-list>li.gg2-item:nth-child(n+3){contain-intrinsic-size:auto 840px}#rtt-look-inside{contain-intrinsic-size:auto 1072px}.gg2-narrow{contain-intrinsic-size:auto 2208px}`
  +   `aside#rtt-live-promo{contain-intrinsic-size:auto 485px}.gg2-shop{contain-intrinsic-size:auto 437px}.gg2-tblwrap{contain-intrinsic-size:auto 1029px}footer#footer-sections{contain-intrinsic-size:auto 1950px}}`
  + `@media print{.gg2-list>li.gg2-item,#rtt-look-inside,.gg2-narrow,aside#rtt-live-promo,.gg2-shop,.gg2-tblwrap,footer#footer-sections{content-visibility:visible}}`
  + `</style>`;

const CAT_WORD = { "train-gifts": "train gift", books: "book", "stem-toys": "STEM toy", "art-gifts": "art gift", "outdoor-toys": "outdoor toy", games: "game", "stocking-stuffers": "stocking stuffer" };
// what the slot holds until the widget builds the finder in it: a plain search that works with no script at all
export function finderSlot(age, cat) {
  const what = CAT_WORD[cat] || "gift";
  return '<div id="rgs-top" data-top="1">'
    + '<form class="rgs-fb" action="/best-christmas-gifts-for-kids" method="get" role="search">'
    + '<p class="rgs-fb__e">Rally&rsquo;s Gift Matcher</p><h2 class="rgs-fb__h">Find the perfect ' + what + ' for ' + (String(age) === "8" ? "an " : "a ") + age + ' year old</h2>'
    + '<input type="hidden" name="age" value="' + age + '">'
    + '<div class="rgs-fb__r"><input type="text" name="q" maxlength="200" aria-label="What do they love?" placeholder="e.g. loves dinosaurs and Bluey">'
    + '<button type="submit">Find gifts</button></div></form></div>';
}

export function guideLayout(html, path, opts = {}) {
  const pm = GUIDE_RE.exec(path || "") ? /best-christmas-([a-z-]+)-for-(\d+)-year-olds$/.exec(path) : null;
  const cat = pm ? pm[1] : "gifts", age = pm ? pm[2] : "";
  let out = String(html);
  if (out.includes('id="rtt-guide-layout"') || !/<div\b[^>]*\bclass="gg2 rtt-gg"/.test(out)) return out;
  const h = out.indexOf("</head>");
  if (h < 0) return out;
  out = out.slice(0, h) + GUIDE_CSS + out.slice(h);
  // the finder slot: first thing inside the guide body, right under the hero
  const g = /<div\b[^>]*\bclass="gg2 rtt-gg"[^>]*>/.exec(out);
  if (g && !opts.noSlot && !out.includes('id="rgs-top"')) {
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

/* Search titles and descriptions of the 80 guides (Dec 14 2026, Matt: urgency of getting it before Christmas, tied to
   the age and the kind of gift). Built from the page itself as it is served, so they stay true when Kelsey edits it:
   the number of picks, the price range on the cards and the first quick pick that is not our own book.
   Titles up to 64 characters (what Google shows on a computer). Until Dec 21 (Pacific): "... Picks to Get Before Christmas". Dec 22 to 24: "Last-Minute ...". From Dec 25 to Oct 31
   the page keeps its own title and description (each written by hand), so nothing promises Christmas when it is past.
   Title, og:title, twitter:title, description, og:description, twitter:description and the head itemprops (seoSwap). */
const KW = { gifts: "Christmas Gifts", "train-gifts": "Train Gifts", books: "Christmas Books", "stem-toys": "STEM Toys", "art-gifts": "Art Gifts", "outdoor-toys": "Outdoor Toys", games: "Games", "stocking-stuffers": "Stocking Stuffers" };
const KWL = { gifts: "Christmas gifts", "train-gifts": "train gifts", books: "Christmas books", "stem-toys": "STEM toys", "art-gifts": "art gifts", "outdoor-toys": "outdoor toys", games: "games", "stocking-stuffers": "stocking stuffers" };
const fit = (list, max) => list.find((x) => x.length <= max) || list[list.length - 1];
const plain = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

export function guidePhase(now = Date.now()) {
  const d = new Date(now - 8 * 3600e3);   // Pacific (standard time all of Nov and Dec)
  const m = d.getUTCMonth(), day = d.getUTCDate();
  if (m === 10 || (m === 11 && day <= 21)) return "ship";
  if (m === 11 && day <= 24) return "last";
  return "";
}

export function guideFacts(html) {
  const s = String(html);
  const list = s.slice(s.indexOf('<ol class="gg2-list"'), s.indexOf("</ol>", s.indexOf('<ol class="gg2-list"')) + 5);
  const items = list.split(/<li class="gg2-item/).slice(1);
  const nums = []; let allUnder = true, labels = 0;
  for (const it of items) {
    if (/^ gg2-item--rally|^[^"]*gg2-item--rally/.test(it)) continue;
    const b = /<p class="gg2-fit"><b>([^<]*)<\/b>/.exec(it);
    if (b) { labels++; if (!/^\s*under\s*\$/i.test(b[1])) allUnder = false; for (const m of b[1].matchAll(/\$(\d[\d,]*)/g)) nums.push(+m[1].replace(/,/g, "")); }
  }
  let top = "";
  for (const m of s.matchAll(/<span class="gg2-q__l">([^<]*)<\/span><span class="gg2-q__n">([^<]*)<\/span>/g)) {
    if (/#1|our own|our pick/i.test(m[1]) || /rally takes the train/i.test(m[2])) continue;
    top = plain(m[2]); break;
  }
  return { n: items.length, min: nums.length ? Math.min(...nums) : null, max: nums.length ? Math.max(...nums) : null, top, under: labels > 0 && allUnder };
}

export function guideSeoText(cat, age, f, phase) {
  const kw = `${KW[cat] || "Christmas Gifts"} for ${age} Year Olds`, kwl = `${KWL[cat] || "Christmas gifts"} for ${age} year olds`;
  const n = f.n || 0, range = f.under && f.max != null ? `, all under $${f.max}` : f.min != null && f.max != null && f.max > f.min ? `, $${f.min} to $${f.max}` : "";
  const top = f.top && f.top.length <= 48 ? f.top : "";
  if (phase === "ship") {
    const title = fit([`${kw} 2026: ${n} Picks to Get Before Christmas`, `${kw}: ${n} Picks to Get Before Christmas`, `${kw} 2026: Get Them Before Christmas`, `${kw}: Get Them Before Christmas`, `${kw} Before Christmas`].filter((t) => n || !/\b0 Picks/.test(t)), 64);
    const lead = `Get it before Christmas: ${n} ${kwl}${range}, picked by a mom and children's author.`;
    const desc = fit([`${lead} ${top ? `Top pick: ${top}. ` : ""}Today's Amazon prices on every gift.`, `${lead} ${top ? `Top pick: ${top}.` : "Today's Amazon prices on every gift."}`, `${lead} Today's Amazon prices.`, lead], 158);
    return { title, desc };
  }
  if (phase === "last") {
    const title = fit([`Last-Minute ${kw}: ${n} Picks (2026)`, `Last-Minute ${kw}`, `${kw}: Last-Minute Picks`], 64);
    const lead = `Last-minute ${kwl}: ${n} picks${range}, chosen by a mom and children's author.`;
    const desc = fit([`${lead} ${top ? `Top pick: ${top}. ` : ""}Order today and check the arrive-by date on Amazon.`, `${lead} Order today and check the arrive-by date on Amazon.`, `${lead} Check the arrive-by date on Amazon.`, lead], 158);
    return { title, desc };
  }
  return null;
}

export function guideSeo(html, path, now = Date.now()) {
  const pm = /best-christmas-([a-z-]+)-for-(\d+)-year-olds$/.exec(path || "");
  if (!pm || !GUIDE_RE.test(path)) return html;
  const phase = guidePhase(now);
  if (!phase || !String(html).includes('<ol class="gg2-list"')) return html;
  const f = guideFacts(html);
  if (!f.n) return html;
  const seo = guideSeoText(pm[1], pm[2], f, phase);
  return seo ? seoSwap(html, seo) : html;
}

/* Decoration guides (Dec 14 2026, Matt: "update the decoration guides"). Every other /gift-guides/ page built on the
   guide cards (not the kids' age guides, not the Black Friday and Cyber pages): the same layout, phone and speed work
   as the age guides (no finder slot: the Gift Matcher is for kids' ages), and the Black Friday and Cyber Monday copy
   from Nov 28 taken out now that it is past, in the page and in its FAQ schema alike (visible FAQ = schema, word for
   word). The typed prices in the quick answer go too: the cards and shop rows show Amazon's own, updated hourly. */
export const DECOR_RE = /^\/gift-guides\/(?!best-black-friday|best-cyber)(?![a-z0-9-]*-year-olds$)[a-z0-9-]+$/;
const BF = /Black Friday|Cyber Monday|Cyber Week/i;
const STALE = /November \d{1,2}, 2026/;
// "checked at 8:45 a.m. PT on November 28, 2026": prices are live now, so the old check time goes
function unstale(t) {
  let x = String(t).replace(/a\.m\./g, "a\u2024m\u2024").replace(/p\.m\./g, "p\u2024m\u2024");
  x = x.replace(/,?\s+and (?:last )?checked (?:the )?prices (?:at|on) [^.]*?November \d{1,2}, 2026/g, "");
  x = x.split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter((u) => !STALE.test(u)).join(" ");
  return x.replace(/\u2024/g, ".");
}
const DEAD_LINK = /\/gift-guides\/best-(?:black-friday|cyber)[a-z0-9-]*/;

export function decorClean(html) {
  let out = String(html);
  // quick answer: drop the sale and "prices checked" sentences and the typed prices
  out = out.replace(/(<p class="gg2-note dx-qa">)([\s\S]*?)(<\/p>)/, (m, a, body, z) => {
    const lead = (/^<b>[^<]*<\/b>\s*/.exec(body) || [""])[0];
    const sent = body.slice(lead.length).replace(/\s*Prices (?:last )?checked[\s\S]*$/i, "").split(/(?<=[a-z0-9%)]\.)\s+(?=[A-Z0-9])/)
      .filter((t) => !BF.test(t) && !/^Prices checked/i.test(t))
      .map((t) => t.replace(/\s*\(\$[\d,]+(?:\.\d\d)?\)/g, "").replace(/\s+at \$[\d,]+(?:\.\d\d)?(?=[\s.,;])/g, "").replace(/\s+at \d+% off(?=[\s.,;])/g, ""));
    return a + lead + sent.join(" ") + z;
  });
  // the "prices last checked" note: prices are live now
  out = out.replace(/<p class="dx-chk">[\s\S]*?<\/p>/, '<p class="dx-chk">Prices on this page are Amazon&rsquo;s, updated every hour, each with the time it was checked. They can change, and the price on Amazon when you buy is the one that applies. As an Amazon Associate we earn from qualifying purchases.</p>');
  // the deals section: today's deals, no Black Friday dates, no link to the Cyber page
  const sid = out.includes('id="gg-cyber"') ? "gg-cyber" : out.includes('id="cyber-monday"') ? "cyber-monday" : "";
  const c = sid ? out.indexOf(`id="${sid}"`) : -1;
  if (c > 0 && !out.includes(`id="${sid}">On sale on Amazon today`)) {
    const hs = out.lastIndexOf("<h2", c), he = out.indexOf("</h2>", c) + 5;
    const next = out.indexOf("<h2", he), end = next > 0 ? next : out.length;
    let sec = out.slice(hs, end);
    const topic = (/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(sec) || [, ""])[1].replace(/^\s*Black Friday and Cyber Monday\s*/i, "").replace(/^deals\s+/i, "").replace(/\s*deals\s*$/i, "").trim();
    sec = sec.replace(/(<h2[^>]*>)[\s\S]*?(<\/h2>)/, `$1On sale on Amazon today${!topic ? "" : /^for\b/i.test(topic) ? " " + topic : ": " + topic}$2`);
    sec = sec.replace(/(<\/h2>)\s*<p>[\s\S]*?<\/p>/, "$1<p>These are marked down on Amazon as we write, with today&rsquo;s price and saving on each. Sales change daily, so check the price before you buy.</p>");
    sec = sec.replace(/<p>(?:(?!<\/p>)[\s\S])*?<\/p>(?=\s*$)/, (p) => (BF.test(p) || DEAD_LINK.test(p) ? "" : p));
    out = out.slice(0, hs) + sec + out.slice(end);
    out = out.replace(new RegExp(`(<a href="#${sid}">)[^<]*(</a>)`, "g"), "$1On sale today$2");
  }
  // other paragraphs that still talk about Black Friday or Cyber Monday: drop those sentences
  out = out.replace(/<p>((?:(?!<\/?p[ >])[\s\S])*?)<\/p>/g, (m, body) => {
    if (STALE.test(body)) body = unstale(body);
    if (!BF.test(body)) return body.trim() ? `<p>${body}</p>` : "";
    const keep = body.split(/(?<=[a-z0-9%)]\.)\s+(?=[A-Z0-9<])/).filter((t) => !BF.test(t) && !DEAD_LINK.test(t));
    return keep.length ? `<p>${keep.join(" ")}</p>` : "";
  });
  // FAQ: the Black Friday question, from the page and from FAQPage alike
  out = out.replace(/<details>\s*<summary>(?:(?!<\/summary>)[\s\S])*?(?:Black Friday|Cyber Monday)(?:(?!<\/summary>)[\s\S])*?<\/summary>[\s\S]*?<\/details>/gi, "");
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, json, z) => {
    if (!BF.test(json) && !STALE.test(json)) return m;
    let j; try { j = JSON.parse(json); } catch { return m; }
    const walk = (o) => {
      if (Array.isArray(o)) return o.map(walk);
      if (o && typeof o === "object") {
        if (o["@type"] === "FAQPage" && Array.isArray(o.mainEntity)) o.mainEntity = o.mainEntity.filter((q) => !BF.test(q.name || ""));
        if (o["@type"] === "Answer" && typeof o.text === "string" && STALE.test(o.text)) o.text = unstale(o.text);
        for (const k of ["about", "mentions", "keywords"]) {
          if (Array.isArray(o[k])) o[k] = o[k].filter((t) => !BF.test(typeof t === "string" ? t : t && t.name || ""));
          else if (typeof o[k] === "string" && k === "keywords") o[k] = o[k].split(/\s*,\s*/).filter((t) => !BF.test(t)).join(", ");
        }
        for (const k of Object.keys(o)) o[k] = walk(o[k]);
      }
      return o;
    };
    return a + JSON.stringify(walk(j)) + z;
  });
  // links to the Black Friday and Cyber pages: the list item, or the link and its separator
  out = out.replace(/<li[^>]*>\s*<a[^>]*href="(?:https?:\/\/www\.rallytakesthetrain\.com)?\/gift-guides\/best-(?:black-friday|cyber)[^"]*"[^>]*>(?:(?!<\/li>)[\s\S])*?<\/a>\s*<\/li>/g, "");
  out = out.replace(/(?:\s*(?:&middot;|·)\s*)?<a[^>]*href="(?:https?:\/\/www\.rallytakesthetrain\.com)?\/gift-guides\/best-(?:black-friday|cyber)[^"]*"[^>]*>[\s\S]*?<\/a>/g, "");
  return out;
}

const decorKw = (h1) => plain(h1).replace(/^The Best\s+/i, "").replace(/\s*(?:for\s+2026|\(2026\))\s*$/i, "").trim();
export function decorSeo(html, now = Date.now()) {
  const s = String(html);
  const h1 = (/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(s) || [, ""])[1];
  const kw = decorKw(h1);
  if (!kw || kw.length > 44) return s;
  const own = plain((/<title>([^<]*)<\/title>/.exec(s) || [, ""])[1]);
  const cm = /(\d+\+?)\s+(?:Top-Rated\s+)?Picks/i.exec(own);
  const dm = /<meta name="description" content="(?:Get it before Christmas: |Last-minute [^:"]*: )?(\d+\+?) [^"]*?(?:picked|chosen) by a mom/.exec(s);
  const n = cm ? cm[1] : dm ? dm[1] : String((s.match(/<li class="gg2-item/g) || []).length || "");
  let top = "";
  for (const m of s.matchAll(/<span class="gg2-q__l">([^<]*)<\/span><span class="gg2-q__n">([^<]*)<\/span>/g)) { top = plain(m[2]); break; }
  if (top.length > 48) top = "";
  // Dec 15 2026: names keep their capitals (Christmas Eve, Elf on the Shelf, LED)
  const kwl = kw.split(" ").map((w, i, a) => (/^(Christmas|Advent|Nativity|Hanukkah|Elf|Shelf|LED)$/.test(w) || (w === "Eve" && a[i - 1] === "Christmas") ? w : w.toLowerCase())).join(" ");
  const phase = guidePhase(now), best = /^Best\b/i.test(own) ? "Best " : "";
  let title = own, desc;
  if (phase === "ship") {
    // Dec 15 2026: the year stays in the title when the long forms do not fit (longer category names)
    title = fit([`${best}${kw} 2026: ${n} Picks to Get Before Christmas`, `${kw} 2026: ${n} Picks to Get Before Christmas`, `${best}${kw} 2026: ${n} Picks Before Christmas`, `${kw} 2026: ${n} Picks Before Christmas`, `${kw} 2026: Get Them Before Christmas`, `${kw} 2026 Before Christmas`, `${best}${kw}: Get Them Before Christmas`, `${kw}: Get Them Before Christmas`, `${kw} Before Christmas`], 64);
    const lead = `Get it before Christmas: ${n} ${kwl}, picked by a mom and children's author.`;
    desc = fit([`${lead} ${top ? `Top pick: ${top}. ` : ""}Today's Amazon prices on every pick.`, `${lead} ${top ? `Top pick: ${top}.` : "Today's Amazon prices on every pick."}`, lead], 158);
  } else if (phase === "last") {
    title = fit([`Last-Minute ${kw}: ${n} Picks (2026)`, `Last-Minute ${kw}`, `${kw}: Last-Minute Picks`], 64);
    const lead = `Last-minute ${kwl}: ${n} picks, chosen by a mom and children's author.`;
    desc = fit([`${lead} ${top ? `Top pick: ${top}. ` : ""}Order today and check the arrive-by date on Amazon.`, `${lead} Check the arrive-by date on Amazon.`, lead], 158);
  } else {
    const lead = `${n} ${kwl}, picked by a mom and children's author.`;
    desc = fit([`${lead} ${top ? `Top pick: ${top}. ` : ""}Today's Amazon prices on every pick.`, `${lead} Today's Amazon prices on every pick.`, lead], 158);
  }
  return seoSwap(s, { title, desc });
}

export function decorPage(html, path, now = Date.now()) {
  if (!DECOR_RE.test(path || "") || !/<div\b[^>]*\bclass="gg2 rtt-gg"/.test(String(html)) || !String(html).includes('<ol class="gg2-list"')) return html;
  return decorSeo(decorClean(guideLayout(html, path, { noSlot: true })), now);
}

/* Dec 14 2026: the widget file is cached 5 minutes and then served stale for up to a day while it revalidates, so a
   browser that had the old file showed the old widget once more after each upload (Matt saw no photos on the
   decoration guides). The footer loader's file name gets a 10 minute version, so a new upload reaches everyone
   within 10 minutes. */
export function widgetFresh(html, now = Date.now()) {
  const v = Math.floor(now / 600000).toString(36);
  return String(html).replace(/ld\('gift-hub-widget\.js(?:\?v=[a-z0-9]+)?'\)/g, `ld('gift-hub-widget.js?v=${v}')`);
}

/* Dec 15 2026 (Matt: "remove this squarespace nav"): the blog's previous and next post links at the foot of every gift
   guide pointed at old posts (the retired Black Friday pages). They go from every /gift-guides/ page. */
export function noItemNav(html) {
  return String(html).replace(/<section id="itemPagination"[^>]*>(?:(?!<section\b)[\s\S])*?<\/section>/g, "");
}

export function giftPerf(html, path) {
  if (!html) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  const hub = p === GIFT_HUB_PATH;
  if (!hub && !GIFT_GUIDE_RE.test(p)) return html;
  let out = noItemNav(widgetFresh(cookieLangOnce(String(html))));
  if (!hub) return GUIDE_RE.test(p) ? guideSeo(guideLayout(out, p), p) : DECOR_RE.test(p) ? decorPage(out, p) : out;
  out = heroPriority(out);
  if (!out.includes('id="rtt-gift-perf"') && out.includes('class="rhub"')) {
    const h = out.indexOf("</head>");
    if (h > 0) out = out.slice(0, h) + GIFT_PERF_CSS + out.slice(h);
  }
  return out;
}
