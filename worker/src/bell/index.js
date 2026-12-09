/* Christmas Live notifications: the bell on every page (Dec 8 2026, Matt: "the notification feature on the site is not
   working. it is just popping up and disappearing. can we add a bell with a tool tip that gets the same function for all
   users to subscribe to christmas live notifications", then "can we make it lighter").

   Before: the invite card lived in rally-social's embed.js (about 73 KB compressed, kept by the browser for one minute),
   which the "Christmas Live loader" block in the Squarespace footer loaded on every page until a visitor had been asked
   twice. On Chrome and Edge the card asked the browser for permission as it appeared, with no click, and closed itself
   as soon as the browser answered anything but Allow, so most visitors saw it flash and go.

   Now: a bell in the bottom left corner of every page. It is one small file (bell.js, minified into bell-assets.js,
   about 10.4 KB compressed), named by its content and kept by the browser for a year, and it loads a moment after the page
   has finished loading. Pressing the bell opens the same card; the browser's own question only comes after a press on
   "Turn on notifications". Full write-up: docs/browser-notifications.md.

   bellInject adds the loader below to <head>. The loader:
   - retires the old invite: window.__rtlAsk and localStorage rtl-ask-n = 2 are the old card's own "already asked"
     marks, so embed.js never shows it again and the footer block stops loading embed.js on every page once a visitor has
     seen the Christmas Live pop-up (embed.js still loads where it is used: the globe page and the event page strips);
   - carries a "No thanks" on the old card over (rtl-bell-n = 2: the bell stays, the card no longer opens by itself).
     Chrome is left out of that: there the old count only ever recorded the card that closed by itself;
   - loads the bell unless the visitor has notifications on, saved a calendar reminder, or said "No thanks".
     One exception: a visitor who has just come to the Christmas Live page from the bell's card (sessionStorage
     rtl-bell-go) gets the bell there for its Christmas trains follow-up, whatever they answered. The same on the
     trains hub for a visitor sent there by that follow-up (rtl-bell-ev): the Christmas events card (Dec 9), and on
     the events hub for a visitor sent there by that card (rtl-bell-cd): the Christmas countdown card.
   - retires the site-wide Christmas Live pop-up (Dec 9 2026, Matt: "can you remove the site wide christmas live pop
     up?"). The pop-up is RallyPromo in embed.js, started by the "Christmas Live loader" block in the Squarespace
     footer. window.__rtlp and localStorage rtl-promo-live are the pop-up's own "already shown" marks: with them set
     here, in <head>, the footer block does nothing and embed.js (73 KB) is no longer loaded on ordinary pages at all.
     To bring the pop-up back, take those two statements out of the loader (visitors who have the mark keep it).
   Safe to delete, with its call in siteDiet and its route, after Christmas Day 2026. */
import { BELL_JS } from "./bell-assets.js";
export { BELL_JS };
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const BELL_JS_PREFIX = "/rtt/bell.";
export const BELL_JS_PATH = BELL_JS_PREFIX + fnv(BELL_JS) + ".js";
// data-rtt-inline: stays in the page (the Worker's externalize step leaves it alone)
export const BELL_LOADER = `<script id="rtt-bell0" data-rtt-inline>(function(){try{var w=window,d=document,L=localStorage,g=function(k){return L.getItem(k)};w.__rtlAsk=w.__rtlp=1;g("rtl-promo-live")||L.setItem("rtl-promo-live","1");if(!g("rtl-bell-m")){L.setItem("rtl-bell-m","1");+g("rtl-ask-n")>=2&&!w.chrome&&L.setItem("rtl-bell-n","2")}L.setItem("rtl-ask-n","2");var T=0;try{var S=sessionStorage,P=location.pathname;T=S.getItem("rtl-bell-go")&&!P.indexOf("/christmas-live-around-the-world")||S.getItem("rtl-bell-ev")&&!P.indexOf("/christmas-train-rides")||S.getItem("rtl-bell-cd")&&!P.indexOf("/christmas-events-for-kids")}catch(e){}if(w.top!==w||Date.now()>new Date(2026,11,25,12)||!T&&(g("rg-push")==1||g("rg-rem")==1||g("rtl-bell-off")==1))return;var go=function(){setTimeout(function(){var s=d.createElement("script");s.src="${BELL_JS_PATH}";s.async=!0;d.head.appendChild(s)},2500)};d.readyState=="complete"?go():w.addEventListener("load",go)}catch(e){}})();</script>`;

export function bellInject(html, path) {
  if (!html || html.includes('id="rtt-bell0"')) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (/^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt)(\/|$)/.test(p)) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + BELL_LOADER + html.slice(h);
}
// the script itself: named by its content, so kept a year; an older name (from a page cached before a change) gets today's script, briefly
export function bellAsset(pathname, method) {
  return new Response(method === "HEAD" ? null : BELL_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": pathname === BELL_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
}
// Dec 8 2026 (Matt: "you are an expert mobile designer and user engagement specialist. make this better"): the card shows
// Christmas Live itself, the three newest videos (each from a different city) and today's numbers. They come from the
// globe list the Worker already keeps (livelink.js getGlobe), as one small answer the browser may keep for 10 minutes.
// The pictures are the Worker's own small copies (/rtt/live-thumb/<id>.webp, serveLiveThumb in index.js).
export const BELL_LIVE_PATH = "/rtt/bell-live.json";
// t: how many Christmas trains run this weekend, as the trains hub counts them (trWeekendN in trains.js), for the card the
// bell shows on the Christmas Live page ("Christmas trains sell out fast")
// c: the cities on the globe (a place on the map and at least one video), the number the Christmas Live page itself shows
// as "cities glowing" (760 on Dec 8), so the card and the page it leads to agree. (The list has more hubs with videos,
// 923 on Dec 8; the ones without a place on the map are not on the globe.)
// e: the Christmas events on the site, the events hub's own total (liveTotals in index.js), for the card the bell shows
// on the trains hub ("Have plans this weekend? We have 30,000+ Christmas events for you to pick from", Dec 9)
export function bellLive(G, trains, events) {
  const tr = { ...(trains > 0 ? { t: trains } : {}), ...(events > 0 ? { e: events } : {}) };
  if (!G || !G.list || !G.list.length) return { ok: 0, ...tr };
  const seen = new Set(), latest = [];
  for (const x of G.latest || []) {
    const city = x.city || (G.by.get(x.hub) || {}).city;
    if (!/^\d{5,25}$/.test(String(x.id)) || !/^[a-z0-9-]+$/.test(String(x.hub)) || !city || seen.has(x.hub)) continue;
    seen.add(x.hub); latest.push({ id: String(x.id), hub: x.hub, city: String(city).slice(0, 40) });
    if (latest.length === 3) break;
  }
  const t = G.totals || {};
  return { ok: 1, v: t.videos || t.posts || G.list.reduce((n, c) => n + (c.n || 0), 0), c: G.list.length, n: t.countries || new Set(G.list.map((c) => c.cc).filter(Boolean)).size, latest, ...tr };
}
