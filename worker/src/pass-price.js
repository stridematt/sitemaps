/* Dec 16 2026 (Matt: "I want to upgrade the price to $29.99 ... update everything to $29.99"): the pass is $29.99, in the
   Squarespace pricing plan and in every phrase below. History:
   The ad-free pass costs $4.99 again (Dec 11 2026, Matt: "update ads free settings to 4.99 in squarespace and the sign up
   flow"). The $1 Christmas sale ended at midnight Pacific on Dec 10, and the Squarespace pricing plan ("Lifetime Christmas
   Event Pass") now charges $4.99. The words that still said $1 are in Squarespace's code (the /ad-free page's own script,
   the sign-up box, the header and footer code: ad-label pills, the post-sign-up dialog, the house promo cards). Nothing
   changes in Squarespace: passPrice rewrites those exact phrases on their way through the Worker, on every page and in
   the script files that externalize moves out of a page.

   Each phrase is the whole price wording, and "$1" only matches when no digit, dot or comma follows, so "$10" (the signed
   copy) and "$16.99" are never touched. The /ad-free page's ticket and trust list say just "<b>$1</b>"; that is changed
   only on that page (it has the sticky bar #rtt-sell-bar).

   Left as it is: "Hide ads for $1", the pill in ad labels. noAdTips (src/index.js) removes it by its exact words on every
   page, so it never shows; renaming it would bring it back.

   Not here, change it in its own tool: the AdSense ad-blocking recovery message ("Make it magical for $1", AdSense,
   Privacy & messaging). */
import { PROMO } from "./pass-promo.js";
import { passOne } from "./pass-one.js";
import { popupGuard } from "./popup/index.js";
export const PASS_PRICE = [
  ["Next is one secure $1 payment", "Next is one secure $29.99 payment"],
  ["Pay $1, one time", "Pay $29.99, one time"],
  ["one payment of $1", "one payment of $29.99"],
  ["Hide every ad for $1", "Hide every ad for $29.99"],
  ["Go ad-free for life · $1", "Go ad-free for life · $29.99"],
  ["Go ad-free for $1", "Go ad-free for $29.99"],
  ["Go ad-free · $1", "Go ad-free · $29.99"],
  ["Now lose the ads for $1", "Now lose the ads for $29.99"],
  ["Remove the ads for $1", "Remove the ads for $29.99"],
  ["Get my lifetime pass · $1", "Get my lifetime pass · $29.99"],
  ["your $1 simply keeps", "your pass simply keeps"],
  ["One $1 pass", "One $29.99 pass"],
  ["Ad-Free for $1", "Ad-Free for $29.99"],
  ["One dollar, one time.", "One payment, one time."],
  // Dec 12 2026 (Matt: "some of the copy on the page still says it is a dollar"): the two left on /ad-free
  ["One dollar. <em>Five good things.</em>", "One pass. <em>Five good things.</em>"],
  ["Where does my dollar go?", "Where does my money go?"],
  // Dec 16 2026: two the list missed on /ad-free (Matt's screenshot: the price card still said $1)
  ['<b class="amt">$1</b>', '<b class="amt">$29.99</b>'],
  ["Ad-free for life · $1", "Ad-free for life · $29.99"],
];
/* Dec 14 2026 (build CPU): the phrases are found in one pass. A guide still holds nearly all of them before its scripts
   move to files, and one replace per phrase copied the whole 3 MB page 15 times (about 80 ms a build). Each phrase
   holds "$1" or "dollar" once: every place the page has one of those two is checked against the phrases that hold
   it, and the page is rebuilt once, left to right. No phrase overlaps another or holds another, and no new wording
   makes a phrase, so this is the same as replacing them one after the other. */
const KEYS = ["$1", "dollar"];
const PH = PASS_PRICE.map(([a, b]) => { const key = KEYS.find((k) => a.includes(k)); return { a, b, key, off: a.indexOf(key), d: a.endsWith("$1") }; });
const digit = (c) => c >= 48 && c <= 57;
// the old pattern's (?![0-9]|[.,][0-9]) after a phrase that ends in "$1"
const okEnd = (s, e) => { const c = s.charCodeAt(e); if (digit(c)) return false; return !((c === 46 || c === 44) && digit(s.charCodeAt(e + 1))); };
export function passPrice(html) {
  if (!html || !(html.includes("$1") || html.includes("dollar"))) return html;
  let out = String(html);
  const hits = [];
  for (const k of KEYS) for (let p = out.indexOf(k); p >= 0; p = out.indexOf(k, p + 1)) {
    for (let i = 0; i < PH.length; i++) { const x = PH[i]; if (x.key !== k) continue; const st = p - x.off; if (st >= 0 && out.startsWith(x.a, st) && (!x.d || okEnd(out, st + x.a.length))) hits.push([st, i]); }
  }
  if (hits.length) {
    hits.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    let r = "", last = 0;
    for (const [st, i] of hits) { if (st < last) continue; r += out.slice(last, st) + PH[i].b; last = st + PH[i].a.length; }
    out = r + out.slice(last);
  }
  if (out.includes("rtt-sell-bar")) out = out.replace(/<b>\$1<\/b>/g, "<b>$29.99</b>");
  return passOne(passQuiet(passPromo(passPerks(out))));   // Dec 16 2026: the one screen page goes in front (pass-one.js)
}

