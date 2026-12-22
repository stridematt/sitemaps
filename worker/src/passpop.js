/* The pass pop-up (Dec 16 2026).

   Matt: "create a site wide pop up that says love this platform and want unlimited access and to remove all ads and have
   benefits and button that links." Then: "do not show on any christmas trains pages".

   What it says. Everything on the site is free and unlimited for everyone already, so the card does not sell "unlimited
   access": it says what the pass really does (every ad gone, for life) and lists the member benefits, the same four the
   pass page leads with. The price and the code come from PROMO (pass-price.js), so the card follows the promo.

   Who never sees it: pass holders (html.rtt-adfree, checked again when it is about to open), the museum kids view, and
   anyone on a Christmas train page (GIFTPOP_TRAINS, the gift pop-up's own rule: the train finder, every ride, state, metro
   and weekend page, the old state posts, the Europe and UK hubs and the train pages in other languages), or on the cart,
   checkout, account, shop, pass, organizer and legal pages.

   When. The gift pop-up (src/giftpop) already opens twice a visit, the first time 7 to 10 seconds in. This one stays out
   of its way: once a visit at most, only after 35 seconds on a page and a third of the way down it, never while another
   dialog is open (the same test as the gift pop-up's: the bell's slim strip does not count, a hidden sheet does not count) or within 20 seconds of one closing, never while the visitor is typing. Closing it is a "no" for 3 days,
   a second "no" for 14, and a click through ends it for 30 days. It marks itself aria-modal, which the gift pop-up
   already waits for, so the two are never on screen together.

   A bottom sheet on phones, a centred card on computers, above everything else pinned to the screen (the invite bar and
   the bell covered its button at first). On short screens the paragraph is left out so the button is in view. English everywhere, marked lang="en". GA4: passpop_view,
   passpop_click, passpop_close (no pixels). Off switch: PASSPOP_ON. docs/pass-popup.md, test/passpop.test.mjs. */
import { GIFTPOP_TRAINS } from "./giftpop/index.js";

export const PASSPOP_ON = true;
export const PASSPOP_SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free|privacy|terms|christmas-events\/organizer)(\/|$)/;
/* Dec 16 2026, evening (Matt: "i want to switch it up since this isn't converting. Let's do a pop up saying, still
   need a gift?"). The pop-up no longer sells the pass (52 pass page views, 1 sign-up window, 0 sales in two days). Same
   card, same timing, same manners, new offer: Kelsey's gift picks for kids, with the Christmas decorations guide as
   the second link. The pass keeps its header link and its page. The file and the GA4 event names keep "passpop" so
   reports and docs line up; popup_variant says which card it was (gifts1). The version 4 pass card is in git
   (commit f7dc6854) if it comes back.
     Still need a gift?
     Find the best gifts for kids 1 to 10, picked by mom and author of Rally Takes the Train, Kelsey Cecil.
     Most can still arrive before Christmas.
     [See the gifts for kids]   Browse our Christmas decoration picks   Not now
   Not shown on the gift guides themselves. Still never on Christmas train pages, for pass holders or in the kids view. */
/* Dec 21 2026 (Matt: "update the sitewide gift pop up to be promoting Rally's Christmas Express subscribe on youtube and
   embed" the Short, "put description as all the benefits and educational benefits for kids", "add subscribe button to
   youtube and link to express page"). Same timing and manners, new offer. The gift card is in git (commit 92c456b).
   The Short is a picture until it is tapped, then YouTube's own player (youtube-nocookie), so the pop-up adds nothing to
   page weight. Its own storage names (rpp-yt-*), so someone who closed the gift card still sees this one once. It stops
   by itself after Christmas Day (PASSPOP_END, midnight Pacific). Not shown on the Express page itself. */
export const PASSPOP_VARIANT = "express1";
export const PASSPOP_VIDEO = "8sVoLDLMmd8";
export const PASSPOP_SUB = "https://www.youtube.com/@rallytakesthetrain?sub_confirmation=1";
export const PASSPOP_EXPRESS = "/christmas-eve-tracker";
export const PASSPOP_END = Date.UTC(2026, 11, 26, 8);
export const PASSPOP_GIFTS = "/best-christmas-gifts-for-kids";
export const PASSPOP_DECOR = "/gift-guides/best-christmas-decorations";
export const PASSPOP_OWN = /^\/christmas-eve-tracker(\/|$)/;   // already there: no pop-up

