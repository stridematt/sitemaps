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
/* v4, Dec 16 2026 (Matt: "improve analytics and pop up. make people want to click it. make it more mobile friendly and ada
   compliant. seems like a lot"). Versions 2 and 3 had grown to a ticket, a paragraph, four benefits, a code chip, small
   print, a divider, a second paragraph and three buttons. Now one offer, read in a glance:
     the ticket (the price), one headline, three short benefits, one button, one line about the code,
     one quiet link for the free way in (share an event page), and Not now.
   - Phones: a bottom sheet about half the screen tall, with a grab handle; pull it down to put it away; buttons 48px
     tall; the page behind does not scroll; the sheet clears the home bar.
   - Accessibility (WCAG 2.2 AA): a named dialog, the page behind inert and hidden from screen readers, focus held inside
     and returned on close, Escape closes, every target at least 44px, AA contrast, the old and new price said in words
     for screen readers (the ticket is decoration), no motion for people who ask for less. Checked with axe-core.
   - The button copies the code, so it is on the clipboard at checkout; the line under it says so.
   - Analytics: every event carries popup_variant, page_type, device and promo, so reports can be cut the same way.
     passpop_view (time_on_page_s, scroll_pct), passpop_click (time_open_s), passpop_share (where, time_open_s),
     passpop_close (method, time_open_s). GA4's own promotion events are sent too (view_promotion on open,
     select_promotion on the button), so the card shows up in GA4's Promotions report with no setup, and each event is
     pushed to the dataLayer as rpp_<name>. docs/pass-popup.md has the funnel to build. */
export const PASSPOP_VARIANT = "v4";
export const PASSPOP_PERKS = [
  "No ads on any page, for life",
  "A signed copy of the book for $10",
  "One payment covers your whole family",
];
const IMG = "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,w_120,h_120/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";
const stub = PROMO.code ? `<s>${PROMO.was}</s><b>${PROMO.now}</b><span>one time</span>` : `<b>${PROMO.was}</b><span>one time</span>`;
const cta = PROMO.code ? `Remove the ads \u00b7 ${PROMO.now}` : `Remove the ads \u00b7 ${PROMO.was}`;
const note = PROMO.code
  ? `<span class="rpp-sr">Regular price ${PROMO.was}, now ${PROMO.now}. </span>${PROMO.off} with code <b>${PROMO.code}</b>. We copy it for you. No subscription.`
  : `One payment. No subscription.`;

// The free way in. The reward runs only on pages that carry the invite script (#rtt-grp0: events, guides, train rides,
// experiences, gift guides), so the share sheet is opened only there; anywhere else the link goes to the events hub.
export const PASSPOP_SHARE = true;
export const PASSPOP_SHARE_HREF = "/christmas-events-for-kids";
const share = PASSPOP_SHARE ? `<a class="rpp-free" href="${PASSPOP_SHARE_HREF}">Or share an event page and get it free</a>` : "";

export const PASSPOP_CARD = `<div class="rpp-c" role="dialog" aria-modal="true" aria-labelledby="rpp-h" aria-describedby="rpp-n" tabindex="-1" lang="en">`
  + `<span class="rpp-grab" aria-hidden="true"></span>`
  + `<button type="button" class="rpp-x" aria-label="Close">\u00d7</button>`
  + `<div class="rpp-tk" aria-hidden="true">${PROMO.code ? `<i class="rpp-off">${PROMO.off}</i>` : ""}<div class="rpp-tk__m"><img src="${IMG}" width="44" height="44" alt="" loading="lazy" decoding="async"><div><span class="n">Lifetime Christmas Event Pass</span><span class="r">Ad-free for life</span></div></div><div class="rpp-tk__s">${stub}</div></div>`
  + `<h2 id="rpp-h">Love this guide? <em>Lose the ads for life.</em></h2>`
  + `<ul>${PASSPOP_PERKS.map((t) => `<li>${t}</li>`).join("")}</ul>`
  + `<a class="rpp-go" href="${PASSPOP_HREF}" data-google-vignette="false">${cta} <span aria-hidden="true">\u2192</span></a>`
  + `<p class="rpp-n" id="rpp-n">${note}</p>`
  + share
  + `<button type="button" class="rpp-no">Not now</button>`
  + `</div>`;