/* Dec 16 2026 (Matt: "lets improve this pass to make the offering more compelling. include unlimited access to christmas
   live. ad free rallys christmas eve express"; then chose "Ad-free Christmas Live", and to add the planner and the
   Christmas Eve services finder). Christmas Live is free and unlimited for everyone, so the pass cannot sell "unlimited":
   what a pass holder really gets on those pages is no ads, and that is what the list says. Checked live as a pass holder
   on /christmas-live-around-the-world, /christmas-eve-tracker, /christmas-eve-services-near-me and the events hub: no ad
   script, no ad request. The YouTube stream is YouTube's, so the list says "on this website" and a new FAQ answers it.
   The /ad-free page's script (Squarespace header, "Ad-Free sales page v2") holds the list; three perks go in after the
   first one, the heading counts eight, and one FAQ is added. If that script is edited, these simply stop matching. */
export const PERK_AFTER = "['Every ad gone, on every page','Event guides, train rides, museum pages and the blog. All of it, clean.'],";
export const PERK_NEW = `
      ['Ad-free Christmas Live','Watch Christmas around the world, city by city, with no ads around the videos.'],
      ['Ad-free Rally\u2019s Christmas Eve Express','Follow Rally around the world on Christmas Eve on this website, with no ads on the tracker or the advent calendar.'],
      ['Ad-free planning for the big night','Build your family\u2019s Christmas plan and find a Christmas Eve service near you, without an ad in the way.'],`;
export const PERK_H_OLD = "<em>Five good things.</em>", PERK_H_NEW = "<em>Eight good things.</em>";
export const PERK_FAQ_AFTER = "['Are there ads on the kids pages?','The kids view on our train museum pages never shows ads, with or without a pass.'],";
export const PERK_FAQ_NEW = `
      ['Does the pass cover Christmas Live and Rally\u2019s Christmas Eve Express?','Yes, on this website. Christmas Live and the Christmas Eve tracker stay free for everyone, and with the pass you watch and follow along with no ads. The pass does not change ads on YouTube, which YouTube runs.'],`;
export function passPerks(html) {
  let out = String(html);
  const i = out.indexOf(PERK_AFTER);
  if (i < 0 || out.includes("'Ad-free Christmas Live'")) return out;
  out = out.slice(0, i + PERK_AFTER.length) + PERK_NEW + out.slice(i + PERK_AFTER.length);
  if (out.includes(PERK_H_OLD)) out = out.split(PERK_H_OLD).join(PERK_H_NEW);
  const f = out.indexOf(PERK_FAQ_AFTER);
  if (f > -1) out = out.slice(0, f + PERK_FAQ_AFTER.length) + PERK_FAQ_NEW + out.slice(f + PERK_FAQ_AFTER.length);
  return out;
}

/* Dec 16 2026 (Matt: "create a promo code for 50% off ... on page make the promo code DEC16, unlimited uses show
   strikethrough"). The code DEC16 is a Squarespace discount: 50% off the Lifetime Christmas Event Pass, no use limit, no
   end date. The /ad-free page shows the old price struck through, the price with the code, and the code itself where a
   buyer decides (the price card, the trust line under the first button, step 2 and the sticky bar). The pass still costs
   $29.99 without the code, so buttons and the FAQ keep $29.99. To end the promo: empty PROMO (code: "") and switch the
   discount off in Squarespace. The header's "50% off" tags are in headnav.js (HN_PROMO). */