export const PASSPOP_CARD = `<div class="rpp-c rpp-w" role="dialog" aria-modal="true" aria-labelledby="rpp-h" aria-describedby="rpp-n" tabindex="-1" lang="en">`
  + `<span class="rpp-grab" aria-hidden="true"></span>`
  + `<button type="button" class="rpp-x" aria-label="Close">\u00d7</button>`
  + `<div class="rpp-v"><button type="button" class="rpp-play" aria-label="Play the video, 41 seconds"><img src="https://i.ytimg.com/vi/${PASSPOP_VIDEO}/oardefault.jpg" width="1080" height="1920" alt="" decoding="async"><span class="rpp-tri" aria-hidden="true"></span></button></div>`
  + `<div class="rpp-b"><h2 id="rpp-h">Ride along on Rally\u2019s Christmas Eve Express</h2>`
  + `<p class="rpp-n" id="rpp-n">Follow Rally the corgi live as he delivers presents to 229 cities. Free to watch on YouTube.</p>`
  + `<div class="rpp-k"><h3>What kids learn on the way</h3><ul>`
  + `<li><b>Languages:</b> Merry Christmas at every stop</li>`
  + `<li><b>Geography:</b> landmarks in 104 countries</li>`
  + `<li><b>Time zones:</b> watch midnight circle the globe</li>`
  + `<li><b>Culture:</b> a Christmas fact for each country</li></ul></div>`
  + `<a class="rpp-go" href="${PASSPOP_SUB}" target="_blank" rel="noopener"><svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#fff"/><path d="M11 5.5v9l8-4.5z" fill="#b3202a"/></svg>Subscribe on YouTube<span class="rpp-sr"> (opens in a new tab)</span></a>`
  + `<a class="rpp-free" href="${PASSPOP_EXPRESS}" data-google-vignette="false">Open the Christmas Eve Express</a>`
  + `<button type="button" class="rpp-no">Not now</button></div>`
  + `</div>`;

/* Dec 16 2026, later (Matt: "if they close it can we put want us to email you the gift guide? and put in zap webhook?").
   Closing the card (Not now, the X, a tap outside, a swipe down) turns it into one more question, once:
     Want us to email you the gift guide?   [your email]   [Email it to me]   No thanks
   Escape always closes at once, and so does anything on the second card. The address goes to the site's one Zapier
   hook (the same one the email pop-up, the planner and search use; the Zap routes by `source` and `list`), with
   source "gift guide pop-up" and list "gift-guide-email". Asked once per browser: never again after an address is
   given, and not again for 30 days after a "No thanks". PASSPOP_ASK_ON turns the question off.
   GA4: passpop_ask_view, passpop_email, passpop_ask_close. NOT generate_lead: a sitewide script in Squarespace's header
   listens for that event and sends the new subscriber off to Christmas Live, which pulled people away from the
   "Check your inbox" card and its link to the guide. */
// Dec 21 2026: off with the gift card. It offers to email the gift guide, which does not follow from the YouTube card.
export const PASSPOP_ASK_ON = false;
export const PASSPOP_HOOK = "https://hooks.zapier.com/hooks/catch/29219243/49kh13v/";
export const PASSPOP_CONSENT = "We will email you the gift guide, and a few Christmas ideas before the 25th. Unsubscribe anytime.";
export const PASSPOP_ASK = `<span class="rpp-grab" aria-hidden="true"></span>`
  + `<button type="button" class="rpp-x" aria-label="Close">\u00d7</button>`
  + `<h2 id="rpp-h" class="rpp-h2">Want us to email you the gift guide?</h2>`
  + `<p class="rpp-n rpp-n2" id="rpp-n">Open it whenever you are ready to shop. Kelsey\u2019s picks for kids 1 to 10, in your inbox.</p>`
  + `<form class="rpp-f" novalidate><label class="rpp-l" for="rpp-em">Your email</label>`
  + `<input class="rpp-i" id="rpp-em" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" aria-describedby="rpp-er rpp-sm" required>`
  + `<input class="rpp-hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">`
  + `<p class="rpp-er" id="rpp-er" role="alert"></p>`
  + `<button type="submit" class="rpp-go rpp-send">Email it to me</button>`
  + `<p class="rpp-sm" id="rpp-sm">${PASSPOP_CONSENT} <a href="/privacy">Privacy</a></p></form>`
  + `<button type="button" class="rpp-no">No thanks</button>`;
