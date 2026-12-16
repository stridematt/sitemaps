// The ad-free pass is $19.99 again (src/pass-price.js, Dec 11 2026). Run: node test/passprice.test.mjs
import assert from "node:assert/strict";
import { passPrice, PASS_PRICE } from "../src/pass-price.js";
import * as M from "../src/index.js";

// phrases as the live site served them on Dec 11 2026
const LIVE = `<style>.x h3:after{content:"Step 1 of 2. Create the login that keeps your ads off. Next is one secure $1 payment, then you are ad-free for life.";}</style>
<li><i>Step 2</i><b>Pay $1, one time</b><span>Secure checkout.</span></li>
['Is this a subscription?','No. It is one payment of $1. Nothing renews and there is nothing to cancel.'],
['What is it?','It is a pass for this website. For one payment of $1 it removes every ad'],
h:'Hide every ad for $1',
<b>Go ad-free for $1</b> <a href="/ad-free">Go ad-free · $1</a> CTA('hero','Go ad-free for life · $1')
<b class="amt">$1</b> <b>Ad-free for life · $1</b>
<h2>Now lose the ads for $1</h2> Remove the ads for $1 <span> CTA('story','Get my lifetime pass · $1')
your $1 simply keeps the servers running. One $1 pass turns off. Ad-Free for $1 | Rally <p>One dollar, one time. Every ad gone</p>
<h2>One dollar. <em>Five good things.</em></h2> ['Where does my dollar go?','It keeps the servers running.'],
<b>An author-signed copy for $10</b> Members take $6.99 off. Paperback $16.99. .replace(/x/,'$1') <b>$1</b>`;
const OUT = passPrice(LIVE);
assert.ok(!/\$1(?![0-9]|[.,][0-9])/.test(OUT.replace(".replace(/x/,'$1')", "").replace("<b>$1</b>", "")), "no $1 price is left");
assert.ok(OUT.includes("Next is one secure $19.99 payment") && OUT.includes("Pay $19.99, one time") && OUT.includes("one payment of $19.99. Nothing"));
assert.ok(OUT.includes("Go ad-free for life · $19.99") && OUT.includes("Go ad-free · $19.99") && OUT.includes("One payment, one time."));
assert.ok(OUT.includes("$10</b>") && OUT.includes("$6.99") && OUT.includes("$16.99"), "other prices untouched");
assert.ok(OUT.includes(".replace(/x/,'$1')"), "code using $1 as a back-reference is untouched");
assert.ok(OUT.includes("<b>$1</b>"), "a bare <b>$1</b> is changed only on the /ad-free page");
assert.ok(passPrice(LIVE + '<div id="rtt-sell-bar"></div>').includes("<b>$19.99</b>"));
assert.equal(passPrice(OUT), OUT, "running it twice changes nothing");
assert.equal(passPrice(""), "");
assert.ok(OUT.includes("<h2>One pass. <em>Five good things.</em></h2>") && OUT.includes("'Where does my $19.99 go?'") && !/dollar/i.test(OUT), "no dollar wording is left");
assert.equal(passPrice("<h2>One dollar. <em>Five good things.</em></h2>"), "<h2>One pass. <em>Five good things.</em></h2>", "also on a page with no $1 in it");
for (const [a] of PASS_PRICE) assert.ok(LIVE.includes(a), a);
// every page goes through it (mdTopBar), also one without the phone strip
assert.ok(M.mdTopBar("<html><head></head><body>Go ad-free for $1</body></html>").includes("Go ad-free for $19.99"));
assert.equal(passPrice('<a class="rtt-af-link" href="/ad-free">Hide ads for $1 \u2192</a>'), '<a class="rtt-af-link" href="/ad-free">Hide ads for $1 \u2192</a>', "the ad-label pill keeps its words, so noAdTips still removes it");
console.log("pass-price ok");

