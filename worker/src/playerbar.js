/* Mediavine's bottom banner stays in view while the Christmas Live player is open (Dec 18 2026).

   Matt: "we are now live with mediavine. i would like to integrate into christmas live but not make it such an
   abruptive stop in between ... mediavine said its good to do. both desktop and phone", then "lets keep the video
   between then i dont want to break anything. lets do it". So the ad between videos (src/liveads.js) is NOT changed
   here, and neither is the player (the rally-social Worker's embed.js, not in this repo).

   What was happening: the player (.rgm) is a full screen layer with the highest z-index there is, so it covered
   Mediavine's sticky bottom banner (their "adhesion" unit, .adhesion_wrapper). While people watched videos, the part of
   the page they spend the most time on, no Mediavine ad was on screen.

   What this does, from outside the player: while the player is open and Mediavine's banner is docked at the bottom,
   the player ends just above the banner instead of covering it.
   - the banner is Mediavine's own unit, placed, sized, refreshed and closed by Mediavine. Nothing new is requested.
   - the ad is never on top of a video: the player sits above it, with a labelled strip between them, so the player's
     buttons are never next to the ad.
   - nothing jumps: the room is taken when the player opens. If the banner is not there (not loaded yet, closed by the
     visitor, an ad blocker), the player is full height as before, and it follows the banner if that changes.
   - never for pass holders or the kids view: with no banner there is nothing to make room for, and their classes
     switch this off anyway.
   - if the player's or Mediavine's markup changes (no .rgm, no banner docked at the bottom), nothing here runs.
   GA4: live_player_bar_view {banner_height}, once per page view.
   Off switch: PB_ON. */
import { PROMO } from "./pass-promo.js";

export const PB_ON = true;
export const PB_STRIP = 26;   // px: the labelled strip between the player and the banner
export const PB_PRICE = PROMO.code ? PROMO.now : PROMO.was;

export const PB_CSS = '<style id="rtt-pb-css">' + [
  "#rtt-pb{display:none}",
  // one below Mediavine's banner (2147483535), so the banner draws on top of the strip's dark background
  "html.rtt-pb #rtt-pb{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:2147483534;box-sizing:border-box;height:calc(var(--rtt-pb-h,0px) + " + PB_STRIP + "px);align-items:flex-start;justify-content:center;gap:8px;margin:0;padding:1px 12px 0;background:#070e22;border-top:1px solid rgba(242,193,78,.35);font:800 12px/24px Nunito,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d5dcf0}",
  "#rtt-pb a{display:inline-block;min-height:24px;padding:0 6px;color:#f2c14e;font:800 12px/24px Nunito,system-ui,sans-serif;letter-spacing:.02em;text-transform:none;text-decoration:underline;text-underline-offset:2px}",
  "#rtt-pb a:focus-visible{outline:2px solid #f2c14e;outline-offset:1px;border-radius:4px}",
  // the player ends above the banner; its card keeps its shape and is centred in the room that is left
  // align-content: without it the card sat at the top of the shorter player after the first video change (seen on the live page)
  "html.rtt-pb .rgm{bottom:calc(var(--rtt-pb-h,0px) + " + PB_STRIP + "px)!important;align-content:center}",
  "html.rtt-pb .rgm .shell{height:min(calc(92vh - var(--rtt-pb-h,0px) - " + PB_STRIP + "px),860px)}",
  // On a phone the player fills the screen: its shell is height:100% of the grid row. align-content:center (above)
  // shrinks that row to its content, so 100% became 0 and the first video opened with no height at all (Matt, Dec 18:
  // "the swipe isn't working on mobile and videos arent playing it is going strait to ads"). Phones keep the row
  // stretched, as the player had it before the bar.
  "@media(max-width:520px){html.rtt-pb .rgm{align-content:normal!important}html.rtt-pb .rgm .shell{height:100%}}",
  // On phones another script on the site (rhub, not in this repo) tucks fixed bottom bars away with
  // .rhub-absorbed{display:none!important}; that left an empty 26px gap above the banner. This strip is the banner's
  // label, so it stays whenever the banner is shown. (Pass holders and the kids view: the next rule still wins.)
  "html.rtt-pb #rtt-pb,html.rtt-pb #rtt-pb.rhub-absorbed{display:flex!important}",
  "html.rtt-adfree #rtt-pb,html.rtt-kids-mode #rtt-pb{display:none!important}",
  "@media print{#rtt-pb{display:none!important}}",
].join("") + "</style>";

export const PB_BOX = `<p id="rtt-pb" data-nosnippet><span>Advertisement</span><a href="/ad-free">Go ad-free for ${PB_PRICE}</a></p>`;

/* The browser side. Plain ES5. */
export const PB_JS = [
  "(function(w,d){",
  "if(w.__rttPb)return;w.__rttPb=1;",
  'var H=d.documentElement,on=0,seen=0,timer=null;',
  'function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}',
  'function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p)}catch(e){}}',
  // the height of Mediavine's banner, only when it is really there: shown, a banner's height, docked at the bottom
  "function banner(){",
  'var a=d.querySelector(".adhesion_wrapper,[id^=\\"adhesion_\\"][id$=\\"_wrapper\\"]");if(!a)return 0;',
  "var r=a.getBoundingClientRect(),c=w.getComputedStyle(a);",
  'if(c.display==="none"||c.visibility==="hidden"||r.height<40||r.height>170||r.width<200)return 0;',
  "if(Math.abs(r.bottom-w.innerHeight)>6)return 0;",
  "return Math.round(r.height)}",
  "function sync(){",
  'var open=!!d.querySelector(".rgm"),h=open&&!noAds()?banner():0;',
  "if(open&&!timer)timer=w.setInterval(sync,1000);",          // the banner can arrive, resize or be closed while the player is open
  "if(!open&&timer){w.clearInterval(timer);timer=null}",
  'if(h){H.style.setProperty("--rtt-pb-h",h+"px");if(!on){on=1;H.classList.add("rtt-pb");if(!seen){seen=1;ga("live_player_bar_view",{banner_height:h,page_path:location.pathname})}}}',
  'else if(on){on=0;H.classList.remove("rtt-pb")}',
  "}",
  'if("MutationObserver"in w)new MutationObserver(sync).observe(d.body,{childList:true});',   // the player is added to and removed from <body>
  'w.addEventListener("resize",sync);',
  "sync();",
  "})(window,document);",
].join("\n");

/* Added once, just before </body>. */
export function livePlayerBar(html) {
  const out = String(html);
  if (!PB_ON || out.includes('id="rtt-pb"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  return out.slice(0, b) + PB_CSS + PB_BOX + `<script data-cfasync="false" id="rtt-pb-js">${PB_JS}</script>` + out.slice(b);
}
