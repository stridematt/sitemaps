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
   dialog is open or within 20 seconds of one closing, never while the visitor is typing. Closing it is a "no" for 3 days,
   a second "no" for 14, and a click through ends it for 30 days. It marks itself aria-modal, which the gift pop-up
   already waits for, so the two are never on screen together.

   A bottom sheet on phones, a centred card on computers, above everything else pinned to the screen (the invite bar and
   the bell covered its button at first). On short screens the paragraph is left out so the button is in view. English everywhere, marked lang="en". GA4: passpop_view,
   passpop_click, passpop_close (no pixels). Off switch: PASSPOP_ON. docs/pass-popup.md, test/passpop.test.mjs. */
import { PROMO } from "./pass-price.js";
import { GIFTPOP_TRAINS } from "./giftpop/index.js";

export const PASSPOP_ON = true;
export const PASSPOP_SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free|privacy|terms|christmas-events\/organizer)(\/|$)/;
export const PASSPOP_HREF = "/ad-free?buy=site_popup";
export const PASSPOP_PERKS = [
  "Every ad gone, on every page",
  "Ad-free Christmas Live and Rally’s Christmas Eve Express",
  "An author-signed copy of the book for $10",
  "One payment. Yours and your family’s for life",
];
const price = PROMO.code ? `<s>${PROMO.was}</s> <b>${PROMO.now}</b> one time, with code <b class="c">${PROMO.code}</b>` : `<b>${PROMO.was}</b> one time`;
const cta = PROMO.code ? `Remove the ads · ${PROMO.now}` : `Remove the ads · ${PROMO.was}`;

export const PASSPOP_CARD = `<div class="rpp-c" role="dialog" aria-modal="true" aria-labelledby="rpp-h" aria-describedby="rpp-p" tabindex="-1" lang="en">`
  + `<button type="button" class="rpp-x" aria-label="Close">×</button>`
  + `<p class="rpp-e">Love this Christmas guide?</p>`
  + `<h2 id="rpp-h">Take every ad off, <em>for life.</em></h2>`
  + `<p id="rpp-p">One small pass removes the ads on every page and adds the member benefits. It also helps us keep this guide free for every family.</p>`
  + `<ul>${PASSPOP_PERKS.map((t) => `<li>${t}</li>`).join("")}</ul>`
  + `<p class="rpp-pr">${price}</p>`
  + `<a class="rpp-go" href="${PASSPOP_HREF}" data-google-vignette="false">${cta} <span aria-hidden="true">→</span></a>`
  + `<button type="button" class="rpp-no">Not now</button>`
  + `</div>`;

export const PASSPOP_CSS = `<style id="rtt-passpop-css">`
  + `.rpp{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(27,22,18,.55);opacity:0;transition:opacity .25s}`
  + `.rpp.on{opacity:1}.rpp[hidden]{display:none!important}`
  + `.rpp-c{position:relative;width:min(100%,430px);max-height:calc(100dvh - 40px);overflow:auto;box-sizing:border-box;padding:28px 26px 20px;border-radius:22px;background:#fbf5ea;color:#2b2622;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);font:500 16px/1.5 Nunito,system-ui,sans-serif;text-align:left;transform:translateY(14px);transition:transform .25s;outline:0}`
  + `.rpp.on .rpp-c{transform:none}`
  + `.rpp-x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#2b2622;font:400 28px/1 system-ui,sans-serif;cursor:pointer}`
  + `.rpp-e{margin:0 40px 6px 0;font:italic 500 17px/1.3 Fraunces,Georgia,serif;color:#9a3229}`
  + `.rpp-c h2{margin:0 0 10px;font:600 clamp(27px,7vw,34px)/1.08 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#2b2622}.rpp-c h2 em{font-style:italic}`
  + `.rpp-c p{margin:0}.rpp-c ul{list-style:none;margin:14px 0 0;padding:0;font-weight:700;font-size:15px;line-height:1.35}`
  + `.rpp-c li{position:relative;padding:5px 0 5px 28px}.rpp-c li:before{content:"\\2713";position:absolute;left:4px;top:5px;color:#b8443a;font-weight:800}`
  + `.rpp-pr{margin:16px 0 0!important;font-size:15.5px}.rpp-pr s{opacity:.6}.rpp-pr b{font-weight:800}.rpp-pr .c{letter-spacing:.06em;color:#9a3229}`
  + `.rpp-go{display:block;margin:12px 0 0;padding:15px 18px;border-radius:999px;background:#ef7b6b;color:#2b2622!important;font:800 17px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;box-shadow:0 14px 26px -14px rgba(184,68,58,.9)}`
  + `.rpp-go:hover{background:#f08a7b}.rpp-go:focus-visible,.rpp-x:focus-visible,.rpp-no:focus-visible{outline:3px solid #2b2622;outline-offset:2px}`
  + `.rpp-no{display:block;width:100%;min-height:44px;margin:4px 0 0;border:0;background:transparent;color:#5c544c;font:700 14.5px/1 Nunito,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}`
  + `@media (max-width:640px){.rpp{align-items:flex-end;padding:0}.rpp-c{width:100%;max-height:88dvh;border-radius:22px 22px 0 0;padding:24px 20px calc(14px + env(safe-area-inset-bottom));transform:translateY(40px)}}`
  + `@media (max-height:680px){#rpp-p{display:none}.rpp-c ul{margin-top:8px}.rpp-c li{padding:3px 0 3px 28px}.rpp-c li:before{top:3px}.rpp-pr{margin-top:10px!important}}`
  + `@media (prefers-reduced-motion:reduce){.rpp,.rpp-c{transition:none}}`
  + `html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}`
  + `</style>`;

