/* Dec 24 2026 (Matt: "remove the house ads across the entire christmas eve section of the site and make sure all pages are
   optimized for mediavine in bulk"): every page in the Christmas Eve section, about 21,400 in 49 folders and 20 languages.

   They are four templates: church pages (.cev2 > .ch), city guides (.cev2.c2q), state, county and tradition pages (.cev),
   and Squarespace's own post lists (the folder index pages). The pages already in the New York design (.cp) carry their
   own slots. On each page, as it is served:
   1. No house ads: the Rally banner's loader, the house promos and the old AdSense helper scripts leave the page, and the
      book, gift guide, Prime and Audible cards never draw (MV_NOHOUSE, as on the Christmas city guides since Dec 18).
   2. The book reader that sat right under the title on city guides, and mid page on church pages, moves to the foot of the
      page: it is the publisher's own block, and that was the best ad position. BOOK_LAST = false puts it back.
   3. The dead AdSense boxes become Mediavine slots, and more go between whole sections (or between whole church cards in a
      long list): spaced widely on long pages, closer on short ones, so that every page has at least five where it has
      five places to put one. Never straight after the title block, between a heading and its text, in a card, or side by side.
   4. On a computer the content is at most 1000px wide in one mv-dual-edge wrapper, so there is room for side ads.
   A page whose markup cannot be followed is left as it is apart from 1 (the script in mediavine.js still adds slots before
   its headings). docs/mediavine.md, test/eveads.test.mjs */
import { eveLive } from "./lang-live.js";
const SLOT = '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>';
export const BOOK_LAST = true;
export const EVE_MIN = 5, EVE_MAX = 36;

