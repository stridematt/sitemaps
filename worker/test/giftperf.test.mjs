// Phone speed of the gift hub (src/giftperf.js): hero photo priority, off-screen bands, the cookie language read once.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { noItemNav, widgetFresh, giftPerf, heroPriority, cookieLangOnce, GIFT_PERF_CSS, GIFT_HUB_PATH, GUIDE_RE, guideLayout, guideSeo, guideFacts, guideSeoText, guidePhase, DECOR_RE, decorPage } from "../src/giftperf.js";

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
  assert.ok(!giftPerf(G(5), p).includes('id="rgs-top"'), "no finder slot off the kids age guides: " + p);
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

// Decoration guides: layout without the finder, the Black Friday copy out of page and FAQ schema alike, dated titles
const FAQLD = { "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", mainEntity: [
  { "@type": "Question", name: "How big should a front door wreath be?", acceptedAnswer: { "@type": "Answer", text: "About two thirds of the door width." } },
  { "@type": "Question", name: "Do wreaths and the front door go on sale for Black Friday and Cyber Monday?", acceptedAnswer: { "@type": "Answer", text: "Yes." } }] }] };
const DEC = `<!doctype html><html><head><title>Best Christmas Wreaths 2026: 9 Top-Rated Picks</title><meta name="description" content="Black Friday wreath deals"><meta property="og:title" content="x"><meta property="og:description" content="Black Friday"><script type="application/ld+json">${JSON.stringify(FAQLD)}</script></head><body>`
  + `<h1 class="entry-title">The Best Christmas Wreaths for 2026</h1><div class="gg2 rtt-gg" id="rtt-gg-1"><div class="gg2-wrap"><div class="gg2-main">`
  + `<p class="gg2-note dx-qa"><b>Quick answer:</b> Of the 9 Christmas wreaths we compared, our top pick is the National Tree Company 24 Inch Wreath at $36.86. On a budget, choose the Sattiyrch Hanger at $5.24. 5 of the 9 are on sale for Black Friday and Cyber Monday, led by the National Tree Company wreath at 39% off. Prices checked 8:45 a.m. PT on November 28, 2026.</p>`
  + `<div class="gg2-intro"><p>The front door.</p><p class="dx-chk">Prices last checked 8:45 a.m. PT, November 28, 2026. They change.</p></div><aside class="gg2-kelsey" aria-label="A note from Kelsey">K</aside>`
  + `<ul><li><a href="#gg-list">The 6 best</a></li><li><a href="#gg-cyber">Black Friday and Cyber Monday deals</a></li></ul>`
  + `<section class="gg2-quick"><a href="#p1"><span class="gg2-q__l">Top pick</span><span class="gg2-q__n">National Tree Company 24 Inch Wreath</span></a></section>`
  + `<ol class="gg2-list"><li class="gg2-item" id="p1">a</li><li class="gg2-item" id="p2">b</li></ol>`
  + `<h2 id="gg-cyber">Black Friday and Cyber Monday wreaths and the front door deals</h2><p>5 of the 9 are on sale right now. Cyber Monday is Monday, November 30, 2026.</p><div class="gg2-shop"><a href="https://www.amazon.com/dp/B07K4FC32F?tag=rallytakesthe-20" data-asin="B07K4FC32F"><b>Tree</b><span>$89.99</span></a></div><p>For every decoration on sale, see our <a href="/gift-guides/best-cyber-week-christmas-decoration-deals">Black Friday and Cyber Monday decoration deals</a>.</p>`
  + `<h2 id="gg-tips">What to look for</h2><p>Size.</p>`
  + `<details><summary>How big should a front door wreath be?</summary><p>About two thirds of the door width.</p></details><details><summary>Do wreaths and the front door go on sale for Black Friday and Cyber Monday?</summary><p>Yes.</p></details>`
  + `<p class="dx-links"><a href="/best-christmas-gifts-for-kids">Christmas gifts for kids</a> &middot; <a href="/gift-guides/best-black-friday-gifts-for-kids">Black Friday and Cyber Monday toy deals</a></p>`
  + `</div></div></div></body></html>`;
