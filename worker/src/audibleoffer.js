/* The Audible card's offer, everywhere it shows (Dec 11 2026).

   Matt, Dec 11: "updated offer is Get 4 months of Audible Standard for $0.99 a month + $20 Audible bonus. Biggest deal of
   the season is now even better: Save over 80% plus a $20 Audible bonus."

   The guides draw the Audible card with the site's book-ads script (Squarespace code injection, footer). Nothing changes in
   Squarespace: audibleOffer rewrites that script's three offer strings on their way through the Worker, the same way
   stripAds (topstrip.js) rewrites the header strip. The link (amazon.com/hz/audible/mlp?tag=rallytakesthe-20) and the
   button ("Claim the $0.99 deal") stay as they are. Christmas Live's own copy of the card is in livelink.js
   (LIVE_AD_HTML) and carries the same words.

   Every old string occurs exactly once in that script. If Squarespace's copy changes so that one is missing or repeated,
   the page is left exactly as it is, never half changed. Where it runs: next to stripAds, in mdTopBar and at the start of
   externalize (src/index.js), so the /rtt/s/ file the script moves into carries the new words.

   When the offer changes again: change the right-hand strings here and LIVE_AD_HTML. To go back: return the argument. */
export const AUDIBLE_OFFER = [
  ["Audible deal: 3 months for $0.99 a month plus a $20 bonus",
   "Audible deal: 4 months of Audible Standard for $0.99 a month plus a $20 Audible bonus"],
  ["<b>3 months for $0.99/mo</b> + a $20 Audible bonus",
   "<b>4 months of Audible Standard for $0.99 a month</b> + $20 Audible bonus"],
  ["Save over 80% on Audible Standard and load up on stories, chapter books and holiday classics for every car ride to the Christmas lights.",
   "Biggest deal of the season is now even better: save over 80% plus a $20 Audible bonus. Load up on stories, chapter books and holiday classics for every car ride to the Christmas lights."],
];

export function audibleOffer(html) {
  if (!html || !html.includes("rtt-au__deal")) return html;
  for (const [a] of AUDIBLE_OFFER) if (html.split(a).length !== 2) return html;
  let out = html;
  for (const [a, b] of AUDIBLE_OFFER) out = out.replace(a, () => b);
  return out;
}
