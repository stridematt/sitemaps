// The Christmas Eve section: no house ads, Mediavine slots in the page (src/eve-ads.js)
import test from "node:test";
import assert from "node:assert/strict";
import { LIVE_END } from "../src/lang-live.js";
import { readFileSync } from "node:fs";
import { eveAds, kids, EVE_MIN, EVE_MAX } from "../src/eve-ads.js";
import { mvInject, MV_NOHOUSE, MV_JS } from "../src/mediavine.js";
import { renderKirche } from "../src/kirchen-page.js";
const HEAD = `<html><head><!-- Rally house ad, site-wide (x) --><script>banner()</script><!-- /Rally house ad, site-wide --><!-- RTT AdSense v3 (x) --><script>v3()</script><!-- /RTT AdSense v3 --><!-- RTT house promos v1 (x) --><script>promos()</script><!-- /RTT house promos v1 --><script async src="https://rally-house-ad.billowing-wave-c5de.workers.dev/ad.js"></script></head><body class="x">`;
const page = (b) => HEAD + b + "</body></html>", txt = (n) => "word ".repeat(n), dead = '<aside class="c2q-ad" aria-label="Anzeige"><p>Anzeige</p><ins class="adsbygoogle"></ins></aside><script>old()</script>';
const count = (h) => (h.match(/<aside class="rtt-ad rtt-ad--mv mv-ad-slot"/g) || []).length;
const church = page(`<div class="cev2" lang="de-DE"><div class="ch"><section class="hero">${txt(60)}</section><section id="svc"><h2>Zeiten</h2>${txt(60)}</section><section id="faq"><h2>Fragen</h2>${txt(90)}</section>${dead}<section class="where">${txt(40)}</section><section class="book"><p>Buch<br>${txt(90)}</section><aside class="story"><p>${txt(40)}</p></aside><section class="own">${txt(12)}</section><section id="near"><h2>Nah</h2>${txt(120)}</section></div></div>`);