export const PASSPOP_CFG = { afterSeconds: 35, scroll: 0.33, quietSeconds: 20, snoozeDays: [3, 14], clickDays: 30 };

export const PASSPOP_JS = `<script id="rtt-passpop" data-cfasync="false">(function(W,D){if(W.__rpp)return;W.__rpp=1;
var CFG=${JSON.stringify(PASSPOP_CFG)},TR=${GIFTPOP_TRAINS.toString()},SK=${PASSPOP_SKIP.toString()},E=D.documentElement,P=(location.pathname.replace(/\\/+$/,"")||"/");
if(TR.test(P)||SK.test(P)||W.top!==W)return;
function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function SS(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function off(){return E.classList.contains("rtt-adfree")||E.classList.contains("rtt-kids-mode")||SS("rtt-af-v")==="1"||!!LS("rtt-adfree")}
function ev(n,p){try{if(W.gtag)W.gtag("event",n,p||{})}catch(e){}}
if(off()||SS("rpp-shown")||+(LS("rpp-until")||0)>Date.now())return;
var t0=Date.now(),lastBusy=Date.now(),root=null,last=null,done=0;
function busy(){var f=D.activeElement;if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))return true;
return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.rtb.open,.rgm,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'),function(el){if(root&&root.contains(el))return false;var q=el.getBoundingClientRect();return q.width>0&&q.height>0})}
function far(){var h=Math.max(1,E.scrollHeight-W.innerHeight);return (W.pageYOffset||E.scrollTop||0)/h>=CFG.scroll||E.scrollHeight<=W.innerHeight*1.5}
function close(how){if(!root)return;root.classList.remove("on");var r=root;setTimeout(function(){r.hidden=true},260);D.removeEventListener("keydown",key,true);
if(how!=="click"){var n=+(LS("rpp-closes")||0);LS("rpp-closes",String(n+1));LS("rpp-until",String(Date.now()+CFG.snoozeDays[Math.min(n,CFG.snoozeDays.length-1)]*864e5));ev("passpop_close",{method:how})}
try{if(last&&last.focus)last.focus()}catch(e){}}
function key(e){if(e.key==="Escape"){e.preventDefault();close("escape")}else if(e.key==="Tab"&&root){var f=root.querySelectorAll("a[href],button"),a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}
function open(){if(done||off())return;done=1;SS("rpp-shown","1");last=D.activeElement;
root=D.createElement("div");root.className="rpp";root.innerHTML=${JSON.stringify(PASSPOP_CARD)};D.body.appendChild(root);
root.addEventListener("click",function(e){var t=e.target;if(t===root)return close("outside");if(t.closest(".rpp-x"))return close("x");if(t.closest(".rpp-no"))return close("not_now");
if(t.closest(".rpp-go")){LS("rpp-until",String(Date.now()+CFG.clickDays*864e5));ev("passpop_click",{link_url:${JSON.stringify(PASSPOP_HREF)}});ev("nav_remove_ads_click",{where:"popup"})}});
D.addEventListener("keydown",key,true);
requestAnimationFrame(function(){root.classList.add("on");try{root.firstChild.focus({preventScroll:true})}catch(e){}});
ev("passpop_view",{time_on_page_s:Math.round((Date.now()-t0)/1000)})}
var iv=setInterval(function(){if(done||off()){clearInterval(iv);return}if(D.hidden)return;if(busy()){lastBusy=Date.now();return}
if(Date.now()-t0>=CFG.afterSeconds*1000&&Date.now()-lastBusy>=CFG.quietSeconds*1000&&far()){clearInterval(iv);open()}},1000);
})(window,document);</script>`;

export function passpopInject(html, path) {
  if (!PASSPOP_ON || !html || html.includes('id="rtt-passpop"')) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (PASSPOP_SKIP.test(p) || GIFTPOP_TRAINS.test(p)) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + PASSPOP_CSS + PASSPOP_JS + html.slice(h);
}
