/* The phone menu (Dec 4 2026, Matt: "mobile optimize the mobile menu. make this Christmas Live button pop and make
   people want to click it ... at the bottom of the list on the accordion menu on mobile").

   Squarespace draws the phone menu (.header-menu). The header code injection (rtl-hb-css) turned its first item into a
   "Free Christmas Live App" pill. This layer, added to every page by siteDiet (menuInject), runs after it and:
   - moves Christmas Live to the bottom of the menu as a card that looks live: the newest video's picture with a red
     LIVE badge and the city it is from, "Watch Christmas happen live around the world", how many videos and cities,
     and a Watch now button. It stays pinned to the bottom of the open menu, so it is always in view;
   - opens the visitor's own city when the planner knows it (plan.live, see docs/create-your-christmas.md);
   - lays the other items out as a clean list: left aligned, 52px rows, a divider and a chevron, Login quieter;
   - hides the planner bar, the phone strip and the chat bubble while the menu is open (Dec 9: the chat bubble and its
     "Have a question?" note sat on top of the Christmas Live card's title and its Watch now button).
   - under the card, a "Get notifications" button (Dec 9 2026, Matt, asked whether he wanted one there: "yes"). It
     shows only while the site bell is asking (html.rtb-ask, set by src/bell/bell.js; not for a visitor who has
     notifications on, saved a reminder or said No thanks). A press closes the menu and opens the bell's card
     (document event rtl-bell-open). Click: live_menu_notify_click.
   Pictures and counts come from Christmas Live's own list (rally-social /api/globe), kept for 10 minutes in the tab.
   Clicks: live_header_click with placement mobile_menu_card (the old pill sent mobile_menu). */
const API = "https://rally-social.billowing-wave-c5de.workers.dev";

