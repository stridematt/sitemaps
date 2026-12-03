# City page blocks (Christmas Eve services)

Builds the unique, data-driven blocks of a city page from one verified facts file per city.
`facts/<city>.json` is the only input: churches, services, pickers, areas, plans, compare, changes.

Every block is gated: it is emitted only when verified data supports it (`gate(f)` in `build_blocks.js`).
- timeline: at least 1 service. Sunset marker: needs church lat/lon. Chooser: at least 3 services and pickers.
- neighborhoods: at least 2 areas with churches. Comparison: at least 2 entries. Plans: dropped if the gap is under 60 min.
- Light labels: Daylight (more than 30 min before sunset), Dusk (within 30 min), After dark.
- Nothing is invented: no "quiet", "short" or "streamed" filters until a church publishes that data.
- Roll-up rule: a city with fewer than `rollupMinVerified` (3) churches with confirmed services returns `{rollup:true}`
  and `applyToHtml` throws, so it should become part of a regional page instead of a thin page.

`apply_page.js` applies the blocks to a page's stored HTML. Replacements are functions (no `$1` tokens),
every original `id` must survive, and the Dec 24 times table is regenerated from facts.
Churches with unreliable geocodes keep lat/lon null and get no distance claims.