export { PROMO };   // lives in pass-promo.js so pass-one.js can read it without a circular import
// the old price on its own line above the new one: side by side they were wider than the price card on a computer
const WAS = `<s style="display:block;font-size:.36em;line-height:1.1;font-weight:600;opacity:.55;margin-bottom:.12em">${PROMO.was}</s>`;
/* Dec 16 2026, later (Matt: "can you make the sales page better and make people want to sign up"). What was wrong, from
   the live page: (1) on phones the top was cut off on the right, because the promo line added that morning could not wrap
   and stretched the one-column grid to 460px; (2) the top never said what the pass gives, the list started 1,550px down
   (2,150px on a phone); (3) the ticket and every button said $29.99 beside "$9.99 with code". Kelsey's story is untouched.
   Now: a one-line reason under the headline, the promo price on the ticket and the buttons, the code as a tap-to-copy
   chip under the first button and in the price card, four things you get right there, a smaller photo on phones so the
   button is on the first screen, and the grid can no longer be stretched. All of it rides on PROMO: with no code the
   swaps are skipped and the page is the Squarespace script's own. */
const S_WAS = `<s style="font-weight:600;opacity:.6">${PROMO.was}</s>`;
const CHIP = `<button type="button" class="code" data-c="${PROMO.code}" onclick="try{navigator.clipboard.writeText(this.getAttribute(&quot;data-c&quot;))}catch(e){}this.lastChild.textContent=&quot;Copied&quot;">${PROMO.off} with code <b>${PROMO.code}</b><i>Tap to copy</i></button>`;
export const PAGE_CSS = `<style>#rtt-sell .lede{margin:16px 0 0;max-width:33em;font:500 clamp(17px,1.9vw,20px)/1.5 Nunito,sans-serif;color:var(--ink)}`
  + `#rtt-sell .code{display:block;width:100%;margin:12px 0 0;padding:10px 12px;border:2px dashed var(--red);border-radius:12px;background:var(--paper);font:700 14.5px/1.3 Nunito,sans-serif;color:var(--ink);text-align:center;cursor:pointer}`
  + `#rtt-sell .code b{margin:0 2px;letter-spacing:.08em;color:var(--red);font-weight:800}#rtt-sell .code i{margin-left:8px;font-style:normal;font-weight:800;text-decoration:underline;text-underline-offset:3px}`
  + `#rtt-sell .got{list-style:none;margin:16px 0 0;padding:0;text-align:left;font:600 14.5px/1.35 Nunito,sans-serif;color:var(--ink)}#rtt-sell .got li{position:relative;padding:4px 0 4px 26px}#rtt-sell .got li:before{content:"\u2713";position:absolute;left:3px;top:4px;color:var(--red);font-weight:800}`
  + `#rtt-sell .tk__s b s{display:block;margin-bottom:2px;font-size:.42em;font-weight:600;opacity:.6}`
  + `@media(min-width:901px){#rtt-sell .h-b .art{width:min(100%,330px)}#rtt-sell .h-b .win{aspect-ratio:5/4}#rtt-sell .h-b{top:92px}}`
  + `@media(max-width:900px){#rtt-sell .hero .w{grid-template-columns:minmax(0,1fr)}#rtt-sell .h-b{width:min(100%,340px)}#rtt-sell .h-b .trust{flex-wrap:wrap;gap:6px 0}#rtt-sell .h-b .trust li{white-space:normal}#rtt-sell .h-b .win{aspect-ratio:5/4}#rtt-sell .h-b .art{width:min(92%,340px)}}</style>`;
