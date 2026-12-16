// The ad-free pass is $19.99 again (src/pass-price.js, Dec 11 2026). Run: node test/passprice.test.mjs
import assert from "node:assert/strict";
import { passQuiet, passPrice, PASS_PRICE } from "../src/pass-price.js";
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
assert.ok(OUT.includes("<h2>One pass. <em>Five good things.</em></h2>") && OUT.includes("'Where does my money go?'") && !/dollar/i.test(OUT), "no dollar wording is left");
assert.ok(OUT.includes("your pass simply keeps the servers running"), "Dec 16: wording written for a dollar reads right at any price");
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

// Dec 16 2026: the DEC16 promo and the better sales page on /ad-free (passPromo) and the header's "50% off" tags (headnav.js)
{
  const { passPromo, PROMO, PROMO_SWAPS, PAGE_CSS } = await import("../src/pass-price.js");
  assert.deepEqual([PROMO.code, PROMO.was, PROMO.now, PROMO.off], ["DEC16", "$19.99", "$9.99", "50% off"]);
  // a cut-down copy of the page's script, as it is after passPrice and passPerks
  const SRC = `<script>(function(d){function CTA(k,t){return '<a class="cta" data-k="'+k+'">'+t+'</a>'}var bar='<div id="rtt-sell-bar"><div><b>Ad-free for life \u00b7 $19.99</b><span>Lifetime Christmas Event Pass</span></div></div>';var el=d.createElement('div');el.id='rtt-sell';el.innerHTML=
    '<div class="hero"><div class="w">'+
      '<div class="h-a"><h1>This website is dedicated to my late mom and dad, <em>and our corgi Rally.</em></h1></div>'+
      '<div class="h-b"><div class="tk"><div class="tk__s"><b>$19.99</b><span>one time</span></div></div>'+
      '</div>'+CTA('hero','Go ad-free for life \u00b7 $19.99')+
      '<ul class="trust"><li><b>$19.99</b> one time</li><li>No subscription</li></ul>'+
      '<p class="have">Already have a pass? <button type="button">Sign in</button></p></div>'+
      '<div class="btns">'+CTA('story','Get my lifetime pass \u00b7 $19.99')+'</div></div></div>'+
      '<div class="stub"><b class="amt">$19.99</b><span class="o">one time, never renews</span></div>'+
      '<ol><li><b>Pay $19.99, one time</b><span>Secure checkout. Nothing renews.</span></li></ol>'+
      '<div class="end"><p>One payment, one time. Every ad gone, for life.</p>'+CTA('footer','Get my lifetime pass \u00b7 $19.99')+'</div>'+bar;
    d.body.appendChild(el)})(document)</script><style>h3:after{content:"Step 1 of 2. Create the login that keeps your ads off. Next is one secure $19.99 payment, then you are ad-free for life."}</style>
    <a class="go" href="/ad-free?buy=post_signup">Remove the ads for $19.99 <i></i></a><a href="/ad-free" data-cta="post_signup">Go ad-free \u00b7 $19.99</a><b>Go ad-free for $19.99</b><script>var T={h:'Hide every ad for $19.99'}</script><h2 id="rtt-af-ask-h">Now lose the ads for $19.99</h2>`.replace(/\\u00b7/g, "\u00b7");
  for (const [a] of PROMO_SWAPS) assert.equal(SRC.split(a).length, 2, a);
  const o = passPromo(SRC);
  for (const [, b2] of PROMO_SWAPS) assert.ok(o.includes(b2), b2.slice(0, 60));
  assert.equal(passPromo(o), o, "once");
  assert.equal(passPromo(PROMO_SWAPS[0][0]), PROMO_SWAPS[0][0], "only on the pass page");
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM("<html><head></head><body>" + o + "</body></html>", { runScripts: "dangerously" });
  const doc = dom.window.document, el = doc.querySelector("#rtt-sell");
  assert.ok(el, "the edited script still runs");
  assert.equal(el.querySelector(".lede").textContent, "One small pass takes every ad off your screen for life, and helps us keep this Christmas guide free for every family.");
  assert.deepEqual([...el.querySelectorAll(".cta")].map((a) => a.textContent), ["Go ad-free for life \u00b7 $9.99", "Get my lifetime pass \u00b7 $9.99", "Get my lifetime pass \u00b7 $9.99"]);
  assert.equal(el.querySelector(".tk__s b").textContent, "$19.99$9.99"); assert.equal(el.querySelector(".tk__s s").textContent, "$19.99");
  assert.deepEqual([...el.querySelectorAll(".got li")].map((l) => l.textContent), ["Every ad gone, on every page", "Ad-free Christmas Live and Rally\u2019s Christmas Eve Express", "An author-signed copy of the book for $10", "One payment. Yours and your family\u2019s for life"]);
  const chips = [...el.querySelectorAll("button.code")]; assert.equal(chips.length, 2);
  assert.equal(chips[0].textContent, "50% off with code DEC16Tap to copy"); chips[0].click(); assert.equal(chips[0].textContent, "50% off with code DEC16Copied");
  assert.equal(el.querySelector(".amt").textContent, "$19.99$9.99");
  assert.match(el.querySelector(".end p").textContent, /Use code DEC16 at checkout for 50% off\.$/);
  assert.equal(el.querySelector("style").textContent.includes("grid-template-columns:minmax(0,1fr)"), true, "phones: the grid cannot be stretched by its content");
  assert.ok(el.querySelector("style").textContent.includes('content:"\u2713"'));
  assert.ok(!/[\u2013\u2014!]|magical/.test(el.textContent));
  dom.window.close();
  const { HN_HTML } = await import("../src/headnav.js");
  assert.ok(HN_HTML.includes('#header .header-display-desktop .rtt-hn-af>a:after{content:"50% off"'));
  assert.ok(HN_HTML.includes('.rtt-hn-af .header-menu-nav-item-content:after{content:"50% off"'));
  assert.ok(HN_HTML.includes('.rtl-ms>span:first-child:after{content:"\\00a0\\00b7\\00a0 50% off"'));
  assert.ok(HN_HTML.includes("html.rtt-adfree #header .rtt-hn-pop .rtt-hn-af,html.rtt-adfree .rtt-hn-af{display:none!important}"), "never for a pass holder");
  console.log("pass promo ok");
}