// site-wide header blocks that only serve house ads or the retired AdSense
const BLOCKS = [
  ["<!-- Rally house ad, site-wide", "<!-- /Rally house ad, site-wide -->"],
  ["<!-- RTT house promos v1", "<!-- /RTT house promos v1 -->"],
  ["<!-- RTT AdSense v3", "<!-- /RTT AdSense v3 -->"],   // it still set empty boxes beside these slots, one of them ahead of the first paragraph
  ["<!-- RTT Christmas Eve services Mediavine slots", "<!-- /RTT Christmas Eve services Mediavine slots"],   // Dec 20's script for some of these folders: two sets of slots would meet
  ["<!-- RTT AdSense extras v1", "<!-- /RTT AdSense extras v1 -->"],
  ["<!-- RTT book ads between events", "<!-- /RTT book ads -->"]
];
const HOUSE_TAG = /<script\b[^>]*\bsrc=["'][^"']*(?:rally-house-ad\.|\/img\/book\/js\/ad\.js)[^"']*["'][^>]*>\s*<\/script>/gi;

export const EVE_CSS = '<style id="rtt-eve-mv">.rtt-house-ad,.rtt-ad-gifts,aside.c2q-ad{display:none!important}'
  + 'aside.rtt-ad.rtt-ad--mv:has(*){margin:28px auto!important;max-width:100%;text-align:center;overflow:hidden}'
  + 'aside.rtt-ad.rtt-ad--mv{border:0!important;background:none!important;box-shadow:none!important;padding:0!important}aside.rtt-ad.rtt-ad--mv:not(:has(*)){margin:0!important;height:0!important;min-height:0!important}'
  + 'aside.rtt-ad.rtt-ad--mv{grid-column:1/-1;flex:0 0 100%}'
  + 'html:not(.rtt-adfree):not(.rtt-kids-mode) aside.rtt-ad.rtt-ad--mv.rtt-eve-top{display:block!important;height:auto!important;min-height:275px!important;margin:22px auto!important;clear:both}'
  // the banner was as wide as the screen with a fixed height, so its scene was zoomed until only a tree was left on a big screen
  + '@media(min-width:1000px){html:root body.view-item.xh-cev.xh-cev .blog-item-top-wrapper.blog-item-top-wrapper.blog-item-top-wrapper{box-sizing:border-box!important;width:100%!important;max-width:1000px!important;margin:22px auto!important;padding-left:56px!important;padding-right:56px!important;border-radius:22px!important;--xh-scene:176px}}'
  + '@media(min-width:768px){.blog-item-inner-wrapper:has(.cev.mv-dual-edge){width:auto!important;max-width:860px!important;margin-left:auto!important;margin-right:auto!important}}'
  + '@media(min-width:1200px){.cev2.c2q.mv-dual-edge,.cev2>.ch.mv-dual-edge{width:auto!important;max-width:1000px!important;margin-left:auto!important;margin-right:auto!important}}</style>'
  + '<script data-cfasync="false" id="rtt-eve-flag">window.rttEve=1;document.addEventListener("click",function(e){if(!(e.target.closest&&e.target.closest("[class*=chips]")))return;'
  + 'setTimeout(function(){[].forEach.call(document.querySelectorAll(".c2-card+aside.rtt-ad--mv,.ch+aside.rtt-ad--mv"),function(a){var p=a.previousElementSibling,n=0;while(p&&!/rtt-ad/.test(p.className)){if(p.offsetHeight)n++;p=p.previousElementSibling}a.style.display=n>1?"":"none"})},300)},true)</script>';   // a filter hides cards: a slot with fewer than two left above it steps aside

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
const cls = (tag) => (/\bclass=["']([^"']*)["']/.exec(tag) || [])[1] || "";

// The element children of the element whose start tag ends at `from`: [{tag, cls, s, e, inner}], and where it closes.
export function kids(html, from) {
  const re = /<!--[\s\S]*?-->|<(script|style|svg|template|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>|<(\/?)([a-z][a-z0-9]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
  re.lastIndex = from;
  const st = [], out = []; let cur = null;
  for (let m; (m = re.exec(html)); ) {
    if (m[1] || !m[3]) { if (m[1] && !st.length) out.push({ tag: m[1].toLowerCase(), cls: "", s: m.index, e: re.lastIndex, inner: re.lastIndex }); continue; }
    const tag = m[3].toLowerCase();
    if (!m[2]) {
      if (VOID.test(tag) || /\/\s*$/.test(m[4])) { if (!st.length) out.push({ tag, cls: cls(m[0]), s: m.index, e: re.lastIndex, inner: re.lastIndex }); continue; }
      if (!st.length) { cur = { tag, cls: cls(m[0]), s: m.index, e: 0, inner: re.lastIndex }; }
      st.push(tag);
    } else {
      const k = st.lastIndexOf(tag);
      if (k < 0) { if (st.length) continue; return { list: out, end: m.index }; }   // the parent's own end tag
      st.length = k;
      if (!k) { cur.e = re.lastIndex; out.push(cur); cur = null; }
    }
  }
  return null;
}

const DEAD = /\bc2q-ad\b/, HERO = /\b(hero|c2q-hero|crumbs|k|q-answer|facts|chips|ms-?tool)\b/, BOOK = /(^|\s)(book|c2q-book|c2-book)(\s|$)/;
const BLOCK = /^(section|div|article|details|aside|ul|ol|table|p)$/;
// about how tall a block is on a phone, in px: enough to tell a two-line call to action from a list of twenty churches
export function tall(h) {
  const x = h.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, "").replace(/<details\b(?![^>]*\bopen\b)[^>]*>\s*(<summary[\s\S]*?<\/summary>)[\s\S]*?<\/details>/gi, "$1");
  return 30 + x.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length * 0.72 + (x.match(/<(li|h[23]|tr|p|summary)\b/gi) || []).length * 13 + (x.match(/<img\b/gi) || []).length * 160;
}

// Where slots go: positions in `html`, for the children `list` of the page's root
export function places(html, list, dead) {
  const seq = [];
  for (const b of list) {
    if (/^(script|style|template)$/.test(b.tag) || DEAD.test(b.cls)) continue;
    // a long list of church cards: the gaps between whole cards count as places too
    const src = html.slice(b.inner, b.e);
    if (b.tag === "section" && /<(div class="ch"|article class="c2-card")/.test(src) && src.length > 2500) {
      const isCard = (c) => /^(ch|c2-card)\b/.test(c.cls), k = kids(html, b.inner), cards = [];
      // the cards sit in the section itself, or in boxes inside it; a gap counts only between two cards of one box
      if (k) for (const l of [k.list, ...k.list.filter((c) => c.tag === "div").map((c) => (kids(html, c.inner) || { list: [] }).list)])
        l.forEach((c, n) => { if (isCard(c)) cards.push({ s: c.s, e: c.e, big: c.cls !== "ch", gap: n > 0 && isCard(l[n - 1]) }); });
      if (cards.length > 3) {
        seq.push({ tag: "div", cls: "", s: b.s, w: tall(html.slice(b.s, cards[0].e)) });
        cards.slice(1).forEach((c, i) => seq.push({ tag: "div", cls: "", s: c.s, w: c.big ? 310 : tall(html.slice(c.s, c.e)), skip: !c.gap || i === cards.length - 2 }));
        seq[seq.length - 1].w += tall(html.slice(cards[cards.length - 1].e, b.e));
        continue;
      }
    }
    // a long section of questions, or of small groups under their own headings: the gaps between whole ones count as places too
    if (b.tag === "section" && tall(html.slice(b.s, b.e)) > 1000) {
      const q = (kids(html, b.inner) || { list: [] }).list, cut = (n) => n > 1 && q[n].tag !== "aside" && (q[n].tag === "details" ? q[n - 1].tag === "details" : q[n].tag === "h3" && !/^(h[1-6]|aside)$/.test(q[n - 1].tag));
      if (q.filter((_, n) => cut(n)).length > 2) {
        q.forEach((c, n) => seq.push({ tag: n ? c.tag === "details" ? "details" : "div" : "section", cls: n ? "" : b.cls, s: n ? c.s : b.s, w: tall(html.slice(c.s, c.e)) * (c.tag === "details" ? 0.6 : 1), skip: n > 0 && !cut(n) }));
        continue;
      }
    }
    seq.push({ tag: b.tag, cls: b.cls, s: b.s, e: b.e, w: tall(html.slice(b.s, b.e)) * (b.tag === "details" ? 0.6 : 1) });
  }
  let first = seq.findIndex((b) => /^(section|div|article)$/.test(b.tag) && !HERO.test(b.cls));
  if (first < 0) return [];
  const spots = []; let y = 0;
  for (let i = first; i < seq.length; i++) {
    const b = seq[i], pv = seq[i - 1];
    if (i > first && !b.skip && BLOCK.test(pv.tag) && !HERO.test(pv.cls) && (/^(section|div|article|details|h2|aside)$/.test(b.tag)) && !(pv.tag === "p" && pv.w < 120)) spots.push({ at: b.s, y, faq: b.tag === "details" && pv.tag === "details" });
    y += b.w;
  }
  const last = seq.filter((b) => b.tag === "section" && b.e).pop();   // after the last section (a line of small print may follow)
  if (last && last.e > seq[first].s && seq.slice(seq.indexOf(last) + 1).every((b) => b.tag === "p")) spots.push({ at: last.e, y });
  let best = [];
  // about one to a phone screen and a bit; tighter only when that gives fewer than five
  for (const [gap, faq] of [[620, 1], [450, 1], [300, 0], [180, 0], [300, 1], [180, 1], [60, 1]]) {
    const got = []; let at = 0;   // a slot already sits right above the page's text
    for (const s of spots) if ((faq || !s.faq) && got.length < EVE_MAX && s.y - at >= gap) { got.push(s.at); at = s.y; }
    if (got.length > best.length) best = got;
    if (best.length >= EVE_MIN) break;
  }
  return best;
}

function root(html) {
  let m = /<div\b[^>]*\bclass="[^"]*\bcev2\b[^"]*"[^>]*>/.exec(html);
  if (m && !/\bc2q\b/.test(m[0])) {
    const c = /<div class="ch"[^>]*>/g; c.lastIndex = m.index + m[0].length;
    const n = c.exec(html); if (!n || n.index - c.lastIndex > 4000) return null;
    m = n;
  }
  if (!m) m = /<div\b[^>]*\bclass="(?:[^"]*\s)?cev(?:\s[^"]*)?"[^>]*>/.exec(html);
  return m;
}

function lists(html) {   // Squarespace's post list: a slot after every third post, closer on a short list
  if (!/<div class="blog-list /.test(html)) return html;
  const re = /<article class="hentry [^>]*\bblog-item\b[^>]*>/g, every = Math.max(1, Math.min(3, Math.floor((html.match(re) || []).length / 6)));
  let n = 0, made = 0;
  return html.replace(re, (a) => (n++ && (n - 1) % every === 0 && made++ < EVE_MAX ? SLOT + a : a));
}

// /christmas-eve-services-near-me, a page of its own: slots before the results, the map, the browse list, the questions and the
// A to Z of cities, then inside the two very long lists (the lower two thirds of the page had none).
function nearMe(html) {
  if (!html.includes('id="rtt-christmas-eve-services"') || !html.includes('id="by-state"')) return html;
  const within = (h, id, fn) => { const i = h.indexOf(`id="${id}"`), j = i < 0 ? -1 : h.indexOf("</section>", i); return j < 0 ? h : h.slice(0, i) + fn(h.slice(i, j)) + h.slice(j); };
  const every = (re, step, max) => (s) => { let n = 0, made = 0; return s.replace(re, (a) => (++n % step === 0 && made++ < max ? a + SLOT : a)); };
  html = html.replace(/<section\b[^>]*\bid="(xn-results|map|by-state|faq|all-cities)"[^>]*>/g, (a) => SLOT + a);
  html = within(html, "by-state", every(/<\/ul>\s*(?=<h3\b[^>]*class="xn-grp")/g, 3, 6));
  return within(html, "all-cities", every(/<\/details>(?=\s*<details\b[^>]*class="xn-az__c")/g, 18, 12));
}

/* Dec 24 2026 (Matt, with a screenshot: "we need an ad on all christmas eve services pages between the section where the h1 / trees
   are and the section below"): one slot straight under the night-sky banner, with its room kept so nothing jumps when it fills.
   Pages with no banner (folder index pages, the add form) have no such place. */
const TOP = SLOT.replace('mv-ad-slot"', 'mv-ad-slot rtt-eve-top"'), TOP2 = SLOT.replace('mv-ad-slot"', 'mv-ad-slot rtt-eve-top rtt-eve-top2"');
/* Later on Dec 24 (Matt): a card goes under that slot, in the page's language, with another slot under the card: first Rally's live
   card, now the Harry Potter box (hp-box.js, until HP_END). */
const tongue = (html) => (/<div\b(?=[^>]*\bclass="(?:[^"]*\s)?(?:cev2|cev|cp)[\s"])[^>]*\blang="([a-zA-Z-]+)"/.exec(html) || [])[1];
function topSlot(html) {
  const m = /<div\b[^>]*\bclass="blog-item-top-wrapper[^"]*"[^>]*>|<div\b[^>]*\bid="xn-night"[^>]*>/.exec(html);
  if (!m || html.includes("rtt-eve-top")) return html;
  const k = kids(html, m.index + m[0].length); if (!k) return html;
  const e = html.indexOf(">", k.end) + 1, card = eveLive(tongue(html));
  return html.slice(0, e) + TOP + (card ? card + TOP2 : "") + html.slice(e);
}

export function eveAds(html, noHouse = "") {
  let out = String(html);
  if (out.includes('id="rtt-eve-mv"') || !out.includes("</head>")) return out;
  for (const [a, b] of BLOCKS) {
    const i = out.indexOf(a), j = i < 0 ? -1 : out.indexOf(b, i);
    if (j > 0 && j - i < 120000) out = out.slice(0, i) + out.slice(out.indexOf(">", j) + 1);
  }
  out = out.replace(HOUSE_TAG, "");
  if (!/class="cp[ "]/.test(out)) {
    const m = root(out), from = m ? m.index + m[0].length : 0;
    let k = m && kids(out, from);
    if (k && k.list.length > 3) {
      // the book reader goes last; its own styles stay where they are
      const bk = BOOK_LAST && k.list.findIndex((b) => BOOK.test(b.cls)), after = bk > -1 && bk !== false ? k.list.slice(bk + 1).filter((b) => b.tag === "section").length : 0;
      if (after) {
        const b = k.list[bk], tail = k.list[k.list.length - 1], to = /\b(disc)\b/.test(tail.cls) ? tail.s : k.end;
        out = out.slice(0, b.s) + out.slice(b.e, to) + out.slice(b.s, b.e) + out.slice(to);
        k = kids(out, from);
      }
      if (k) {
        // the questions start open: their answers are the page's text, and folded they left slots 70px apart
        const end = k.end, open = out.slice(from, end).replace(/<details>(?=\s*<summary)/g, "<details open>");
        out = out.slice(0, from) + open + out.slice(end); k = kids(out, from);
        const at = places(out, k.list), cut = k.list.filter((b) => DEAD.test(b.cls));
        const ed = at.map((x) => [x, x, SLOT]).concat(cut.map((b) => [b.s, b.e, ""])).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
        for (const [s, e, t] of ed) out = out.slice(0, s) + t + out.slice(e);
        if (!/\bmv-dual-edge\b/.test(out.slice(m.index, from))) out = out.slice(0, m.index) + m[0].replace(/\bclass="([^"]*)"/, 'class="$1 mv-dual-edge"') + out.slice(from);
      }
    } else if (!m) out = nearMe(lists(out));
  }
  // "See more churches" folds the rest of a long list: a slot after every fourth card in there, seen only once it is opened
  out = out.replace(/<details\b[^>]*class="[^"]*\bc2q-more-ch\b[\s\S]*?<\/details>/g, (d) => { let n = 0, made = 0; return d.replace(/<\/article>(\s*)(?=<article class="c2-card")/g, (a) => (++n % 4 === 0 && made++ < 8 ? a + SLOT : a)); });
  if (/\bclass="(?:[^"]*\s)?(?:cev2|cev|cp)[\s"]|id="rtt-christmas-eve-services"/.test(out)) out = topSlot(out);
  const h = out.indexOf("</head>"), be = /<body\b[^>]*>/.exec(out);
  const [css, js] = String(noHouse).split("\n<script");
  if (js && be && be.index > h) { const p = be.index + be[0].length; out = out.slice(0, p) + "<script" + js + out.slice(p); }
  return out.slice(0, h) + (css || "") + EVE_CSS + out.slice(h);
}
