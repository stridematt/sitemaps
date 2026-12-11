# Wilmington and New Castle County: region guide and this-weekend page

Built Dec 10 2026, Delaware pass 2 (Matt, 4:42 pm PT: "make sure we didn't get lazy here"; [delaware-regions.md](../delaware-regions.md), "Pass 2").

- Guide: `/delaware-events/wilmington/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/de/reg_ncc.py`; cards from `tools/regions/de/ev_de_all.py`, `pick('ncc')`).
- Towns: Wilmington, Winterthur, New Castle, Newark, Delaware City, Odessa and Townsend (town pages wilmington, newark, middletown).
  15 cards on December 12 (1 free). No new event pages.
- Weekend page: `/delaware-events/wilmington/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-castle-county-de.js`,
  test `worker/test/wk-city-new-castle-county-de.test.mjs`. Areas: Wilmington; the Brandywine Valley; Newark and New Castle; Middletown, Odessa and Townsend.
- Placeholder base `/christmas-events/new-castle-county-de` (a `gone` D1 row joined to the guide by place `US-DE/new-castle-county`).
- Search Console: the Wilmington town page 739 impressions (25 clicks); the guide leads with Yuletide at Winterthur, the weekend page with
  Noël at Nemours; the Santa Claus Express and its ride page keep the train searches (`guideSkip`).
- Redirects: the three towns go here through the Delaware `guardMerge` block once the guide answers 200; until then they keep going to the
  state guide (`RTT_GUARD_FALLBACK`). The Delaware state weekend page pools this guide. "-de" is also Germany: the block names exact town paths.
- SQL: `tools/regions/de/de-pass2.sql`.
