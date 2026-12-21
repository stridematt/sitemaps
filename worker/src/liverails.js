/* Side banners on Christmas Live: the Christmas Lifetime Pass (Dec 16 2026).

   Matt: "swap out these viator banners with a christmas lifetime pass ad banner on both sides. make it look nice with
   rally in wreath. not too much text." Until then the two rails carried Viator's 120x600 banners (Dec 12 2026; that
   version is in git at commit 4ede54cc, and Viator's banner still runs on event pages, src/viator-banner.js).

   Where: two rails beside the page column on /christmas-live-around-the-world, fixed while the page scrolls. The page
   column is 1240px (the globe), so the rails only show on screens at least 1560px wide and 820px tall; on anything
   smaller there is no room beside the page and they are not drawn. They step aside when the footer comes into view.

   What: our own banner, drawn here (no outside script, nothing to download but the wreath picture): Rally in the
   wreath, the pass's name, three words of what it gives, the price, one button. Both rails link to the pass page.
   The price is read from pass-promo.js, so it follows the pass.
   - never for pass holders or the kids view (rttAdGate and their page classes)
   - it is our own offer, so there is no "Ad" label or commission note; hidden from search snippets (data-nosnippet)
   GA4: pass_banner_view and pass_banner_click, placement live_rail_left or live_rail_right.

   Phones (Matt, the same night: "add a mobile version where it is right above live"): the rails need a wide screen, so
   on screens up to 767px the same offer is one flat card placed right above the live block (the train of videos and
   the globe, <div class="rally-globe">): the wreath, the name, the three points on one line, and a button with the
   price. Same rules (never for pass holders or the kids view; shown once the pass check says "no pass"). It is below
   the first screen, so appearing does not move anything the reader is looking at. placement: live_mobile_top. */
import { PROMO } from "./pass-promo.js";

export const LR_MIN_W = 1560, LR_MIN_H = 820;
export const LR_HREF = "/ad-free";
export const LR_NAME = "Christmas Event Lifetime Pass";   // Dec 17 2026, Matt: one name everywhere
export const LR_POINTS = ["No ads", "Unlimited search", "Free signed book"];
export const LR_IMG = "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,w_208,h_208/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";
const price = PROMO.code ? PROMO.now : PROMO.was;

