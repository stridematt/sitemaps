/* Mediavine's privacy box stays usable (Dec 18 2026).

   Matt, on his phone, the day Mediavine went live: "there is a weird cookie banner from media vine on mobile and i cant
   close it."

   Mediavine's consent tool (consentmanager.net, the element #cmpwrapper, added to <body> by their script) shows a
   "Privacy Choices" box to visitors in US states with privacy laws, and a consent box in Europe. Our own pop-ups (the
   gift guide pop-up, the book pop-up, search, the ride sheet) mark everything else on the page "inert" while they are
   open, so that taps and the keyboard stay inside them. That included Mediavine's box: it drew on top of our pop-up
   (it has the higher z-index) but could not be tapped, so "Save + Exit" did nothing and a tap went to whatever was
   underneath. Reproduced in a phone-sized test browser.

   This small script, on every page:
     - takes "inert" off #cmpwrapper whenever one of our pop-ups puts it on;
     - offers window.rttCmpOpen(), so a pop-up can wait while Mediavine's box is showing (the gift guide pop-up does).
   Mediavine's box itself is not hidden, restyled or closed: it is theirs and it is how they record the visitor's
   privacy choice. test/cmpclear.test.mjs */
export const CMP_CLEAR = `<script data-cfasync="false" data-rtt-inline id="rtt-cmp-clear">(function(w,d){
if(w.__rttCmpClear)return;w.__rttCmpClear=1;
function el(){return d.getElementById("cmpwrapper")}
function free(){var e=el();if(e&&e.hasAttribute("inert"))e.removeAttribute("inert")}
function watch(e){if(e.__rttCmp)return;e.__rttCmp=1;free();try{new MutationObserver(free).observe(e,{attributes:true,attributeFilter:["inert"]})}catch(x){}}
function look(){var e=el();if(e)watch(e);return !!e}
w.rttCmpOpen=function(){try{var e=el(),r=e&&(e.shadowRoot||e),b=r&&r.querySelector("#cmpbox,.cmpbox");if(!b)return false;var q=b.getBoundingClientRect();return q.height>40&&q.width>40&&getComputedStyle(b).display!=="none"}catch(x){return false}};
if(!look()){try{var mo=new MutationObserver(function(){if(look())mo.disconnect()});mo.observe(d.documentElement,{childList:true,subtree:true});setTimeout(function(){try{mo.disconnect()}catch(x){}look()},90000)}catch(x){}}
})(window,document)</script>`;

export function cmpClear(html) {
  const out = String(html);
  if (out.includes('id="rtt-cmp-clear"')) return out;
  const h = out.indexOf("</head>");
  return h < 0 ? out : out.slice(0, h) + CMP_CLEAR + out.slice(h);
}
