/* One in-feed ad spot, placed in a page's HTML (Dec 9 2026, Matt: "put an ad between book christmas train instantly
   and the main box", after the same request for the events hub and Christmas Live that day).

   The site's in-feed AdSense unit (fluid, slot 8923300643). What every spot made here does:
   - the spot (an "Advertisement" label and 120px of room) and its styles are in the page from the first paint, so the
     content under it moves as little as possible when the ad arrives;
   - Google's script does not download with the page for it: the <ins> is added and the ad asked for after the page has
     finished loading, once the spot is within 600px of the screen;
   - the <ins> is not left waiting in the page, where another script's plain adsbygoogle.push() would fill it;
   - never for ad-free pass holders or the kids view (the site's ad gate, rttAdGate, and their page classes);
   - no ad from Google, or a browser that blocks ads: the room is given back.
   cls must not be rtt-ad--top, rtt-ad--live, rtt-ad--flow, rtt-ad--city or rtt-ad--ftop: the site's own ad code uses
   those. The events hub (hubads.js) and Christmas Live (livelink.js) carry their own copies of this, written first. */
const PUB = "ca-pub-9969492367151468", SLOT = "8923300643", KEY = "-hh+z+68-1u-8p";
export function adSpot({ id, cls, css = "", event }) {
  const c = `aside.${cls}`;
  return `<style id="${id}-css">${c}{display:block;box-sizing:border-box;min-height:120px;text-align:left;${css}}${c} .rtt-ad__label{margin:0 0 6px!important;font:700 11px/1.6 Nunito,system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#8a7f77!important}${c}:has(ins[data-ad-status="unfilled"]),html.rtt-adfree ${c},html.rtt-kids-mode ${c},${c}[hidden]{display:none!important}@media print{${c}{display:none!important}}</style>`
    + `<aside class="rtt-ad ${cls}" id="${id}" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p></aside>`
    + `<script data-cfasync="false" id="${id}-js">(function(w,d){var b=d.getElementById("${id}"),H=d.documentElement;if(!b)return;
function lib(){if(d.querySelector('script[src*="adsbygoogle.js"]'))return;var s=d.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUB}";d.head.appendChild(s)}
function go(){(w.rttAdGate||function(f){f()})(function(){if(b.getAttribute("data-on")||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode"))return;b.setAttribute("data-on","1");
b.insertAdjacentHTML("beforeend",'<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="${KEY}" data-ad-client="${PUB}" data-ad-slot="${SLOT}"></ins>');lib();
try{if(w.rttAdPush)w.rttAdPush(b);else(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}
try{w.gtag&&w.gtag("event","${event}")}catch(e){}
setTimeout(function(){var i=b.querySelector("ins");if(i&&!i.getAttribute("data-adsbygoogle-status")&&!i.firstChild)b.hidden=true},9000)})}
function arm(){if(!w.IntersectionObserver)return go();var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){io.disconnect();go();return}},{rootMargin:"600px 0px"});io.observe(b)}
if(d.readyState==="complete")arm();else w.addEventListener("load",arm)})(window,document);</script>`;
}