export const PROMO_SWAPS = PROMO.code ? [
  // the price card
  ['<b class="amt">$29.99</b><span class="o">one time, never renews</span>', `<b class="amt">${WAS}${PROMO.now}</b><span class="o">one time, never renews</span>${CHIP}`],
  // the top: styles, the reason, the ticket, the first button with the code, what you get
  [`'<div class="hero"><div class="w">'+`, `'${PAGE_CSS}<div class="hero"><div class="w">'+`],
  ["<em>and our corgi Rally.</em></h1></div>'+", `<em>and our corgi Rally.</em></h1><p class="lede">One small pass takes every ad off your screen for life, and helps us keep this Christmas guide free for every family.</p></div>'+`],
  ['<div class="tk__s"><b>$29.99</b><span>one time</span></div>', `<div class="tk__s"><b><s>${PROMO.was}</s>${PROMO.now}</b><span>one time</span></div>`],
  ["CTA('hero','Go ad-free for life · $29.99')+", `CTA('hero','Go ad-free for life · ${PROMO.now}')+'${CHIP}'+`],
  ['<li><b>$29.99</b> one time</li>', `<li><b>${S_WAS} ${PROMO.now}</b> one time</li>`],
  [`'<p class="have">Already have a pass?`, `'<ul class="got"><li>Every ad gone, on every page</li><li>Ad-free Christmas Live and Rally\u2019s Christmas Eve Express</li><li>An author-signed copy of the book for $10</li><li>One payment. Yours and your family\u2019s for life</li></ul>'+\n      '<p class="have">Already have a pass?`],
  // the other buttons, step 2, the last line and the sticky bar
  ["CTA('story','Get my lifetime pass · $29.99')", `CTA('story','Get my lifetime pass · ${PROMO.now}')`],
  ["CTA('footer','Get my lifetime pass · $29.99')", `CTA('footer','Get my lifetime pass · ${PROMO.now}')`],
  ["<p>One payment, one time. Every ad gone, for life.</p>", `<p>One payment, one time. Every ad gone, for life. Use code ${PROMO.code} at checkout for ${PROMO.off}.</p>`],
  ['<b>Pay $29.99, one time</b><span>Secure checkout. Nothing renews.</span>', `<b>Pay ${PROMO.now} with code ${PROMO.code}</b><span>Enter ${PROMO.code} at checkout for ${PROMO.off} the ${PROMO.was} pass. Nothing renews.</span>`],
  ["<b>Ad-free for life · $29.99</b>", `<b>Ad-free for life · ${S_WAS} ${PROMO.now}</b>`],
  // Dec 17 2026: the member site and its plan are named "Christmas Event Lifetime Pass" in Squarespace now (were
  // "Lifetime Christmas Event Pass"); both spellings are swapped so a sale still shows whichever is served
  ["<span>Christmas Event Lifetime Pass</span></div>", `<span>${PROMO.off} with code ${PROMO.code}</span></div>`],
  ["<span>Lifetime Christmas Event Pass</span></div>", `<span>${PROMO.off} with code ${PROMO.code}</span></div>`],
  // Dec 16 2026 (Matt: pass page views in GA4 "but no transactions yet check it"). The sign-up window, the step between
  // the button and the payment, still said "one secure $29.99 payment" to someone who had just pressed a $9.99 button,
  // and nothing there told them the code has to be typed at checkout. It is a CSS content string: no double quotes.
  ["Next is one secure $29.99 payment, then you are ad-free for life.", `Next, enter code ${PROMO.code} at checkout and pay ${PROMO.now} (regular ${PROMO.was}). Then you are ad-free for life.`],
  // the other doors to the pass page said the full price while the page said the sale price
  ['href="/ad-free?buy=post_signup">Remove the ads for $29.99 ', `href="/ad-free?buy=post_signup">Remove the ads for ${PROMO.now} `],
  ['data-cta="post_signup">Go ad-free · $29.99</a>', `data-cta="post_signup">Go ad-free · ${PROMO.now}</a>`],
  ["<b>Go ad-free for $29.99</b>", `<b>Go ad-free for ${PROMO.now}</b>`],
  ["'Hide every ad for $29.99'", `'Hide every ad for ${PROMO.now}'`],
  ['<h2 id="rtt-af-ask-h">Now lose the ads for $29.99</h2>', `<h2 id="rtt-af-ask-h">Now lose the ads for ${PROMO.now}</h2>`],
] : [];
/* Dec 16 2026: the weekly email pop-up has been off since Dec 13 (Matt: "can you turn off this sitewide pop up"), because
   every page loads a small file that tells the old pop-up in Squarespace's footer to stand down. The pass page answers
   401 for anyone without a pass, so it goes down the Worker's error path and never got that file: the one page where the
   old pop-up still opened was the page where people buy, full screen on phones, over the buy button, about half way
   down. On the paywall page (and only there) the old script gets its guard and the flag is set in the page itself. */
export function passQuiet(html) {
  let out = String(html);
  if (!out.includes('id="sqs-paywall-page-root"') || out.includes('id="rtt-pass-quiet"')) return out;
  out = popupGuard(out);
  const h = out.indexOf("</head>");
  return h < 0 ? out : out.slice(0, h) + '<script id="rtt-pass-quiet" data-cfasync="false">window.__rxp10=1</script>' + out.slice(h);
}
export function passPromo(html) {
  let out = String(html);
  if (!PROMO_SWAPS.length || !out.includes("rtt-sell-bar") || out.includes('<button type="button" class="code"')) return out;
  for (const [a, b] of PROMO_SWAPS) { const i = out.indexOf(a); if (i > -1 && out.indexOf(a, i + 1) < 0) out = out.slice(0, i) + b + out.slice(i + a.length); }
  return out;
}