export const PASSPOP_THANKS = `<button type="button" class="rpp-x" aria-label="Close">\u00d7</button>`
  + `<h2 id="rpp-h" class="rpp-h2">Check your inbox.</h2>`
  + `<p class="rpp-n" id="rpp-n">The gift guide is on its way to <b class="rpp-to"></b></p>`
  + `<a class="rpp-go" href="${PASSPOP_GIFTS}" data-google-vignette="false">Open the gift guide now <span aria-hidden="true">\u2192</span></a>`
  + `<button type="button" class="rpp-no">Close</button>`;

export const PASSPOP_CSS = `<style id="rtt-passpop-css">`
  + `.rpp{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(27,22,18,.6);opacity:0;transition:opacity .25s}`
  + `.rpp.on{opacity:1}.rpp[hidden]{display:none!important}html.rpp-lock,html.rpp-lock body{overflow:hidden!important}`
  + `.rpp-c{position:relative;width:min(100%,400px);max-height:calc(100dvh - 40px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:24px 22px 10px;border-radius:24px;background:#fbf5ea;color:#2b2622;box-shadow:0 40px 80px -30px rgba(0,0,0,.65);font:600 16px/1.45 Nunito,system-ui,sans-serif;text-align:left;transform:translateY(14px) scale(.98);transition:transform .28s cubic-bezier(.2,.7,.2,1);outline:0}`
  + `.rpp.on .rpp-c{transform:none}.rpp-c:before{content:"";position:absolute;left:0;right:0;top:0;height:9px;border-radius:24px 24px 0 0;background:repeating-linear-gradient(135deg,#b3202a 0 12px,#fff 12px 24px)}`
  + `.rpp-grab{display:none}`
  + `.rpp-x{position:absolute;z-index:2;top:2px;right:2px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:#2b2622;font:400 26px/1 system-ui,sans-serif;cursor:pointer}`
  + `.rpp-top{display:flex;align-items:center;gap:14px;margin:2px 34px 12px 0}.rpp-top img{flex:0 0 64px;width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 3px #fff,0 0 0 6px #1f5d3a,0 8px 18px -8px rgba(43,38,34,.6)}`
  + `.rpp-c h2{margin:0;font:600 clamp(27px,7.4vw,33px)/1.08 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#8c1c24}`
  + `.rpp-n{margin:0 0 16px!important;font-size:16.5px;font-weight:600;line-height:1.5;color:#2b2622}.rpp-n b{display:block;margin-top:8px;font-weight:800;color:#1f5d3a}`
  + `.rpp-go{display:flex;align-items:center;justify-content:center;gap:6px;min-height:52px;box-sizing:border-box;padding:12px 18px;border-radius:999px;background:#b3202a;color:#fff!important;font:800 17.5px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;box-shadow:0 14px 26px -14px rgba(140,20,30,.95),inset 0 -3px 0 rgba(0,0,0,.14);transition:transform .15s,background .15s;touch-action:manipulation}`
  + `.rpp-go:hover{background:#c5262f;transform:translateY(-1px)}.rpp-go:active{transform:translateY(1px)}`
  + `.rpp-go:focus-visible,.rpp-x:focus-visible,.rpp-no:focus-visible,.rpp-free:focus-visible{outline:3px solid #2b2622;outline-offset:2px}`
  + `.rpp-free{display:flex;align-items:center;justify-content:center;min-height:48px;box-sizing:border-box;margin:10px 0 0;padding:8px 14px;border:2px solid #1f5d3a;background:#fff;box-shadow:none;border-radius:999px;color:#1f5d3a!important;font:800 15.5px/1.25 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;touch-action:manipulation;transition:background .15s}.rpp-free:hover{background:#eef5ef}`
  + `.rpp-no{display:block;width:100%;min-height:44px;border:0;background:transparent;color:#4f4740;font:700 14.5px/1 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}`
  // Dec 21 2026: the YouTube card. Two columns on computers; on phones the video sits beside the headline and grows when played
  + `.rpp-w{display:grid;grid-template-columns:230px minmax(0,1fr);gap:0 24px;align-items:center;width:min(100%,680px);padding:30px 24px 14px}`
  + `.rpp-v{aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#14251c;box-shadow:0 0 0 3px #fff,0 0 0 6px #1f5d3a,0 16px 30px -16px rgba(43,38,34,.7)}.rpp-v iframe{display:block;width:100%;height:100%;border:0}`
  + `.rpp-play{position:relative;display:block;width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation}.rpp-play img{display:block;width:100%;height:100%;object-fit:cover}`
  + `.rpp-tri{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:#b3202a;box-shadow:0 0 0 3px #fff,0 10px 20px -6px rgba(0,0,0,.6)}.rpp-tri:after{content:"";position:absolute;left:23px;top:17px;border-left:20px solid #fff;border-top:13px solid transparent;border-bottom:13px solid transparent}`
  + `.rpp-play:focus-visible{outline:4px solid #2b2622;outline-offset:-4px;box-shadow:inset 0 0 0 7px #fff}`
  + `.rpp-w h2{margin:0 26px 8px 0;font-size:28px;white-space:normal}.rpp-w .rpp-n{margin-bottom:12px!important;font-size:16px;line-height:1.4}`
  + `.rpp-k h3{margin:0 0 6px;font:800 15px/1.2 Nunito,system-ui,sans-serif;letter-spacing:0;color:#1f5d3a}.rpp-k ul{margin:0 0 14px;padding:0;list-style:none}.rpp-k li{position:relative;margin:0 0 5px;padding:0 0 0 22px;font:600 15px/1.35 Nunito,system-ui,sans-serif;color:#2b2622}.rpp-k li:before{content:"";position:absolute;left:4px;top:3px;width:5px;height:10px;border:solid #1f5d3a;border-width:0 2.5px 2.5px 0;transform:rotate(42deg)}.rpp-k li b{font-weight:800}`
  + `.rpp-go svg{flex:none;margin-right:4px}.rpp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`
  // the second card: the email question
  + `.rpp-h2{margin:6px 40px 10px 0!important;font-size:clamp(23px,6.2vw,28px)!important;white-space:normal!important}.rpp-to{display:block!important;margin:2px 0 0!important;color:#2b2622!important;overflow-wrap:anywhere}`
  + `.rpp-f{margin:0}.rpp-l{display:block;margin:0 0 6px;font:800 14.5px/1.2 Nunito,system-ui,sans-serif;color:#2b2622}`
  + `.rpp-i{display:block;width:100%;box-sizing:border-box;height:54px;margin:0 0 10px;padding:0 16px;border:2px solid #6b625a;border-radius:14px;background:#fff;color:#2b2622;font:600 17px/1.2 Nunito,system-ui,sans-serif;-webkit-appearance:none;appearance:none}`
  + `.rpp-i:focus{outline:3px solid #1f5d3a;outline-offset:1px;border-color:#1f5d3a}.rpp-i[aria-invalid="true"]{border-color:#b3202a}`
  + `.rpp-hp{position:absolute!important;left:-10000px!important;width:1px!important;height:1px!important;opacity:0!important}`
  + `.rpp-er{margin:-4px 0 8px!important;font:800 14.5px/1.3 Nunito,system-ui,sans-serif;color:#8c1c24}.rpp-er:empty{display:none}`
  + `.rpp-send{width:100%;border:0;cursor:pointer;-webkit-appearance:none;appearance:none}.rpp-send[disabled]{opacity:.7;cursor:default}`
  + `.rpp-sm{margin:10px 0 0!important;font:600 13.5px/1.45 Nunito,system-ui,sans-serif;color:#4f4740;text-align:left}.rpp-sm a{color:#4f4740!important;text-decoration:underline!important}`
  // phones: a bottom sheet
  + `@media (max-width:640px){.rpp{align-items:flex-end;padding:0}.rpp-c{width:100%;max-height:90dvh;border-radius:24px 24px 0 0;padding:28px 16px calc(6px + env(safe-area-inset-bottom));transform:translateY(60px)}`
  + `.rpp-grab{display:block;position:absolute;z-index:1;top:14px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:999px;background:rgba(43,38,34,.25)}.rpp-x{top:8px;right:4px;width:48px;height:48px}`
  // the headline stays on one line beside the picture, the words read left to right like a message, the buttons fill the width at thumb height
  + `.rpp-top{gap:12px;margin:0 40px 10px 0}.rpp-top img{flex-basis:52px;width:52px;height:52px}.rpp-c h2{font-size:clamp(22px,6.9vw,29px);white-space:nowrap}`
  + `.rpp-n{text-align:left;font-size:16px;line-height:1.45;margin-bottom:14px!important}.rpp-n b{margin-top:6px}`
  + `.rpp-go{min-height:56px;font-size:18px}.rpp-free{min-height:52px;font-size:16px}.rpp-no{min-height:48px;font-size:15px}}`
  + `@media (max-width:359px){.rpp-c{padding-left:14px;padding-right:14px}.rpp-top{gap:9px;margin-right:36px}.rpp-top img{flex-basis:40px;width:40px;height:40px;box-shadow:0 0 0 2px #fff,0 0 0 4px #1f5d3a}.rpp-n{font-size:15.5px}.rpp-go{font-size:17px}.rpp-free{font-size:15px}}`
  + `@media (max-width:640px){.rpp-w{width:100%;grid-template-columns:112px minmax(0,1fr);gap:0 16px;padding:32px 16px calc(4px + env(safe-area-inset-bottom))}.rpp-b{display:contents}.rpp-b>*{grid-column:1/-1}.rpp-v{grid-column:1;grid-row:1/3;margin:3px 0 16px 5px}.rpp-w h2{grid-column:2;grid-row:1;align-self:end;margin:0 24px 6px 0;font-size:clamp(20px,5.9vw,24px);white-space:normal}.rpp-w .rpp-n{grid-column:2;grid-row:2;align-self:start;font-size:15px}.rpp-tri{transform:scale(.8)}`
  + `.rpp-w.rpp-on .rpp-v{grid-column:1/-1;grid-row:1;justify-self:center;width:auto;height:min(56dvh,480px);margin:6px 0 16px}.rpp-w.rpp-on h2{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.rpp-w.rpp-on .rpp-n,.rpp-w.rpp-on .rpp-k{display:none}}`
  + `@media (max-width:640px) and (max-height:640px){.rpp-w{grid-template-columns:84px minmax(0,1fr)}.rpp-k h3{display:none}.rpp-k li{font-size:14px;margin-bottom:3px}.rpp-k ul{margin-bottom:10px}}`
  + `@media (min-width:641px) and (max-height:600px){.rpp-w{grid-template-columns:150px 1fr;padding-top:24px;padding-bottom:16px}.rpp-k{display:none}.rpp-w h2{font-size:24px}}`
  // short screens (a phone on its side, 200% zoom): the picture goes, the two buttons sit side by side
  + `@media (max-height:480px){.rpp-n2{display:none}.rpp-l{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.rpp-h2{margin-bottom:8px!important;font-size:22px!important}.rpp-i{height:48px;margin-bottom:8px}.rpp-sm{margin-top:6px!important;font-size:12.5px}.rpp-top img{display:none}.rpp-top{margin-bottom:6px}.rpp-n{margin-bottom:10px!important;text-align:left}.rpp-n b{display:inline;margin:0}.rpp-go,.rpp-free{min-height:48px}.rpp-free{margin-top:8px}.rpp-no{min-height:44px}}`
  + `@media (prefers-reduced-motion:reduce){.rpp,.rpp-c,.rpp-go{transition:none!important}.rpp-c{transform:none!important}}`
  + `@media (forced-colors:active){.rpp-c:before{display:none}.rpp-c{border:2px solid CanvasText}.rpp-go{border:2px solid ButtonText}}`
  + `html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}`
  + `</style>`;

