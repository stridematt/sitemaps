/* No "Buy my book" sticky bar (Dec 9 2026, Matt: "remove this from all pages", about the bar that read
   "Read my book! Then explore Whistle Stop" with a Buy my book button).

   The bar is <aside id="rtt-sticky">, written into every page by Squarespace's site-wide footer code injection. Its
   styling lives in Squarespace too and no script on the page depends on it (the plan bar only measures it when it is
   there), so the Worker drops the whole element on every page it serves (siteDietOnly in index.js). The book still has
   its footer button, schema and the other book spots. test/nosticky.test.mjs */

const STICKY_RE = /<aside\b[^>]*\bid="rtt-sticky"[^>]*>[\s\S]*?<\/aside>/g;

export function noSticky(html) {
  const s = String(html);
  return s.includes('id="rtt-sticky"') ? s.replace(STICKY_RE, "") : s;
}