export const MENU_HTML = `<style id="rtt-mm2-css">
@media (max-width:799px){
body.header--menu-open #rpl .rpl-bar,body.header--menu-open .rtl-ms,body.header--menu-open .rpl-toast,body.header--menu-open chat-widget{display:none!important}
html.rtt-mm2 .header-menu .header-menu-nav-folder-content{min-height:100%;box-sizing:border-box;padding-bottom:0!important}
html.rtt-mm0 .header-menu .header-menu-nav-folder-content{padding-bottom:calc(28px + env(safe-area-inset-bottom,0px) + var(--rtt-anch,0px))!important}
.header-menu .header-menu-nav-wrapper{padding:4px 0 6px}
html.rtt-mm2 .header-menu .header-menu-nav-item:not(.rtl-mm) a{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px;min-height:48px!important;margin:0 20px!important;padding:0 2px!important;border-bottom:1px solid rgba(43,38,34,.09);font:700 18px/1.25 Nunito,system-ui,-apple-system,sans-serif!important;color:#2b2622!important;text-align:left!important;text-decoration:none!important}
html.rtt-mm2 .header-menu .header-menu-nav-item:not(.rtl-mm) a:after{content:"";flex:none;width:9px;height:9px;border-right:2.5px solid #b8443a;border-bottom:2.5px solid #b8443a;transform:rotate(-45deg);margin-right:4px;opacity:.75}
html.rtt-mm2 .header-menu .header-menu-nav-item:not(.rtl-mm) a:active{background:rgba(184,68,58,.06)}
html.rtt-mm2 .header-menu .header-menu-nav-item--active:not(.rtl-mm) a{color:#b8443a!important}
html.rtt-mm2 .header-menu .header-menu-nav-item .header-menu-nav-item-content{display:contents}
html.rtt-mm2 .header-menu .user-accounts-link a{border-bottom:0!important;font-size:16px!important;font-weight:600!important;color:#6b625b!important;min-height:48px!important}
html.rtt-mm2 .header-menu .rtl-mm{position:sticky;bottom:0;z-index:2;margin-top:auto;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px) + var(--rtt-anch,0px))!important;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 22%)}
html.rtt-mm2.rtl-mm-flow .header-menu .rtl-mm{position:static}
html.rtt-mm2 .header-menu .rtl-mm a.rtl-mmc{position:relative;display:grid!important;grid-template-columns:74px 1fr;grid-template-rows:auto auto;column-gap:12px;row-gap:9px;align-items:center;min-height:0!important;margin:0!important;padding:10px!important;border-radius:22px!important;overflow:hidden;background:radial-gradient(120% 140% at 100% 0%,#2a4793 0%,#13224a 45%,#0b1530 100%)!important;border:1.5px solid #f2c14e!important;color:#fff!important;text-align:left!important;text-decoration:none!important;box-shadow:0 14px 30px -10px rgba(11,21,48,.6),0 0 0 4px rgba(242,193,78,.16)!important;font:600 14px/1.3 Nunito,system-ui,-apple-system,sans-serif!important}
.rtl-mmc:before{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1.3px 1.3px at 14% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 72% 18%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 88% 62%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 46% 80%,#fff 50%,transparent 51%);opacity:.55}
.rtl-mmc:after{content:"";position:absolute;top:0;bottom:0;left:-45%;width:38%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.18),transparent);animation:rtlmmsheen 3.2s ease-in-out .6s 3}
@keyframes rtlmmsheen{0%{left:-45%}60%,100%{left:125%}}
.rtl-mmc__img{position:relative;grid-row:1;width:74px;height:92px;border-radius:14px;overflow:hidden;background:#1d3470 center/cover no-repeat;box-shadow:0 6px 14px rgba(0,0,0,.35)}
.rtl-mmc__img img{display:block;width:100%;height:100%;object-fit:cover}
.rtl-mmc__img:after{content:"";position:absolute;inset:auto 0 0 0;height:55%;background:linear-gradient(180deg,transparent,rgba(5,10,25,.85))}
.rtl-mmc__live{position:absolute;left:6px;top:6px;z-index:1;display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:6px;background:#e0241b;color:#fff;font:900 12px/1 Nunito,system-ui,sans-serif;letter-spacing:.08em}
.rtl-mmc__live i{width:6px;height:6px;border-radius:50%;background:#fff;animation:rtlmmblink 1.2s ease-in-out infinite}
@keyframes rtlmmblink{50%{opacity:.25}}
.rtl-mmc__from{position:absolute;left:6px;right:6px;bottom:6px;z-index:1;color:#fff;font:800 12px/1.2 Nunito,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rtl-mmc__t{position:relative;grid-row:1;min-width:0}
.rtl-mmc__k{display:flex;align-items:center;gap:7px;margin:0 0 4px;font:900 12px/1 Nunito,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#f2c14e}
.rtl-mmc__h{display:block;font:600 18px/1.15 Fraunces,Georgia,serif;color:#fff}
.rtl-mmc__h em{font-style:italic;color:#f2c14e}
.rtl-mmc__n{display:block;margin-top:5px;font:700 12.5px/1.3 Nunito,system-ui,sans-serif;color:rgba(255,255,255,.8)}
.rtl-mmc__go{position:relative;grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:999px;background:linear-gradient(180deg,#ffdc7a,#f2c14e);color:#0b1530;font:900 17px/1 Nunito,system-ui,sans-serif;box-shadow:0 6px 16px rgba(242,193,78,.35)}
.rtl-mmc__go i{font-style:normal;animation:rtlgo 1.4s ease-in-out infinite}
.rtl-mmn{display:none;align-items:center;justify-content:center;gap:9px;box-sizing:border-box;width:100%;min-height:46px;margin:8px 0 0;padding:0 16px;border-radius:999px;border:2px solid #f2c14e;background:linear-gradient(180deg,#1d3470,#0b1530);color:#fff;font:800 16px/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.02em;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;box-shadow:0 6px 16px -6px rgba(11,21,48,.5)}
html.rtb-ask .rtl-mmn{display:flex}
.rtl-mmn svg{flex:none;width:20px;height:20px;color:#f2c14e}
.rtl-mmn:active{transform:scale(.98)}
.rtl-mmn:focus-visible{outline:3px solid #172235;outline-offset:3px}
html.rtt-mm2 body.header--menu-open .header-menu .rtl-mm a.rtl-mmc{animation:rtlmmin .5s cubic-bezier(.2,.9,.25,1.15) .15s both!important}
@keyframes rtlmmin{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
html.rtt-mm2 .header-menu .rtl-mm a.rtl-mmc:focus-visible{outline:3px solid #172235!important;outline-offset:3px}
@media (max-height:640px){.rtl-mmn{min-height:40px;margin-top:6px;font-size:15px}.rtl-mmc__img{height:72px;width:60px}html.rtt-mm2 .header-menu .rtl-mm a.rtl-mmc{grid-template-columns:60px 1fr}.rtl-mmc__h{font-size:16px}.rtl-mmc__n{display:none}html.rtt-mm2 .header-menu .header-menu-nav-item:not(.rtl-mm) a{min-height:44px!important;font-size:17px!important}}
}
@media (prefers-reduced-motion:reduce){.rtl-mmc:after,.rtl-mmc__live i,.rtl-mmc__go i{animation:none!important}html.rtt-mm2 body.header--menu-open .header-menu .rtl-mm a.rtl-mmc{animation:none!important}}
</style><script data-cfasync="false" id="rtt-mm2">(function(w,d){
if(w.__rttMm2)return;w.__rttMm2=1;
var API=${JSON.stringify(API)},P=location.pathname.replace(/\\/+$/,"");
if(/^\\/(config|cart|checkout|commerce|account)/.test(P))return;
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var fmt=function(n){try{return Number(n).toLocaleString("en-US")}catch(e){return String(n)}};
function globe(cb){
try{var c=JSON.parse(sessionStorage.getItem("rtt-mm-g")||"null");if(c&&Date.now()-c.t<6e5)return cb(c.g)}catch(e){}
fetch(API+"/api/globe",{credentials:"omit"}).then(function(r){return r.json()}).then(function(j){
var by={};(j.cities||[]).forEach(function(c){if(c.hub)by[c.hub]=c});
var p=(j.latest||[]).filter(function(x){return x&&x.id&&x.thumb})[0]||null,t=j.totals||{};
var g={v:t.videos||t.posts||0,c:t.cities||(j.cities||[]).filter(function(c){return c.n>0}).length,id:p&&p.id,city:p&&(p.city||(by[p.hub]||{}).city)||"",ev:p&&p.event||""};
try{sessionStorage.setItem("rtt-mm-g",JSON.stringify({t:Date.now(),g:g}))}catch(e){}cb(g)}).catch(function(){cb(null)});
}
function mine(){try{var p=JSON.parse(localStorage.getItem("rtt-plan-v1")||"null"),L=p&&p.live;if(L&&L.hub&&Date.now()-(L.t||0)<2592e6)return L}catch(e){}return null}
function build(){
var a=d.querySelector('.header-menu .header-menu-nav-item a[href*="christmas-live-around-the-world"]'),it=a&&a.closest(".header-menu-nav-item"),fc=it&&it.closest(".header-menu-nav-folder-content");
if(!a&&d.querySelector(".header-menu .header-menu-nav-item"))d.documentElement.classList.add("rtt-mm2","rtt-mm0");   // no Christmas Live (headnav.js TRAIN_LIVE): the tidy list alone
if(!it||!fc||it.getAttribute("data-mm2"))return;
it.setAttribute("data-mm2","1");it.classList.add("rtl-mm");d.documentElement.classList.add("rtt-mm2");
fc.appendChild(it);   // the bottom of the menu, after Login
if(P==="/christmas-live-around-the-world"){it.style.display="none";return}
var L=mine(),href="/christmas-live-around-the-world"+(L?"?city="+encodeURIComponent(L.hub)+"&":"?")+"utm_source=site&utm_medium=menu&utm_campaign=christmas-live";
var na=d.createElement("a");na.className="rtl-mmc";na.href=href;na.setAttribute("data-google-vignette","false");
na.setAttribute("aria-label",L?"Free Christmas Live app: watch Christmas happen live in "+L.city:"Free Christmas Live app: watch Christmas happen live around the world");
function paint(g){
var head=L?"Watch Christmas happen live in <em>"+esc(L.city)+"</em>":"Watch Christmas happen <em>live</em> around the world";
var img=g&&g.id?'<img src="'+API+"/t/"+esc(g.id)+'" alt="" loading="lazy" onerror="this.remove()">':"";
var n=g&&g.v?fmt(g.v)+" videos from "+fmt(g.c)+" cities. New ones every day.":"Tree lightings, markets and Santa from cities everywhere.";
na.innerHTML='<span class="rtl-mmc__img" aria-hidden="true">'+img+'<span class="rtl-mmc__live"><i></i>LIVE</span>'+(g&&g.city?'<span class="rtl-mmc__from">'+esc(g.city)+"</span>":"")+"</span>"+
'<span class="rtl-mmc__t"><span class="rtl-mmc__k"><span class="rtl-rec" aria-hidden="true"></span>Free Christmas Live app</span><span class="rtl-mmc__h">'+head+'</span><span class="rtl-mmc__n">'+esc(n)+"</span></span>"+
'<span class="rtl-mmc__go">Watch now <i aria-hidden="true">&rarr;</i></span>';
}
paint(null);
a.parentNode.replaceChild(na,a);
na.addEventListener("click",function(){try{w.gtag&&w.gtag("event","live_header_click",{placement:"mobile_menu_card",city:L?L.hub:""})}catch(e){}});
var nb=d.createElement("button");nb.type="button";nb.className="rtl-mmn";
nb.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>Get notifications';
it.appendChild(nb);
nb.addEventListener("click",function(){try{w.gtag&&w.gtag("event","live_menu_notify_click",{})}catch(e){}
var b=d.querySelector(".header-display-mobile .header-burger-btn")||d.querySelector(".header-burger-btn");
if(b&&d.body.classList.contains("header--menu-open"))b.click();
setTimeout(function(){try{d.dispatchEvent(new Event("rtl-bell-open"))}catch(e){}},350)});
var seen=0,open=function(){if(seen||!d.body.classList.contains("header--menu-open"))return;seen=1;globe(function(g){if(g)paint(g)});try{w.gtag&&w.gtag("event","live_menu_card_view",{city:L?L.hub:""})}catch(e){}};
try{new MutationObserver(open).observe(d.body,{attributes:true,attributeFilter:["class"]})}catch(e){}
open();
}
/* Dec 11 2026 (menu QA): on a short phone (667px) the pinned card covered Free Lesson Plans, Our Story and Blog, and a tap
   there opened Christmas Live. fit() unpins the card (rtl-mm-flow: it sits after the last link) only when it would cover a
   link with the list scrolled to the top; on taller phones it stays pinned. It also tells screen readers the button state. */
function fit(){var de=d.documentElement,on=!!(d.body&&d.body.classList.contains("header--menu-open"));
var bs=d.querySelectorAll(".header-burger-btn");for(var i=0;i<bs.length;i++){bs[i].setAttribute("aria-expanded",on?"true":"false");bs[i].setAttribute("aria-label",on?"Close the menu":"Open the menu")}
if(!on)return;var c=d.querySelector(".header-menu .rtl-mm");if(!c)return;de.classList.remove("rtl-mm-flow");
var f=c.closest(".header-menu-nav-folder"),st=f?f.scrollTop:0,ls=d.querySelectorAll(".header-menu .header-menu-nav-item:not(.rtl-mm) a"),bot=0;
for(var k=0;k<ls.length;k++){var r=ls[k].getBoundingClientRect();if(r.height&&r.bottom+st>bot)bot=r.bottom+st}
if(c.getBoundingClientRect().top<bot-1)de.classList.add("rtl-mm-flow")}
var fitQ=function(){fit();setTimeout(fit,350)};
try{new MutationObserver(fitQ).observe(d.body,{attributes:true,attributeFilter:["class"]})}catch(e){}
w.addEventListener("resize",fit);
function run(){build();setTimeout(build,800);setTimeout(build,2500);fit()}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);else run();
})(window,document);</script>`;

export function menuInject(html, path) {
  if (!html || html.includes('id="rtt-mm2"') || !html.includes("header-menu")) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (/^\/(config|cart|checkout|commerce|account|s|api|static)(\/|$)/.test(p)) return html;
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  return html.slice(0, b) + MENU_HTML + html.slice(b);
}
