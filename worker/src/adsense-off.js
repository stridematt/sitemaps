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
        containers (aside.rtt-ad, not a house ad), loses the "Advertisement" label and becomes an empty slot
        (rtt-as-off: no room until Mediavine fills it; src/mediavine.js tags it mv-ad-slot where Mediavine is allowed).
        The site's own code later turns some of these into house cards (the book, gift guides): the styles here leave
        house cards alone, and any empty ad container that is not a house card takes no room.
        These are the same places Jacob at Mediavine reviewed. Any other wrapper (.cp-ad, an "Advertisement" region) is
        hidden. A display ad container that has no <ins> yet (the header fills some only when they come near the
        screen) is converted the same way, so no empty box with a reserved height is left. On the ride pages the two
        AdSense boxes (.rtt-rp__feed, .rtt-rp__ad) are hidden outright.

   The placement code in the header ("RTT AdSense v3" and "extras") stays for now on purpose: it makes the containers
   that are Mediavine's slots. Follow-up, after launch has settled: delete the AdSense code itself from the modules and
   the header, then this file. To turn AdSense back on in an emergency: ADSENSE_OFF = false.
   test/adsenseoff.test.mjs, docs/mediavine.md */

export const ADSENSE_OFF = true;
// Page copies built before this moment (1:00 PM Pacific, Dec 18 2026) may still hold AdSense or its remnants: the shared
// page cache (sharedPage in index.js) does not hand them out as the "last copy" after a deploy.
export const AS_SINCE = Date.UTC(2026, 11, 18, 21, 0, 0);

