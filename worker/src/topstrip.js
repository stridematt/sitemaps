import { swapEach } from "./onepass.js";
/* The phone strip at the top of every page says "Remove Ads" and opens the ad-free pass page (Dec 9 2026).

   Matt, Dec 9: "change the free christmas live app on mobile to a banner that say remove ads and links to
   https://www.rallytakesthetrain.com/ad-free".

   Squarespace's header code (block "RTT header: Free Christmas Live App button", style rtl-hb-css and the script after
   it) draws a 40px strip, a.rtl-ms, across the top of every page on phones (under 800px wide). It said "Free Christmas
   Live App" and opened Christmas Live. Nothing changes in Squarespace: stripAds rewrites that script on its way through
   the Worker, so the same strip, in the same place and the same colours, now says "Remove Ads" and opens /ad-free.

   - Pass holders never see it: the strip is not drawn when the pass check has already marked the reader (the class
     rtt-adfree, or the pass check's own notes rtt-af-v and rtt-adfree in the browser's storage), and it is taken away,
     with the room it held, if the pass is confirmed after the page has drawn.
   - Not drawn on /ad-free itself. As before, not on Christmas Live, in the cart or checkout, or in the installed app.
   - Clicks: nav_remove_ads_click with where "strip" (the header's Remove Ads link sends the same event; headnav.js).
     The strip no longer sends live_header_click with placement mobile_strip.
   - The red "live" dot is gone from the strip; it belongs to Christmas Live.

   Every string below occurs exactly once in the header script. If Squarespace's copy ever changes so that one is
   missing or repeated, the script is left exactly as it is (the old strip), never half changed.

   Where it runs: mdTopBar (every page, in discover) and the start of externalize (pages whose scripts are moved into
   /rtt/s/ files before discover sees them: the city guides' this-weekend pages), both in src/index.js.

   To put the Christmas Live strip back: make stripAds return its argument. */
var PASS = "(d.documentElement.classList.contains('rtt-adfree')||(function(){try{return sessionStorage.getItem('rtt-af-v')==='1'||!!localStorage.getItem('rtt-adfree')}catch(e){return false}})())";
var LATE = "try{var mo=new MutationObserver(function(){if(d.documentElement.classList.contains('rtt-adfree')){mo.disconnect();d.documentElement.classList.remove('rtl-has-ms');ms.parentNode&&ms.parentNode.removeChild(ms)}});mo.observe(d.documentElement,{attributes:true,attributeFilter:['class']})}catch(e){}";
export var STRIP_ADS = [
  // where: not on the pass page, and not for a pass holder
  ["ok=w.top===w&&p0!=='/christmas-live-around-the-world'&&",
   "ok=w.top===w&&p0!=='/christmas-live-around-the-world'&&p0!=='/ad-free'&&!" + PASS + "&&"],
  // the link
  ["ms.href=U;", "ms.href='/ad-free';"],
  ["ms.setAttribute('aria-label','Free Christmas Live app: watch Christmas live around the world');",
   "ms.setAttribute('aria-label','Remove Ads');"],
  // the words, and the strip leaves if the pass is confirmed after it is drawn
  ["ms.innerHTML='<span class=\"rtl-rec\" aria-hidden=\"true\"></span><span>Free <em>Christmas</em><b class=\"g\"></b> <em>Live</em> App</span><i aria-hidden=\"true\">&rarr;</i>';",
   "ms.innerHTML='<span>Remove <em>Ads</em></span><i aria-hidden=\"true\">&rarr;</i>';" + LATE],
  // the click
  ["w.gtag('event','live_header_click',{placement:'mobile_strip'})",
   "w.gtag('event','nav_remove_ads_click',{where:'strip'})"]
];
/* Dec 19 2026, Matt: "on mobile can we remove the "remove ads" banner at the top. It is loading in slow on scroll."
   STRIP_ON = false: the header script decides "no strip" before anything is painted, so the strip is not drawn and no
   room is held for it (the 40px at the top of the page and the header's 42px offset both hang off the class rtl-has-ms,
   which is then never set). The header's own Remove Ads / pass link and the phone menu are untouched. To bring the strip
   back: STRIP_ON = true. */
export const STRIP_ON = false;
const STRIP_OK = "ok=w.top===w&&";
export function stripAds(html, on = STRIP_ON) {
  if (!html || !html.includes("ms.className='rtl-ms'")) return html;
  const out = swapEach(html, STRIP_ADS);   // Dec 14 2026 (build CPU): one pass (src/onepass.js), same result
  if (on || out.split(STRIP_OK).length !== 2) return out;
  return out.replace(STRIP_OK, "ok=false&&w.top===w&&");
}
