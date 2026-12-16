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
/* v2, the same day (Matt: "make it better"). The card now looks like the pass: the ticket from the pass page across the
   top (Rally's wreath, "Lifetime Christmas Event Pass", the price on a coral stub with a "50% off" tag), a line from
   the two of us in place of the generic paragraph, and the code as a tap-to-copy chip. Pressing the button also copies
   the code, so it is on the clipboard when they reach checkout. Still one screen on a phone. */
const IMG = "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,w_120,h_120/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";
const stub = PROMO.code ? `<s>${PROMO.was}</s><b>${PROMO.now}</b><span>one time</span>` : `<b>${PROMO.was}</b><span>one time</span>`;
const cta = PROMO.code ? `Remove the ads · ${PROMO.now}` : `Remove the ads · ${PROMO.was}`;
const chip = PROMO.code ? `<button type="button" class="rpp-code" data-c="${PROMO.code}"><span>${PROMO.off} with code <b>${PROMO.code}</b></span><i>Tap to copy</i></button>` : "";

/* v3, the same day (Matt: "add to this pop up, share an event page and get the lifetime christmas event pass for free.
   (already have that part integrating)"). A second way in, under the button: share an event page, get the pass free.
   On an event page or guide the button opens the Invite a friend share sheet that is already there (.rib__go); anywhere
   else it goes to the events hub to pick one. The reward itself (how a sharer is given the pass) is built separately:
   PASSPOP_SHARE is the switch for this offer, and it must only be on while that part is live. */
// Dec 16 2026: the reward is live (worker/src/group/, docs/invite-groups.md "Reward for sharing"): after a share the
// page shows the code that makes the pass free. That part only runs on pages that carry the invite script (#rtt-grp0:
// events, guides, train rides, experiences, gift guides), so the share sheet is opened only there; on any other page
// that has the bar (the homepage) the button goes to the events hub instead, where sharing does give the code.
export const PASSPOP_SHARE = true;
export const PASSPOP_SHARE_HREF = "/christmas-events-for-kids";
const share = PASSPOP_SHARE ? `<div class="rpp-or"><span>or get it free</span></div>`
  + `<p class="rpp-sh">Share an event page and get the Lifetime Christmas Event Pass for free. Your code appears as soon as you share.</p>`
  + `<a class="rpp-share" href="${PASSPOP_SHARE_HREF}">Share an event page</a>` : "";

export const PASSPOP_CARD = `<div class="rpp-c" role="dialog" aria-modal="true" aria-labelledby="rpp-h" aria-describedby="rpp-p" tabindex="-1" lang="en">`
  + `<button type="button" class="rpp-x" aria-label="Close">×</button>`
  + `<div class="rpp-tk" aria-hidden="true">${PROMO.code ? `<i class="rpp-off">${PROMO.off}</i>` : ""}<div class="rpp-tk__m"><img src="${IMG}" width="48" height="48" alt="" loading="lazy" decoding="async"><div><span class="k">Rally Takes the Train</span><span class="n">Lifetime Christmas Event Pass</span><span class="r">Ad-free for life</span></div></div><div class="rpp-tk__s">${stub}</div></div>`
  + `<p class="rpp-e">Love this Christmas guide?</p>`
  + `<h2 id="rpp-h">Take every ad off, <em>for life.</em></h2>`
  + `<p id="rpp-p">We are Matt and Kelsey, two parents who build this guide for families like ours. The pass is how we keep it free for everyone.</p>`
  + `<ul>${PASSPOP_PERKS.map((t) => `<li>${t}</li>`).join("")}</ul>`
  + chip
  + `<a class="rpp-go" href="${PASSPOP_HREF}" data-google-vignette="false">${cta} <span aria-hidden="true">→</span></a>`
  + `<p class="rpp-s">One payment. No subscription. Nothing renews.</p>`
  + share
  + `<button type="button" class="rpp-no">Not now</button>`
  + `</div>`;

