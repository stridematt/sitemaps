// Phone speed of the gift hub (src/giftperf.js): hero photo priority, off-screen bands, the cookie language read once.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { giftPerf, heroPriority, cookieLangOnce, GIFT_PERF_CSS, GIFT_HUB_PATH, GUIDE_RE, guideLayout, guideSeo, guideFacts, guideSeoText, guidePhase } from "../src/giftperf.js";

const IMG = '<img src="https://www.rallytakesthetrain.com/img/events/gift-hub-family-960.jpg" srcset="https://www.rallytakesthetrain.com/img/events/gift-hub-family-560.jpg 560w, https://www.rallytakesthetrain.com/img/events/gift-hub-family-960.jpg 960w" sizes="(max-width:820px) 92vw, 400px" width="960" height="1265" fetchpriority="high" decoding="async" alt="Kelsey and Matt with their two kids on the beach beside a small Christmas tree">';
const COOKIE = "<script id=\"rtt-cookie-l10n\">function lang(){ return 'en'; }\nfunction run(){\n  var L=lang(); if(!L) return; var tr=T[L];\n}</script>";
const LD = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"ItemList","itemListElement":[]}</script>';
const page = (body) => `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>Gifts</title><link rel="stylesheet" href="/site.css"></head><body><header id="header"><img src="/logo.png" fetchpriority="high"></header>`
  + `<main><div class="rhub"><section class="rx-hero" id="rx-hero"><div class="rx-card"><div class="rx-copy"><h1 class="rx-h1">The Best Christmas Gifts for Kids</h1><p class="rx-lead">Shopping for a kid this Christmas?</p></div>`
  + `<figure class="rx-ph">${IMG}<figcaption>Kelsey, Matt and the kids</figcaption></figure></div></section>${body}</div></main>`
  + `<footer id="footer-sections"><a href="/blog">Blog</a></footer>${COOKIE}${LD}</body></html>`;
const BANDS = '<section class="rh-band rh-band--cream" id="ages"><a href="/gift-guides/best-christmas-gifts-for-5-year-olds">Age 5</a></section><section class="rh-band" id="top-picks"><a href="https://www.amazon.com/dp/B0TEST?tag=rallytakesthe-20" rel="sponsored nofollow noopener">Pick</a></section><section class="rh-band" id="faq"><details><summary>Q</summary><p>A</p></details></section>';
const raw = page(BANDS);
const out = giftPerf(raw, GIFT_HUB_PATH);

// 1. the hero photo: no high priority on the tag, a wide-screen-only preload at the top of <head>
const fig = out.slice(out.indexOf('<figure class="rx-ph">'), out.indexOf("</figure>"));
assert.ok(!fig.includes("fetchpriority"), "hero img loses fetchpriority=high");
assert.ok(fig.includes('srcset="https://www.rallytakesthetrain.com/img/events/gift-hub-family-560.jpg 560w') && fig.includes('width="960" height="1265"') && fig.includes('decoding="async"'), "hero img keeps srcset, size and decoding");
assert.ok(!/<img[^>]*rx-ph[^>]*loading="lazy"/.test(out) && !fig.includes('loading="lazy"'), "hero img is never lazy");
const pl = (out.match(/<link id="rtt-gift-hero-pl"[^>]*>/) || [])[0];
assert.ok(pl, "preload added");
assert.ok(pl.includes('as="image"') && pl.includes('media="(min-width:821px)"') && pl.includes('fetchpriority="high"'), "preload is high priority on wide screens only");
assert.ok(pl.includes('imagesrcset="https://www.rallytakesthetrain.com/img/events/gift-hub-family-560.jpg 560w, https://www.rallytakesthetrain.com/img/events/gift-hub-family-960.jpg 960w"') && pl.includes('imagesizes="(max-width:820px) 92vw, 400px"'), "preload carries the tag's own srcset and sizes");
assert.ok(out.indexOf('<meta charset="utf-8">') < out.indexOf("rtt-gift-hero-pl") && out.indexOf("rtt-gift-hero-pl") < out.indexOf("<title>"), "preload right after the charset, before everything else in <head>");
assert.ok(out.includes('<img src="/logo.png" fetchpriority="high">'), "other images untouched");

