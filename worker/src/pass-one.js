/* The pass page on one screen (Dec 16 2026).

   Matt: "i want to update the ads free sales page so that it is just one screen and it has all the benefits less about
   the story and lets call it Christmas Event Lifetime Pass not ads free. use rally with wreath logo." And, a minute
   later: "new benefit is unlimited search".

   The long page (story timeline, eight cards, steps, FAQ, closing; about 4,800px) is built in the browser by a script
   in Squarespace's header ("Ad-Free sales page v2", #rtt-sell), and pass-price.js rewrites its words as the page is
   served. This file leaves that script alone and puts a one screen page in front of it:
     the wreath logo, the name, one line, the price with the code, one button, all nine benefits, one line of story.
   The old page stays in the document, hidden, because its buttons hold the working path to Squarespace's sign-up
   window (join(), the retry while Squarespace wires its button, the styling of the sign-up window). The new buttons
   press the old ones. If the old script ever gives up and shows Squarespace's plain paywall (it takes the class
   rtt-sell-on off <html>), the new page steps aside with it.

   Only on the paywall page (/ad-free for someone without a pass). The member page is not touched.
   Off switch: PASS_ONE_ON. Tests: test/passone.test.mjs. Notes: docs/pass-popup.md ("The pass page on one screen"). */
import { PROMO } from "./pass-promo.js";
import { PASS_BOOK } from "./pass-book.js";

export const PASS_ONE_ON = true;
export const PASS_NAME = "Christmas Event Lifetime Pass";
export const PASS_LOGO = "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,w_240,h_240/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";
// every benefit, in the order they matter; [what it is, a few words more]
export const PASS_BENEFITS = [
  ["No ads, on every page", "Guides, events, trains, museums, the blog"],
  ["Unlimited search", "Every guide, event, train and museum"],   // Dec 30 2026: search is free for everyone now, so no "2 free searches" line
  ["A free signed copy of the book", "Rally Takes the Train. You pay only shipping"],
  // Dec 16 2026 (Matt: "Add a benefit: Christmas Train Alerts. Christmas Trains go on sale fast. We monitor when they
  // become available and will notify you when tickets release for 2027 so you don't miss it.")
  ["Christmas train alerts", "Trains sell out fast. We watch for 2027 tickets and tell you the day they go on sale"],
  ["Christmas Live without ads", "Christmas around the world, city by city"],
  ["Christmas Eve Express without ads", "Rally\u2019s tracker and the advent calendar"],
  ["Christmas Eve service finder without ads", "Churches and service times near you"],
  ["First to know about new events", "By email, as they are added"],
  ["Early access to event promotions", "Members hear first"],
  ["Yours for life, for the whole family", "One payment. Share your login"],
];
// "make it even better" (Matt, the same night): the first three are the reasons to buy, so they are drawn as tiles
export const PASS_TOP = 3;
const ICON = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.500C6.500 4.300 9.500 4.300 12 6c2.500-1.700 5.500-1.700 8-.5V19c-2.500-1.200-5.500-1.200-8 .5-2.500-1.700-5.500-1.700-8-.5z"/><path d="M12 6v13.500"/></svg>',
];
// the three questions people ask before paying; closed until tapped, so the page stays one screen
export const PASS_FAQ = [
  ["Is this a subscription?", "No. You pay once and nothing renews."],
  ["Can my family use it?", "Yes. Share your login with your family. We are not counting devices."],
  ["How do I get my free book?", "Your welcome email has a code for one signed copy of Rally Takes the Train from our shop. The book is free and you pay only the shipping. We ship within the United States."],
];
export const PASS_BACK_HREF = "/christmas-live-around-the-world";
export const PASS_BACK_TEXT = "No thanks, take me back to Christmas Live";
const sale = !!PROMO.code;
const price = sale ? PROMO.now : PROMO.was;