export const PASSPOP_CSS = `<style id="rtt-passpop-css">`
  + `.rpp{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(27,22,18,.6);opacity:0;transition:opacity .25s}`
  + `.rpp.on{opacity:1}.rpp[hidden]{display:none!important}`
  + `.rpp-c{position:relative;width:min(100%,440px);max-height:calc(100dvh - 40px);overflow:auto;box-sizing:border-box;padding:22px 24px 14px;border-radius:24px;background:#fbf5ea;color:#2b2622;box-shadow:0 40px 80px -30px rgba(0,0,0,.65);font:500 15.5px/1.5 Nunito,system-ui,sans-serif;text-align:left;transform:translateY(14px) scale(.98);transition:transform .28s cubic-bezier(.2,.7,.2,1);outline:0}`
  + `.rpp.on .rpp-c{transform:none}`
  + `.rpp-x{position:absolute;z-index:2;top:2px;right:2px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#2b2622;font:400 26px/1 system-ui,sans-serif;cursor:pointer}`
  // the ticket
  + `.rpp-tk{position:relative;display:flex;margin:6px 26px 16px 0;border-radius:14px;background:#fffdf8;box-shadow:0 18px 30px -18px rgba(43,38,34,.6),0 0 0 1px rgba(43,38,34,.08);transform:rotate(-1.5deg)}`
  + `.rpp-tk__m{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:11px 12px}.rpp-tk__m img{flex:0 0 48px;width:48px;height:48px;border-radius:50%}`
  + `.rpp-tk .k{display:block;font:800 9.5px/1.3 Nunito,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b6259}`
  + `.rpp-tk .n{display:block;margin:1px 0;font:600 16.5px/1.12 Fraunces,Georgia,serif;letter-spacing:-.01em}`
  + `.rpp-tk .r{display:block;font:italic 400 13px/1.3 Fraunces,Georgia,serif;color:#9a3229}`
  + `.rpp-tk__s{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 14px;border-radius:0 14px 14px 0;background:#ef7b6b;border-left:2px dashed rgba(43,38,34,.4)}`
  + `.rpp-tk__s s{font:600 12.5px/1 Fraunces,Georgia,serif;opacity:.7}.rpp-tk__s b{font:600 28px/1.05 Fraunces,Georgia,serif}.rpp-tk__s span{font:800 9.5px/1.3 Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase}`
  + `.rpp-off{position:absolute;top:-9px;right:-10px;padding:5px 9px;border-radius:999px;background:#2b2622;color:#fff;font:800 11.5px/1 Nunito,sans-serif;font-style:normal;letter-spacing:.03em;transform:rotate(6deg)}`
  // the words
  + `.rpp-e{margin:0 0 4px;font:italic 500 16.5px/1.3 Fraunces,Georgia,serif;color:#9a3229}`
  + `.rpp-c h2{margin:0 0 8px;font:600 clamp(26px,7vw,33px)/1.08 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#2b2622}.rpp-c h2 em{font-style:italic}`
  + `.rpp-c p{margin:0}.rpp-c ul{list-style:none;margin:12px 0 0;padding:0;font-weight:700;font-size:14.5px;line-height:1.35}`
  + `.rpp-c li{position:relative;padding:4px 0 4px 28px}.rpp-c li:before{content:"\\2713";position:absolute;left:0;top:5px;width:19px;height:19px;border-radius:50%;background:#b8443a;color:#fff;font:800 12px/19px system-ui,sans-serif;text-align:center}`
  // the code, the button
  + `.rpp-code{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin:14px 0 0;padding:9px 12px;border:2px dashed #b8443a;border-radius:12px;background:#fffdf8;color:#2b2622;font:700 14.5px/1.3 Nunito,system-ui,sans-serif;cursor:pointer}`
  + `.rpp-code b{margin-left:2px;letter-spacing:.08em;color:#9a3229;font-weight:800}.rpp-code i{font-style:normal;font-weight:800;text-decoration:underline;text-underline-offset:3px}`
  + `.rpp-go{display:block;margin:10px 0 0;padding:15px 18px;border-radius:999px;background:#ef7b6b;color:#2b2622!important;font:800 17px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;box-shadow:0 14px 26px -14px rgba(184,68,58,.9);transition:transform .15s,background .15s}`
  + `.rpp-go:hover{background:#f08a7b;transform:translateY(-1px)}.rpp-go:active{transform:translateY(1px)}`
  + `.rpp-go:focus-visible,.rpp-x:focus-visible,.rpp-no:focus-visible,.rpp-code:focus-visible{outline:3px solid #2b2622;outline-offset:2px}`
  + `.rpp-s{margin:9px 0 0!important;font-size:13px;font-weight:700;color:#5c544c;text-align:center}`
  + `.rpp-or{display:flex;align-items:center;gap:10px;margin:12px 0 6px;font:800 11px/1 Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6b6259}.rpp-or:before,.rpp-or:after{content:"";flex:1;height:1px;background:rgba(43,38,34,.2)}`
  + `.rpp-sh{font-size:14.5px;font-weight:700;line-height:1.4;text-align:center}`
  + `.rpp-share{display:block;margin:8px 0 0;padding:11px 16px;border:2px solid #2b2622;border-radius:999px;background:transparent;color:#2b2622!important;font:800 15.5px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important}.rpp-share:hover{background:rgba(43,38,34,.06)}.rpp-share:focus-visible{outline:3px solid #2b2622;outline-offset:2px}`
  + `.rpp-no{display:block;width:100%;min-height:44px;border:0;background:transparent;color:#5c544c;font:700 14px/1 Nunito,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}`
  + `@media (max-width:640px){.rpp{align-items:flex-end;padding:0}.rpp-c{width:100%;max-height:92dvh;border-radius:24px 24px 0 0;padding:20px 18px calc(8px + env(safe-area-inset-bottom));transform:translateY(40px)}}`
  + `@media (max-height:820px){.rpp-s{display:none}}@media (max-height:740px){#rpp-p{display:none}.rpp-c li{padding:3px 0 3px 28px}.rpp-c li:before{top:3px}.rpp-tk{margin-bottom:12px}}`
  + `@media (max-height:620px){.rpp-s{display:none}.rpp-tk .r{display:none}.rpp-c ul{margin-top:8px}.rpp-code{margin-top:10px}}`
  + `@media (prefers-reduced-motion:reduce){.rpp,.rpp-c,.rpp-go{transition:none}}`
  + `html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}`
  + `</style>`;