export const LR_CSS = '<style id="rtt-lr-css">' + [
  ".rtt-lr{display:none}",
  "@media(min-width:" + LR_MIN_W + "px) and (min-height:" + LR_MIN_H + "px){",
  ".rtt-lr{position:fixed;z-index:20;top:150px;display:block;box-sizing:border-box;width:136px;margin:0;padding:0;opacity:0;visibility:hidden;transition:opacity .25s}",
  ".rtt-lr--l{left:max(12px,calc(50vw - 620px - 136px - 28px))}.rtt-lr--r{right:max(12px,calc(50vw - 620px - 136px - 28px))}",
  ".rtt-lr.is-on{opacity:1;visibility:visible}.rtt-lr.is-away{opacity:0;visibility:hidden}",
  // the banner: a night sky with a little snow, a candy cane ribbon on top, Rally in the wreath
  ".rtt-lr__a{position:relative;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;width:136px;min-height:560px;padding:30px 12px 16px;border-radius:18px;overflow:hidden;text-align:center;text-decoration:none!important;color:#fff!important;background:radial-gradient(circle at 22% 12%,rgba(255,255,255,.9) 0 1.2px,transparent 1.6px),radial-gradient(circle at 78% 20%,rgba(255,255,255,.7) 0 1px,transparent 1.4px),radial-gradient(circle at 60% 46%,rgba(255,255,255,.6) 0 1px,transparent 1.4px),radial-gradient(circle at 16% 62%,rgba(255,255,255,.7) 0 1.2px,transparent 1.6px),radial-gradient(circle at 84% 74%,rgba(255,255,255,.6) 0 1px,transparent 1.4px),radial-gradient(circle at 36% 88%,rgba(255,255,255,.5) 0 1px,transparent 1.4px),linear-gradient(180deg,#143f2a 0%,#0f2f20 55%,#0b2318 100%);box-shadow:0 22px 40px -24px rgba(11,35,24,.9),inset 0 0 0 1px rgba(255,255,255,.12);transition:transform .18s}",
  '.rtt-lr__a:before{content:"";position:absolute;left:0;right:0;top:0;height:10px;background:repeating-linear-gradient(135deg,#b3202a 0 12px,#fff 12px 24px)}',
  ".rtt-lr__a:hover{transform:translateY(-2px)}.rtt-lr__a:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}",
  ".rtt-lr__img{display:block;width:104px;height:104px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #fff,0 0 0 6px #b3202a,0 14px 22px -10px rgba(0,0,0,.6)}",
  ".rtt-lr__k{margin:20px 0 0;font:800 11.5px/1.25 Nunito,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e}",
  ".rtt-lr__n{margin:6px 0 0;font:600 23px/1.08 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#fff}",
  ".rtt-lr__l{list-style:none;margin:18px 0 0;padding:0;font:800 14px/1.25 Nunito,system-ui,sans-serif;color:#fff}.rtt-lr__l li{margin:0;padding:8px 0;border-top:1px solid rgba(255,255,255,.18)}.rtt-lr__l li:last-child{border-bottom:1px solid rgba(255,255,255,.18)}",
  ".rtt-lr__p{margin:auto 0 0;padding-top:18px;font:600 30px/1 Fraunces,Georgia,serif;color:#fff}.rtt-lr__p small{display:block;margin-top:5px;font:800 11.5px/1.2 Nunito,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f2c14e}",
  ".rtt-lr__b{display:block;box-sizing:border-box;width:100%;margin-top:14px;padding:13px 6px;border-radius:999px;background:#b3202a;color:#fff;font:800 15px/1.1 Nunito,system-ui,sans-serif;box-shadow:0 12px 20px -12px rgba(0,0,0,.8),inset 0 -3px 0 rgba(0,0,0,.16)}.rtt-lr__a:hover .rtt-lr__b{background:#c5262f}",
  "}",
  // phones: one flat card right above the live block
  ".rtt-lrm{display:none}",
  "@media(max-width:" + 767 + "px){",
  // #id and !important: the phone layout hides whatever lands between the gift box and the live block (livemobile.js)
  "#rtt-lr-m.rtt-lrm.is-on{display:block!important;box-sizing:border-box;width:auto;max-width:560px;margin:0 auto 14px;padding:0 10px}",
  ".rtt-lrm__a{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:8px 12px;box-sizing:border-box;padding:22px 14px 14px;border-radius:18px;overflow:hidden;text-decoration:none!important;color:#fff!important;background:radial-gradient(circle at 12% 30%,rgba(255,255,255,.7) 0 1px,transparent 1.5px),radial-gradient(circle at 88% 22%,rgba(255,255,255,.8) 0 1.2px,transparent 1.6px),radial-gradient(circle at 70% 78%,rgba(255,255,255,.55) 0 1px,transparent 1.5px),radial-gradient(circle at 38% 90%,rgba(255,255,255,.5) 0 1px,transparent 1.5px),linear-gradient(180deg,#143f2a,#0b2318);box-shadow:0 18px 30px -22px rgba(11,35,24,.9),inset 0 0 0 1px rgba(255,255,255,.12)}",
  '.rtt-lrm__a:before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:repeating-linear-gradient(135deg,#b3202a 0 12px,#fff 12px 24px)}',
  ".rtt-lrm__a:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}",
  ".rtt-lrm__img{display:block;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #fff,0 0 0 4px #b3202a}",
  ".rtt-lrm__t{display:block;min-width:0;text-align:left}.rtt-lrm__n{display:block;font:600 21px/1.1 Fraunces,Georgia,serif;letter-spacing:-.01em;color:#fff}",
  ".rtt-lrm__l{display:block;margin-top:4px;font:700 13px/1.3 Nunito,system-ui,sans-serif;color:#f2e6c4}",
  ".rtt-lrm__b{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-height:48px;margin-top:2px;padding:10px 12px;border-radius:999px;background:#b3202a;color:#fff;font:800 16.5px/1.1 Nunito,system-ui,sans-serif;box-shadow:inset 0 -3px 0 rgba(0,0,0,.16)}",
  "}",
  "html.rtt-adfree .rtt-lrm,html.rtt-kids-mode .rtt-lrm{display:none!important}",
  "html.rtt-adfree .rtt-lr,html.rtt-kids-mode .rtt-lr,.rtt-lr[hidden]{display:none!important}",
  "@media print{.rtt-lr,.rtt-lrm{display:none!important}}",
  "@media(prefers-reduced-motion:reduce){.rtt-lr,.rtt-lr__a{transition:none}.rtt-lr__a:hover{transform:none}}",
  "@media(forced-colors:active){.rtt-lr__a,.rtt-lrm__a{border:2px solid CanvasText}.rtt-lr__b,.rtt-lrm__b{border:2px solid ButtonText}}",
].join("") + "</style>";

