/* Header and navigation (Dec 6 2026, Matt: "improve the organization of the header navigation and move login to
   footer and cart to footer. make the platform very easy to navigate on mobile and desktop. draw more attention to
   search and make it the most central part of navigation").

   Squarespace draws the header. This layer, added to every page by siteDiet (hnInject), reorganises it with CSS and a
   few DOM moves, so nothing in Squarespace has to change:
   - desktop: row 1 is the logo, a wide search bar in the centre and the Christmas Live button; row 2 is a slim nav with
     the four main sections and a More menu (Train Museums, Free Lesson Plans, Our Story, Blog). Row 2 tucks away while
     scrolling down and comes back when scrolling up;
   - phone (Dec 6 v2, Matt: "a little bulky before scroll ... we don't see the logo"): at the top, the logo and the menu
     button over a full-width white search pill; the trains bar is one line ("Find a ride"). While scrolling down it
     becomes one 62px bar: the logo, a "Search" pill and the menu, with a soft shadow. The logo never disappears. The
     logo image carries empty space above and below the lettering, so it is cropped with object-fit to keep rows tight.
     When the header changes size it nudges a scroll event, so the guide's "Next stop" bar re-measures where it ends;
   - the phone menu lists the four main sections first, then the rest under "More" (menu.js still pins Christmas
     Live to the bottom);
   - Login and the cart leave the header and both menus. They join the footer's small links row (Returns, Privacy,
     Terms), the cart with its count when it has something in it; pages without that row get a slim row of their own.
   The search layout applies when the header search is on the page (html.rtt-ss-on, set by the search loader in
   sitesearch.js). Pages without it (other languages; the events hub until Dec 9) keep the nav in row 1, with the same More menu,
   footer row and hidden Login and cart.
   Dec 9 2026 (Matt: "add Remove Ads to the main center header in nav and link to /ad-free"): a "Remove Ads" link to
   the ad-free pass page, added here (not in Squarespace's navigation): on a computer it is the last item of the centre
   row, before More, from 1200px wide (the row is 1,032px with it); on narrower computers, and on pages without the search layout, it is the first
   item in the More menu, where there is room (one link, moved between the two as the window changes, so the More
   menu's keyboard order never meets a hidden link). In the phone menu it follows the four main sections. Pass holders
   (html.rtt-adfree) never see it. Clicks: nav_remove_ads_click (where: row, more, menu).
   Squarespace sizes the page's top padding from the header's height when the page loads, and the styles here are in
   place before that, so content never sits under the taller header. */

/* Dec 9 2026 (Matt: "make the christmas live button and get notification buttons bigger ... more prominent so users can see them").
   The Christmas Live pill is drawn by the Squarespace header code (rtl-hb-css: 33px tall, 13px letters). Here it is 46px with 16px letters,
   close to the 50px search box beside it. The bell button reads its height and letter size from this pill (src/bell/bell.js).
   The two together are about 400px wide ("Get notifications" 204px, a 12px gap, the pill 180px), so on a laptop the search
   box gives way (the clamp in the header grid: 640px from about 1,590px of window, 504px at 1,440, 400px at its narrowest)
   and the bell keeps its words from about 1,330px of window up. Narrower than that it is the round bell. */

const PRIMARY = ["/christmas-train-rides", "/christmas-events-for-kids", "/christmas-eve-tracker", "/best-christmas-gifts-for-kids"];