const dp = "/gift-guides/best-christmas-wreaths";
assert.ok(DECOR_RE.test(dp) && DECOR_RE.test("/gift-guides/christmas-decorations-outdoor"), "decoration paths");
for (const no of ["/gift-guides/best-cyber-week-christmas-decoration-deals", "/gift-guides/best-black-friday-gifts-for-kids", "/gift-guides/best-christmas-gifts-for-6-year-olds"]) assert.ok(!DECOR_RE.test(no), no);
const dec = decorPage(DEC, dp, PT(12, 14));
const vis = dec.slice(dec.indexOf("<body>"));
assert.ok(!/Black Friday|Cyber Monday|Cyber Week|November 28|\$36\.86|\$5\.24/.test(vis.replace(/<script[\s\S]*?<\/script>/g, "")), "no Black Friday, old date or typed price left in the page");
assert.ok(dec.includes("Of the 9 Christmas wreaths we compared, our top pick is the National Tree Company 24 Inch Wreath. On a budget, choose the Sattiyrch Hanger.</p>"), "quick answer keeps its picks");
assert.ok(dec.includes('<h2 id="gg-cyber">On sale on Amazon today: wreaths and the front door</h2>') && dec.includes('<a href="#gg-cyber">On sale today</a>'), "deals section and its link");
assert.ok(dec.includes('data-asin="B07K4FC32F"'), "the sale products stay");
assert.ok(dec.includes('<a href="/best-christmas-gifts-for-kids">Christmas gifts for kids</a></p>'), "other links stay, the dead one and its separator go");
const ldOut = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(dec)[1]);
const qs = ldOut["@graph"][0].mainEntity.map((q) => q.name), summaries = [...dec.matchAll(/<summary>([^<]*)<\/summary>/g)].map((m) => m[1]);
assert.deepEqual(qs, summaries, "FAQ schema matches the page, question for question");
assert.ok(dec.includes("<title>Best Christmas Wreaths 2026: 9 Picks to Get Before Christmas</title>"), dec.slice(0, 300));
assert.ok(dec.includes('<meta name="description" content="Get it before Christmas: 9 Christmas wreaths, picked by a mom and children') && !/content="[^"]*Black Friday/.test(dec), "description");
assert.ok(dec.includes("rtt-guide-layout") && !dec.includes('id="rgs-top"') && dec.includes('class="gg2-rm-c"'), "layout and read more, no finder");
assert.ok(decorPage(DEC, dp, PT(12, 23)).includes("<title>Last-Minute Christmas Wreaths: 9 Picks (2026)</title>"), "last minute");
const after = decorPage(DEC, dp, PT(12, 27));
assert.ok(after.includes("<title>Best Christmas Wreaths 2026: 9 Top-Rated Picks</title>") && after.includes('<meta name="description" content="9 Christmas wreaths, picked by'), "after Christmas: own title, no urgency, no Black Friday");
assert.equal(decorPage(dec, dp, PT(12, 14)), dec, "idempotent");
// Dec 15 2026: longer names keep the year, and Christmas Eve and Elf on the Shelf keep their capitals
const projT = decorPage(DEC.replace(/<h1([^>]*)>[^<]*<\/h1>/, "<h1$1>The Best Christmas Light Projectors for 2026</h1>"), dp, PT(12, 14));
assert.ok(/<title>[^<]*Christmas Light Projectors 2026: /.test(projT), /<title>[^<]*/.exec(projT)[0]);
const eve = decorPage(DEC.replace(/<h1([^>]*)>[^<]*<\/h1>/, "<h1$1>Christmas Eve Box Ideas for 2026</h1>"), dp, PT(12, 14));
const tc = decorPage(DEC.replace(/<h1([^>]*)>[^<]*<\/h1>/, "<h1$1>The Best Christmas Tablecloths and Table Runners for 2026</h1>").replace("9 Top-Rated", "14 Top-Rated"), dp, PT(12, 14));
assert.ok(/<title>[^<]*2026[^<]*<\/title>/.test(tc) && /<title>([^<]*)/.exec(tc)[1].length <= 64, /<title>[^<]*/.exec(tc)[0]);
assert.ok(eve.includes("9 Christmas Eve box ideas, picked by"), /<meta name="description"[^>]*/.exec(eve)[0]);
const elf = decorPage(DEC.replace(/<h1([^>]*)>[^<]*<\/h1>/, "<h1$1>The Best Elf on the Shelf Accessories for 2026</h1>"), dp, PT(12, 14));
assert.ok(elf.includes("9 Elf on the Shelf accessories, picked by") && /<title>[^<]{0,5}Elf on the Shelf Accessories 2026: 9 Picks[^<]*<\/title>/.test(elf), /<title>[^<]*/.exec(elf)[0]);
assert.equal(decorPage("<html><head></head><body><p>x</p></body></html>", dp, PT(12, 14)), "<html><head></head><body><p>x</p></body></html>", "not a guide page");
// the room hubs: their deals section is #cyber-monday and the intro and quick answer name Black Friday too
const HUB = DEC.replace("Of the 9 Christmas wreaths we compared, our top pick is the National Tree Company 24 Inch Wreath at $36.86.", "This guide covers 6 kinds of decoration and 51 picks. Our first choices are the Dunhill Fir ($138.62), the PREXTEX Lights ($12.74).")
  .replace("<p>The front door.</p>", "<p>The front door.</p><p>24 of the picks in this guide are on sale for Black Friday and Cyber Monday. Cyber Monday is Monday, November 30, 2026. The full list is on our <a href=\"/gift-guides/best-cyber-week-christmas-decoration-deals\">decoration deals</a> page.</p>")
  .replace('id="gg-cyber">Black Friday and Cyber Monday wreaths and the front door deals', 'id="cyber-monday">Black Friday and Cyber Monday deals for the tree').replace('href="#gg-cyber"', 'href="#cyber-monday"')
  .replace('"@type": "FAQPage"', '"@type": "FAQPage", "about": [{ "@type": "Thing", "name": "Christmas decorations" }, { "@type": "Thing", "name": "Black Friday" }]');