const RAIL = (side) => `<aside class="rtt-lr rtt-lr--${side}" id="rtt-lr-${side}" aria-label="${LR_NAME}" data-nosnippet>`
  + `<a class="rtt-lr__a" href="${LR_HREF}" data-google-vignette="false">`
  + `<img class="rtt-lr__img" src="${LR_IMG}" width="104" height="104" alt="" loading="lazy" decoding="async">`
  + `<span class="rtt-lr__k">Rally Takes the Train</span><span class="rtt-lr__n">${LR_NAME}</span>`
  + `<ul class="rtt-lr__l">${LR_POINTS.map((t) => `<li>${t}</li>`).join("")}</ul>`
  + `<span class="rtt-lr__p">${price}<small>one time</small></span>`
  + `<span class="rtt-lr__b">Get the pass</span></a></aside>`;
export const LR_BOX = RAIL("l") + RAIL("r");
export const LR_MOBILE_MAX = 767;
export const LR_ANCHOR = '<div class="rally-globe"';
// On the live page a small script sits just before the live block, and the phone layout hides the one or two things
// that follow that script (the ads the site drops in there: "#rtt-live-gifts-js + :not(.rally-globe)"). A card placed
// after the script pushed an ad out of that rule's reach and a 600px gap opened above the videos. So the card goes
// just before the script: on screen it is still the last thing above the live block.
export const LR_ANCHOR_FIRST = '<script data-cfasync="false" id="rtt-live-gifts-js">';
export const LR_MOBILE = `<aside class="rtt-lrm" id="rtt-lr-m" aria-label="${LR_NAME}" data-nosnippet hidden>`
  + `<a class="rtt-lrm__a" href="${LR_HREF}" data-google-vignette="false">`
  + `<img class="rtt-lrm__img" src="${LR_IMG}" width="64" height="64" alt="" loading="lazy" decoding="async">`
  + `<span class="rtt-lrm__t"><span class="rtt-lrm__n">${LR_NAME}</span><span class="rtt-lrm__l">${LR_POINTS.join(" \u00b7 ")}</span></span>`
  + `<span class="rtt-lrm__b">Get the pass \u00b7 ${price} <span aria-hidden="true">\u2192</span></span></a></aside>`;

