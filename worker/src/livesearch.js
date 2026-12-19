/* Christmas Live: "Search events" in the video player, in place of the Christmas plan (Dec 18 2026, Matt: "we need to
   speed this up. So it loads daster on mobile. can we remove my christmas plan integration from crhsitmas live and put
   a search events button that open sitewide search?").

   Before: the Christmas plan loaded on every visit to this page, plan or no plan (plan.js forced it on here): a 239 KB
   script, its styles, the plan bar, a "My plan" pill and an "Add to plan" button in the player, and a small request
   per video for that event's dates. Now the plan does not load on this page at all (plan.js), and the player's action
   row gets one button, Search events, between Follow on Instagram and the event link.

   The button opens the site-wide search (sitesearch.js, through its [data-rtt-ss-open] handler, the same one the
   header's search button uses). The search sheet sits under the full-screen player, so the player is closed first.
   If the search script is not on the page (it is English only), the link behind the button goes to the events hub.

   The globe and its player belong to the rally-social Worker's embed.js and are not changed: this only adds a button
   to the action row, the way the plan did. Pass holders and the kids view get the button too (it is not an ad). */
export const LS_HREF = "/christmas-events-for-kids";
export const LS_LABEL = "Search events";
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>';

export const LS_CSS = '<style id="rtt-ls-css">' + [
  ".rgm .rls-btn{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;min-height:40px;border:0;border-radius:999px;background:#fff;color:#0b1530;font:inherit;font-weight:800;font-size:.85rem;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent}",
  ".rgm .rls-btn svg{width:16px;height:16px;flex:none}",
  ".rgm .rls-btn:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}",
  "@media (pointer:coarse){.rgm .rls-btn{min-height:44px}}",
].join("") + "</style>";

/* The link the search handler listens for; hidden, clicked by the button after the player closes. */
export const LS_LINK = `<a id="rls-open" href="${LS_HREF}" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="live_player" hidden tabindex="-1" aria-hidden="true">${LS_LABEL}</a>`;

export const LS_JS = [
  "(function(w,d){",
  "if(w.__rttLs)return;w.__rttLs=1;",
  "function ga(n,p){try{if(typeof w.gtag===\"function\")w.gtag(\"event\",n,p||{})}catch(e){}}",
  "function go(m){",
  "ga(\"live_player_search\");",
  // close the player first (its own close button), then hand over to the search sheet
  "var x=m&&m.querySelector(\".x\");try{if(x)x.click()}catch(e){}",
  "setTimeout(function(){var a=d.getElementById(\"rls-open\");if(a)a.click();else location.href=" + JSON.stringify(LS_HREF) + "},80);",
  "}",
  "function add(m){",
  "var pls=m.querySelectorAll(\"a.pl\");",
  "for(var i=0;i<pls.length;i++){var acts=pls[i].parentNode;if(!acts||acts.querySelector(\".rls-btn\"))continue;",
  "var b=d.createElement(\"button\");b.type=\"button\";b.className=\"rls-btn\";b.innerHTML=" + JSON.stringify(ICON + "<span>" + LS_LABEL + "</span>") + ";",
  "b.addEventListener(\"click\",function(e){e.preventDefault();e.stopPropagation();go(m)});",
  "acts.insertBefore(b,pls[i]);}",
  "}",
  "function scan(){var ms=d.querySelectorAll(\".rgm\");for(var i=0;i<ms.length;i++)add(ms[i])}",
  "var t=0;function soon(){if(t)return;t=setTimeout(function(){t=0;scan()},60)}",
  "function start(){scan();try{new MutationObserver(soon).observe(d.body,{childList:true,subtree:true})}catch(e){}}",
  "if(d.body)start();else d.addEventListener(\"DOMContentLoaded\",start);",
  "})(window,document);",
].join("\n");

export function liveSearch(html) {
  const out = String(html);
  if (out.includes('id="rtt-ls-js"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  const h = out.indexOf("</head>");
  const head = h > 0 ? out.slice(0, h) + LS_CSS + out.slice(h, b) : out.slice(0, b);
  return head + LS_LINK + `<script data-cfasync="false" id="rtt-ls-js">${LS_JS}</script>` + out.slice(b);
}