export const PASS_ONE_HTML = `<section id="rp1" aria-labelledby="rp1-h"><div class="rp1-w">`
  + `<div class="rp1-a">`
  + `<div class="rp1-id"><img src="${PASS_LOGO}" width="96" height="96" alt="Rally the corgi in a Christmas wreath" decoding="async"><div><p class="rp1-k">Rally Takes the Train</p><h1 id="rp1-h">${PASS_NAME}</h1></div></div>`
  + `<p class="rp1-s">No ads. Unlimited search. A free signed copy of Rally Takes the Train.</p>`
  + `<div class="rp1-p">${sale ? `<s><span class="rp1-sr">Regular price </span>${PROMO.was}</s>` : ""}<b>${sale ? `<span class="rp1-sr">Now </span>` : ""}${price}</b><span class="rp1-o">one time<span class="rp1-o2"><br>never renews</span></span>${sale ? `<i class="rp1-off">${PROMO.off}</i>` : ""}</div>`
  + (sale ? `<p class="rp1-c">${PROMO.off} with code <button type="button" class="rp1-code" data-code="${PROMO.code}"><b>${PROMO.code}</b><i>Tap to copy</i></button><span class="rp1-live" aria-live="polite"></span></p>` : "")
  + `<button type="button" class="rp1-go" data-rp1="buy">Get my lifetime pass \u00b7 ${price} <span aria-hidden="true">\u2192</span></button>`
  + `<ol class="rp1-st" aria-label="How it works"><li>Create a login</li><li>Pay ${price} once</li><li>Ads off for life</li></ol>`
  // (Dec 16, 11:12 PM, Matt: "if they click on remove ads for life and go tot he page i need there io be a button on
  // this page that says no thanks take me back to christmas live". Hidden unless they came from Christmas Live.)
  + `<a class="rp1-back" href="${PASS_BACK_HREF}" hidden><span aria-hidden="true">\u2190</span> ${PASS_BACK_TEXT}</a>`
  + `<p class="rp1-in">Already have a pass? <button type="button" data-rp1="signin">Sign in</button></p>`
  + `</div>`
  + `<div class="rp1-b"><h2>Everything your pass includes</h2><ul>${PASS_BENEFITS.map(([a, b], i) => `<li${i < PASS_TOP ? ` class="rp1-big"` : ""}>${i < PASS_TOP ? ICON[i] : ""}<b>${a}</b><span>${b}</span></li>`).join("")}</ul>`
  + `<p class="rp1-f">A family-run guide, made in memory of Kelsey\u2019s mom and dad and our corgi, Rally. Your pass keeps it running. <a href="/our-story">Read our story</a></p></div>`
  + `<div class="rp1-q">${PASS_FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`
  + `</div></section>`;

