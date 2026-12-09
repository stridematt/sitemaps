/* Christmas Live notifications: the bell on every page (Dec 8 2026, Matt: "the notification feature on the site is not
   working. it is just popping up and disappearing. can we add a bell with a tool tip that gets the same function for all
   users to subscribe to christmas live notifications", then "can we make it lighter").

   Before: the invite card lived in rally-social's embed.js (about 73 KB compressed, kept by the browser for one minute),
   which the "Christmas Live loader" block in the Squarespace footer loaded on every page until a visitor had been asked
   twice. On Chrome and Edge the card asked the browser for permission as it appeared, with no click, and closed itself
   as soon as the browser answered anything but Allow, so most visitors saw it flash and go.

   Now: a bell in the bottom left corner of every page. It is one small file (bell.js, minified into bell-assets.js,
   about 5 KB compressed), named by its content and kept by the browser for a year, and it loads a moment after the page
   has finished loading. Pressing the bell opens the same card; the browser's own question only comes after a press on
   "Turn on notifications". Full write-up: docs/browser-notifications.md.

   bellInject adds the loader below to <head>. The loader:
   - retires the old invite: window.__rtlAsk and localStorage rtl-ask-n = 2 are the old card's own "already asked"
     marks, so embed.js never shows it again and the footer block stops loading embed.js on every page once a visitor has
     seen the Christmas Live pop-up (embed.js still loads where it is used: the globe page and the event page strips);
   - carries a "No thanks" on the old card over (rtl-bell-n = 2: the bell stays, the card no longer opens by itself).
     Chrome is left out of that: there the old count only ever recorded the card that closed by itself;
   - loads the bell unless the visitor has notifications on, saved a calendar reminder, or said "No thanks".
   Safe to delete, with its call in siteDiet and its route, after Christmas Day 2026. */
import { BELL_JS } from "./bell-assets.js";
export { BELL_JS };
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const BELL_JS_PREFIX = "/rtt/bell.";
export const BELL_JS_PATH = BELL_JS_PREFIX + fnv(BELL_JS) + ".js";
// data-rtt-inline: stays in the page (the Worker's externalize step leaves it alone)
export const BELL_LOADER = `<script id="rtt-bell0" data-rtt-inline>(function(){try{var w=window,d=document,L=localStorage,g=function(k){return L.getItem(k)};w.__rtlAsk=1;if(!g("rtl-bell-m")){L.setItem("rtl-bell-m","1");+g("rtl-ask-n")>=2&&!w.chrome&&L.setItem("rtl-bell-n","2")}L.setItem("rtl-ask-n","2");if(w.top!==w||g("rg-push")==1||g("rg-rem")==1||g("rtl-bell-off")==1||Date.now()>new Date(2026,11,25,12))return;var go=function(){setTimeout(function(){var s=d.createElement("script");s.src="${BELL_JS_PATH}";s.async=!0;d.head.appendChild(s)},2500)};d.readyState=="complete"?go():w.addEventListener("load",go)}catch(e){}})();</script>`;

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
