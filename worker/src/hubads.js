/* Dec 4 2026 (Matt: "remove those banner ads and the Rally live block from this page. I want ads inserted when users are
   taking action. Don't weigh the page down."). The events hub only (/christmas-events-for-kids):
   1. hubAdsLean: takes the banner and promo blocks out of the page (the Rally house banner, the live globe promo banner, the expired Black Friday cards and pop-up, the book cards, the house
      promos, the AdSense extras), stops the early download of Google's ad script, and keeps AdSense from loading
      with the page: the AdSense block now waits for window.rttHubAdLoad(), and the page's own in-content banners are off.
   2. HUB_ADS_JS: the first time a visitor uses a feature (types in the search, taps Near me, a quick chip, a day, a kind,
      the map, a share link with a search in it), Google's script loads (the first view, which lists popular cities, never does); when results show, one in-feed ad (AdSense unit
      8923300643) goes in after the first group of results. A re-render keeps the same ad (no new request) for 25
      seconds; after that a new search can bring a new one, at most 4 per visit (since Dec 12 at the end of the results, see 4). Ad-free pass holders and the kids view
      never get one (rttAdGate).
   3. Dec 9 2026 (Matt: "install this ad on the main christmas events page between the blue section and where they
      search", with the AdSense code for the same in-feed unit): HUB_TOP_AD goes into the page between the night
      scene (#xn-night) and the search ticket (#find). This one is there on the first view. To keep the page light it
      is filled only after the page has finished loading, and only once it is within 600px of the screen (at once on
      a computer, on the way down on a phone); Google's script still does not download with the page. On a computer
      its space (130px) is kept from the first paint, so the search box does not jump when the ad arrives. Pass
      holders and the kids view never see it or its space; a visitor whose browser blocks ads has the space removed.
   4. Dec 12 2026 (Matt: "qa and resolve the mobile tapping issue", after watching a visitor struggle to tap on a phone):
      the in-feed ad went in after the first group of results about half a second after a tap on a chip, then grew
      when Google filled it, so the cards under the visitor's thumb jumped down 80 to 300px. It now goes at the end of
      the results (below every card), so nothing a visitor is about to tap moves. On phones the top ad's space is kept
      from the first paint too (170px: the fluid unit fills at about 123px plus its label), as computers already had. */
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

// The top ad: its styles travel with it (the hub's other ad styles are at the end of the page, too late for this spot).
// The <ins> itself is added by the script when the ad is asked for, not here: an unfilled <ins> waiting in the page
// would be taken by the next plain adsbygoogle.push() from any other code. The class is rtt-ad--hub because the
// site's own ad code already uses rtt-ad--top for its 728px banner.
export const HUB_TOP_AD = `<style id="rtt-hub-top-css">aside.rtt-ad--hub{display:block;box-sizing:border-box;margin:18px 0 30px;padding:0 0 12px;border-bottom:1px solid rgba(43,38,34,.1);text-align:left}aside.rtt-ad--hub .rtt-ad__label{margin:0 0 6px!important;font:700 11px/1.6 Nunito,system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#8a7f77!important}aside.rtt-ad--hub{min-height:170px}@media (min-width:760px){aside.rtt-ad--hub{min-height:130px}}aside.rtt-ad--hub:has(ins[data-ad-status="unfilled"]),html.rtt-adfree aside.rtt-ad--hub,html.rtt-kids-mode aside.rtt-ad--hub,aside.rtt-ad--hub[hidden]{display:none!important}@media print{aside.rtt-ad--hub{display:none!important}}</style><aside class="rtt-ad rtt-ad--hub" id="rtt-hub-top" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p></aside>`;

