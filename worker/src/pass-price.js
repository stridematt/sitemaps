/* Dec 16 2026 (Matt: "I want to upgrade the price to $19.99 ... update everything to $19.99"): the pass is $19.99, in the
   Squarespace pricing plan and in every phrase below. History:
   The ad-free pass costs $4.99 again (Dec 11 2026, Matt: "update ads free settings to 4.99 in squarespace and the sign up
   flow"). The $1 Christmas sale ended at midnight Pacific on Dec 10, and the Squarespace pricing plan ("Lifetime Christmas
   Event Pass") now charges $4.99. The words that still said $1 are in Squarespace's code (the /ad-free page's own script,
   the sign-up box, the header and footer code: ad-label pills, the post-sign-up dialog, the house promo cards). Nothing
   changes in Squarespace: passPrice rewrites those exact phrases on their way through the Worker, on every page and in
   the script files that externalize moves out of a page.

   Each phrase is the whole price wording, and "$1" only matches when no digit, dot or comma follows, so "$10" (the signed
   copy) and "$16.99" are never touched. The /ad-free page's ticket and trust list say just "<b>$1</b>"; that is changed
   only on that page (it has the sticky bar #rtt-sell-bar).

   Left as it is: "Hide ads for $1", the pill in ad labels. noAdTips (src/index.js) removes it by its exact words on every
   page, so it never shows; renaming it would bring it back.

   Not here, change it in its own tool: the AdSense ad-blocking recovery message ("Make it magical for $1", AdSense,
   Privacy & messaging). */
export const PASS_PRICE = [
  ["Next is one secure $1 payment", "Next is one secure $19.99 payment"],
  ["Pay $1, one time", "Pay $19.99, one time"],
  ["one payment of $1", "one payment of $19.99"],
  ["Hide every ad for $1", "Hide every ad for $19.99"],
  ["Go ad-free for life · $1", "Go ad-free for life · $19.99"],
  ["Go ad-free for $1", "Go ad-free for $19.99"],
  ["Go ad-free · $1", "Go ad-free · $19.99"],
  ["Now lose the ads for $1", "Now lose the ads for $19.99"],
  ["Remove the ads for $1", "Remove the ads for $19.99"],
  ["Get my lifetime pass · $1", "Get my lifetime pass · $19.99"],
  ["your $1 simply keeps", "your $19.99 simply keeps"],
  ["One $1 pass", "One $19.99 pass"],
  ["Ad-Free for $1", "Ad-Free for $19.99"],
  ["One dollar, one time.", "One payment, one time."],
  // Dec 12 2026 (Matt: "some of the copy on the page still says it is a dollar"): the two left on /ad-free
  ["One dollar. <em>Five good things.</em>", "One pass. <em>Five good things.</em>"],
  ["Where does my dollar go?", "Where does my $19.99 go?"],
  // Dec 16 2026: two the list missed on /ad-free (Matt's screenshot: the price card still said $1)
  ['<b class="amt">$1</b>', '<b class="amt">$19.99</b>'],
  ["Ad-free for life · $1", "Ad-free for life · $19.99"],
];
/* Dec 14 2026 (build CPU): the phrases are found in one pass. A guide still holds nearly all of them before its scripts
   move to files, and one replace per phrase copied the whole 3 MB page 15 times (about 80 ms a build). Each phrase
   holds "$1" or "dollar" once: every place the page has one of those two is checked against the phrases that hold
   it, and the page is rebuilt once, left to right. No phrase overlaps another or holds another, and no new wording
   makes a phrase, so this is the same as replacing them one after the other. */
const KEYS = ["$1", "dollar"];
const PH = PASS_PRICE.map(([a, b]) => { const key = KEYS.find((k) => a.includes(k)); return { a, b, key, off: a.indexOf(key), d: a.endsWith("$1") }; });
const digit = (c) => c >= 48 && c <= 57;
// the old pattern's (?![0-9]|[.,][0-9]) after a phrase that ends in "$1"
const okEnd = (s, e) => { const c = s.charCodeAt(e); if (digit(c)) return false; return !((c === 46 || c === 44) && digit(s.charCodeAt(e + 1))); };
export function passPrice(html) {
  if (!html || !(html.includes("$1") || html.includes("dollar"))) return html;
  let out = String(html);
  const hits = [];
  for (const k of KEYS) for (let p = out.indexOf(k); p >= 0; p = out.indexOf(k, p + 1)) {
    for (let i = 0; i < PH.length; i++) { const x = PH[i]; if (x.key !== k) continue; const st = p - x.off; if (st >= 0 && out.startsWith(x.a, st) && (!x.d || okEnd(out, st + x.a.length))) hits.push([st, i]); }
  }
  if (hits.length) {
    hits.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    let r = "", last = 0;
    for (const [st, i] of hits) { if (st < last) continue; r += out.slice(last, st) + PH[i].b; last = st + PH[i].a.length; }
    out = r + out.slice(last);
  }
  if (out.includes("rtt-sell-bar")) out = out.replace(/<b>\$1<\/b>/g, "<b>$19.99</b>");
  return out;
}
