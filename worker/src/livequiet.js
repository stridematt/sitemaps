/* Christmas Live: the page goes quiet behind the video player (Dec 18 2026).

   Matt: "make speed improvements to video player and mobile experience". Measured on the live page at phone size with
   the processor slowed four times: after a tap on a video the phone spent most of its time not on the video but on the
   page underneath it. The globe keeps turning and redrawing (its d3 drawing, its snow, its train) although on a phone
   the player covers the whole screen, and that work was in the way of the video starting.

   While the player is open:
   - on phones (520px and narrower, where the player fills the screen) the globe is not drawn: visibility:hidden. It
     keeps its place, so nothing moves and the page is where it was when the player closes;
   - any preview video in the globe that is playing is paused, and started again when the player closes.
   Measured over six runs each way (same page, same video, 9.5 seconds from the tap):
     time the phone was too busy to respond   before 6.7 to 7.1 s   with this 4.5 to 5.3 s   (every run)
     time until the video was playing         2.0 to 4.1 s either way: it depends on the video file arriving from
                                              Instagram's servers, and this does not change that
   So this makes the player answer taps and swipes sooner and leaves more of the phone for the video; it does not by
   itself make the first video appear sooner. (opacity:0 was tried first because it leaves focus alone; it gave no
   gain at all.)

   The globe is shown again a moment BEFORE the player closes (on its close button, Escape, the Back button), not
   after, because the player hands keyboard focus back to the card that opened it and a hidden card cannot take it.
   If the player does not close after all, the globe is hidden again.

   Nothing in the globe's own code is changed (rally-social's embed.js): one class on <html>, one rule, and pause/play
   on its preview videos. Computers and tablets, where the globe shows dimmed around the player, keep it. */
export const LQ_CSS = '<style id="rtt-lq-css">@media (max-width:520px){html.rtt-pv-on .rally-globe{visibility:hidden}}</style>';
export const LQ_JS = [
  "(function(w,d){",
  "if(w.__rttLq)return;w.__rttLq=1;",
  "var H=d.documentElement,held=[],t=0;",
  "function on(){if(H.classList.contains(\"rtt-pv-on\"))return;H.classList.add(\"rtt-pv-on\");held=[];",
  "var vs=d.querySelectorAll(\".rally-globe video\");for(var i=0;i<vs.length;i++){if(!vs[i].paused){held.push(vs[i]);try{vs[i].pause()}catch(e){}}}}",
  "function off(){if(!H.classList.contains(\"rtt-pv-on\"))return;H.classList.remove(\"rtt-pv-on\");",
  "for(var i=0;i<held.length;i++){try{var p=held[i].play();if(p&&p.catch)p.catch(function(){})}catch(e){}}held=[]}",
  "function sync(){if(d.querySelector(\".rgm\"))on();else off()}",
  // about to close: show the globe first so the card that opened the player can take focus back; check again shortly
  "function early(){if(!H.classList.contains(\"rtt-pv-on\"))return;H.classList.remove(\"rtt-pv-on\");clearTimeout(t);t=setTimeout(function(){t=0;if(d.querySelector(\".rgm\")){H.classList.add(\"rtt-pv-on\")}else off2()},350)}",
  "function off2(){for(var i=0;i<held.length;i++){try{var p=held[i].play();if(p&&p.catch)p.catch(function(){})}catch(e){}}held=[]}",
  "d.addEventListener(\"click\",function(e){var x=e.target&&e.target.closest&&e.target.closest(\".rgm .x\");if(x)early()},true);",
  "w.addEventListener(\"keydown\",function(e){if(e.key===\"Escape\")early()},true);",
  "w.addEventListener(\"popstate\",early,true);",
  "function start(){sync();try{new MutationObserver(function(){if(d.querySelector(\".rgm\")){if(!t)on()}else{clearTimeout(t);t=0;if(H.classList.contains(\"rtt-pv-on\"))off();else off2()}}).observe(d.body,{childList:true})}catch(e){}}",
  "if(d.body)start();else d.addEventListener(\"DOMContentLoaded\",start);",
  "})(window,document);",
].join("\n");

export function liveQuiet(html) {
  const out = String(html);
  if (out.includes('id="rtt-lq-js"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  const h = out.indexOf("</head>");
  const head = h > 0 ? out.slice(0, h) + LQ_CSS + out.slice(h, b) : out.slice(0, b);
  return head + `<script data-cfasync="false" id="rtt-lq-js">${LQ_JS}</script>` + out.slice(b);
}
