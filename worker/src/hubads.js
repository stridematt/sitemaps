/* Dec 4 2026 (Matt: "remove those banner ads and the Rally live block from this page. I want ads inserted when users are
   taking action. Don't weigh the page down."). The events hub only (/christmas-events-for-kids):
   1. hubAdsLean: takes the banner and promo blocks out of the page (the Rally house banner, the live globe promo banner, the expired Black Friday cards and pop-up, the book cards, the house
      promos, the AdSense extras), stops the early download of Google's ad script, and keeps AdSense from loading
      with the page: the AdSense block now waits for window.rttHubAdLoad(), and the page's own in-content banners are off.
   2. HUB_ADS_JS: the first time a visitor uses a feature (types in the search, taps Near me, a quick chip, a day, a kind,
      the map, a share link with a search in it), Google's script loads (the first view, which lists popular cities, never does); when results show, one in-feed ad (AdSense unit
      8923300643) goes in after the first group of results. A re-render keeps the same ad (no new request) for 25
      seconds; after that a new search can bring a new one, at most 4 per visit. Ad-free pass holders and the kids view
      never get one (rttAdGate). */
const BLOCKS = [
  ["<!-- RTT Black Friday top card", "<!-- /RTT Black Friday top card -->"],
  ["<!-- RTT ad speed-up v1", "<!-- /RTT ad speed-up v1 -->"],
  ["<!-- RTT AdSense extras v1", "<!-- /RTT AdSense extras v1 -->"],
  ["<!-- RTT house promos v1", "<!-- /RTT house promos v1 -->"],
  ["<!-- Rally house ad, site-wide", "<!-- /Rally house ad, site-wide -->"],
  ["<!-- RTT live globe promo v2", "<!-- /RTT live globe promo v2 -->"],
  ["<!-- Rally house ad (Dec 1, 2026)", 'rally-house-ad.billowing-wave-c5de.workers.dev/ad.js"'],   // its tag can carry a Rocket Loader type
  ["<!-- RTT book ads between events", "<!-- /RTT book ads -->"],
  ["<!-- RALLY BLACK FRIDAY KINDLE POPUP", "<!-- /RALLY BLACK FRIDAY KINDLE POPUP -->"]
];
export const ADS_LOAD_OLD = "(w.rttAdGate||function(f){f()})(function(){d.head.appendChild(s)});";
export const ADS_LOAD_NEW = "(w.rttAdGate||function(f){f()})(function(){w.rttHubAdLoad=function(){if(!s.parentNode)d.head.appendChild(s)};if(w.__rttHubWant)w.rttHubAdLoad()}); /* events hub: Google's script loads on the first use of a feature (hubads.js) */";

export function hubAdsLean(html) {
  let out = String(html);
  if (out.includes('id="rtt-hub-ads"')) return out;
  for (const [a, b] of BLOCKS) {
    const i = out.indexOf(a); if (i < 0) continue;
    let j = out.indexOf(b, i); if (j < 0 || j - i > 120000) continue;
    j += b.length;
    if (!b.endsWith(">")) { const e = out.indexOf("</script>", j); if (e < 0 || e - j > 400) continue; j = e + 9; }   // to the end of that script tag
    out = out.slice(0, i) + out.slice(j);
  }
  // AdSense: no load with the page, and none of the page's in-content banners on the hub
  if (out.includes(ADS_LOAD_OLD)) out = out.replace(ADS_LOAD_OLD, ADS_LOAD_NEW);
  out = out.replace("||p==='/christmas-events-for-kids')SLOT=", ")SLOT=");
  // the header's live line: Christmas Live (the globe on this site) instead of the YouTube Christmas Eve Express
  // subscribe button. Plain text and one link, in the line's own styles: nothing to download (Matt, Dec 4: "I want
  // Christmas Live to get traffic")
  out = out.replace(/<p class="xn-live"[^>]*>[\s\S]*?<\/p>/, HUB_LIVE_LINE);
  const b = out.lastIndexOf("</body>");
  if (b > 0) out = out.slice(0, b) + HUB_ADS_CSS + HUB_ADS_JS + out.slice(b);
  return out;
}