export const PASSPOP_CFG = { afterSeconds: 35, scroll: 0.33, quietSeconds: 20, snoozeDays: [3, 14], clickDays: 30 };

export const PASSPOP_JS = `<script id="rtt-passpop" data-cfasync="false">(function(W,D){if(W.__rpp)return;W.__rpp=1;
var CFG=${JSON.stringify(PASSPOP_CFG)},TR=${GIFTPOP_TRAINS.toString()},SK=${PASSPOP_SKIP.toString()},E=D.documentElement,P=(location.pathname.replace(/\\/+$/,"")||"/");
if(TR.test(P)||SK.test(P)||W.top!==W)return;
function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function SS(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function off(){return E.classList.contains("rtt-adfree")||E.classList.contains("rtt-kids-mode")||SS("rtt-af-v")==="1"||!!LS("rtt-adfree")}
function copy(v){try{if(v&&navigator.clipboard)navigator.clipboard.writeText(v)}catch(e){}}
function ev(n,p){try{if(W.gtag)W.gtag("event",n,p||{})}catch(e){}}
if(off()||SS("rpp-shown")||+(LS("rpp-until")||0)>Date.now())return;
var t0=Date.now(),lastBusy=Date.now(),root=null,last=null,done=0;
function busy(){var f=D.activeElement;if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))return true;
return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.rtb.open,.rgm,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'),function(el){if(root&&root.contains(el))return false;if(el.classList.contains("rtb")){var c=el.querySelector(".rtn");return (c?c.getBoundingClientRect().height:0)>140}var q=el.getBoundingClientRect(),st=getComputedStyle(el);return q.width>40&&q.height>40&&st.display!=="none"&&st.visibility!=="hidden"&&(st.opacity===""||+st.opacity>0.1)})}
function far(){var h=Math.max(1,E.scrollHeight-W.innerHeight);return (W.pageYOffset||E.scrollTop||0)/h>=CFG.scroll||E.scrollHeight<=W.innerHeight*1.5}
function close(how){if(!root)return;root.classList.remove("on");var r=root;setTimeout(function(){r.hidden=true},260);D.removeEventListener("keydown",key,true);
if(how!=="click"){var n=+(LS("rpp-closes")||0);LS("rpp-closes",String(n+1));LS("rpp-until",String(Date.now()+CFG.snoozeDays[Math.min(n,CFG.snoozeDays.length-1)]*864e5));ev("passpop_close",{method:how})}
try{if(last&&last.focus)last.focus()}catch(e){}}
function key(e){if(e.key==="Escape"){e.preventDefault();close("escape")}else if(e.key==="Tab"&&root){var f=root.querySelectorAll("a[href],button"),a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}
function open(){if(done||off())return;done=1;SS("rpp-shown","1");last=D.activeElement;
root=D.createElement("div");root.className="rpp";root.innerHTML=${JSON.stringify(PASSPOP_CARD)};D.body.appendChild(root);
root.addEventListener("click",function(e){var t=e.target;if(t===root)return close("outside");if(t.closest(".rpp-x"))return close("x");if(t.closest(".rpp-no"))return close("not_now");
if(t.closest(".rpp-share")){LS("rpp-until",String(Date.now()+CFG.snoozeDays[0]*864e5));var go=D.getElementById("rtt-grp0")?D.querySelector(".rib__go"):null;ev("passpop_share",{where:go?"sheet":"hub"});if(go){e.preventDefault();close("click");setTimeout(function(){go.click()},280)}return}
var cp=t.closest(".rpp-code");if(cp){copy(cp.getAttribute("data-c"));cp.lastChild.textContent="Copied";ev("passpop_copy");return}
if(t.closest(".rpp-go")){var cd=root.querySelector(".rpp-code");if(cd)copy(cd.getAttribute("data-c"));LS("rpp-until",String(Date.now()+CFG.clickDays*864e5));ev("passpop_click",{link_url:${JSON.stringify(PASSPOP_HREF)}});ev("nav_remove_ads_click",{where:"popup"})}});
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
