/* AdSense off (Dec 18 2026, the day Mediavine launched).

   Matt: "we are goog to go with media vine ... we can remove adsense and go live if we do it before 3PM today. Can you
   remove adsense on the site and clear cache and follow instructions?"
   Mediavine: "Feel free to remove any existing ads at this point. Once this is complete, please clear your site's
   cache and let us know."

   AdSense was in many places: the Squarespace header ("RTT AdSense v3", "RTT AdSense extras v1", "RTT ad speed-up v1",
   "RTT ad-blocking recovery v1"), seven modules of this Worker that load Google's script themselves (adspot,
   church-page, experiences, guide-page, hubads, museum-lean, trains), the Christmas Live player ad (liveads), shared
   script files already in visitors' caches for up to a year (/rtt/s/), and code outside this repo (the rally-social
   player). One switch here turns all of it off on every page the Worker serves, so nothing is missed on launch day:

   1. In the page (adsenseOff):
      - the two header blocks that only serve AdSense leave the page: "RTT ad speed-up v1" (the early download of
        Google's script) and "RTT ad-blocking recovery v1" (Google's consent and recovery library; Mediavine runs its
        own);
      - the header's AdSense loader line is taken out, and any plain <script src="...adsbygoogle.js"> tag;
      - AS_OFF goes in as the first thing in <head>.
   2. In the browser (AS_OFF, before any other script):
      - a script whose address is Google's AdSense script or its consent library is never requested, whoever asks for
        it (a module, a cached file, the player). The script element gets an "error" event instead, which is what an ad
        blocker produces, so each module's own tidy-up for blocked ads runs.
      - every AdSense <ins> is taken out as it appears. Its container, when it is one of the site's display ad
        containers (aside.rtt-ad, not a house ad), loses the "Advertisement" label and becomes a plain Mediavine slot
        (rtt-ad--mv: no room until Mediavine fills it; src/mediavine.js tags it mv-ad-slot where Mediavine is allowed).
        These are the same places Jacob at Mediavine reviewed. Any other wrapper (.cp-ad, an "Advertisement" region) is
        hidden.

   The placement code in the header ("RTT AdSense v3" and "extras") stays for now on purpose: it makes the containers
   that are Mediavine's slots. Follow-up, after launch has settled: delete the AdSense code itself from the modules and
   the header, then this file. To turn AdSense back on in an emergency: ADSENSE_OFF = false.
   test/adsenseoff.test.mjs, docs/mediavine.md */

export const ADSENSE_OFF = true;

// the header's loader line (the same text as ADS_LOAD_OLD in hubads.js; the test checks they match)
export const AS_LOAD = "(w.rttAdGate||function(f){f()})(function(){d.head.appendChild(s)});";
export const AS_LOAD_OFF = "/* AdSense off: Mediavine launch, Dec 18 2026 (src/adsense-off.js) */";
export const AS_BLOCKS = [
  ["<!-- RTT ad speed-up v1", "<!-- /RTT ad speed-up v1 -->"],
  ["<!-- RTT ad-blocking recovery v1", "<!-- /RTT ad-blocking recovery v1 -->"],
];
const AS_TAG = /<script\b[^>]*\bsrc=["'](?:https?:)?\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*["'][^>]*>\s*<\/script>/gi;

export const AS_OFF = `<script data-cfasync="false" data-rtt-inline id="rtt-as-off">(function(w,d){
if(w.__rttAsOff)return;w.__rttAsOff=1;w.rttAdsenseOff=1;
var RE=/pagead2\\.googlesyndication\\.com\\/pagead\\/js\\/adsbygoogle\\.js|fundingchoicesmessages\\.google\\.com\\/i\\/(?:ca-)?pub-/;
function fail(el){setTimeout(function(){try{el.dispatchEvent(new Event("error"))}catch(e){}},0)}
try{var P=w.HTMLScriptElement&&w.HTMLScriptElement.prototype,D=P&&Object.getOwnPropertyDescriptor(P,"src");
if(D&&D.set&&D.configurable)Object.defineProperty(P,"src",{configurable:true,enumerable:D.enumerable,get:D.get,set:function(v){
if(RE.test(String(v))){try{this.setAttribute("data-rtt-as-off","1")}catch(e){}fail(this);return}
D.set.call(this,v)}})}catch(e){}
var HOUSE=/\\brtt-ad--(book|gg|lf)\\b/;
function fix(i){if(!i||i.__rttOff)return;i.__rttOff=1;
var a=i.closest?i.closest("aside.rtt-ad"):null;
if(a&&!HOUSE.test(a.className)&&!a.querySelector("[data-book-ad]")){
var l=a.querySelectorAll(".rtt-ad__label");for(var k=0;k<l.length;k++)if(l[k].parentNode)l[k].parentNode.removeChild(l[k]);
if(i.parentNode)i.parentNode.removeChild(i);
a.classList.add("rtt-ad--mv","rtt-as-off");if(!a.getAttribute("aria-label"))a.setAttribute("aria-label","Advertisement");return}
var b=i.closest?i.closest('.cp-ad,[aria-label^="Advertisement"]'):null;
if(b&&b!==d.body&&b!==d.documentElement){b.setAttribute("data-rtt-as-off","1");b.style.setProperty("display","none","important");return}
i.style.setProperty("display","none","important")}
function scan(r){if(!r||r.nodeType!==1)return;if(r.tagName==="INS"){if(/\\badsbygoogle\\b/.test(r.className))fix(r);return}
var l=r.getElementsByTagName?r.getElementsByTagName("ins"):[];if(!l.length)return;l=[].slice.call(l);
for(var k=0;k<l.length;k++)if(/\\badsbygoogle\\b/.test(l[k].className))fix(l[k])}
try{new MutationObserver(function(m){for(var x=0;x<m.length;x++){var n=m[x].addedNodes;for(var y=0;y<n.length;y++)scan(n[y])}}).observe(d.documentElement,{childList:true,subtree:true})}catch(e){}
function all(){scan(d.documentElement)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",all);else all();
})(window,document)</script><style id="rtt-as-off-css">ins.adsbygoogle{display:none!important}aside.rtt-ad.rtt-as-off{min-height:0!important;height:auto!important;width:auto!important;max-width:100%!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}aside.rtt-ad.rtt-as-off:not(:has(*)){height:0!important;margin:0!important;overflow:hidden!important}</style>`;

export function adsenseOff(html) {
  let out = String(html);
  if (!ADSENSE_OFF || out.includes('id="rtt-as-off"')) return out;
  const hd = out.match(/<head\b[^>]*>/i);
  if (!hd) return out;
  for (const [a, b] of AS_BLOCKS) {
    const i = out.indexOf(a); if (i < 0) continue;
    const j = out.indexOf(b, i); if (j < 0 || j - i > 20000) continue;
    out = out.slice(0, i) + out.slice(j + b.length);
  }
  if (out.includes(AS_LOAD)) out = out.split(AS_LOAD).join(AS_LOAD_OFF);
  out = out.replace(AS_TAG, "");
  const at = out.indexOf(hd[0]) + hd[0].length;
  return out.slice(0, at) + AS_OFF + out.slice(at);
}
