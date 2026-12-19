/* Christmas Live: "Get the app" in the video player (Dec 18 2026).

   Matt: "how can we incldeu the download app butotn into the player", then "lets check it and see if it wors. make it
   perfect". Christmas Live installs as a web app; the button for it ("Add to Home Screen" on phones, "Install as an
   app" on a computer whose browser offers it) sits under the globe, where someone watching videos never sees it.

   This adds one button, Get the app, to each video's action row, after the event link. On a phone that row's second
   line held only "Plan a visit", so nothing gets taller. It does not install anything itself: it presses the globe's
   own button (.rally-globe .keep .ki), so the behaviour is the globe's, unchanged:
   - a browser that can install it (Chrome, Edge, Android): the browser's own install window opens over the video,
     and the video stays where it is;
   - anywhere else (iPhone and iPad): the player closes and the page moves to the globe's short instructions
     ("Tap the Share button in your browser, then choose Add to Home Screen").
   The button is only there when the globe's own button is: not on a computer that cannot install it, and not for
   someone already using the installed app. Pass holders and the kids view get it too (it is not an ad).

   The globe and its player belong to the rally-social Worker's embed.js and are not changed: a button is added to
   the action row, the way Search events is (src/livesearch.js), and the globe's button is pressed, not replaced. */
import { liveActs } from "./liveacts.js";

export const LAPP_LABEL = "Get the app";
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 7.5v6.5m-2.6-2.4L12 14.2l2.6-2.6"/><path d="M10.4 18h3.2"/></svg>';

export const LAPP_CSS = '<style id="rtt-lapp-css">' + [
  ".rgm .rlapp-btn{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;min-height:40px;border:0;border-radius:999px;background:rgba(11,21,48,.62);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7);color:#fff;font:inherit;font-weight:800;font-size:.85rem;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}",
  ".rgm .rlapp-btn svg{width:16px;height:16px;flex:none}",
  ".rgm .rlapp-btn:hover{background:rgba(11,21,48,.8)}",
  ".rgm .rlapp-btn:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}",
  ".rgm .rlapp-btn[hidden]{display:none}",
  "@media (pointer:coarse){.rgm .rlapp-btn{min-height:44px}}",
  "@media (forced-colors:active){.rgm .rlapp-btn{border:2px solid ButtonText}}",
].join("") + "</style>";

export const LAPP_JS = [
  "(function(w,d){",
  "if(w.__rttLapp)return;w.__rttLapp=1;",
  "function ga(n,p){try{if(typeof w.gtag===\"function\")w.gtag(\"event\",n,p||{})}catch(e){}}",
  // can this browser open its own install window? (the globe keeps the event; this only notes that it came)
  "var canPrompt=0;w.addEventListener(\"beforeinstallprompt\",function(){canPrompt=1;paint()});w.addEventListener(\"appinstalled\",function(){canPrompt=0;setTimeout(paint,60)});",
  "function ki(){return d.querySelector(\".rally-globe .keep .ki\")}",
  "function on(){var k=ki();return !!(k&&!k.hidden)}",
  "function paint(){var bs=d.querySelectorAll(\".rgm .rlapp-btn\"),o=on();for(var i=0;i<bs.length;i++)bs[i].hidden=!o}",
  "function go(m){",
  "var k=ki();if(!k||k.hidden)return;",
  // the browser's own window goes over everything: press the globe's button and leave the video alone
  "if(canPrompt){ga(\"live_player_app_click\",{method:\"install_prompt\"});try{k.click()}catch(e){}return}",
  // instructions live under the globe: close the player, open them (the globe's button closes them if they are already
  // open), and bring the instructions themselves to the middle of the screen, clear of the bell in the corner
  "ga(\"live_player_app_click\",{method:\"steps\"});",
  "var x=m&&m.querySelector(\".x\");try{if(x)x.click()}catch(e){}",
  "setTimeout(function(){var km=d.querySelector(\".rally-globe .keep .km\"),open=km&&!km.hidden&&/Home\\s?Screen|Install/i.test(km.textContent||\"\");",
  "try{if(!open)k.click()}catch(e){}",
  "var km2=d.querySelector(\".rally-globe .keep .km\"),box=(km2&&!km2.hidden?km2:null)||d.querySelector(\".rally-globe .keep\")||k;try{box.scrollIntoView({block:\"center\",behavior:(w.matchMedia&&w.matchMedia(\"(prefers-reduced-motion:reduce)\").matches)?\"auto\":\"smooth\"})}catch(e){try{box.scrollIntoView()}catch(_){}}",
  "try{k.focus({preventScroll:true})}catch(e){}},140);",
  "}",
  "function add(m){",
  "var pls=m.querySelectorAll(\"a.pl\");",
  "for(var i=0;i<pls.length;i++){var acts=pls[i].parentNode;if(!acts||acts.querySelector(\".rlapp-btn\"))continue;",
  "var b=d.createElement(\"button\");b.type=\"button\";b.className=\"rlapp-btn\";b.hidden=!on();b.innerHTML=" + JSON.stringify(ICON + "<span>" + LAPP_LABEL + "</span>") + ";",
  "b.addEventListener(\"click\",function(e){e.preventDefault();e.stopPropagation();go(m)});",
  "acts.appendChild(b);}",
  "}",
  "function scan(){var ms=d.querySelectorAll(\".rgm\");for(var i=0;i<ms.length;i++)add(ms[i]);paint()}",
  "var t=0;function soon(){if(t)return;t=setTimeout(function(){t=0;scan()},60)}",
  "function start(){scan();try{new MutationObserver(soon).observe(d.body,{childList:true,subtree:true})}catch(e){}}",
  "if(d.body)start();else d.addEventListener(\"DOMContentLoaded\",start);",
  "})(window,document);",
].join("\n");

export function liveApp(html) {
  const out = String(html);
  if (out.includes('id="rtt-lapp-js"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  const h = out.indexOf("</head>");
  const head = h > 0 ? out.slice(0, h) + LAPP_CSS + out.slice(h, b) : out.slice(0, b);
  // liveActs (src/liveacts.js): on phones the action row, now four buttons long, is one line that slides
  return liveActs(head + `<script data-cfasync="false" id="rtt-lapp-js">${LAPP_JS}</script>` + out.slice(b));
}