// Dec 16 2026: the pass is $19.99; the price card and the sticky bar on /ad-free
assert.equal(passPrice('<b class="amt">$1</b><span class="o">one time, never renews</span>'), '<b class="amt">$19.99</b><span class="o">one time, never renews</span>');
assert.equal(passPrice("<div><b>Ad-free for life · $1</b><span>Lifetime Christmas Event Pass</span></div>"), "<div><b>Ad-free for life · $19.99</b><span>Lifetime Christmas Event Pass</span></div>");
assert.ok(!/\$4\.99/.test(passPrice(LIVE)), "no $4.99 is written any more");
console.log("passprice 19.99 ok");

// Dec 16 2026: the pass's new perks on /ad-free (passPerks)
{
  const { passPerks, PERK_AFTER, PERK_FAQ_AFTER } = await import("../src/pass-price.js");
  const src = "var perks=[\n      " + PERK_AFTER + "\n      ['An author-signed copy for $10','x'],\n    ].map(function(p){return p});var faq=[\n      " + PERK_FAQ_AFTER + "\n      ['What if I still see an ad?','y']\n    ];var h='<h2>One dollar. <em>Five good things.</em></h2>';";
  const o = passPrice(src);
  const perks = new Function(o.replace(".map(function(p){return p})", "") + ";return {perks:perks,faq:faq,h:h}")();
  assert.deepEqual(perks.perks.map((p) => p[0]), ["Every ad gone, on every page", "Ad-free Christmas Live", "Ad-free Rally\u2019s Christmas Eve Express", "Ad-free planning for the big night", "An author-signed copy for $10"]);
  assert.equal(perks.h, "<h2>One pass. <em>Eight good things.</em></h2>");
  assert.equal(perks.faq.length, 3); assert.match(perks.faq[1][1], /does not change ads on YouTube/);
  assert.ok(!/unlimited/i.test(o), "Christmas Live is free for everyone: the pass does not sell unlimited access");
  for (const [, body] of perks.perks.concat(perks.faq)) assert.ok(!/[\u2013\u2014!]|magical|\bmagic\b/.test(body), body);
  assert.equal(passPerks(o), o, "once");
  assert.equal(passPerks("<p>no list here $1</p>"), "<p>no list here $1</p>");
  console.log("pass perks ok");
}

// Dec 16 2026: the DEC16 promo on /ad-free (passPromo) and the header's "50% off" tags (headnav.js)
{
  const { passPromo, PROMO, PROMO_SWAPS } = await import("../src/pass-price.js");
  assert.deepEqual([PROMO.code, PROMO.was, PROMO.now, PROMO.off], ["DEC16", "$19.99", "$9.99", "50% off"]);
  const pg = '<div id="rtt-sell-bar"></div>' + PROMO_SWAPS.map(([a]) => a).join("\n");
  const o = passPromo(pg);
  for (const [a] of PROMO_SWAPS) assert.ok(!o.includes(a), a);
  assert.match(o, /<b class="amt"><s style="display:block[^"]*">\$19\.99<\/s>\$9\.99<\/b>/);
  assert.match(o, /50% off with code <b[^>]*>DEC16<\/b> at checkout/);
  assert.ok(o.includes("<b>Pay $9.99 with code DEC16</b>") && o.includes("Ad-free for life · <s"));
  assert.ok(!o.includes("'"), "no apostrophe: these sit inside single-quoted strings in the page's script");
  assert.equal(passPromo(o), o, "once");
  assert.equal(passPromo(PROMO_SWAPS[0][0]), PROMO_SWAPS[0][0], "only on the pass page");
  const { HN_HTML } = await import("../src/headnav.js");
  assert.ok(HN_HTML.includes('#header .header-display-desktop .rtt-hn-af>a:after{content:"50% off"'));
  assert.ok(HN_HTML.includes('.rtt-hn-af .header-menu-nav-item-content:after{content:"50% off"'));
  assert.ok(HN_HTML.includes('.rtl-ms>span:first-child:after{content:"\\00a0\\00b7\\00a0 50% off"'));
  assert.ok(HN_HTML.includes("html.rtt-adfree #header .rtt-hn-pop .rtt-hn-af,html.rtt-adfree .rtt-hn-af{display:none!important}"), "never for a pass holder");
  console.log("pass promo ok");
}
