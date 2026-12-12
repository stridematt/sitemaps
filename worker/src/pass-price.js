/* The ad-free pass costs $4.99 again (Dec 11 2026, Matt: "update ads free settings to 4.99 in squarespace and the sign up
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
const D = "(?![0-9]|[.,][0-9])";
export const PASS_PRICE = [
  ["Next is one secure $1 payment", "Next is one secure $4.99 payment"],
  ["Pay $1, one time", "Pay $4.99, one time"],
  ["one payment of $1", "one payment of $4.99"],
  ["Hide every ad for $1", "Hide every ad for $4.99"],
  ["Go ad-free for life · $1", "Go ad-free for life · $4.99"],
  ["Go ad-free for $1", "Go ad-free for $4.99"],
  ["Go ad-free · $1", "Go ad-free · $4.99"],
  ["Now lose the ads for $1", "Now lose the ads for $4.99"],
  ["Remove the ads for $1", "Remove the ads for $4.99"],
  ["Get my lifetime pass · $1", "Get my lifetime pass · $4.99"],
  ["your $1 simply keeps", "your $4.99 simply keeps"],
  ["One $1 pass", "One $4.99 pass"],
  ["Ad-Free for $1", "Ad-Free for $4.99"],
  ["One dollar, one time.", "One payment, one time."],
  // Dec 12 2026 (Matt: "some of the copy on the page still says it is a dollar"): the two left on /ad-free
  ["One dollar. <em>Five good things.</em>", "One pass. <em>Five good things.</em>"],
  ["Where does my dollar go?", "Where does my $4.99 go?"],
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RES = PASS_PRICE.map(([a, b]) => [new RegExp(esc(a) + (a.endsWith("$1") ? D : ""), "g"), b]);
export function passPrice(html) {
  if (!html || !(html.includes("$1") || html.includes("dollar"))) return html;
  let out = String(html);
  for (const [re, b] of RES) out = out.replace(re, () => b);
  if (out.includes("rtt-sell-bar")) out = out.replace(/<b>\$1<\/b>/g, "<b>$4.99</b>");
  return out;
}