export const HN_HTML = `<style id="rtt-hn-css">
html.rtt-hn #header .user-accounts-link,html.rtt-hn #header .header-actions-action--cart,html.rtt-hn #header .header-actions .showOnMobile,html.rtt-hn #header .header-actions .showOnDesktop,html.rtt-hn .header-menu .user-accounts-link,html.rtt-hn .header-menu .header-menu-cart{display:none!important}
@media (min-width:800px){
html.rtt-hn #header .header-nav-list{display:flex!important;flex-wrap:nowrap;align-items:center}
.rtt-hn-more{position:relative;display:inline-flex;align-items:center}
.rtt-hn-more>button{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 6px;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.rtt-hn-more>button:after{content:"";width:7px;height:7px;margin-top:-4px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .15s}
.rtt-hn-more>button[aria-expanded="true"]:after{transform:rotate(225deg);margin-top:3px}
.rtt-hn-more>button:focus-visible{outline:3px solid #1f3762;outline-offset:2px;border-radius:8px}
.rtt-hn-pop{position:absolute;top:calc(100% + 6px);right:-8px;z-index:1000;min-width:220px;padding:6px;border:1px solid rgba(20,33,61,.1);border-radius:14px;background:#fff;box-shadow:0 14px 40px rgba(20,33,61,.16)}
.rtt-hn-pop[hidden]{display:none}
html.rtt-hn-popopen #rpl .rpl-bar,html.rtt-hn-popopen .rpl-toast{visibility:hidden!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item{display:block!important;margin:0!important;padding:0!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item>a{display:flex!important;align-items:center;min-height:42px;padding:0 12px!important;border-radius:9px;white-space:nowrap;text-decoration:none!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item>a:hover,html.rtt-hn #header .rtt-hn-pop .header-nav-item>a:focus-visible{background:#f3f5f9}
html.rtt-ss-on.rtt-hn #header .header-display-desktop{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(320px,clamp(400px,94vw - 850px,640px)) minmax(0,1fr);grid-template-areas:"logo search live" "nav nav nav";align-items:center;column-gap:28px;row-gap:0;width:100%}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-title-nav-wrapper,html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-actions{display:contents!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-title{grid-area:logo;justify-self:start;margin:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-hn-live{grid-area:live;justify-self:end;display:flex;align-items:center}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item{margin:0!important;padding:0!important}
/* Christmas Live pill, bigger (Dec 9 2026; the bell button follows it) */
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]{box-sizing:border-box!important;height:46px!important;padding:0 22px 0 18px!important;border-width:2px!important;box-shadow:0 6px 18px rgba(11,21,48,.34),0 0 0 4px rgba(242,193,78,.22)}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::before{width:12px;height:12px;margin-right:10px}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::after{font:800 16px/1 Nunito,system-ui,-apple-system,sans-serif!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav{grid-area:nav;justify-self:stretch;display:flex!important;justify-content:center;width:auto!important;max-height:52px;margin:6px -100vw 0!important;padding:0 100vw!important;border-top:1px solid rgba(20,33,61,.08);transition:max-height .22s ease,opacity .18s ease,margin .22s ease}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-wrapper{display:flex!important;justify-content:center;width:auto!important;overflow:visible!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list{justify-content:center;gap:4px 30px;min-height:46px;margin:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list>.header-nav-item{margin:0!important;padding:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d{grid-area:search;justify-self:stretch;width:100%;height:50px;min-height:50px;margin:0;padding:0 8px 0 18px;gap:12px;border:1.5px solid rgba(20,33,61,.2);background:#f7f8fb;font-size:16px;box-shadow:0 1px 2px rgba(20,33,61,.04)}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d:hover{background:#fff;border-color:rgba(20,33,61,.45);box-shadow:0 4px 18px rgba(20,33,61,.1)}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d svg{width:20px;height:20px;color:#b8443a}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d .rtt-ss-btn__t{display:block;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:left;padding:0;color:#55607a;font-weight:500}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d kbd{display:inline-block}
html.rtt-ss-on.rtt-hn.rtt-hn-min #header .header-display-desktop .header-nav{max-height:0;opacity:0;margin-top:0!important;overflow:hidden;border-top-color:transparent;pointer-events:none}
}
@media (min-width:800px) and (max-width:1099px){
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]{height:42px!important;padding:0 18px 0 15px!important}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::before{width:10px;height:10px;margin-right:8px}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::after{font-size:14.5px!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop{grid-template-columns:auto minmax(0,1fr) auto;column-gap:18px}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list{gap:4px 20px}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d kbd{display:none}
}
@media (max-width:799px){
html.rtt-ss-on.rtt-hn #header .header-display-mobile{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"logo . burger" "search search search";align-items:center;column-gap:10px;row-gap:6px;width:100%;padding:4px 0 10px;box-sizing:border-box}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-nav-wrapper{grid-area:logo;display:flex!important;align-items:center;min-width:0;width:auto!important;margin:0!important;padding:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title,html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo,html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo a{display:flex!important;align-items:center;margin:0!important;padding:0!important;max-width:none!important;width:auto!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo img{width:172px!important;height:46px!important;max-width:none!important;max-height:none!important;object-fit:cover;object-position:50% 50%}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-actions{display:none!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-burger{grid-area:burger;justify-self:end;display:flex!important;align-items:center;justify-content:center;width:44px;height:44px;margin:0 -6px 0 0!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m{grid-area:search;display:flex;align-items:center;justify-content:flex-start;width:100%;height:48px;min-height:48px;margin:0;padding:0 18px;gap:11px;border:1px solid #d9dee8;border-radius:999px;background:#fff;color:#14213d;font-size:16px;box-shadow:0 1px 2px rgba(16,24,40,.05),0 6px 16px rgba(16,24,40,.07);-webkit-tap-highlight-color:transparent;transition:box-shadow .15s ease,transform .1s ease}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m:active{transform:scale(.985);box-shadow:0 1px 2px rgba(16,24,40,.06)}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m svg{width:20px;height:20px;flex:none;color:#b8443a}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__t{display:block;flex:1;min-width:0;padding:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left;color:#5b6478;font-weight:500;letter-spacing:0}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__s{display:none}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header .header-display-mobile{grid-template-areas:"logo search burger";padding:9px 0;row-gap:0}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header .header-display-mobile .header-title-logo img{width:110px!important;height:32px!important}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header .header-display-mobile .rtt-ss-btn--m{height:42px;min-height:42px;padding:0 14px;gap:8px;background:#f4f6fa;border-color:transparent;box-shadow:none}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__t{display:none}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__s{display:block;color:#5b6478;font-weight:600}
html.rtt-ss-on.rtt-hn.rtt-hn-min:not(.rtt-hn-open) #header{box-shadow:0 1px 0 rgba(20,33,61,.07),0 8px 20px rgba(20,33,61,.07)}
html.rtt-hn #header .rh-bar__in{min-height:34px;padding:0 40px 0 14px;font-size:13px;line-height:1.2;gap:6px;white-space:nowrap;overflow:hidden}
html.rtt-hn #header .rh-bar__in svg{display:none}
html.rtt-hn #header .rh-bar__in a,html.rtt-hn #header .rh-bar__link{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.rtt-hn #header .rh-bar a.rh-bar__link b{margin-left:4px}
html.rtt-hn #header .rh-bar__x{width:32px;height:32px;margin-top:-16px;right:6px}
.header-menu .rtt-hn-h{margin:20px 22px 4px!important;text-align:left;font:800 12px/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6f665f}
html.rtt-hn .header-menu .rtt-hn-h~.header-menu-nav-item:not(.rtl-mm) a{font-size:16px!important;font-weight:600!important;min-height:44px!important}
}
.rtt-hn-ft{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 24px;padding:18px 20px calc(18px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(127,127,127,.22);font:600 15px/1.2 inherit}
.rtt-hn-ft a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 4px;color:inherit!important;text-decoration:none!important;opacity:.85}
.rtt-hn-ft a:hover{opacity:1;text-decoration:underline!important;text-underline-offset:4px}
.rtt-hn-ft a:focus-visible{outline:3px solid currentColor;outline-offset:2px;border-radius:6px}
.rtt-hn-ft svg{width:18px;height:18px;flex:none}
.rtt-hn-ft b{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#b8443a;color:#fff;font:800 12px/1 system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){html.rtt-hn #header .header-nav,html.rtt-hn #header .header-title-nav-wrapper,.rtt-hn-more>button:after{transition:none!important}}
/* Remove Ads (Dec 9 2026): never for a pass holder */
html.rtt-adfree #header .rtt-hn-pop .rtt-hn-af,html.rtt-adfree .rtt-hn-af{display:none!important}
</style><script data-cfasync="false" id="rtt-hn">(function(w,d){
if(w.__rttHn)return;w.__rttHn=1;
var R=d.documentElement,PRIMARY=${JSON.stringify(PRIMARY)};
R.classList.add("rtt-hn");
function path(a){try{return new URL(a.getAttribute("href")||"",location.href).pathname.replace(/\\/+$/,"")}catch(e){return ""}}
function kind(it){var a=it.querySelector("a");if(!a)return "";var p=path(a);if(/christmas-live/.test(p))return "live";if(PRIMARY.indexOf(p)>=0)return "main";if(it.classList.contains("user-accounts-link"))return "skip";return "more"}
function track(n,o){try{w.gtag&&w.gtag("event",n,o||{})}catch(e){}}
var popN=0;
function af(where){var it=d.createElement("div");it.className=(where==="menu"?"container header-menu-nav-item header-menu-nav-item--collection":"header-nav-item header-nav-item--collection")+" rtt-hn-af";
it.innerHTML='<a href="/ad-free" data-google-vignette="false"'+(where==="menu"?'><div class="header-menu-nav-item-content">Remove Ads</div>':' data-animation-role="header-element">Remove Ads')+"</a>";
it.firstChild.addEventListener("click",function(){track("nav_remove_ads_click",{where:where==="menu"?"menu":it.parentNode&&it.parentNode.classList.contains("rtt-hn-pop")?"more":"row"})});return it}
function desktop(){
[].forEach.call(d.querySelectorAll("#header .header-display-desktop .header-nav-list"),function(list){
if(list.getAttribute("data-hn"))return;list.setAttribute("data-hn","1");
var items=[].slice.call(list.children).filter(function(x){return x.classList&&x.classList.contains("header-nav-item")}),more=[],live=null;
items.forEach(function(it){var k=kind(it);if(k==="more")more.push(it);else if(k==="live")live=it});
items.filter(function(it){return kind(it)==="main"}).sort(function(a,b){return PRIMARY.indexOf(path(a.querySelector("a")))-PRIMARY.indexOf(path(b.querySelector("a")))}).forEach(function(it){list.appendChild(it)});
if(live&&R.classList.contains("rtt-ss-on")){var acts=list.closest(".header-display-desktop").querySelector(".header-actions");if(acts){var box=d.createElement("div");box.className="rtt-hn-live";box.appendChild(live);acts.appendChild(box)}}
else if(live)list.insertBefore(live,list.firstChild);
var afIt=list.querySelector('a[href="/ad-free"]')?null:af("nav");
if(!more.length){if(afIt)list.appendChild(afIt);return}
var id="rtt-hn-pop"+(++popN),wrap=d.createElement("div"),btn=d.createElement("button"),pop=d.createElement("div");
wrap.className="rtt-hn-more header-nav-item";btn.type="button";btn.textContent="More";btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",id);
pop.className="rtt-hn-pop";pop.id=id;pop.hidden=true;more.forEach(function(it){pop.appendChild(it)});
wrap.appendChild(btn);wrap.appendChild(pop);list.appendChild(wrap);
if(afIt){var mq=w.matchMedia?w.matchMedia("(max-width:1199px)"):null,putAf=function(){if(R.classList.contains("rtt-ss-on")&&!(mq&&mq.matches))list.insertBefore(afIt,wrap);else pop.insertBefore(afIt,pop.firstChild)};putAf();
if(mq){if(mq.addEventListener)mq.addEventListener("change",putAf);else if(mq.addListener)mq.addListener(putAf)}}
var ref=list.querySelector(":scope>.header-nav-item>a");if(ref){var cs=w.getComputedStyle(ref);btn.style.fontFamily=cs.fontFamily;btn.style.fontSize=cs.fontSize;btn.style.fontWeight=cs.fontWeight;btn.style.letterSpacing=cs.letterSpacing;btn.style.color=cs.color}
function set(o,focus){btn.setAttribute("aria-expanded",o?"true":"false");pop.hidden=!o;R.classList.toggle("rtt-hn-popopen",!!o);if(o){track("nav_more_open");if(focus){var f=pop.querySelector("a");f&&f.focus()}}}
btn.addEventListener("click",function(){set(pop.hidden,false)});
btn.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();set(true,true)}});
pop.addEventListener("keydown",function(e){var ls=[].slice.call(pop.querySelectorAll("a")),i=ls.indexOf(d.activeElement);
if(e.key==="Escape"){e.preventDefault();set(false);btn.focus()}else if(e.key==="ArrowDown"){e.preventDefault();(ls[i+1]||ls[0]).focus()}else if(e.key==="ArrowUp"){e.preventDefault();(ls[i-1]||ls[ls.length-1]).focus()}});
wrap.addEventListener("focusout",function(e){if(!wrap.contains(e.relatedTarget))set(false)});
d.addEventListener("click",function(e){if(!wrap.contains(e.target))set(false)});
pop.addEventListener("click",function(e){var a=e.target.closest("a");if(a)track("nav_more_click",{link:path(a)})});
});
}
function phone(){
[].forEach.call(d.querySelectorAll('.header-menu [data-folder="root"] .header-menu-nav-wrapper'),function(fc){
if(fc.getAttribute("data-hn"))return;
var items=[].slice.call(fc.children).filter(function(x){return x.classList&&x.classList.contains("header-menu-nav-item")});
if(!items.length)return;fc.setAttribute("data-hn","1");
var first=items[0],main=[],more=[],tail=[];
items.forEach(function(it){var k=kind(it);if(k==="main")main.push(it);else if(k==="more")more.push(it);else tail.push(it)});
main.sort(function(a,b){return PRIMARY.indexOf(path(a.querySelector("a")))-PRIMARY.indexOf(path(b.querySelector("a")))});
var anchor=d.createComment("hn");fc.insertBefore(anchor,first);
main.forEach(function(it){fc.insertBefore(it,anchor)});
if(!fc.querySelector('a[href="/ad-free"]'))fc.insertBefore(af("menu"),anchor);
if(more.length){var h=d.createElement("div");h.className="rtt-hn-h";h.setAttribute("role","presentation");h.textContent="More";fc.insertBefore(h,anchor);more.forEach(function(it){fc.insertBefore(it,anchor)})}
tail.forEach(function(it){fc.appendChild(it)});
anchor.remove();
});
}
var CART='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
var USER='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
function qty(){var q=d.querySelector("#header .sqs-cart-quantity,.header-menu .sqs-cart-quantity");var n=q?parseInt(q.textContent,10):0;return n>0?n:0}
function footer(){
if(d.querySelector("[data-hn-ft]"))return;
var acc=d.querySelector("#header .user-accounts-link a"),n=qty();
var accTxt=acc&&/account/i.test(acc.textContent)?"My account":"Log in";
var cartTxt="Cart"+(n?" ("+n+")":"");
var legal=d.querySelector("footer .rtt-ft__legal");
if(legal){
legal.setAttribute("data-hn-ft","1");
var f2=d.createDocumentFragment();
if(acc){var a1=d.createElement("a");a1.href="/account";a1.setAttribute("data-hn","account");a1.textContent=accTxt;f2.appendChild(a1)}
var a2=d.createElement("a");a2.href="/cart";a2.setAttribute("data-hn","cart");a2.textContent=cartTxt;f2.appendChild(a2);
legal.insertBefore(f2,legal.firstChild);
}else{
var f=d.querySelector("footer#footer-sections")||d.querySelector("footer");if(!f)return;
var row=d.createElement("nav");row.className="rtt-hn-ft";row.setAttribute("aria-label","Account and cart");row.setAttribute("data-hn-ft","1");
row.innerHTML=(acc?'<a href="/account" data-hn="account">'+USER+"<span>"+accTxt+"</span></a>":"")+'<a href="/cart" data-hn="cart">'+CART+"<span>"+cartTxt+"</span></a>";
f.appendChild(row);
}
var a=d.querySelector('[data-hn="account"]');
if(a)a.addEventListener("click",function(e){var h=d.querySelector("#header .user-accounts-link a");if(h){e.preventDefault();h.click()}track("footer_account_click")});
var c=d.querySelector('[data-hn="cart"]');c&&c.addEventListener("click",function(){track("footer_cart_click",{items:qty()})});
}
var lastY=w.scrollY||0,ticking=0;
function scroll(){ticking=0;var y=w.scrollY||0,open=d.body&&d.body.classList.contains("header--menu-open");
R.classList.toggle("rtt-hn-open",!!open);
var was=R.classList.contains("rtt-hn-min");
if(y<90||open)R.classList.remove("rtt-hn-min");else if(y>lastY+6)R.classList.add("rtt-hn-min");else if(y<lastY-6)R.classList.remove("rtt-hn-min");
lastY=y;if(was!==R.classList.contains("rtt-hn-min"))setTimeout(function(){try{w.dispatchEvent(new Event("scroll"))}catch(e){}},40)}
w.addEventListener("scroll",function(){if(!ticking){ticking=1;w.requestAnimationFrame(scroll)}},{passive:true});
d.addEventListener("focusin",function(e){if(e.target&&e.target.closest&&e.target.closest("#header"))R.classList.remove("rtt-hn-min")});
function slim(){if(!(w.matchMedia&&w.matchMedia("(max-width:799px)").matches))return;[].forEach.call(d.querySelectorAll("#header .rh-bar a.rh-bar__link b"),function(b){if(b.getAttribute("data-hn"))return;b.setAttribute("data-hn","1");b.textContent=b.textContent.replace(/\s+in your state/i,"")})}
function run(){desktop();phone();footer();slim()}
run();if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);
w.addEventListener("load",function(){run();setTimeout(run,1500)});
try{new MutationObserver(function(){if(d.body)R.classList.toggle("rtt-hn-open",d.body.classList.contains("header--menu-open"))}).observe(d.body||R,{attributes:true,attributeFilter:["class"]})}catch(e){}
})(window,document);</script>`;