test("house ads and the dead AdSense code leave the page", () => {
  const o = eveAds(church, MV_NOHOUSE);
  assert.doesNotMatch(o, /banner\(\)|promos\(\)|v3\(\)|src="https:\/\/rally-house-ad|class="c2q-ad"/);
  assert.match(o, /id="rtt-mv-nohouse"/); assert.match(o, /id="rtt-mv-nohouse-js"/);
  assert.equal(eveAds(o, MV_NOHOUSE), o, "a second pass changes nothing");
});
test("a church page: five or more slots, never beside each other or after the title block, the book last, all text kept", () => {
  const o = eveAds(church), b = o.slice(o.indexOf('<div class="cev2"')), k = kids(b, b.indexOf('class="ch mv-dual-edge">') + 24).list.filter((x) => x.tag !== "script");
  const s = k.map((x) => /mv-ad-slot/.test(x.cls));
  assert.ok(count(o) >= EVE_MIN && count(o) <= EVE_MAX, String(count(o)));
  assert.ok(!s[0] && !s[1], "no slot around the title block"); assert.ok(!s.some((x, i) => x && s[i + 1]));
  assert.ok(b.indexOf('class="book"') > b.indexOf('id="near"'));
  const words = (h) => h.replace(/<aside class="c2q-ad[\s\S]*?<\/aside>/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).sort().join(" ");
  assert.equal(words(o.slice(o.indexOf("<body"))), words(church.slice(church.indexOf("<body"))));
});
test("a long list of churches gets slots between whole cards", () => {
  const card = `<article class="c2-card"><h3>Church</h3><div>${txt(60)}</div></article>`;
  const o = eveAds(page(`<div class="ke-gated cev2 c2q"><section class="c2q-hero">${txt(50)}</section><section class="c2q-sec"><h2>List</h2><div><div>x</div></div><div>${card.repeat(14)}</div></section><section class="c2q-sec">${txt(90)}</section><section class="c2q-sec">${txt(90)}</section><section class="c2q-sec">${txt(90)}</section></div>`));
  assert.match(o, /<\/article><aside class="rtt-ad rtt-ad--mv mv-ad-slot"[^>]*><\/aside><article/); assert.ok(count(o) <= EVE_MAX);
});
test("questions start open, and a long list of them or of small groups has slots between whole ones", () => {
  const q = `<details><summary>${txt(8)}</summary><p>${txt(40)}</p></details>`, g = `<h3>${txt(4)}</h3><div class="cl">${txt(50)}</div>`;
  const o = eveAds(page(`<div class="cev"><nav class="crumbs">x</nav><section class="q-sec">${txt(120)}</section><section class="grp"><h2>G</h2>${g.repeat(12)}</section><section class="faq"><h2>Q</h2>${q.repeat(12)}</section><section>${txt(90)}</section></div>`));
  assert.doesNotMatch(o, /<details>/); assert.match(o, /<\/details><aside class="rtt-ad rtt-ad--mv[^>]*><\/aside><details open>/); assert.match(o, /<\/div><aside class="rtt-ad rtt-ad--mv[^>]*><\/aside><h3>/);
  assert.doesNotMatch(o, /<\/h[23]><aside|<\/aside>\s*<aside/);
});
test("Squarespace post lists get slots between posts", () => {
  const o = eveAds(page(`<div class="blog-list x">${'<article class="hentry category-x blog-item "><p>y</p></article>'.repeat(20)}</div>`));
  assert.ok(count(o) >= EVE_MIN, String(count(o)));
});
test("a New York style page keeps its own slots; markup that cannot be followed stays as it is", () => {
  const b = renderKirche("kirche-bredenfelde-woldegk-ot-bredenfelde-de").block; assert.equal(count(eveAds(page(b))), count(b));
  const broken = page('<div class="cev2"><div class="ch"><section class="hero">x'); assert.equal(count(eveAds(broken)), 0);
});
test("wiring: the whole section runs it, and the slot script knows these pages", () => {
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  assert.match(src, /if \(isEveSection\(p\)\) \{ try \{ html = eveAds\(html, MV_NOHOUSE\)/); assert.match(MV_JS, /w\.rttEve\|\|/);
  assert.match(mvInject(eveAds(church), "/kirchen-in-deutschland/x"), /id="rtt-mv-js"/);
});
test("the near me page: slots before its main parts and inside its two long lists", () => {
  const o = eveAds(page(`<article id="rtt-christmas-eve-services"><section id="xn-results">r</section><section id="map">m</section><section id="by-state"><h2>Browse</h2>${'<h3 class="xn-grp">A</h3><ul class="xn-list"><li>x</li></ul>'.repeat(21)}</section></article><article><section id="faq">q</section><section id="all-cities">${'<details class="xn-az__c"><summary>s</summary></details>'.repeat(100)}</section></article>`));
  assert.equal(count(o), 5 + 6 + 5); assert.doesNotMatch(o, /<\/aside>\s*<aside/);
});
test("one slot straight under the banner, before the page's first section, once; none where there is no banner", () => {
  // until LIVE_END Rally's live card and a second slot follow it: taken out here, checked below
  const bare = (h) => h.replace(/<style id="rtt-lv-css">[\s\S]*?rtt-eve-top2"[^>]*><\/aside>/, "");
  const bn = '<div class="blog-item-top-wrapper"><div class="blog-item-title"><h1>T</h1></div></div>', o = eveAds(church.replace('<div class="cev2"', bn + '<div class="blog-item-content e-content"><div class="cev2"').replace("</body>", "</div></body>"));
  if (Date.now() < LIVE_END) assert.match(o, /rtt-eve-top"[^>]*><\/aside><style id="rtt-lv-css">[\s\S]*<section id="rtt-lv"[\s\S]*<\/script><aside class="[^"]*rtt-eve-top2"[^>]*><\/aside><div class="blog-item-content/);
  assert.match(bare(o), /<h1>T<\/h1><\/div><\/div><aside class="rtt-ad rtt-ad--mv mv-ad-slot rtt-eve-top"[^>]*><\/aside><div class="blog-item-content/);
  assert.equal((o.match(/ rtt-eve-top"/g) || []).length, 1); assert.ok(!/ rtt-eve-top"/.test(eveAds(church)));
  const near = eveAds(page('<article id="rtt-christmas-eve-services"><div id="xn-night"><h1>N</h1></div><div id="find">f</div><section id="by-state"></section></article>'));
  assert.match(bare(near), /<\/h1><\/div><aside class="[^"]*rtt-eve-top"[^>]*><\/aside><div id="find">/);
});