// Dec 16 2026 (Matt: "show it after 15 seconds"): was 35 seconds and a third of the way down the page, which most
// visitors never reached (about 34 seconds of engaged time on average). No scroll needed now. The quiet time after
// another pop-up closes is 8 seconds (was 20; it also counts from page load, so it has to be under afterSeconds).
export const PASSPOP_CFG = { afterSeconds: 15, scroll: 0, quietSeconds: 8, snoozeDays: [3, 14], clickDays: 30 };

export const PASSPOP_JS = `<script id="rtt-passpop" data-cfasync="false">(function(W,D){if(W.__rpp)return;W.__rpp=1;
var CFG=${JSON.stringify(PASSPOP_CFG)},TR=${GIFTPOP_TRAINS.toString()},SK=${PASSPOP_SKIP.toString()},OWN=${PASSPOP_OWN.toString()},END=${PASSPOP_END},E=D.documentElement,P=(location.pathname.replace(/\\/+$/,"")||"/");
if(TR.test(P)||SK.test(P)||OWN.test(P)||W.top!==W||Date.now()>=END)return;
function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function SS(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function off(){return E.classList.contains("rtt-adfree")||E.classList.contains("rtt-kids-mode")||SS("rtt-af-v")==="1"||!!LS("rtt-adfree")}
function kind(){return P==="/"?"home":/\\/this-weekend$/.test(P)?"weekend":/-events\\/(?:[a-z0-9-]+\\/)?best-christmas-activities$/.test(P)?"guide":/^\\/christmas-events-for-kids/.test(P)?"hub":/^\\/christmas-events\\//.test(P)?"event":/^\\/christmas-eve-services|^\\/churches\\//.test(P)?"services":/^\\/christmas-live/.test(P)?"live":/^\\/(train-museums|museums)/.test(P)?"museum":/^\\/christmas-eve-tracker/.test(P)?"tracker":/^\\/blog/.test(P)?"blog":"other"}
var BASE={popup_variant:${JSON.stringify(PASSPOP_VARIANT)},page_type:kind(),device:W.matchMedia&&W.matchMedia("(max-width:640px)").matches?"phone":"computer",promo:"none"};
function ev(n,p){var o={},k;for(k in BASE)o[k]=BASE[k];for(k in (p||{}))o[k]=p[k];try{if(W.gtag)W.gtag("event",n,o)}catch(e){}try{var dl={event:"rpp_"+n};for(k in o)dl[k]=o[k];(W.dataLayer=W.dataLayer||[]).push(dl)}catch(e){}}
function promo(n){try{if(W.gtag)W.gtag("event",n,{promotion_id:"christmas_express_popup",promotion_name:"Christmas Eve Express on YouTube pop-up",creative_name:BASE.popup_variant,creative_slot:BASE.page_type})}catch(e){}}
if(off()||SS("rpp-yt-shown")||+(LS("rpp-yt-until")||0)>Date.now())return;
var t0=Date.now(),lastBusy=Date.now(),root=null,last=null,done=0,tOpen=0,hid=[],stage="offer",ASK=${PASSPOP_ASK_ON?"true":"false"},HOOK=${JSON.stringify(PASSPOP_HOOK)};
function secs(){return Math.round((Date.now()-tOpen)/1000)}
function busy(){var f=D.activeElement;if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))return true;
if(W.rttCmpOpen&&W.rttCmpOpen())return true;
return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.rtb.open,.rgm,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'),function(el){if(root&&root.contains(el))return false;if(el.classList.contains("rtb")){var c=el.querySelector(".rtn");return (c?c.getBoundingClientRect().height:0)>140}var q=el.getBoundingClientRect(),st=getComputedStyle(el);return q.width>40&&q.height>40&&st.display!=="none"&&st.visibility!=="hidden"&&(st.opacity===""||+st.opacity>0.1)})}
function pct(){var h=Math.max(1,E.scrollHeight-W.innerHeight);return Math.max(0,Math.min(1,(W.pageYOffset||E.scrollTop||0)/h))}
function far(){return pct()>=CFG.scroll||E.scrollHeight<=W.innerHeight*1.5}
function behind(on){if(on){[].forEach.call(D.body.children,function(el){if(el===root||el.tagName==="SCRIPT"||el.tagName==="STYLE"||el.id==="cmpwrapper"||el.hasAttribute("inert"))return;el.setAttribute("inert","");hid.push(el)});E.classList.add("rpp-lock")}else{hid.forEach(function(el){el.removeAttribute("inert")});hid=[];E.classList.remove("rpp-lock")}}
function note(how){var n=+(LS("rpp-yt-closes")||0);LS("rpp-yt-closes",String(n+1));LS("rpp-yt-until",String(Date.now()+CFG.snoozeDays[Math.min(n,CFG.snoozeDays.length-1)]*864e5));ev("passpop_close",{method:how,time_open_s:secs()})}
function close(how){if(!root||root.hidden)return;
if(stage==="offer"&&how!=="click"){note(how);if(ASK&&how!=="escape"&&!LS("rpp-email")&&!(+(LS("rpp-asked")||0)>Date.now()-30*864e5)){ask(how);return}}
else if(stage==="ask"){LS("rpp-asked",String(Date.now()));ev("passpop_ask_close",{method:how,time_open_s:secs()})}
root.classList.remove("on");var r=root,fr=r.querySelector("iframe");if(fr)fr.remove();setTimeout(function(){r.hidden=true},260);D.removeEventListener("keydown",key,true);behind(false);
try{if(last&&last.focus&&D.contains(last))last.focus({preventScroll:true})}catch(e){}}
function card(html){var c=root.firstChild;c.style.transform="";c.classList.remove("rpp-w","rpp-on");c.innerHTML=html;c.scrollTop=0;try{c.focus({preventScroll:true})}catch(e){}return c}
function ask(how){stage="ask";var c=card(${JSON.stringify(PASSPOP_ASK)});ev("passpop_ask_view",{from:how});c.querySelector(".rpp-f").addEventListener("submit",send)}
function qp(k){try{return new URLSearchParams(location.search).get(k)||""}catch(e){return ""}}
function ck(k){var m=D.cookie.match(new RegExp("(?:^|; )"+k+"=([^;]*)"));return m?m[1]:""}
function send(e){e.preventDefault();var f=e.target,em=f.querySelector(".rpp-i"),er=f.querySelector(".rpp-er"),bt=f.querySelector(".rpp-send"),email=(em.value||"").trim().toLowerCase();
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email)){em.setAttribute("aria-invalid","true");er.textContent="Please enter a valid email.";em.focus();ev("passpop_email_error",{});return}
em.removeAttribute("aria-invalid");er.textContent="";if(bt.disabled)return;bt.disabled=true;bt.textContent="One moment\u2026";
var fin=0,go=function(){if(fin)return;fin=1;stage="thanks";LS("rpp-email","1");LS("rpp-yt-until",String(Date.now()+CFG.clickDays*864e5));var c=card(${JSON.stringify(PASSPOP_THANKS)});c.querySelector(".rpp-to").textContent=email+"."};
if(f.querySelector(".rpp-hp").value){go();return}
var b=new URLSearchParams(),add=function(k,v){if(v!==undefined&&v!==null&&v!=="")b.set(k,v)};
add("email",email);add("lang","en");add("locale",E.getAttribute("lang")||"en-US");add("page",location.pathname);add("page_url",location.origin+location.pathname);add("page_title",D.title);add("page_type",BASE.page_type);
add("source","gift guide pop-up");add("list","gift-guide-email");add("subscribe","gift-guide-email");add("wants","gift_guide");add("popup_name","gift_guide_popup");add("popup_variant",BASE.popup_variant);
add("gift_guide_url",location.origin+${JSON.stringify(PASSPOP_GIFTS)});add("decorations_url",location.origin+${JSON.stringify(PASSPOP_DECOR)});
add("consent",${JSON.stringify(PASSPOP_CONSENT)});add("privacy_policy",location.origin+"/privacy");add("device",BASE.device==="phone"?"mobile":"desktop");
add("time_on_page_s",Math.round((Date.now()-t0)/1000));add("lead_id",Date.now().toString(36)+Math.random().toString(36).slice(2,10));add("submitted_at",new Date().toISOString());add("referrer",D.referrer);add("user_agent",navigator.userAgent);
["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","gbraid","wbraid","fbclid","ttclid"].forEach(function(k){add(k,qp(k))});add("ga_client_id",(ck("_ga").match(/\\d+\\.\\d+$/)||[""])[0]);
ev("passpop_email",{time_open_s:secs()});
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(go,go)}catch(x){try{navigator.sendBeacon(HOOK,b)}catch(y){}go()}setTimeout(go,1800)}
function play(b){var f=D.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/${PASSPOP_VIDEO}?autoplay=1&playsinline=1&rel=0";f.title="Rally\u2019s Christmas Eve Express, a 41 second video";f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allowfullscreen","");
root.firstChild.classList.add("rpp-on");b.replaceWith(f);root.firstChild.scrollTop=0;try{f.focus({preventScroll:true})}catch(e){}ev("passpop_video_play",{video_id:"${PASSPOP_VIDEO}",time_open_s:secs()})}
function key(e){if(e.key==="Escape"){e.preventDefault();close("escape")}else if(e.key==="Tab"&&root){var f=root.querySelectorAll("a[href],button,iframe,input:not(.rpp-hp)"),a=f[0],z=f[f.length-1],c=root.firstChild;if(e.shiftKey&&(D.activeElement===a||D.activeElement===c)){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}
function drag(c){var y0=null,dy=0;c.addEventListener("touchstart",function(e){y0=c.scrollTop<=0&&e.touches.length===1&&!e.target.closest("a,button,input")?e.touches[0].clientY:null;dy=0},{passive:true});
c.addEventListener("touchmove",function(e){if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0)c.style.transform="translateY("+dy+"px)"},{passive:true});
c.addEventListener("touchend",function(){if(y0===null)return;c.style.transform="";if(dy>90)close("swipe");y0=null},{passive:true})}
function open(){if(done||off())return;done=1;SS("rpp-yt-shown","1");last=D.activeElement;tOpen=Date.now();
root=D.createElement("div");root.className="rpp";root.innerHTML=${JSON.stringify(PASSPOP_CARD)};D.body.appendChild(root);behind(true);
if(BASE.device==="phone"&&!(W.matchMedia&&W.matchMedia("(prefers-reduced-motion:reduce)").matches))drag(root.firstChild);
root.addEventListener("click",function(e){var t=e.target,pl=t.closest(".rpp-play");if(pl)return play(pl);if(t===root)return close("outside");if(t.closest(".rpp-x"))return close("x");if(t.closest(".rpp-no"))return close("not_now");
var a=t.closest("a.rpp-go,a.rpp-free");if(a){LS("rpp-yt-until",String(Date.now()+CFG.clickDays*864e5));ev("passpop_click",{link:a.classList.contains("rpp-go")?"subscribe":"express",link_url:a.getAttribute("href"),time_open_s:secs()});ev(a.classList.contains("rpp-go")?"rally_pop_up_yt":"rally_pop_up_click",{link_url:a.getAttribute("href"),time_open_s:secs()});promo("select_promotion");if(a.target==="_blank")setTimeout(function(){close("click")},0)}});
D.addEventListener("keydown",key,true);
requestAnimationFrame(function(){root.classList.add("on");try{root.firstChild.focus({preventScroll:true})}catch(e){}});
ev("passpop_view",{time_on_page_s:Math.round((Date.now()-t0)/1000),scroll_pct:Math.round(pct()*100)});ev("rally_pass_pop",{time_on_page_s:Math.round((Date.now()-t0)/1000),scroll_pct:Math.round(pct()*100)});promo("view_promotion")}
var iv=setInterval(function(){if(done||off()){clearInterval(iv);return}if(D.hidden)return;if(busy()){lastBusy=Date.now();return}
if(Date.now()-t0>=CFG.afterSeconds*1000&&Date.now()-lastBusy>=CFG.quietSeconds*1000&&far()){clearInterval(iv);open()}},1000);
})(window,document);</script>`;

export function passpopInject(html, path) {
  if (!PASSPOP_ON || !html || html.includes('id="rtt-passpop"')) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (PASSPOP_SKIP.test(p) || PASSPOP_OWN.test(p) || GIFTPOP_TRAINS.test(p)) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + PASSPOP_CSS + PASSPOP_JS + html.slice(h);
}