export function hnInject(html, path) {
  if (!html || html.includes('id="rtt-hn"') || !html.includes("header-display")) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (/^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt)(\/|$)/.test(p)) return html;
  // Dec 6 2026, Matt: the Christmas Eve tracker is "Rally's Christmas Countdown" in the menus (its Squarespace
  // navigation title); the footer's code block still says "Christmas Eve Tracker", so its link label is swapped here
  html = html.replace(/(<a data-k="tracker" href="\/christmas-eve-tracker">)Christmas Eve Tracker(<\/a>)/g, "$1Rally\u2019s Christmas Countdown$2");
  // Dec 8 2026 (accessibility audit): Squarespace's phone menu button has no text a screen reader can announce (axe
  // "button-name", critical, on every page); it gets a name here
  html = html.replace(/<button class="header-burger-btn burger"(?![^>]*aria-label)/g, '<button class="header-burger-btn burger" aria-label="Open the menu"');
  // Dec 8 2026 (voice rule, never "magical"): the email sign-up in the site-wide click gate (Squarespace code injection)
  html = html.replace("Always know what to do with your kids and make it a magical Christmas.", "Always know what to do with your kids this Christmas.");
  const b =html.lastIndexOf("</body>");
  if (b < 0) return html;
  // Dec 7 2026: the header styles and the rtt-hn class are in place before the header is drawn (the style in <head>, the
  // class on <html>), so the header never changes shape while the page is on screen. The script stays at the end.
  const st = HN_HTML.indexOf("</style>") + 8, css = HN_HTML.slice(0, st), js = HN_HTML.slice(st);
  let out = html.slice(0, b) + js + html.slice(b);
  out = out.replace(/<html\b([^>]*)>/i, (m, a) => {
    const c = /\sclass="([^"]*)"/i.exec(a);
    if (c) return (" " + c[1] + " ").includes(" rtt-hn ") ? m : m.replace(c[0], ' class="' + (c[1] + " rtt-hn").trim() + '"');
    return "<html" + a.replace(/\s+$/, "") + ' class="rtt-hn">';
  });
  const h = out.indexOf("</head>");
  return h > -1 ? out.slice(0, h) + css + out.slice(h) : css + out;
}
