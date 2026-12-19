/* Christmas Live player on phones: the buttons under a video sit in one row (Dec 18 2026).

   Matt: "some of the video is cut off with all the buttons improve layout on mobile of buttons". With Search events
   and Get the app added, the four buttons wrapped onto two rows, each 62px tall, and the dark block over the bottom of
   the video was 356px of a 588px screen. On phones (520px and narrower) the row no longer wraps: the four buttons sit
   on one line, 44px tall, and the line slides sideways with a finger. The next button shows cut off at the right edge
   (with a soft fade) so it is plain there is more. The block is 268px now: 88px more of every video.

   - Order is unchanged: Follow on Instagram, Search events, the event link, Get the app.
   - A sideways drag moves the row and nothing else; an up or down swipe that starts on the row still changes the
     video (touch-action:pan-x, and LACTS_JS below).
   - The row bleeds to the screen edges (the block has 16px of padding) so buttons slide off the edge, not into a gap,
     and keeps 5px above and below so a keyboard focus ring is not cut off.
   Computers and tablets are unchanged (the row fits there). This is a style rule on the player's action row; the
   globe's own code (rally-social's embed.js) is not changed. Added to the page by liveApp (src/liveapp.js). */
export const LACTS_CSS = '<style id="rtt-lacts-css">@media (max-width:520px){'
  + ".rgm .info .acts{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain;margin:7px -16px -5px;padding:5px 16px;scroll-padding:0 16px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 30px),transparent)}"
  + ".rgm .info .acts::-webkit-scrollbar{display:none}"
  + ".rgm .info .acts>*{flex:none;height:44px;min-height:44px;box-sizing:border-box;white-space:nowrap}"
  + ".rgm .info .acts>[hidden]{display:none}"
  + "}</style>";

/* The player changes video on a sideways swipe as well as an up or down one (it listens on the whole player and picks
   the direction after the first 10px). A sideways drag on the row must only slide the row. So a touch that starts on
   the row is watched with the player's own rule, and once it turns out to be sideways its moves and its end are kept
   from the player. An up or down swipe from the row is passed on untouched and changes the video as anywhere else. */
export const LACTS_JS = [
  "(function(w,d){",
  "if(w.__rttLacts)return;w.__rttLacts=1;",
  "var t0=null,ax=null;",
  "d.addEventListener(\"touchstart\",function(e){t0=null;ax=null;var a=e.target&&e.target.closest&&e.target.closest(\".rgm .info .acts\");if(!a||e.touches.length>1)return;if(a.scrollWidth<=a.clientWidth+1)return;var c=e.touches[0];t0={x:c.clientX,y:c.clientY}},{capture:true,passive:true});",
  "d.addEventListener(\"touchmove\",function(e){if(!t0)return;var c=e.touches[0],dx=c.clientX-t0.x,dy=c.clientY-t0.y;if(!ax&&Math.abs(dx)+Math.abs(dy)>10)ax=Math.abs(dy)>=Math.abs(dx)?\"y\":\"x\";if(ax===\"x\")e.stopPropagation()},{capture:true,passive:true});",
  "function end(e){if(t0&&ax===\"x\")e.stopPropagation();t0=null;ax=null}",
  "d.addEventListener(\"touchend\",end,true);d.addEventListener(\"touchcancel\",end,true);",
  "})(window,document);",
].join("\n");

export function liveActs(html) {
  const out = String(html);
  if (out.includes('id="rtt-lacts-css"')) return out;
  const h = out.indexOf("</head>"), b = out.lastIndexOf("</body>");
  if (h < 0 || b < h) return out;
  return out.slice(0, h) + LACTS_CSS + out.slice(h, b) + `<script data-cfasync="false" id="rtt-lacts-js">${LACTS_JS}</script>` + out.slice(b);
}