// the header's loader line (the same text as ADS_LOAD_OLD in hubads.js; the test checks they match)
export const AS_LOAD = "(w.rttAdGate||function(f){f()})(function(){d.head.appendChild(s)});";
export const AS_LOAD_OFF = "";
export const AS_BLOCKS = [
  ["<!-- RTT ad speed-up v1", "<!-- /RTT ad speed-up v1 -->"],
  ["<!-- RTT ad-blocking recovery v1", "<!-- /RTT ad-blocking recovery v1 -->"],
];
const AS_TAG = /<script\b[^>]*\bsrc=["'](?:https?:)?\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*["'][^>]*>\s*<\/script>/gi;

export const AS_OFF = `<script data-cfasync="false" data-rtt-inline id="rtt-as-off">(function(w,d){
if(w.__rttAsOff)return;w.__rttAsOff=1;w.rttOldAdsOff=1;
var G="adsby"+"google",RE=new RegExp("pagead2\\\\.googlesyn"+"dication\\\\.com\\\\/pagead\\\\/js\\\\/"+G+"\\\\.js|fundingcho"+"icesmessages\\\\.google\\\\.com\\\\/i\\\\/(?:ca-)?pub-"),CL=new RegExp("\\\\b(?:"+G+"|rttslot)\\\\b");
function fail(el){setTimeout(function(){try{el.dispatchEvent(new Event("error"))}catch(e){}},0)}
try{var P=w.HTMLScriptElement&&w.HTMLScriptElement.prototype,D=P&&Object.getOwnPropertyDescriptor(P,"src");
if(D&&D.set&&D.configurable)Object.defineProperty(P,"src",{configurable:true,enumerable:D.enumerable,get:D.get,set:function(v){
if(RE.test(String(v))){try{this.setAttribute("data-rtt-as-off","1")}catch(e){}fail(this);return}
D.set.call(this,v)}})}catch(e){}
var HOUSE=/\\brtt-ad--(book|gg|lf)\\b/;
function ours(a){return !HOUSE.test(a.className)&&!a.querySelector("[data-book-ad]")}
function conv(a){var l=a.querySelectorAll(".rtt-ad__label");for(var k=0;k<l.length;k++)if(l[k].parentNode)l[k].parentNode.removeChild(l[k]);
a.classList.add("rtt-as-off");if(!a.getAttribute("aria-label"))a.setAttribute("aria-label","Advertisement")}
function hide(b){b.setAttribute("data-rtt-as-off","1");b.style.setProperty("display","none","important")}
function bare(n){return !n.querySelector("img,iframe,a,video,button,input")&&/^(advertisement\\s*\\d*\\s*)*$/i.test((n.textContent||"").replace(/\\s+/g," ").trim())}
function fix(i){if(!i||i.__rttOff)return;i.__rttOff=1;
var a=i.closest?i.closest("aside.rtt-ad"):null;
if(a&&ours(a)){if(i.parentNode)i.parentNode.removeChild(i);conv(a);return}
var b=i.closest?(i.closest(".cp-ad,.rtt-rp__feed,.rtt-rp__ad")||i.closest('[aria-label^="Advertisement"]')):null;
i.style.setProperty("display","none","important");
if(b&&b!==d.body&&b!==d.documentElement){hide(b);return}
var n=i.parentNode,up=0;while(n&&n.nodeType===1&&up<3&&n!==d.body&&!/^(MAIN|ARTICLE|SECTION|BODY|HTML)$/.test(n.tagName)&&bare(n)){hide(n);n=n.parentNode;up++}}
function box(a){if(a.__rttOff||a.classList.contains("rtt-ad--mv")||!ours(a))return;
if(a.querySelector(".rtt-ad__label")||/^Advertisement/.test(a.getAttribute("aria-label")||"")){a.__rttOff=1;conv(a)}}
function scan(r){if(!r||r.nodeType!==1)return;if(r.tagName==="INS"){if(CL.test(r.className))fix(r);return}
var l=r.getElementsByTagName?r.getElementsByTagName("ins"):[],k;if(l.length){l=[].slice.call(l);
for(k=0;k<l.length;k++)if(CL.test(l[k].className))fix(l[k])}
if(r.tagName==="ASIDE"){if(/\\brtt-ad\\b/.test(r.className))box(r)}
else if(r.tagName==="P"&&/\\brtt-ad__label\\b/.test(r.className)){var pa=r.closest("aside.rtt-ad");if(pa)box(pa);return}
if(r.querySelectorAll){var q=r.querySelectorAll("aside.rtt-ad");for(k=0;k<q.length;k++)box(q[k])}}
try{new MutationObserver(function(m){for(var x=0;x<m.length;x++){var n=m[x].addedNodes;for(var y=0;y<n.length;y++)scan(n[y])}}).observe(d.documentElement,{childList:true,subtree:true})}catch(e){}
function all(){scan(d.documentElement)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",all);else all();
})(window,document)</script><style id="rtt-as-off-css">ins.rttslot,ins[class*="dsbygoog"],.rtt-rp__feed,.rtt-rp__ad{display:none!important}aside.rtt-ad.rtt-as-off:not(.rtt-ad--book):not(.rtt-ad--gg):not(.rtt-ad--lf){min-height:0!important;height:auto!important;width:auto!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;justify-self:stretch!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}aside.rtt-ad:not(.rtt-ad--book):not(.rtt-ad--gg):not(.rtt-ad--lf):not(:has(*)){min-height:0!important;height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}</style>`;

/* Dec 18 2026, 12:11 PM. Keyanna at Mediavine, with a screenshot of the page source (the header's "RTT AdSense v3"
   block): "Can you also remove any additional remnants of Adsense scripts as well ... please make sure to remove this
   then let me know." Nothing was loading, but the code was still in the source. asScrub takes the remnants out of what
   is served:
     - the <meta name="google-adsense-account"> tag;
     - Google's script address, wherever it is written (it becomes an empty data: script, so code that still asks for
       it gets nothing and makes no request);
     - the name of Google's ad class and queue (now "rttslot": the header's placement code keeps making its
       containers, which are Mediavine's slots, with an inert <ins class="rttslot"> that the guard takes out);
     - our publisher id;
     - the word in HTML comments (the block markers).
   The guard is added after this, and spells the names it blocks in two halves so that it is not a remnant itself. */
const AS_URL = "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
export const AS_PUB = "pub-9969492367151468";
export function asScrub(html) {
  let out = String(html);
  out = out.replace(/<meta\s+name=["']google-adsense-account["'][^>]*>\s*/gi, "");
  out = out.split("https://" + AS_URL).join("data:text/javascript,//").split("//" + AS_URL).join("data:text/javascript,//");
  out = out.split("adsbygoogle").join("rttslot");
  out = out.split("ca-" + AS_PUB).join("").split(AS_PUB).join("");
  out = out.replace(/<!--([^<]{0,3000}?)-->/g, (c) => /adsense/i.test(c) ? c.replace(/Google AdSense|AdSense|adsense/gi, "old ad") : c);
  // the word in the comments of inline scripts (whole word only, so no identifier is touched; words on the page stay)
  out = out.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, at, body) => /\bsrc\s*=|ld\+json/i.test(at) || !/AdSense/.test(body) ? m : "<script" + at + ">" + body.replace(/\bGoogle AdSense\b|\bAdSense\b/g, "old ad") + "</script>");
  return out;
}

// Dec 19 2026: the slot's side margins are 0 and it stretches. The old in-post ad style gave it "margin:34px auto", and
// inside a grid (the ride list of a state post, .rtt-gl2__list) an item with auto side margins shrinks to its content:
// the slot came out 0px wide in the middle of the column and Mediavine's 300px ad hung off the right edge, so
// https://www.rallytakesthetrain.com/blog/christmas-train-ride-california was 515px wide on a 430px phone and scrolled
// sideways. In an ordinary column the slot fills the width either way, so nothing changes there.
export function adsenseOff(html) {
  let out = String(html);
  if (!ADSENSE_OFF) return out;
  if (out.includes('id="rtt-as-off"')) {
    if (out.includes(AS_OFF)) return out;
    // a stored copy with an earlier version of the guard (weekend pages are kept for days): swap in this one
    const i = out.lastIndexOf("<script", out.indexOf('id="rtt-as-off"')), c = out.indexOf('<style id="rtt-as-off-css">', i), e = c < 0 ? -1 : out.indexOf("</style>", c);
    if (i < 0 || c < 0 || e < 0 || c - i > 9000) return out;
    return asScrub(out.slice(0, i) + out.slice(e + 8)).replace(/(<head\b[^>]*>)/i, "$1" + AS_OFF.replace(/\$/g, "$$$$"));
  }
  const hd = out.match(/<head\b[^>]*>/i);
  if (!hd) return out;
  for (const [a, b] of AS_BLOCKS) {
    const i = out.indexOf(a); if (i < 0) continue;
    const j = out.indexOf(b, i); if (j < 0 || j - i > 20000) continue;
    out = out.slice(0, i) + out.slice(j + b.length);
  }
  if (out.includes(AS_LOAD)) out = out.split(AS_LOAD).join(AS_LOAD_OFF);
  out = out.replace(AS_TAG, "");
  out = asScrub(out);
  const at = out.indexOf(hd[0]) + hd[0].length;
  return out.slice(0, at) + AS_OFF + out.slice(at);
}