// Dec 16 2026: the sign-up window says the sale price and the code; the other doors to the pass page say the sale price;
// the old email pop-up stands down on the paywall page (and only there)
{ const page = '<html><head></head><body><div id="rtt-sell-bar"></div><div id="sqs-paywall-page-root"></div>'
    + "<style>h3:after{content:\"Step 1 of 2. Create the login that keeps your ads off. Next is one secure $19.99 payment, then you are ad-free for life.\"}</style>"
    + '<a class="go" href="/ad-free?buy=post_signup">Remove the ads for $19.99 <span>x</span></a><h2 id="rtt-af-ask-h">Now lose the ads for $19.99</h2>'
    + "<script>(function (run) { run(); })(function () {\n  'use strict';\n\n  /* ============================== SETTINGS ============================== */\n  var CFG = {\n    hook: 'x', popup_name: 'christmas_weekly_alerts' };});</script></body></html>";
  const o = passPrice(page);
  assert.ok(o.includes("Next, enter code DEC16 at checkout and pay $9.99 (regular $19.99). Then you are ad-free for life."));
  assert.ok(o.includes("Remove the ads for $9.99 ") && o.includes("Now lose the ads for $9.99"));
  assert.ok(o.includes('<script id="rtt-pass-quiet" data-cfasync="false">window.__rxp10=1</script></head>'));
  assert.ok(o.includes("'use strict'; if (window.__rxp10) return;"), "the old pop-up gets its guard");
  assert.equal(passPrice(o), o, "once");
  const other = page.replace('<div id="sqs-paywall-page-root"></div>', "");
  assert.ok(!passPrice(other).includes("rtt-pass-quiet"), "only on the paywall page");
  assert.equal(passQuiet("<html><head></head><body>hi</body></html>"), "<html><head></head><body>hi</body></html>");
}
console.log("passprice sign-up and quiet ok");
