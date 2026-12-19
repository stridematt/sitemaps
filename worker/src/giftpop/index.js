/* The Christmas gift pop-up, served by the Worker (Dec 13 2026, Matt: "let's build a sitewide pop up that shows after
   10 seconds that say gift the book Rally Takes The Train for Christmas. Make it beautiful and link to amazon. Also
   have kindle link and see the book for free on Kindle plus https://www.amazon.com/gp/kindle/ku/gift_landing and link
   to our amazon affiliate on all").

   v3, the same day (Matt: more urgency, "order today and get it before christmas", the Reedsy review, who it is
   for; then "convert more mobile optimize it ... have it just hide in the bottom right ... find the perfect time to
   show it the first time and then show it a second time once they are engaged"):
   - The card: a red countdown bar, the cover beside the headline, who it is for, the Reedsy review, and three Amazon
     links with the Associates tag rallytakesthe-20 (paperback, Kindle, Kindle Unlimited gift). One screen on a phone.
   - Closing the card tucks it into a tab in the bottom right corner; the tab reopens it; the tab's X is the "no"
     (3 days, 10 days, then for good). A click through to Amazon ends it for that browser.
   - It opens by itself twice a visit at most: once the visitor has settled in (8 seconds and some scrolling, or 15
     seconds), and once more when they are engaged (a later page, or 45 seconds on and half way down, or exit intent).
   - Every language (in English, since Dec 13); not on Christmas train pages, cart, checkout, account, shop, ad-free or in kids mode; it waits for other dialogs
     and for typing; from Dec 22 it leads with Kindle; it retires itself on Dec 26. GA4 giftpop_* events, no pixels.
   Off switch: GIFTPOP_ON below. Full write-up: docs/gift-popup.md. Tests: test/giftpop.test.mjs. */
import { GIFTPOP_JS } from "./giftpop-assets.js";
export { GIFTPOP_JS };

// Dec 19 2026, Matt: "for now can we turn off the get the book pop up and keep it in the bell only? It is interfering
// with the media vine ads." Off: no card and no "Get the book" corner tab on any page. The book stays in the Christmas
// Live bell (src/bell/, its own Amazon link, counted as giftpop_click with placement bell_book). To bring it back: true.
export const GIFTPOP_ON = false;   // false: no page loads the script (pages already cached with it get an empty file)

function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const GIFTPOP_JS_PREFIX = "/rtt/giftpop.";
export const GIFTPOP_JS_PATH = GIFTPOP_JS_PREFIX + fnv(GIFTPOP_JS) + ".js";
// data-rtt-inline: the Worker's externalize step leaves it alone. defer: it never holds up the page.
export const GIFTPOP_LOADER = `<script id="rtt-giftpop0" src="${GIFTPOP_JS_PATH}" defer data-rtt-inline></script>`;
const SKIP = /^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt|shop|ad-free)(\/|$)/;
// Dec 13 2026 (Matt: "dont show pop up on christmas trains pages"): the train finder, every ride, state and metro page
// under it, the old state posts, and the Europe and UK train hubs. Not the card, and not the corner tab. The same test
// is in giftpop.js for pages cached with the loader. Train museum guides are not train ride pages and keep it.
// and the train pages in other languages (Dec 13 2026, when the card went onto every language).
export const GIFTPOP_TRAINS = /^\/(christmas-train-rides|christmas-trains-europe|santa-trains[a-z-]*|weihnachtszuege|adventzuege|trains-de-noel|treni-di-natale)(\/|$)|^\/blog\/christmas-train-ride/;
export const GIFTPOP_NOT_LIVE = "/christmas-live-around-the-world";
export function giftpopInject(html, path) {
  if (!GIFTPOP_ON || !html || html.includes('id="rtt-giftpop0"')) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (SKIP.test(p) || GIFTPOP_TRAINS.test(p)) return html;
  // Dec 18 2026 (Matt: "turn live new views strip, share with afmily, and ge tbook off this page only"): no "Get the
  // book" corner tab on Christmas Live, so the script is not loaded there at all. The page has its own gift card.
  if (p === GIFTPOP_NOT_LIVE) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + GIFTPOP_LOADER + html.slice(h);
}
// named by its content, so kept a year; an older name (from a page cached before a change) gets today's script, briefly
export function giftpopAsset(pathname, method) {
  const body = GIFTPOP_ON ? GIFTPOP_JS : "";
  return new Response(method === "HEAD" ? null : body, { headers: { "content-type": "application/javascript; charset=utf-8", "x-content-type-options": "nosniff", "cache-control": GIFTPOP_ON && pathname === GIFTPOP_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
}
