/* Mediavine's bottom banner and the site's floating bars (Dec 18 2026, Matt, Mediavine launch day: "improve mobile").

   The site's floating things (the "Scroll down for the live globe" pill, the Christmas plan pill, the phone menu's
   bottom row, the bell) keep clear of a bottom ad by reading --rtt-anch, the ad's height, from <html>. The watcher that
   writes it lives in the Squarespace header and only measures AdSense's anchor ad (ins.rttslot). AdSense is off since
   this morning and Mediavine's banner (.adhesion_wrapper, 50px on a phone, 90px on a computer) is not an ins.rttslot,
   so --rtt-anch stayed 0px and those bars sat behind or against the banner: on a phone the "Scroll down" pill was
   drawn at 598 to 646 with the banner covering 614 to 664.

   This script measures Mediavine's banner the same way and writes the same two variables. It only writes while the
   banner is docked at the bottom (and once more, back to 0, when it goes away, e.g. after the visitor closes it), so
   on a page with no banner the old watcher is left alone. The old watcher writes only when its own number changes, so
   the two do not fight; if it does write 0 over ours, the next tick puts ours back.
   Gap: AdSense's anchor has a collapse tab above it, so the bars kept 26px away. Mediavine's has none: 10px. */
export const MVA_GAP = 10;
export const MVA_JS = [
  "(function(w,d){",
  "if(w.__rttMva)return;w.__rttMva=1;",
  "var H=d.documentElement,last=0;",
  "function tick(){",
  'var h=0,W=w.innerHeight,a=d.querySelectorAll(".adhesion_wrapper");',
  "for(var i=0;i<a.length;i++){var r=a[i].getBoundingClientRect();if(r.height<30||r.height>170||r.width<200)continue;var c=w.getComputedStyle(a[i]);if(c.display===\"none\"||c.visibility===\"hidden\")continue;if(r.bottom>=W-2&&r.top>W/2)h=Math.max(h,Math.round(W-r.top))}",
  'if(h){if(h!==last||H.style.getPropertyValue("--rtt-anch")!==h+"px"){H.style.setProperty("--rtt-anch",h+"px");H.style.setProperty("--rtt-anch-gap","' + MVA_GAP + 'px")}}',
  'else if(last){H.style.setProperty("--rtt-anch","0px");H.style.setProperty("--rtt-anch-gap","0px")}',
  "last=h;",
  "}",
  "setInterval(tick,500);",
  "})(window,document);",
].join("\n");

/* Added once, just before </body>, wherever the Mediavine helper script is (mvInject in mediavine.js). */
export function mvAnchor(html) {
  const out = String(html);
  if (out.includes('id="rtt-mva-js"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  return out.slice(0, b) + `<script data-cfasync="false" id="rtt-mva-js">${MVA_JS}</script>` + out.slice(b);
}
