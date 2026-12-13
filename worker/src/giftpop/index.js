/* The Christmas gift pop-up, served by the Worker (Dec 13 2026, Matt: "let's build a sitewide pop up that shows after
   10 seconds that say gift the book Rally Takes The Train for Christmas. Make it beautiful and link to amazon. Also
   have kindle link and see the book for free on Kindle plus https://www.amazon.com/gp/kindle/ku/gift_landing and link
   to our amazon affiliate on all").

   On English pages, 10 seconds after the page is read, a card opens: the book's cover on a snowy green panel, "Gift
   Rally Takes the Train this Christmas", and three ways to give it, all on Amazon with the Associates tag
   rallytakesthe-20: the paperback (the red button), the Kindle edition ("See inside for free": Amazon's free sample)
   and a Kindle Unlimited gift subscription. Phones get a bottom sheet, computers a centered card.
   - It waits while anything else is open (an email gate, the ad-free offer, a Squarespace pop-up) and while the tab
     is in the background.
   - Once a visit. Closing it (X, "Not now", Escape, a click outside) snoozes it 3 days, then 10, then for good. A
     click through to Amazon stops it for that browser.
   - Not on cart, checkout, account, shop or ad-free pages, not in kids mode, not in other languages (the links are
     the English edition; those pages keep the v8 pop-up). It retires itself on Dec 26.
   - Links are rel="sponsored", open in a new tab, and Amazon's required line sits under them.
   - GA4 (G-XZGK9M350Q) and the dataLayer: giftpop_view, giftpop_click (destination: paperback, kindle,
     kindle_unlimited_gift), giftpop_dismiss (method). No ad pixels.
   Off switch: GIFTPOP_ON below. Full write-up: docs/gift-popup.md. Tests: test/giftpop.test.mjs. */
import { GIFTPOP_JS } from "./giftpop-assets.js";
export { GIFTPOP_JS };

export const GIFTPOP_ON = true;   // false: no page loads the script (pages already cached with it get an empty file)

function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const GIFTPOP_JS_PREFIX = "/rtt/giftpop.";
export const GIFTPOP_JS_PATH = GIFTPOP_JS_PREFIX + fnv(GIFTPOP_JS) + ".js";
// data-rtt-inline: the Worker's externalize step leaves it alone. defer: it never holds up the page.
export const GIFTPOP_LOADER = `<script id="rtt-giftpop0" src="${GIFTPOP_JS_PATH}" defer data-rtt-inline></script>`;
const SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free)(\/|$)/;
export function giftpopInject(html, path) {
  if (!GIFTPOP_ON || !html || html.includes('id="rtt-giftpop0"')) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (SKIP.test(p)) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + GIFTPOP_LOADER + html.slice(h);
}
// named by its content, so kept a year; an older name (from a page cached before a change) gets today's script, briefly
export function giftpopAsset(pathname, method) {
  const body = GIFTPOP_ON ? GIFTPOP_JS : "";
  return new Response(method === "HEAD" ? null : body, { headers: { "content-type": "application/javascript; charset=utf-8", "x-content-type-options": "nosniff", "cache-control": GIFTPOP_ON && pathname === GIFTPOP_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
}
