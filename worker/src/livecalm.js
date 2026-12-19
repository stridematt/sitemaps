/* Christmas Live: fewer things floating over the page (Dec 18 2026).

   Matt asked for the page to be "mobile perfect". At phone size the page's own content passed every check (nothing
   wider than the screen, no small tap targets, no tiny text); the trouble was what floats over it: a cookie bar, the
   bell's card, a share bar, a "Get the book" tab, the gift pop-up and the bottom ad, on a 664px-tall screen. Asked
   which to turn off here, he said: "turn live new views strip, share with afmily, and ge tbook off this page only",
   and for the cookie bar, "Hide it after a few seconds".

   On this page only:
   - the bell's card no longer opens by itself (src/bell/bell.js); the header bell and Remind me every day still open it;
   - the "Get the book" tab is not loaded (src/giftpop/index.js);
   - the "Share Christmas Live with family" bar is hidden (below). The globe's own Share button is untouched;
   - on phones, the cookie bar is put away LC_COOKIE_MS after it shows if nobody has answered it. Nothing is recorded:
     no answer means no consent, so analytics and ad measurement stay as they are for a visitor who has not said yes,
     and the bar is back on the next page. "Your Privacy Choices" in the footer is always there.
   The gift pop-up ("Still need a gift?") was not on Matt's list and is unchanged. */
export const LC_COOKIE_MS = 8000;
export const LC_CSS = '<style id="rtt-lc-css">'
  + ".rib.rgl{display:none!important}"
  + "html.rtt-cc-away .gdpr-cookie-banner,html.rtt-cc-away #rtt-cc{display:none!important}"
  + "</style>";
export const LC_JS = [
  "(function(w,d){",
  "if(w.__rttLc)return;w.__rttLc=1;",
  "if(!w.matchMedia||!w.matchMedia(\"(max-width:599px)\").matches)return;",
  "var H=d.documentElement,n=0,seen=0;",
  "function bar(){var b=d.querySelector(\".gdpr-cookie-banner,#rtt-cc\");return b&&b.offsetHeight>10?b:null}",
  "var iv=setInterval(function(){",
  "var b=bar();if(++n>60&&!seen){clearInterval(iv);return}",   // a minute with no bar: it was answered on an earlier visit
  "if(!b){if(seen)clearInterval(iv);return}",                    // answered: nothing to do
  "if(!seen){seen=Date.now();return}",
  "if(Date.now()-seen<" + LC_COOKIE_MS + ")return;",
  "if(b.contains(d.activeElement))return;",                       // someone is on its buttons with a keyboard
  // The header gets shorter and, once the site's own header code has measured it again, the page moves up 53px with
  // it. If they have scrolled, what they are reading (the first section of the page that is on screen) is kept where it was,
  // measured after the header code has run.
  "clearInterval(iv);var m=null,cs=d.querySelectorAll(\"section[id^=rlg-],.rally-globe\");for(var i=0;i<cs.length;i++){var cr=cs[i].getBoundingClientRect();if(cr.height>40&&cr.bottom>120&&cr.top<w.innerHeight){m=cs[i];break}}m=m||d.body;var t0=m.getBoundingClientRect().top;H.classList.add(\"rtt-cc-away\");",
  "try{w.dispatchEvent(new Event(\"resize\"))}catch(e){}",
  "function keep(){var dy=m.getBoundingClientRect().top-t0;if(dy&&w.scrollY>4){try{w.scrollBy(0,dy)}catch(e){}}}",
  "setTimeout(keep,60);setTimeout(keep,400);",
  "try{if(typeof w.gtag===\"function\")w.gtag(\"event\",\"cookie_bar_auto_hide\")}catch(e){}",
  "},1000);",
  "})(window,document);",
].join("\n");

export function liveCalm(html) {
  const out = String(html);
  if (out.includes('id="rtt-lc-js"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  const h = out.indexOf("</head>");
  const head = h > 0 ? out.slice(0, h) + LC_CSS + out.slice(h, b) : out.slice(0, b);
  return head + `<script data-cfasync="false" id="rtt-lc-js">${LC_JS}</script>` + out.slice(b);
}