export const PASS_ONE_CSS = `<style id="rtt-pass-one-css">`
  // the long page steps back as soon as <html> has rp1-on (set in <head>, before anything is drawn)
  + `html.rp1-on #rtt-sell,html.rp1-on #rtt-sell-bar{display:none!important}#rp1[hidden]{display:none!important}`
  // Dec 16 2026, late (Matt: "make it faster to get to that page"): the page is in the HTML now, so it shows as soon as
  // the browser reaches it, not after every script has run. These three rules are the long page's own (it only sets
  // them once it has run): Squarespace's paywall off screen, and the page column full width.
  + `html.rp1-on #sqs-paywall-page-root{position:absolute!important;left:-9999px!important;top:0;width:1px;height:1px;overflow:hidden}html.rp1-on .system-page{padding:0!important;max-width:none!important;width:100%!important}html.rp1-on #page{padding-top:0!important}`
  + `#rp1{--ink:#2b2622;--mut:#4f4740;--red:#b3202a;--red2:#8c1c24;--green:#1f5d3a;box-sizing:border-box;min-height:100vh;min-height:100svh;display:flex;align-items:center;padding:calc(var(--rp1-top,96px) + 18px) 0 26px;background:#fbf5ea;color:var(--ink);font:600 16px/1.45 Nunito,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;border-top:9px solid transparent;border-image:repeating-linear-gradient(135deg,#b3202a 0 12px,#fff 12px 24px) 9}`
  + `#rp1 *{box-sizing:border-box}#rp1 p,#rp1 h1,#rp1 h2,#rp1 ul{margin:0;padding:0}`
  + `.rp1-w{width:min(1120px,100% - 40px);margin:0 auto;display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);gap:clamp(24px,4vw,56px);align-items:center}`
  + `.rp1-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`
  // left: what it is and what it costs
  + `.rp1-id{display:flex;align-items:center;gap:16px}.rp1-id img{flex:0 0 96px;width:96px;height:96px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #fff,0 0 0 7px var(--green),0 14px 26px -14px rgba(43,38,34,.6)}`
  + `.rp1-k{font:800 12.5px/1.2 Nunito,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}`
  + `#rp1 h1{margin-top:4px;font:600 clamp(30px,3.5vw,44px)/1.04 Fraunces,Georgia,serif;letter-spacing:-.015em;color:var(--red2);text-wrap:balance}`
  + `.rp1-s{margin-top:14px!important;font-size:clamp(16.5px,1.3vw,18.5px);color:var(--ink)}`
  + `.rp1-p{display:flex;align-items:center;gap:12px;margin-top:14px;font-family:Fraunces,Georgia,serif;color:var(--ink)}.rp1-p s{font:600 24px/1 Fraunces,Georgia,serif;color:var(--mut)}.rp1-p>b{font:600 clamp(48px,5vw,62px)/1 Fraunces,Georgia,serif;letter-spacing:-.02em}`
  + `.rp1-o{font:800 12px/1.35 Nunito,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}`
  + `.rp1-c{margin-top:10px!important;font-weight:800;font-size:15.5px;color:var(--ink)}`
  + `.rp1-code{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin:0 2px;padding:6px 12px;border:2px dashed var(--green);border-radius:10px;background:#fff;color:var(--ink);font:inherit;cursor:pointer;vertical-align:middle}.rp1-code b{font-weight:800;letter-spacing:.08em;color:var(--red2)}.rp1-code i{font:700 12.5px/1 Nunito,sans-serif;font-style:normal;color:var(--mut)}`
  + `.rp1-live{margin-left:6px;font-weight:800;color:var(--green)}`
  + `.rp1-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:440px;min-height:60px;margin-top:16px;padding:12px 22px;border:0;border-radius:999px;background:var(--red);color:#fff;font:800 19px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 18px 30px -16px rgba(140,20,30,.95),inset 0 -3px 0 rgba(0,0,0,.14);transition:transform .15s,background .15s;touch-action:manipulation;-webkit-appearance:none;appearance:none}`
  + `.rp1-go:hover{background:#c5262f;transform:translateY(-1px)}.rp1-go:active{transform:translateY(1px)}.rp1-go[aria-busy="true"]{opacity:.75;cursor:progress}`
  + `#rp1 button:focus-visible,#rp1 a:focus-visible{outline:3px solid var(--ink);outline-offset:3px}`
  + `.rp1-t{margin-top:10px!important;font-size:14.5px;font-weight:700;color:var(--mut)}`
  + `.rp1-back{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:440px;min-height:46px;margin-top:10px;padding:8px 14px;box-sizing:border-box;border:2px solid var(--ink);border-radius:999px;background:#fff;color:var(--ink)!important;font:800 15.5px/1.2 Nunito,sans-serif;text-decoration:none!important}.rp1-back[hidden]{display:none}.rp1-back:hover{background:var(--ink);color:#fff!important}.rp1-back:focus-visible{outline:3px solid #b3261e;outline-offset:2px}`
  + `.rp1-in{margin-top:8px!important;font-size:14.5px;font-weight:700;color:var(--mut)}.rp1-in button{min-height:32px;padding:4px 2px;border:0;background:none;color:var(--ink);font:800 14.5px/1.2 Nunito,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}`
  // right: every benefit
  + `.rp1-b{padding:clamp(18px,2vw,26px);border-radius:22px;background:#fffdf8;box-shadow:0 26px 50px -34px rgba(43,38,34,.6),0 0 0 1px rgba(43,38,34,.08)}`
  + `.rp1-b h2{margin-bottom:12px!important;font:600 clamp(20px,1.9vw,25px)/1.15 Fraunces,Georgia,serif;color:var(--ink)}`
  + `.rp1-b ul{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 22px}`
  + `.rp1-b li{position:relative;padding-left:30px}.rp1-b li:before{content:"\\2713";position:absolute;left:0;top:1px;width:21px;height:21px;border-radius:50%;background:var(--green);color:#fff;font:800 13px/21px system-ui,sans-serif;text-align:center}`
  + `.rp1-b li b{display:block;font-weight:800;font-size:15.5px;line-height:1.25;color:var(--ink)}.rp1-b li span{display:block;margin-top:1px;font-size:13.5px;font-weight:600;line-height:1.3;color:var(--mut)}`
  + ``
  + `.rp1-f{margin-top:14px!important;padding-top:12px!important;border-top:1px solid rgba(43,38,34,.14);font-size:13.5px;font-weight:600;line-height:1.45;color:var(--mut)}.rp1-f a{color:var(--ink)!important;font-weight:800;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap}`
  // "even better": the sale tag, the three steps, the three tiles, the three questions, a candy cane ribbon on the card
  + `.rp1-off{align-self:flex-start;padding:6px 10px;border-radius:999px;background:var(--green);color:#fff;font:800 12.5px/1 Nunito,sans-serif;font-style:normal;letter-spacing:.04em;white-space:nowrap;transform:rotate(4deg)}`
  + `.rp1-st{list-style:none;display:flex;flex-wrap:wrap;gap:6px 8px;max-width:440px;margin:12px 0 0!important;padding:0!important;counter-reset:rp1;font:700 13.5px/1.2 Nunito,sans-serif;color:var(--mut)}.rp1-st li{counter-increment:rp1;display:flex;align-items:center;gap:6px}.rp1-st li:before{content:counter(rp1);flex:0 0 20px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px var(--green);color:var(--green);font:800 12px/20px Nunito,sans-serif;text-align:center}.rp1-st li+li{padding-left:8px;border-left:1px solid rgba(43,38,34,.2)}`
  + `.rp1-b{position:relative;overflow:hidden}.rp1-b:before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:repeating-linear-gradient(135deg,#b3202a 0 12px,#fff 12px 24px)}`
  + `.rp1-b ul{grid-template-columns:repeat(6,minmax(0,1fr))}.rp1-b li{grid-column:span 3}`
  + `.rp1-b li.rp1-big{grid-column:span 2;padding:12px 12px 11px;border-radius:14px;background:#f3f8f3;box-shadow:inset 0 0 0 1.5px rgba(31,93,58,.28)}.rp1-b li.rp1-big:before{display:none}`
  + `.rp1-big svg{display:block;width:26px;height:26px;margin-bottom:6px;fill:none;stroke:var(--green);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.rp1-b li.rp1-big b{font-size:16px;color:var(--green)}`
  + `.rp1-q{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start}.rp1-q details{border-radius:14px;background:#fffdf8;box-shadow:0 0 0 1px rgba(43,38,34,.12)}`
  + `.rp1-q summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:8px 14px;font:800 14.5px/1.25 Nunito,sans-serif;color:var(--ink);cursor:pointer;list-style:none}.rp1-q summary::-webkit-details-marker{display:none}.rp1-q summary:after{content:"+";flex:0 0 auto;font:700 20px/1 system-ui,sans-serif;color:var(--green)}.rp1-q details[open] summary:after{content:"\\2212"}`
  + `.rp1-q summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px;border-radius:14px}.rp1-q details p{padding:0 14px 12px!important;font-size:14px;font-weight:600;line-height:1.45;color:var(--mut)}`
  // ten benefits: three tiles, then seven in two columns; the first of the seven (train alerts) takes the full row
  + `.rp1-b li:nth-child(4){grid-column:1/-1}`
  // shorter computer screens: tighten rather than scroll
  + `@media (min-width:861px) and (max-height:760px){#rp1{padding-bottom:12px}.rp1-w{row-gap:14px}.rp1-b li.rp1-big{padding:9px 11px 8px}.rp1-big svg{width:22px;height:22px;margin-bottom:4px}.rp1-st{margin-top:9px!important}.rp1-id img{flex-basis:76px;width:76px;height:76px}.rp1-s{margin-top:10px!important}.rp1-go{min-height:54px;margin-top:12px}.rp1-b ul{gap:7px 20px}.rp1-b li span{font-size:13px}.rp1-f{margin-top:10px!important;padding-top:9px!important}}`
  // phones and narrow windows: one column, the button before the list, the short lines under each benefit go
  + `@media (max-width:860px){#rp1{align-items:flex-start;padding:calc(var(--rp1-top,96px) + 12px) 0 18px}.rp1-w{width:min(560px,100% - 28px);grid-template-columns:minmax(0,1fr);gap:14px}`
  + `.rp1-id{gap:12px}.rp1-id img{flex-basis:64px;width:64px;height:64px;box-shadow:0 0 0 3px #fff,0 0 0 5px var(--green)}.rp1-k{font-size:11.5px}#rp1 h1{font-size:clamp(25px,7.2vw,34px)}`
  + `.rp1-s{display:none}.rp1-p{margin-top:10px;gap:10px}.rp1-p>b{font-size:44px}.rp1-p s{font-size:21px}.rp1-o{font-size:11.5px;white-space:nowrap}.rp1-o2{display:none}.rp1-c{margin-top:6px!important;font-size:15px}.rp1-code i{display:none}`
  + `.rp1-go{max-width:none;min-height:56px;margin-top:10px;font-size:18px}.rp1-st{max-width:none;justify-content:center;margin-top:9px!important;font-size:12.5px;gap:4px 6px}.rp1-st li+li{padding-left:6px}.rp1-in{display:none}.rp1-back{max-width:none;min-height:48px;margin-top:9px;padding:6px 10px;gap:6px;font-size:14px;letter-spacing:-.1px}`
  + `.rp1-b{padding:14px 14px 12px;border-radius:18px}.rp1-b h2{margin-bottom:8px!important;font-size:18px}.rp1-b ul{gap:6px}.rp1-b li{grid-column:1/-1;padding-left:27px}.rp1-b li.rp1-big{grid-column:span 2;padding:9px 8px 8px;text-align:center}.rp1-big svg{width:22px;height:22px;margin:0 auto 4px}.rp1-b li.rp1-big b{font-size:13.5px;line-height:1.2}.rp1-q{grid-template-columns:minmax(0,1fr);gap:8px}.rp1-b li:before{width:19px;height:19px;font:800 12px/19px system-ui,sans-serif}.rp1-b li b{font-size:15px}.rp1-b li span{display:none}.rp1-b li:nth-child(4) span{display:block;font-size:13px;line-height:1.3}`
  + `.rp1-f{margin-top:10px!important;padding-top:9px!important;font-size:13px}}`
  + `@media (max-width:380px){.rp1-w{gap:11px}#rp1{padding-top:calc(var(--rp1-top,96px) + 8px)}.rp1-id img{flex-basis:56px;width:56px;height:56px}.rp1-p{margin-top:6px}.rp1-p>b{font-size:40px}.rp1-go{min-height:54px;margin-top:8px}.rp1-st{margin-top:7px!important;font-size:12px}.rp1-b{padding:12px 12px 10px}.rp1-b ul{gap:4px}.rp1-b li b{font-size:14.5px}.rp1-f{margin-top:8px!important;padding-top:8px!important;font-size:12.5px}}`
  + `@media (prefers-reduced-motion:reduce){.rp1-go{transition:none}}`
  + `@media (forced-colors:active){#rp1{border-image:none}.rp1-go{border:2px solid ButtonText}.rp1-b{border:1px solid CanvasText}}`
  + `</style>`;