export const PASSPOP_CSS = `<style id="rtt-passpop-css">`
  + `.rpp{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(27,22,18,.6);opacity:0;transition:opacity .25s}`
  + `.rpp.on{opacity:1}.rpp[hidden]{display:none!important}html.rpp-lock,html.rpp-lock body{overflow:hidden!important}`
  + `.rpp-c{position:relative;width:min(100%,400px);max-height:calc(100dvh - 40px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:22px 22px 10px;border-radius:24px;background:#fbf5ea;color:#2b2622;box-shadow:0 40px 80px -30px rgba(0,0,0,.65);font:600 16px/1.45 Nunito,system-ui,sans-serif;text-align:left;transform:translateY(14px) scale(.98);transition:transform .28s cubic-bezier(.2,.7,.2,1);outline:0}`
  + `.rpp.on .rpp-c{transform:none}`
  + `.rpp-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}`
  + `.rpp-grab{display:none}`
  + `.rpp-x{position:absolute;z-index:2;top:2px;right:2px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:#2b2622;font:400 26px/1 system-ui,sans-serif;cursor:pointer}`
  // the ticket: the price, as a picture
  + `.rpp-tk{position:relative;display:flex;margin:4px 28px 14px 0;border-radius:14px;background:#fffdf8;box-shadow:0 16px 28px -18px rgba(43,38,34,.6),0 0 0 1px rgba(43,38,34,.08);transform:rotate(-1.5deg)}`
  + `.rpp-tk__m{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:9px 11px}.rpp-tk__m img{flex:0 0 44px;width:44px;height:44px;border-radius:50%}`
  + `.rpp-tk .n{display:block;font:600 15.5px/1.14 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#2b2622}.rpp-tk .r{display:block;margin-top:2px;font:italic 400 13px/1.3 Fraunces,Georgia,serif;color:#8c2a22}`
  + `.rpp-tk__s{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 14px;border-radius:0 14px 14px 0;background:#ef7b6b;color:#2b2622;border-left:2px dashed rgba(43,38,34,.45)}`
  + `.rpp-tk__s s{font:600 13px/1 Fraunces,Georgia,serif;color:#2b2622;opacity:1}.rpp-tk__s b{font:600 27px/1.05 Fraunces,Georgia,serif}.rpp-tk__s span{font:800 9.5px/1.3 Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase}`
  + `.rpp-off{position:absolute;top:-9px;right:-10px;padding:5px 9px;border-radius:999px;background:#2b2622;color:#fff;font:800 11.5px/1 Nunito,sans-serif;font-style:normal;letter-spacing:.03em;transform:rotate(6deg)}`
  // the words
  + `.rpp-c h2{margin:0 0 10px;font:600 clamp(25px,6.6vw,30px)/1.1 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#2b2622}.rpp-c h2 em{display:block;font-style:italic;color:#8c2a22}`
  + `.rpp-c p{margin:0}.rpp-c ul{list-style:none;margin:0 0 14px;padding:0;font-weight:700;font-size:15.5px;line-height:1.35}`
  + `.rpp-c li{position:relative;padding:4px 0 4px 28px}.rpp-c li:before{content:"\\2713";position:absolute;left:0;top:5px;width:19px;height:19px;border-radius:50%;background:#a8382f;color:#fff;font:800 12px/19px system-ui,sans-serif;text-align:center}`
  // the button, the code line, the free way in
  + `.rpp-go{display:flex;align-items:center;justify-content:center;gap:6px;min-height:52px;box-sizing:border-box;padding:12px 18px;border-radius:999px;background:#ef7b6b;color:#2b2622!important;font:800 17.5px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;box-shadow:0 14px 26px -14px rgba(184,68,58,.9);transition:transform .15s,background .15s;touch-action:manipulation}`
  + `.rpp-go:hover{background:#f39284;transform:translateY(-1px)}.rpp-go:active{transform:translateY(1px)}`
  + `.rpp-go:focus-visible,.rpp-x:focus-visible,.rpp-no:focus-visible,.rpp-free:focus-visible{outline:3px solid #2b2622;outline-offset:2px}`
  + `.rpp-n{margin:9px 0 0!important;font-size:13.5px;font-weight:700;line-height:1.4;color:#4f4740;text-align:center}.rpp-n b{letter-spacing:.06em;color:#8c2a22;font-weight:800}`
  + `.rpp-free{display:flex;align-items:center;justify-content:center;min-height:44px;margin:6px 0 0;padding:0;border:0;background:none;box-shadow:none;border-radius:8px;color:#2b2622!important;font:800 15px/1.25 Nunito,system-ui,sans-serif;text-align:center;text-decoration:underline!important;text-underline-offset:3px;touch-action:manipulation}`
  + `.rpp-no{display:block;width:100%;min-height:44px;border:0;background:transparent;color:#4f4740;font:700 14.5px/1 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}`
  // phones: a bottom sheet
  + `@media (max-width:640px){.rpp{align-items:flex-end;padding:0}.rpp-c{width:100%;max-height:90dvh;border-radius:24px 24px 0 0;padding:22px 18px calc(4px + env(safe-area-inset-bottom));transform:translateY(60px)}`
  + `.rpp-grab{display:block;position:absolute;top:8px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:999px;background:rgba(43,38,34,.25)}.rpp-x{top:6px}.rpp-tk{margin-top:8px}}`
  + `@media (max-width:359px){.rpp-c{padding-left:14px;padding-right:14px}.rpp-tk .n{font-size:14px}.rpp-tk .r{display:none}.rpp-tk__m{gap:8px;padding:8px 9px}.rpp-tk__m img{flex-basis:36px;width:36px;height:36px}.rpp-tk__s{padding:6px 10px}.rpp-tk__s b{font-size:23px}.rpp-c ul,.rpp-free{font-size:14.5px}.rpp-go{font-size:16.5px}}`
  // short screens (small phones, phones on their side, 200% zoom): the ticket goes first, then the list; the button says the price
  + `@media (max-height:620px){.rpp-tk{display:none}.rpp-c{padding-top:26px}.rpp-c h2{padding-right:34px}.rpp-c ul{margin-bottom:10px}.rpp-c li{padding:2px 0 2px 28px}.rpp-c li:before{top:3px}}`
  + `@media (max-height:430px){.rpp-c ul{display:none}.rpp-c h2{margin-bottom:12px}.rpp-free{margin-top:2px}}`
  + `@media (prefers-reduced-motion:reduce){.rpp,.rpp-c,.rpp-go{transition:none!important}.rpp-c{transform:none!important}}`
  + `@media (forced-colors:active){.rpp-c{border:2px solid CanvasText}.rpp-go{border:2px solid ButtonText}}`
  + `html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}`
  + `</style>`;