export function hubAdsLean(html) {
  let out = String(html);
  if (out.includes('id="rtt-hub-ads"')) return out;
  // the top ad: between the night scene and the search ticket (only where the page has both, in that order)
  { const nt = out.indexOf('id="xn-night"'), tk = nt < 0 ? -1 : out.indexOf('<div class="xn-ticket"', nt);
    if (tk > 0 && !out.includes('id="rtt-hub-top"')) out = out.slice(0, tk) + HUB_TOP_AD + out.slice(tk); }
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
function load(){if(want)return;want=true;lib()}
function lib(){w.__rttHubWant=1;if(w.rttHubAdLoad){w.rttHubAdLoad();return}
var go=function(){if(d.querySelector('script[src*="adsbygoogle.js"]'))return;var s=d.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+PUB;d.head.appendChild(s)};(w.rttAdGate||function(f){f()})(go)}
function anchor(root){var ls=root.querySelectorAll("ul.xn-list"),t=0,a=null;for(var i=0;i<ls.length;i++){var k=ls[i].children.length;t+=k;if(!a&&k>=3)a=ls[i]}if(t<4)return null;return a||ls[0]}
function mk(){var b=d.createElement("aside");b.className="rtt-ad rtt-ad--feed";b.setAttribute("aria-label","Advertisement");b.innerHTML='<p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+KEY+'" data-ad-client="'+PUB+'" data-ad-slot="'+SLOT+'"></ins>';return b}
function place(root){if(!want||d.documentElement.classList.contains("rtt-adfree")||d.documentElement.classList.contains("rtt-kids-mode"))return;var a=anchor(root);if(!a||!a.parentNode)return;
if(box&&root.contains(box))return;
var now=Date.now();if(box&&now-last<GAP){root.appendChild(box);return}
if(n>=MAX)return;box=mk();root.appendChild(box);n++;last=now;
try{if(w.rttAdPush)w.rttAdPush(box);else(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}
try{w.gtag&&w.gtag("event","hub_feed_ad",{n:n})}catch(e){}}
function watch(id){var r=d.getElementById(id);if(!r||!w.MutationObserver)return;new MutationObserver(function(){if(!want)return;clearTimeout(tm);tm=setTimeout(function(){(w.rttAdGate||function(f){f()})(function(){place(r)})},600)}).observe(r,{childList:true,subtree:true})}
function start(){watch("xn-out");watch("xn-find");
if(/[?&](q|k|w|f|c)=/.test(location.search))load(); /* a shared search opens with results: that visitor is using the search */
var q=d.getElementById("xn-q");if(q)q.addEventListener("input",function(){if(q.value.trim().length>=2)load()});
d.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-xn-near],[data-xn-try],[data-hx-kind],[data-xn-k],[data-xn-w],[data-xn-t],[data-xn-wk-go],.xn-map__stage,.xn-hint");if(t)load()},true)}
d.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("[data-rtt-live-cta]");if(l)try{w.gtag&&w.gtag("event","live_promo_click",{page_type:"hub",cta:l.getAttribute("data-rtt-live-cta"),page_path:location.pathname})}catch(x){}});
/* the top ad (between the night scene and the search): filled once the page has loaded and the spot is near the screen */
function top(){var b=d.getElementById("rtt-hub-top"),H=d.documentElement;if(!b||b.getAttribute("data-on"))return;
var go=function(){(w.rttAdGate||function(f){f()})(function(){if(b.getAttribute("data-on")||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode"))return;b.setAttribute("data-on","1");b.insertAdjacentHTML("beforeend",'<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+KEY+'" data-ad-client="'+PUB+'" data-ad-slot="'+SLOT+'"></ins>');lib();
try{if(w.rttAdPush)w.rttAdPush(b);else(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}
try{w.gtag&&w.gtag("event","hub_top_ad")}catch(e){}
/* Google's script never reached this slot (an ad blocker, no connection): give the space back */
setTimeout(function(){var i=b.querySelector("ins");if(i&&!i.getAttribute("data-adsbygoogle-status")&&!i.firstChild)b.hidden=true},9000)})};
if(!w.IntersectionObserver)return go();
var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){io.disconnect();go();return}},{rootMargin:"600px 0px"});io.observe(b)}
if(d.readyState==="complete")top();else w.addEventListener("load",top);
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})(window,document);</script>`;