// in <head>, before anything is drawn: the long page never shows
// in <head>, before anything is drawn: the long page never shows; the fonts and the wreath start downloading at once
export const PASS_FONTS = "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;1,400;1,500&family=Nunito:wght@400;700;800&display=swap";   // the same sheet the long page asks for later
export const PASS_ONE_HEAD = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${PASS_FONTS}"><link rel="preload" as="image" href="${PASS_LOGO}" fetchpriority="high">`
  + `<script id="rtt-pass-one0" data-cfasync="false">document.documentElement.classList.add("rp1-on")</script>`;

/* The wiring, right after the page's own markup. The page is already on screen; this makes its buttons work.
   The buttons press the long page's buttons (see the top of this file). That page is built later, when the whole
   document has been read, so a press before then is remembered and goes through the moment it exists.
   If the long page never arrives (12 seconds), or it gives up and shows Squarespace's plain paywall (it takes
   rtt-sell-on off <html>), this page steps aside so the paywall can be used. */
export const PASS_ONE_JS = `<script id="rtt-pass-one" data-cfasync="false">(function(W,D){var H=D.documentElement,el=D.getElementById("rp1");if(!el)return;
function ev(name,p){try{if(W.gtag)W.gtag("event",name,p||{})}catch(e){}}
var bk=el.querySelector(".rp1-back");try{var live=/[?&]from=live(&|$)/.test(W.location.search),rf=D.referrer?new URL(D.referrer):null;if(!live&&rf&&rf.origin===W.location.origin&&rf.pathname.indexOf(${JSON.stringify(PASS_BACK_HREF)})===0)live=1;if(bk&&live){bk.hidden=false;ev("pass_back_view",{page_variant:"one_screen"});bk.addEventListener("click",function(){ev("pass_back_click",{page_variant:"one_screen"})})}}catch(e){}
var dead=0;function fail(){if(dead)return;dead=1;H.classList.remove("rp1-on");el.hidden=true}
function top(){var h=D.getElementById("header")||D.querySelector("header");if(!h||W.pageYOffset>4)return;var o=Math.round(h.getBoundingClientRect().bottom-el.getBoundingClientRect().top);el.style.setProperty("--rp1-top",Math.max(0,Math.min(o,260))+"px")}
top();W.addEventListener("resize",top);D.addEventListener("DOMContentLoaded",top);setTimeout(top,800);setTimeout(top,2500);
function old(sel){var o=D.getElementById("rtt-sell");return o?o.querySelector(sel):null}
function press(sel,btn){var t0=Date.now();btn.setAttribute("aria-busy","true");(function go(){if(dead)return;var o=old(sel);if(o){o.click();setTimeout(function(){btn.removeAttribute("aria-busy")},4000);return}if(Date.now()-t0>12000){btn.removeAttribute("aria-busy");fail();return}setTimeout(go,50)})()}
el.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-rp1],.rp1-code");if(!t)return;
if(t.classList.contains("rp1-code")){var c=t.getAttribute("data-code"),live=el.querySelector(".rp1-live");try{navigator.clipboard.writeText(c).then(function(){live.textContent="Copied"},function(){})}catch(x){}ev("pass_code_copy",{page_variant:"one_screen"});return}
if(t.getAttribute("aria-busy")==="true")return;
var how=t.getAttribute("data-rp1");
if(how==="buy"){${PROMO.code ? `try{navigator.clipboard.writeText(${JSON.stringify(PROMO.code)})}catch(x){}` : ""}ev("pass_cta_click",{page_variant:"one_screen"})}
press(how==="signin"?"[data-signin]":"button.cta",t)});
var title=${JSON.stringify(PASS_NAME + " | Rally Takes the Train")},named=0,seen=0,n=0;
var iv=setInterval(function(){if(dead){clearInterval(iv);return}var o=D.getElementById("rtt-sell");
if(o&&!named){named=1;try{D.title=title}catch(e){}top()}
if(H.classList.contains("rtt-sell-on"))seen=1;else if(seen){clearInterval(iv);fail();return}
if(!o&&++n>240&&D.readyState==="complete"){clearInterval(iv);fail();return}
if(named&&D.title!==title){try{D.title=title}catch(e){}}
if(named&&seen&&n++>400)clearInterval(iv)},50);
function view(){ev("pass_page_view",{page_variant:"one_screen"})}if(D.readyState==="complete")view();else W.addEventListener("load",view);
})(window,document);</script>`;
export const PASS_ONE_AT = '<div id="sqs-paywall-page-root"';

