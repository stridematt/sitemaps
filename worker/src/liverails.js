/* Viator side banners on Christmas Live (Dec 12 2026, Matt: "put this banner on the left of the page ... put this banner
   on the right", with Viator's 120x600 banner tags: partner P00336553, banner1 on the left, banner3 on the right, both
   linking to https://www.viator.com/).

   Where: two rails beside the page column on /christmas-live-around-the-world, fixed while the page scrolls. The page
   column is 1240px (the globe), so the rails only show on screens at least 1560px wide and 820px tall; on anything
   smaller there is no room beside the page and they are not drawn at all (nothing loads). They step aside when the
   footer comes into view so they never sit on top of it. The globe is not touched.

   The same rules as the Viator banner on event pages (src/viator-banner.js):
   - never for Lifetime Christmas Event Pass holders or the kids view (rttAdGate and their page classes); Viator's script
     is not even requested for them
   - nothing loads with the page: Viator's script is asked for after the page has finished loading
   - the link is built by Viator's own script from Viator's own tag, so the commission tracking is theirs; the campaign
     value is "rally-live-rail"
   - an ad blocker, or no banner from Viator: the rail stays closed
   - a short "Ad" label and the commission note, hidden from search snippets (data-nosnippet)
   GA4: viator_banner_view and viator_banner_click, placement live_rail_left or live_rail_right, banner_size 120x600. */
export const LR_PARTNER = "P00336553";
export const LR_CAMPAIGN = "rally-live-rail";
export const LR_MIN_W = 1560, LR_MIN_H = 820;

export const LR_CSS = '<style id="rtt-lr-css">' + [
  ".rtt-lr{display:none}",
  "@media(min-width:" + LR_MIN_W + "px) and (min-height:" + LR_MIN_H + "px){",
  ".rtt-lr{position:fixed;z-index:20;top:150px;display:block;box-sizing:border-box;width:136px;margin:0;padding:8px;border-radius:14px;background:#fff;border:1px solid #efe3cf;box-shadow:0 18px 36px -26px rgba(43,38,34,.6);text-align:center;opacity:0;visibility:hidden;transition:opacity .25s}",
  ".rtt-lr--l{left:max(12px,calc(50vw - 620px - 136px - 28px))}.rtt-lr--r{right:max(12px,calc(50vw - 620px - 136px - 28px))}",
  ".rtt-lr.is-on{opacity:1;visibility:visible}.rtt-lr.is-away{opacity:0;visibility:hidden}",
  ".rtt-lr__k{margin:0 0 6px!important;font:800 12px/1.3 Nunito,system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#6b625b!important}",
  ".rtt-lr__slot{width:120px;height:600px;overflow:hidden;border-radius:8px;background:#fbf6ec}.rtt-lr__slot img{display:block;width:120px;height:600px}",
  ".rtt-lr__slot a:focus-visible{outline:3px solid #b8443a;outline-offset:2px}",
  ".rtt-lr__d{margin:6px 0 0!important;font:600 12px/1.35 Nunito,system-ui,sans-serif!important;color:#6b625b!important}",
  "}",
  "html.rtt-adfree .rtt-lr,html.rtt-kids-mode .rtt-lr,.rtt-lr[hidden]{display:none!important}",
  "@media print{.rtt-lr{display:none!important}}",
  "@media(prefers-reduced-motion:reduce){.rtt-lr{transition:none}}",
].join("") + "</style>";

const RAIL = (side, sel) => `<aside class="rtt-lr rtt-lr--${side}" id="rtt-lr-${side}" aria-label="Advertisement: tours and activities from Viator" data-lr-sel="${sel}" data-nosnippet><p class="rtt-lr__k">Ad</p><div class="rtt-lr__slot"></div><p class="rtt-lr__d">Rally may earn a commission if you book</p></aside>`;
export const LR_BOX = RAIL("l", "banner1") + RAIL("r", "banner3");