// 2. the off-screen bands and the footer: CSS in <head>, every section and every word still in the HTML
assert.ok(out.indexOf('id="rtt-gift-perf"') > 0 && out.indexOf('id="rtt-gift-perf"') < out.indexOf("</head>"), "speed CSS in <head>");
for (const id of ["ages", "top-picks", "categories", "how-to-pick", "story", "faq"]) {
  assert.ok(GIFT_PERF_CSS.includes("#" + id), "content-visibility covers #" + id);
  assert.equal((GIFT_PERF_CSS.match(new RegExp(`section#${id}\\{contain-intrinsic-size:auto \\d+px\\}`, "g")) || []).length, 3, "#" + id + " has a placeholder height for phone, tablet and wide");
}
assert.ok(!/#rx-hero[^{]*\{[^}]*content-visibility/.test(GIFT_PERF_CSS) && !GIFT_PERF_CSS.includes("#rx-hero"), "the hero (LCP) always renders");
assert.ok(!GIFT_PERF_CSS.includes("#rgs"), "the gift finder always renders");
assert.match(GIFT_PERF_CSS, /footer#footer-sections\{content-visibility:auto;contain-intrinsic-size:auto \d+px\}/, "footer skips rendering off screen");
assert.match(GIFT_PERF_CSS, /@media print\{[^}]*content-visibility:visible\}/, "printing renders everything");
assert.ok(!/content-visibility:hidden/.test(GIFT_PERF_CSS), "never hidden, only auto");
const strip = (h) => h.replace(/<link id="rtt-gift-hero-pl"[^>]*>/, "").replace(/<style id="rtt-gift-perf">[\s\S]*?<\/style>/, "").replace(/ fetchpriority="high"/g, "").replace(/var __rttL;function run\(\)\{\n  var L=__rttL!==undefined\?__rttL:\(__rttL=lang\(\)\);/, "function run(){\n  var L=lang();");
assert.equal(strip(out), strip(raw), "nothing else in the page changes (text, links, JSON-LD, affiliate tags)");
assert.ok(out.includes("tag=rallytakesthe-20") && out.includes('rel="sponsored nofollow noopener"'), "affiliate link intact");
assert.ok(out.includes(LD), "JSON-LD intact");

// 3. the cookie banner language is read once
assert.ok(out.includes("var __rttL;function run(){\n  var L=__rttL!==undefined?__rttL:(__rttL=lang()); if(!L) return;"), "cookie language memo");
assert.equal(cookieLangOnce("<p>no banner</p>"), "<p>no banner</p>", "no banner script, no change");

// idempotent, and only on the gift pages
assert.equal(giftPerf(out, GIFT_HUB_PATH), out, "idempotent");
assert.equal(giftPerf(raw, GIFT_HUB_PATH + "/"), out, "trailing slash is the hub");
assert.equal(giftPerf(raw, "/christmas-events-for-kids"), raw, "events hub untouched");
assert.equal(giftPerf(raw, "/"), raw, "home untouched");
const guide = giftPerf(raw, "/gift-guides/best-christmas-gifts-for-9-year-olds");
assert.ok(guide.includes("__rttL") && !guide.includes("rtt-gift-perf") && !guide.includes("rtt-gift-hero-pl"), "age guides: no hub CSS or preload");
assert.equal(giftPerf("", GIFT_HUB_PATH), "", "empty page");
assert.equal(heroPriority("<html><head></head><body><p>x</p></body></html>"), "<html><head></head><body><p>x</p></body></html>", "no hero, no change");
const noHigh = raw.replace(' fetchpriority="high" decoding', " decoding");
assert.ok(!heroPriority(noHigh).includes("rtt-gift-hero-pl"), "no preload when the hero has no priority hint to move");
assert.ok(giftPerf(page(""), GIFT_HUB_PATH).includes('<style id="rtt-gift-perf">'), "CSS goes in whenever the hub wrapper is there");
assert.ok(!giftPerf("<html><head></head><body><p>x</p></body></html>", GIFT_HUB_PATH).includes("rtt-gift-perf"), "no hub wrapper, no CSS");
console.log("ok giftperf");

// Age and category guides (Dec 14 2026): centered on the hero, the finder slot under it, "Read more" on phones
const G = (n, cat = "gifts") => `<!doctype html><html><head><title>g</title></head><body><div class="blog-item-top-wrapper xh-eb"><h1>Gifts</h1></div>`
  + `<div class="gg2 rtt-gg" id="rtt-gg-${n}"><div class="gg2-wrap"><div class="gg2-main"><div class="gg2-intro"><p>Intro</p></div><a class="rtt-bf-banner" href="/x"></a>`
  + `<aside class="gg2-kelsey" aria-label="A note from Kelsey"><p>K</p></aside><ol class="gg2-list"><li class="gg2-item">x</li></ol></div></div></div>${COOKIE}</body></html>`;
for (const [cat, n] of [["gifts", 1], ["train-gifts", 3], ["books", 2], ["stem-toys", 8], ["art-gifts", 6], ["outdoor-toys", 5], ["games", 9], ["stocking-stuffers", 10]]) {
  const path = `/gift-guides/best-christmas-${cat}-for-${n}-year-olds`;
  assert.ok(GUIDE_RE.test(path), path);
  const o = giftPerf(G(n, cat), path);
  assert.equal((o.match(/id="rtt-guide-layout"/g) || []).length, 1, "layout CSS once " + path);
  assert.ok(o.indexOf('id="rgs-top"') > o.indexOf('class="gg2 rtt-gg"') && o.indexOf('id="rgs-top"') < o.indexOf('<div class="gg2-wrap">'), "finder slot first in the guide body " + path);
  assert.ok(o.includes('<input type="checkbox" id="gg2-rm" class="gg2-rm-c" hidden><div class="gg2-intro">') && o.includes('Read more</label><aside class="gg2-kelsey"'), "read more " + path);
  assert.ok(o.includes('action="/best-christmas-gifts-for-kids"') && o.includes(`name="age" value="${n}"`), "the slot holds a working search " + path);
  assert.ok(o.includes("<p>Intro</p>") && o.includes("<p>K</p>"), "every word kept " + path);
  assert.equal(giftPerf(o, path), o, "idempotent " + path);
}
assert.ok(giftPerf(G(8), "/gift-guides/best-christmas-gifts-for-8-year-olds").includes("Find the perfect gift for an 8 year old"), "an 8");
assert.ok(giftPerf(G(3), "/gift-guides/best-christmas-stem-toys-for-3-year-olds").includes("Find the perfect STEM toy for a 3 year old"), "category word");
for (const p of ["/gift-guides/best-christmas-decorations", "/gift-guides/best-christmas-gifts-for-11-year-olds", "/gift-guides/best-christmas-gifts-for-0-year-olds"]) {
  assert.ok(!giftPerf(G(5), p).includes("rtt-guide-layout"), "not a kids age guide: " + p);
}
assert.ok(!giftPerf("<html><head></head><body><p>x</p></body></html>", "/gift-guides/best-christmas-gifts-for-5-year-olds").includes("rtt-guide-layout"), "no guide body, no change");
console.log("ok guide layout");

// Search titles and descriptions of the guides: urgency until Dec 21, last minute to Dec 24, the page's own after
const PT = (m, d, h = 12) => Date.UTC(2026, m - 1, d, h + 8);   // noon Pacific
assert.equal(guidePhase(PT(11, 20)), "ship"); assert.equal(guidePhase(PT(12, 21, 23)), "ship"); assert.equal(guidePhase(PT(12, 22, 0)), "last");
assert.equal(guidePhase(PT(12, 24, 23)), "last"); assert.equal(guidePhase(PT(12, 25, 0)), ""); assert.equal(guidePhase(PT(1, 5)), ""); assert.equal(guidePhase(PT(10, 31)), "");
const SEOP = (n) => `<!doctype html><html><head><title>Old</title><meta name="description" content="Old desc"><meta property="og:title" content="Old"><meta property="og:description" content="Old desc"><meta name="twitter:title" content="Old"><meta itemprop="name" content="Old"></head><body>`
  + `<section class="gg2-quick"><ol><li><a href="#gg-rally"><span class="gg2-q__l">Our #1 pick</span><span class="gg2-q__n">Rally Takes the Train</span></a></li><li><a href="#p3"><span class="gg2-q__l">Best overall</span><span class="gg2-q__n">Story Time Chess</span></a></li></ol></section>`
  + `<ol class="gg2-list"><li class="gg2-item gg2-item--rally" id="gg-rally"><p class="gg2-fit"><b>$999</b></p></li>`
  + Array.from({ length: n }, (_, i) => `<li class="gg2-item" id="p${i}"><p class="gg2-fit"><b>${["About $15", "$25 to $50", "About $140, often less on sale", "Under $25"][i % 4]}</b> · Best for x</p></li>`).join("") + `</ol></body></html>`;
const f = guideFacts(SEOP(9));
assert.deepEqual(f, { n: 10, min: 15, max: 140, top: "Story Time Chess", under: false }, "count includes our book, prices skip it, top pick is not our book");
const cats = ["gifts", "train-gifts", "books", "stem-toys", "art-gifts", "outdoor-toys", "games", "stocking-stuffers"];
for (const c of cats) for (let a = 1; a <= 10; a++) for (const ph of ["ship", "last"]) {
  const t = guideSeoText(c, a, { n: 13, min: 5, max: 140, top: "Melissa & Doug Wooden Magnetic Dress-Up Doll" }, ph);
  assert.ok(t.title.length <= 64, `${c} ${a} ${ph} title ${t.title.length}: ${t.title}`);
  assert.ok(t.desc.length <= 158, `${c} ${a} ${ph} desc ${t.desc.length}`);
  assert.ok(t.title.includes(`for ${a} Year Olds`) && t.desc.includes(`for ${a} year olds`), "age in both");
  assert.ok(ph === "ship" ? /Before Christmas/.test(t.title) && t.desc.startsWith("Get it before Christmas") : /Last-Minute/.test(t.title), "urgency " + t.title);
  assert.ok(!/[–—]| - |!/.test(t.title + t.desc), "voice: no dashes or exclamation marks");
}
const path = "/gift-guides/best-christmas-games-for-7-year-olds";
const shipped = guideSeo(SEOP(9), path, PT(12, 14));
assert.ok(shipped.includes("<title>Games for 7 Year Olds 2026: 10 Picks to Get Before Christmas</title>"), shipped.slice(0, 200));
assert.ok(shipped.includes('<meta name="description" content="Get it before Christmas: 10 games for 7 year olds, $15 to $140, picked by a mom and children&#39;s author.') || shipped.includes('<meta name="description" content="Get it before Christmas: 10 games for 7 year olds, $15 to $140, picked by a mom and children\'s author.'), "description");
assert.ok(shipped.includes('<meta property="og:title" content="Games for 7 Year Olds 2026') && shipped.includes('<meta itemprop="name" content="Games for 7 Year Olds 2026'), "og and itemprop follow");
assert.ok(guideSeo(SEOP(9), path, PT(12, 23)).includes("<title>Last-Minute Games for 7 Year Olds: 10 Picks (2026)</title>"), "last minute");
assert.equal(guideSeo(SEOP(9), path, PT(12, 26)), SEOP(9), "after Christmas the page keeps its own");
assert.equal(guideSeo(SEOP(9), "/gift-guides/best-christmas-decorations", PT(12, 14)), SEOP(9), "not an age guide");
assert.equal(guideSeo("<html><head><title>x</title></head><body></body></html>", path, PT(12, 14)), "<html><head><title>x</title></head><body></body></html>", "no gift list, no change");
const und = SEOP(3).replace(/<b>[^<]*<\/b> · Best/g, "<b>Under $25</b> · Best");
assert.ok(guideSeo(und, "/gift-guides/best-christmas-stocking-stuffers-for-10-year-olds", PT(12, 14)).includes("stocking stuffers for 10 year olds, all under $25, picked by"), "all under $25");
console.log("ok guide seo");

// wired into discover() after siteDiet
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
assert.match(src, /import \{ giftPerf \} from "\.\/giftperf\.js";/, "imported");
assert.match(src, /out = siteDiet\(out, new URL\(req\.url\)\.pathname\); \} catch \(e\) \{\}\n\s+try \{ out = giftPerf\(out, new URL\(req\.url\)\.pathname\); \} catch \(e\) \{\}/, "runs right after siteDiet");
console.log("ok giftperf wired");