/* Search (Dec 17 2026, Matt: "make sure the page title is ... and that the seo title and description is optimized for
   this and that it is not hidden from search in squarespace").

   What Google saw before: status 401, the title "Rally Takes the Train", an empty description and Squarespace's own
   <meta name="ROBOTS" content="NOINDEX">, which it puts on every paywall whatever the page's SEO settings say. So the
   page could not be in search at all. passSeo gives the sales page its own title, description, canonical address,
   sharing card and Product data, and takes the NOINDEX out. passOpen (below) decides who gets a 200. */
export const PASS_SEO_TITLE = PASS_NAME + " | Rally Takes the Train";
export const PASS_SEO_DESC = `${PASS_NAME}: no ads, unlimited search, Christmas train alerts and a free signed copy of Rally Takes the Train. ${price}, one time.`;
export const PASS_SEO_URL = "https://www.rallytakesthetrain.com/ad-free";
export const PASS_SEO_IMG = "https://www.rallytakesthetrain.com/img/book/image/upload/c_pad,w_1200,h_630,b_rgb:fdf3e7/f_jpg,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
export const PASS_SEO_LD = `<script type="application/ld+json" id="rtt-pass-ld">${JSON.stringify({
  "@context": "https://schema.org", "@type": "Product", name: PASS_NAME, description: PASS_SEO_DESC, image: PASS_SEO_IMG, url: PASS_SEO_URL,
  brand: { "@type": "Brand", name: "Rally Takes the Train" },
  offers: { "@type": "Offer", price: price.replace(/[^0-9.]/g, ""), priceCurrency: "USD", availability: "https://schema.org/InStock", url: PASS_SEO_URL },
}).replace(/</g, "\\u003c")}</script>`;
export function passSeo(head) {
  let h = String(head);
  h = h.replace(/<meta\s+name="robots"[^>]*>\s*/gi, "");
  h = h.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  h = h.replace(/<meta\s+(?:name|property|itemprop)="(?:description|og:title|og:description|og:url|og:type|og:image|twitter:title|twitter:description|twitter:image|twitter:card|twitter:url|name|image)"[^>]*>\s*/gi, "");
  const t = `<title>${attr(PASS_SEO_TITLE)}</title>`;
  h = /<title[^>]*>[\s\S]*?<\/title>/i.test(h) ? h.replace(/<title[^>]*>[\s\S]*?<\/title>/i, t) : h + t;
  return h + `<meta name="description" content="${attr(PASS_SEO_DESC)}"><link rel="canonical" href="${PASS_SEO_URL}">`
    + `<meta property="og:type" content="product"><meta property="og:title" content="${attr(PASS_NAME)}"><meta property="og:description" content="${attr(PASS_SEO_DESC)}"><meta property="og:url" content="${PASS_SEO_URL}"><meta property="og:image" content="${PASS_SEO_IMG}">`
    + `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${attr(PASS_NAME)}"><meta name="twitter:description" content="${attr(PASS_SEO_DESC)}"><meta name="twitter:image" content="${PASS_SEO_IMG}">`
    + PASS_SEO_LD;
}
/* Who gets the sales page as a 200 (so search engines can list it).

   The rule in src/adfree-gate.js stands: the paywall is never a 200 to anything that could be read as a pass check. The
   header's pass check falls back to fetch('/ad-free') and reads "200 plus the marker" as a pass holder, and the marker
   is in the check's own source on every page. So the sales page is a 200 only when ALL of these hold:
     - the address is /ad-free, the answer is the 401 paywall, and our sales page is in it (id="rp1");
     - the visitor does not look signed in (no SiteUserInfo or siteUserCrumb cookie) and sent no authorization;
     - the request is a page load or a crawler, never a script: Sec-Fetch-Dest is "document" or absent (browsers send
       "empty" for fetch and XHR; Googlebot sends none).
   It is applied after the shared page cache, on the way out, so a 200 copy of the paywall is never stored. */