/* The browser side. Plain ES5. */
export const LR_JS = [
  "(function(w,d){",
  "if(w.__rttLr)return;w.__rttLr=1;",
  'var H=d.documentElement,PID="' + LR_PARTNER + '",CAMPAIGN="' + LR_CAMPAIGN + '",SRC="https://partners.vtrcdn.com/static/scripts/banners/banners.js";',
  'var rails=[d.getElementById("rtt-lr-l"),d.getElementById("rtt-lr-r")].filter(function(x){return!!x});if(!rails.length)return;',
  "function off(){rails.forEach(function(a){a.hidden=true})}",
  'function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}',
  'function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p)}catch(e){}}',
  'var mq=w.matchMedia?w.matchMedia("(min-width:' + LR_MIN_W + "px) and (min-height:" + LR_MIN_H + 'px)"):null,open=0;',
  "function go(){",
  "if(open)return;if(noAds()){off();return}",
  "if(!mq||!mq.matches)return;",   // no room beside the page: nothing is loaded; a later resize tries again
  "open=1;",
  "rails.forEach(function(a){",
  'var b=d.createElement("div");b.setAttribute("data-id","viator-banner");b.setAttribute("data-partner-id",PID);b.setAttribute("data-url","https://www.viator.com/");',
  'b.setAttribute("data-banner-width","120");b.setAttribute("data-banner-height","600");b.setAttribute("data-banner-language","en");',
  'b.setAttribute("data-banner-selection",a.getAttribute("data-lr-sel"));b.setAttribute("data-campaign",CAMPAIGN);',
  'a.querySelector(".rtt-lr__slot").appendChild(b)});',
  'var s=d.createElement("script");s.async=true;s.src=SRC;s.onerror=off;',
  "s.onload=function(){rails.forEach(function(a){",
  'var l=a.querySelector(".rtt-lr__slot a[href]"),im=a.querySelector(".rtt-lr__slot img");if(!l||!im){a.hidden=true;return}',
  'im.setAttribute("width","120");im.setAttribute("height","600");im.alt="Viator: tours and activities (opens in a new tab)";l.rel="sponsored noopener";',
  'var P={placement:a.id==="rtt-lr-l"?"live_rail_left":"live_rail_right",banner_size:"120x600",link_kind:"home",page_path:location.pathname},seen=0;',
  'function hit(e){if(e.type==="auxclick"&&e.button!==1)return;ga("viator_banner_click",{placement:P.placement,banner_size:P.banner_size,link_kind:P.link_kind,page_path:P.page_path,transport_type:"beacon"})}',
  'l.addEventListener("click",hit);l.addEventListener("auxclick",hit);a.classList.add("is-on");',
  'if("IntersectionObserver"in w){var vo=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++)if(es[j].isIntersecting&&!seen){seen=1;vo.disconnect();ga("viator_banner_view",P)}},{threshold:0.5});vo.observe(a)}',
  "})};d.body.appendChild(s);",
  // step aside for the footer
  'var f=d.querySelector("footer");if(f&&"IntersectionObserver"in w){new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;rails.forEach(function(a){a.classList.toggle("is-away",on)})},{rootMargin:"0px 0px -120px 0px"}).observe(f)}',
  "}",
  "function arm(){(w.rttAdGate||function(f){f()})(go)}",
  'if(d.readyState==="complete")arm();else w.addEventListener("load",arm);',
  'if(mq){var again=function(){if(!open&&mq.matches)arm()};if(mq.addEventListener)mq.addEventListener("change",again);else if(mq.addListener)mq.addListener(again)}',
  "})(window,document);",
].join("\n");

/* Added once, just before </body> (the rails are fixed, so they must not sit inside a block the site transforms). */
export function liveRails(html) {
  const out = String(html);
  if (out.includes('id="rtt-lr-l"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  return out.slice(0, b) + LR_CSS + LR_BOX + `<script data-cfasync="false" id="rtt-lr-js">${LR_JS}</script>` + out.slice(b);
}