/* The browser side. Plain ES5. */
export const LR_JS = [
  "(function(w,d){",
  "if(w.__rttLr)return;w.__rttLr=1;",
  "var H=d.documentElement;",
  'var rails=[d.getElementById("rtt-lr-l"),d.getElementById("rtt-lr-r")].filter(function(x){return!!x}),M=d.getElementById("rtt-lr-m");if(!rails.length&&!M)return;',
  "function off(){rails.forEach(function(a){a.hidden=true});if(M)M.hidden=true}",
  'function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}',
  'function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p)}catch(e){}}',
  'var mq=w.matchMedia?w.matchMedia("(min-width:' + LR_MIN_W + "px) and (min-height:" + LR_MIN_H + 'px)"):null,open=0;',
  // phones: the flat card above the live block
  'var mm=w.matchMedia?w.matchMedia("(max-width:' + 767 + 'px)"):null,mOpen=0;',
  "function goM(){",
  "if(mOpen||!M||!mm||!mm.matches||noAds())return;mOpen=1;M.hidden=false;M.classList.add(\"is-on\");",
  'var l=M.querySelector("a"),P={placement:"live_mobile_top",page_path:location.pathname},seen=0;',
  'function hit(e){if(e.type==="auxclick"&&e.button!==1)return;ga("pass_banner_click",{placement:P.placement,page_path:P.page_path,transport_type:"beacon"})}',
  'l.addEventListener("click",hit);l.addEventListener("auxclick",hit);',
  'if("IntersectionObserver"in w){var vo=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++)if(es[j].isIntersecting&&!seen){seen=1;vo.disconnect();ga("pass_banner_view",P)}},{threshold:0.5});vo.observe(M)}',
  "}",
  "function go(){",
  "goM();",
  "if(open)return;if(noAds()){off();return}",
  "if(!mq||!mq.matches)return;",   // no room beside the page; a later resize tries again
  "open=1;",
  "rails.forEach(function(a){",
  'var l=a.querySelector("a"),P={placement:a.id==="rtt-lr-l"?"live_rail_left":"live_rail_right",page_path:location.pathname},seen=0;',
  'function hit(e){if(e.type==="auxclick"&&e.button!==1)return;ga("pass_banner_click",{placement:P.placement,page_path:P.page_path,transport_type:"beacon"})}',
  'l.addEventListener("click",hit);l.addEventListener("auxclick",hit);a.classList.add("is-on");',
  'if("IntersectionObserver"in w){var vo=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++)if(es[j].isIntersecting&&!seen){seen=1;vo.disconnect();ga("pass_banner_view",P)}},{threshold:0.5});vo.observe(a)}',
  "});",
  // step aside for the footer
  'var f=d.querySelector("footer");if(f&&"IntersectionObserver"in w){new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;rails.forEach(function(a){a.classList.toggle("is-away",on)})},{rootMargin:"0px 0px -120px 0px"}).observe(f)}',
  "}",
  "function arm(){(w.rttAdGate||function(f){f()})(go)}",
  'if(d.readyState==="complete")arm();else w.addEventListener("load",arm);',
  'if(mm){var againM=function(){if(!mOpen&&mm.matches)arm()};if(mm.addEventListener)mm.addEventListener("change",againM);else if(mm.addListener)mm.addListener(againM)}',
  'if(mq){var again=function(){if(!open&&mq.matches)arm()};if(mq.addEventListener)mq.addEventListener("change",again);else if(mq.addListener)mq.addListener(again)}',
  "})(window,document);",
].join("\n");

/* Added once, just before </body> (the rails are fixed, so they must not sit inside a block the site transforms). */
export function liveRails(html) {
  const out = String(html);
  if (out.includes('id="rtt-lr-l"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  let o2 = out.slice(0, b) + LR_CSS + LR_BOX + `<script data-cfasync="false" id="rtt-lr-js">${LR_JS}</script>` + out.slice(b);
  const g = o2.indexOf(LR_ANCHOR);   // phones: right above the live block (the train of videos and the globe)
  if (g > -1) { const f = o2.lastIndexOf(LR_ANCHOR_FIRST, g), a = f > -1 && g - f < 4000 ? f : g; o2 = o2.slice(0, a) + LR_MOBILE + o2.slice(a); }
  return o2;
}