export const PASS_SIGNED = /(?:^|;\s*)(?:SiteUserInfo|siteUserCrumb)=/;
export function passOpen({ method, path, status, cookie, authorization, dest, html }) {
  if (method !== "GET" || status !== 401) return false;
  if (String(path || "").replace(/\/+$/, "") !== "/ad-free") return false;
  if (authorization || PASS_SIGNED.test(cookie || "")) return false;
  if (dest && dest !== "document") return false;
  const s = String(html || "");
  return s.includes('<section id="rp1"') && s.includes('id="rtt-pass-ld"');
}
export function passOne(html) {
  let out = String(html);
  if (!PASS_ONE_ON || !out.includes('id="sqs-paywall-page-root"') || !out.includes("rtt-sell-bar") || out.includes('id="rtt-pass-one"')) return out;
  const h = out.indexOf("</head>");
  if (h < 0) return out;
  const at = out.indexOf(PASS_ONE_AT, h);   // the page itself goes where Squarespace's paywall is, so it is drawn as the HTML arrives
  if (at < 0) return out;
  let head = out.slice(0, h);
  try { head = passSeo(head); } catch (e) { head = out.slice(0, h); }
  return head + PASS_ONE_CSS + PASS_ONE_HEAD + out.slice(h, at) + PASS_ONE_HTML + PASS_ONE_JS + PASS_BOOK + out.slice(at);   // Dec 19 2026: the signed book section (pass-book.js)
}