// Dec 16 2026 (Matt: "show it after 15 seconds"): was 35 seconds and a third of the way down the page, which most
// visitors never reached (about 34 seconds of engaged time on average). No scroll needed now. The quiet time after
// another pop-up closes is 8 seconds (was 20; it also counts from page load, so it has to be under afterSeconds).
export const PASSPOP_CFG = { afterSeconds: 15, scroll: 0, quietSeconds: 8, snoozeDays: [3, 14], clickDays: 30 };

export const PASSPOP_JS = `<script id="rtt-passpop" data-cfasync="false">(function(W,D){if(W.__rpp)return;W.__rpp=1;
var CFG=${JSON.stringify(PASSPOP_CFG)},TR=${GIFTPOP_TRAINS.toString()},SK=${PASSPOP_SKIP.toString()},E=D.documentElement,P=(location.pathname.replace(/\\/+$/,"")||"/");
if(TR.test(P)||SK.test(P)||W.top!==W)return;
function LS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function SS(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function off(){return E.classList.contains("rtt-adfree")||E.classList.contains("rtt-kids-mode")||SS("rtt-af-v")==="1"||!!LS("rtt-adfree")}
function copy(v){try{if(v&&navigator.clipboard)navigator.clipboard.writeText(v)}catch(e){}}
function kind(){return P==="/"?"home":/\\/this-weekend$/.test(P)?"weekend":/-events\\/(?:[a-z0-9-]+\\/)?best-christmas-activities$/.test(P)?"guide":/^\\/christmas-events-for-kids/.test(P)?"hub":/^\\/christmas-events\\//.test(P)?"event":/^\\/christmas-eve-services|^\\/churches\\//.test(P)?"services":/^\\/christmas-live/.test(P)?"live":/^\\/(train-museums|museums)/.test(P)?"museum":/^\\/christmas-eve-tracker/.test(P)?"tracker":/^\\/blog/.test(P)?"blog":"other"}
var BASE={popup_variant:${JSON.stringify(PASSPOP_VARIANT)},page_type:kind(),device:W.matchMedia&&W.matchMedia("(max-width:640px)").matches?"phone":"computer",promo:${JSON.stringify(PROMO.code || "none")}};
function ev(n,p){var o={},k;for(k in BASE)o[k]=BASE[k];for(k in (p||{}))o[k]=p[k];try{if(W.gtag)W.gtag("event",n,o)}catch(e){}try{var dl={event:"rpp_"+n};for(k in o)dl[k]=o[k];(W.dataLayer=W.dataLayer||[]).push(dl)}catch(e){}}
function promo(n){try{if(W.gtag)W.gtag("event",n,{promotion_id:"pass_popup",promotion_name:"Lifetime Christmas Event Pass pop-up",creative_name:BASE.popup_variant,creative_slot:BASE.page_type})}catch(e){}}
if(off()||SS("rpp-shown")||+(LS("rpp-until")||0)>Date.now())return;
var t0=Date.now(),lastBusy=Date.now(),root=null,last=null,done=0,tOpen=0,hid=[];
function secs(){return Math.round((Date.now()-tOpen)/1000)}
function busy(){var f=D.activeElement;if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))return true;
return [].some.call(D.querySelectorAll('#ke-gate,#rtt-af-ask,#rxp.on,.rtb.open,.rgm,.sqs-modal-lightbox-open,.sqs-popup-overlay.visible,.sqs-cart-dropzone.is-open,[aria-modal="true"]'),function(el){if(root&&root.contains(el))return false;if(el.classList.contains("rtb")){var c=el.querySelector(".rtn");return (c?c.getBoundingClientRect().height:0)>140}var q=el.getBoundingClientRect(),st=getComputedStyle(el);return q.width>40&&q.height>40&&st.display!=="none"&&st.visibility!=="hidden"&&(st.opacity===""||+st.opacity>0.1)})}
function pct(){var h=Math.max(1,E.scrollHeight-W.innerHeight);return Math.max(0,Math.min(1,(W.pageYOffset||E.scrollTop||0)/h))}
function far(){return pct()>=CFG.scroll||E.scrollHeight<=W.innerHeight*1.5}
function behind(on){if(on){[].forEach.call(D.body.children,function(el){if(el===root||el.tagName==="SCRIPT"||el.tagName==="STYLE"||el.hasAttribute("inert"))return;el.setAttribute("inert","");hid.push(el)});E.classList.add("rpp-lock")}else{hid.forEach(function(el){el.removeAttribute("inert")});hid=[];E.classList.remove("rpp-lock")}}
function close(how){if(!root||root.hidden)return;root.classList.remove("on");var r=root;setTimeout(function(){r.hidden=true},260);D.removeEventListener("keydown",key,true);behind(false);
if(how!=="click"){var n=+(LS("rpp-closes")||0);LS("rpp-closes",String(n+1));LS("rpp-until",String(Date.now()+CFG.snoozeDays[Math.min(n,CFG.snoozeDays.length-1)]*864e5));ev("passpop_close",{method:how,time_open_s:secs()})}
try{if(last&&last.focus&&D.contains(last))last.focus({preventScroll:true})}catch(e){}}
function key(e){if(e.key==="Escape"){e.preventDefault();close("escape")}else if(e.key==="Tab"&&root){var f=root.querySelectorAll("a[href],button"),a=f[0],z=f[f.length-1],c=root.firstChild;if(e.shiftKey&&(D.activeElement===a||D.activeElement===c)){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}
function drag(c){var y0=null,dy=0;c.addEventListener("touchstart",function(e){y0=c.scrollTop<=0&&e.touches.length===1?e.touches[0].clientY:null;dy=0},{passive:true});
c.addEventListener("touchmove",function(e){if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0)c.style.transform="translateY("+dy+"px)"},{passive:true});
c.addEventListener("touchend",function(){if(y0===null)return;c.style.transform="";if(dy>90)close("swipe");y0=null},{passive:true})}
function open(){if(done||off())return;done=1;SS("rpp-shown","1");last=D.activeElement;tOpen=Date.now();
root=D.createElement("div");root.className="rpp";root.innerHTML=${JSON.stringify(PASSPOP_CARD)};D.body.appendChild(root);behind(true);
if(BASE.device==="phone"&&!(W.matchMedia&&W.matchMedia("(prefers-reduced-motion:reduce)").matches))drag(root.firstChild);
root.addEventListener("click",function(e){var t=e.target;if(t===root)return close("outside");if(t.closest(".rpp-x"))return close("x");if(t.closest(".rpp-no"))return close("not_now");
if(t.closest(".rpp-free")){LS("rpp-until",String(Date.now()+CFG.snoozeDays[0]*864e5));var go=D.getElementById("rtt-grp0")?D.querySelector(".rib__go"):null;ev("passpop_share",{where:go?"sheet":"hub",time_open_s:secs()});if(go){e.preventDefault();close("click");setTimeout(function(){go.click()},280)}return}
if(t.closest(".rpp-go")){copy(${JSON.stringify(PROMO.code || "")});LS("rpp-until",String(Date.now()+CFG.clickDays*864e5));ev("passpop_click",{link_url:${JSON.stringify(PASSPOP_HREF)},time_open_s:secs()});promo("select_promotion");ev("nav_remove_ads_click",{where:"popup"})}});
D.addEventListener("keydown",key,true);
requestAnimationFrame(function(){root.classList.add("on");try{root.firstChild.focus({preventScroll:true})}catch(e){}});
ev("passpop_view",{time_on_page_s:Math.round((Date.now()-t0)/1000),scroll_pct:Math.round(pct()*100)});promo("view_promotion")}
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
