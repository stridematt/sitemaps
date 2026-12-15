# Decoration guide rebuild (Dec 14 2026)

Matt asked for more highly rated picks (4.5 stars and up), sturdier guides and pages that are at least 80% unique.
All 26 decoration guides under /gift-guides/ were rebuilt from the files here on Dec 14 2026.

## How the picks were chosen

Amazon blocks the agent browser and fetch tools, and the Creators API returns no star ratings for this account.
So products come from the gift Worker's research queue (`gift_research` in D1, run every 2 minutes, see
`runResearch` in gifts/worker/src/index.js): Creators API searches with `minReviewsRating: 4` (Amazon's filter, rated
above 4 stars) and sorted by relevance and by average rating, keeping only in stock items with a good sales rank.
That is "above 4 stars and a best seller", not a verified 4.5. Spot check any pick on Amazon before you rely on it.

## Files

- `specs/<slug>.json`: the 20 single topic guides. 12 to 15 picks each, copy, budget table, tips, FAQ.
- `hubcopy.json` + `build_hubs.py` -> `hubs/<slug>.json`: the 5 room hubs and the main hub
  (best-christmas-decorations). Room hubs show each guide's first choice, the main hub its second, plus four tiles.
- `rebuild.js`: runs in a signed in Squarespace admin tab, rewrites the guide's code block from a spec, both copies
  (html and wysiwyg.source), sets the SEO description and the pick count in the SEO title, and backs up the post in
  IndexedDB (`rtt-decor-rebuild`) before every write. `RTTDecor.restore(slug, n)` puts back backup n (0 = newest).
- `check.py`: pick counts, references and house voice (no dashes, exclamation marks, "magic", Black Friday).
- `unique.py`: share of each page's 5 word phrases found on no other decoration page. All 26 are 90% or higher.

## Run

```js
// in the Squarespace admin tab
const B = 'https://cdn.jsdelivr.net/gh/stridematt/sitemaps@<sha>/tools/decor/';
(0, eval)(await fetch(B + 'rebuild.js').then(r => r.text()));
const spec = await fetch(B + 'specs/best-christmas-wreaths.json').then(r => r.json());
await RTTDecor.run('best-christmas-wreaths', spec, { apply: false });  // dry run, returns the new html
await RTTDecor.run('best-christmas-wreaths', spec, { apply: true });
```

Prices are never typed into the pages. The widget shows Amazon's price on every card, quick pick and tile, and the
hourly refresh keeps all 299 decoration ASINs warm through `gift_watch`.