export const HUB_LIVE_LINE = `<p class="xn-live" data-no-subnote><span class="xn-live__t"><span class="xn-live__dot" aria-hidden="true"></span><strong>Christmas Live</strong><span class="xn-live__rest">: tree lightings, markets and Santa from cities around the world, filmed this week.</span></span> <a class="xn-live__go" href="/christmas-live-around-the-world" data-rtt-live-cta="hub_hero">Watch now<span class="xn-live__on"> on Rally&rsquo;s globe</span> <span aria-hidden="true">&rarr;</span></a></p>`;
export const HUB_ADS_CSS = `<style id="rtt-hub-ads-css">aside.rtt-ad--feed{display:block;box-sizing:border-box;margin:16px 0;padding:10px 0 12px;border-top:1px solid rgba(43,38,34,.1);border-bottom:1px solid rgba(43,38,34,.1);text-align:left}aside.rtt-ad--feed .rtt-ad__label{margin:0 0 6px!important;font:700 11px/1.6 Nunito,system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#8a7f77!important}aside.rtt-ad--feed:has(ins[data-ad-status="unfilled"]),html.rtt-adfree aside.rtt-ad--feed,html.rtt-kids-mode aside.rtt-ad--feed{display:none!important}@media print{aside.rtt-ad--feed{display:none!important}}</style>`;

export const HUB_ADS_JS = `<script data-cfasync="false" id="rtt-hub-ads">(function(w,d){
var PUB="ca-pub-9969492367151468",SLOT="8923300643",KEY="-hh+z+68-1u-8p",MAX=4,GAP=25000,want=false,n=0,last=0,box=null,tm=0;
function load(){if(want)return;want=true;w.__rttHubWant=1;if(w.rttHubAdLoad){w.rttHubAdLoad();return}
var go=function(){if(d.querySelector('script[src*="adsbygoogle.js"]'))return;var s=d.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+PUB;d.head.appendChild(s)};(w.rttAdGate||function(f){f()})(go)}
function anchor(root){var ls=root.querySelectorAll("ul.xn-list"),t=0,a=null;for(var i=0;i<ls.length;i++){var k=ls[i].children.length;t+=k;if(!a&&k>=3)a=ls[i]}if(t<4)return null;return a||ls[0]}
function mk(){var b=d.createElement("aside");b.className="rtt-ad rtt-ad--feed";b.setAttribute("aria-label","Advertisement");b.innerHTML='<p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+KEY+'" data-ad-client="'+PUB+'" data-ad-slot="'+SLOT+'"></ins>';return b}
function place(root){if(!want||d.documentElement.classList.contains("rtt-adfree")||d.documentElement.classList.contains("rtt-kids-mode"))return;var a=anchor(root);if(!a||!a.parentNode)return;
if(box&&root.contains(box))return;
var now=Date.now();if(box&&now-last<GAP){a.parentNode.insertBefore(box,a.nextSibling);return}
if(n>=MAX)return;box=mk();a.parentNode.insertBefore(box,a.nextSibling);n++;last=now;
try{if(w.rttAdPush)w.rttAdPush(box);else(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}
try{w.gtag&&w.gtag("event","hub_feed_ad",{n:n})}catch(e){}}
function watch(id){var r=d.getElementById(id);if(!r||!w.MutationObserver)return;new MutationObserver(function(){if(!want)return;clearTimeout(tm);tm=setTimeout(function(){(w.rttAdGate||function(f){f()})(function(){place(r)})},600)}).observe(r,{childList:true,subtree:true})}
function start(){watch("xn-out");watch("xn-find");
if(/[?&](q|k|w|f|c)=/.test(location.search))load(); /* a shared search opens with results: that visitor is using the search */
var q=d.getElementById("xn-q");if(q)q.addEventListener("input",function(){if(q.value.trim().length>=2)load()});
d.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-xn-near],[data-xn-try],[data-hx-kind],[data-xn-k],[data-xn-w],[data-xn-t],[data-xn-wk-go],.xn-map__stage,.xn-hint");if(t)load()},true)}
d.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("[data-rtt-live-cta]");if(l)try{w.gtag&&w.gtag("event","live_promo_click",{page_type:"hub",cta:l.getAttribute("data-rtt-live-cta"),page_path:location.pathname})}catch(x){}});
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})(window,document);</script>`;
