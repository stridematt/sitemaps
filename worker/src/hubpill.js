/* ---------- the events hub's main search, the header search (Dec 9 2026) ----------
   Matt: "update the main search bar on christmas events for kids, it should essentially operate the same as the one in
   header". The ticket's text box on /christmas-events-for-kids becomes a pill that opens the header's search sheet
   (sitesearch.js, through its [data-rtt-ss-open] handler): the same grouped answers (experiences to book, trains, city
   guides, events, Christmas Eve services), the same partner rows first, the same logging and GA4 events, with
   how: hub_hero. The "or try" cities open the sheet on that city (how: hub_try).
   The hub's finder underneath is unchanged: its text box (#xn-q) stays in the page, hidden, so "See all results" in
   the sheet (/christmas-events-for-kids?q=) still lists the guides below, and the pill then shows that search and
   reopens the sheet on it. Near me still sorts the list below. */

const ICON = '<svg class="hp-pill__i" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
const PH = "Search a town, event, train or ZIP code";
const PILL = `<button type="button" class="hp-pill" id="hp-open" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-how="hub_hero" data-rtt-ss-q="" aria-label="Search Christmas events, trains, cities and things to book">${ICON}<span class="hp-pill__t" id="hp-t"><span class="hp-l">${PH}</span><span class="hp-s">Town, event or ZIP</span></span><span class="hp-pill__k" aria-hidden="true">Search</span></button>`;
const CSS = `<style id="rtt-hp-css">
.rtt-lp .xn-ticket .xn-field.hp-hid{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;border:0!important}
.rtt-lp .hp-pill{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;margin:0;padding:0 8px 0 18px;border:1.5px solid #d9dde6;border-radius:999px;background:#fff;color:#14213d;font:inherit;font-family:"Nunito",system-ui,-apple-system,sans-serif;font-size:17px;text-align:left;cursor:pointer;box-sizing:border-box;box-shadow:0 1px 2px rgba(20,33,61,.06),0 8px 22px -16px rgba(20,33,61,.45);transition:border-color .15s,box-shadow .15s,transform .15s;-webkit-tap-highlight-color:transparent}
.rtt-lp .hp-pill:hover{border-color:#b9c1d1;box-shadow:0 1px 2px rgba(20,33,61,.08),0 12px 26px -16px rgba(20,33,61,.5)}
.rtt-lp .hp-pill:focus-visible{outline:3px solid #1f3762;outline-offset:3px}.rtt-lp .hp-pill:active{transform:scale(.995)}
.rtt-lp .hp-pill__i{flex:none;width:22px;height:22px;color:#b4232a}
.rtt-lp .hp-pill__t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#6b7387;font-weight:500}
.rtt-lp .hp-pill--on .hp-pill__t{color:#14213d;font-weight:700}
.rtt-lp .hp-s{display:none}
.rtt-lp .hp-pill__k{flex:none;display:inline-flex;align-items:center;min-height:42px;padding:0 22px;border-radius:999px;background:#e8735f;color:#fff;font:800 15px/1 "Nunito",system-ui,sans-serif;box-shadow:0 6px 14px -6px rgba(200,70,50,.6)}
@media (max-width:560px){.rtt-lp .hp-pill{min-height:54px;padding:0 6px 0 14px;gap:10px;font-size:16px}.rtt-lp .hp-pill__k{min-height:40px;padding:0 16px;font-size:14px}.rtt-lp .hp-l{display:none}.rtt-lp .hp-s{display:inline}}
@media (prefers-reduced-motion:reduce){.rtt-lp .hp-pill{transition:none}}
</style>`;
// the pill follows the finder: a search that reached the hub (?q=, or one the finder restored) shows in the pill, and
// the sheet reopens on it
const JS = `<script id="rtt-hp-js">(function(){var p=document.getElementById("hp-open"),t=document.getElementById("hp-t"),q=document.getElementById("xn-q");if(!p||!t)return;
function sync(){var v="";try{v=(q&&q.value||new URLSearchParams(location.search).get("q")||"").trim()}catch(e){}if(!v)return;t.textContent=v;p.classList.add("hp-pill--on");p.setAttribute("data-rtt-ss-q",v)}
sync();addEventListener("load",function(){setTimeout(sync,300)});if(q)q.addEventListener("change",sync)})();</script>`;

export function hubPill(html) {
  if (!html || html.includes('id="hp-open"')) return html;
  const fieldAt = html.indexOf('<div class="xn-field">'), inputAt = html.indexOf('id="xn-q"');
  if (fieldAt < 0 || inputAt < fieldAt || inputAt - fieldAt > 2000 || !html.includes('class="xn-label" for="xn-q"')) return html;
  let out = html.slice(0, fieldAt) + PILL + '<div class="xn-field hp-hid" aria-hidden="true">' + html.slice(fieldAt + '<div class="xn-field">'.length);
  // the hidden box is out of the tab order, and no label points at it
  out = out.replace(/(<input class="xn-in" id="xn-q")/, '$1 tabindex="-1"').replace('<button type="button" class="xn-clear" id="xn-clear"', '<button type="button" class="xn-clear" id="xn-clear" tabindex="-1"');
  out = out.replace(/<label class="xn-label" for="xn-q">([^<]*)<\/label>/, '<p class="xn-label">$1</p>');
  // "or try" cities open the sheet on that city
  out = out.replace(/<button type="button" class="xn-hint" data-xn-try="([^"]+)">/g, '<button type="button" class="xn-hint" data-rtt-ss-open data-rtt-ss-how="hub_try" data-rtt-ss-q="$1">');
  out = out.replace("</head>", CSS + "</head>");
  const b = out.lastIndexOf("</body>");
  return b > 0 ? out.slice(0, b) + JS + out.slice(b) : out + JS;
}