const hub = decorPage(HUB.replace(/"@type":"FAQPage"/, '"@type":"FAQPage","about":[{"@type":"Thing","name":"Christmas decorations"},{"@type":"Thing","name":"Black Friday"}]'), "/gift-guides/christmas-decorations-for-the-tree", PT(12, 14));
assert.ok(!/Black Friday|Cyber|November|\$138|\$12\.74/.test(hub.replace(/<head>[\s\S]*?<\/head>/, "")), "hub page clean");
assert.ok(!/Black Friday/.test(hub) && hub.includes('"name":"Christmas decorations"'), "schema about cleaned, rest kept");
assert.ok(hub.includes('id="cyber-monday">On sale on Amazon today for the tree</h2>') && hub.includes('<a href="#cyber-monday">On sale today</a>'), "hub deals heading");
assert.ok(hub.includes("Our first choices are the Dunhill Fir, the PREXTEX Lights.") && hub.includes("<p>The front door.</p>"), "hub quick answer and intro");
const FQ = decorPage(DEC.replace("<p>About two thirds of the door width.</p>", "<p>Most cost $20 to $60 on Amazon and last checked prices at 8:45 a.m. PT on November 28, 2026. About two thirds of the door width. Prices were checked at 8:45 a.m. PT on November 28, 2026.</p>").replace('"About two thirds of the door width."', '"About two thirds of the door width. Prices were checked at 8:45 a.m. PT on November 28, 2026."'), dp, PT(12, 14));
assert.ok(FQ.includes("<p>Most cost $20 to $60 on Amazon. About two thirds of the door width.</p>") && !/November 28/.test(FQ), "old check times out of FAQ answers and schema");
const longT = DEC.replace("<title>Best Christmas Wreaths 2026: 9 Top-Rated Picks</title>", "<title>Best Christmas Pillows and Blankets for 2026: 14 Top-Rated Picks</title>").replace("The Best Christmas Wreaths for 2026", "The Best Christmas Pillows and Blankets for 2026");
const once = decorPage(longT, dp, PT(12, 14));
assert.ok(/content="Get it before Christmas: 14 /.test(once), "count from the page title");
assert.equal(decorPage(once, dp, PT(12, 14)), once, "idempotent when the title has no count left");
console.log("ok decoration guides");

// wired into discover() after siteDiet
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
assert.match(src, /import \{ giftPerf \} from "\.\/giftperf\.js";/, "imported");
assert.match(src, /out = siteDiet\(out, new URL\(req\.url\)\.pathname\); \} catch \(e\) \{\}\n\s+try \{ out = giftPerf\(out, new URL\(req\.url\)\.pathname\); \} catch \(e\) \{\}/, "runs right after siteDiet");
console.log("ok giftperf wired");

// the footer loader asks for a 10 minute version of the widget, so a new upload is not hidden by the stale cache
{
  const L = `<script id="rtt-gift-search">(function(){function ld(f){}if(1){ld('gift-hub-widget.js');return}ld('gift-hub-teaser.js')})();</script>`;
  const a = widgetFresh(L, 600000 * 37), b = widgetFresh(a, 600000 * 38);
  assert.ok(a.includes("ld('gift-hub-widget.js?v=11')") && a.includes("ld('gift-hub-teaser.js')"), a);
  assert.ok(b.includes("ld('gift-hub-widget.js?v=12')") && !b.includes("v=11"), "replaced, not stacked");
  assert.ok(/gift-hub-widget\.js\?v=[a-z0-9]+'/.test(giftPerf(`<html><head></head><body>${L}</body></html>`, "/gift-guides/best-christmas-wreaths")), "applied on gift pages");
  console.log("ok widget fresh");
}

{
  const pg = '<div class="content"><article>x</article><section id="itemPagination" class="item-pagination item-pagination--prev-next" data-collection-id="1"><a href="/gift-guides/best-black-friday-x"><div><h2>The Best Black Friday Deals</h2></div></a></section></div>';
  assert.equal(noItemNav(pg), '<div class="content"><article>x</article></div>');
  assert.ok(!giftPerf('<html><head></head><body>' + pg + '</body></html>', "/gift-guides/best-christmas-wreaths").includes("itemPagination"), "no prev and next links on gift guides");
  console.log("ok no item nav");
}
