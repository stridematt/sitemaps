# Fort Smith and Van Buren: region guide and this-weekend page

Built Dec 10 2026, Arkansas pass 2 (Matt, 4:42 pm PT: "make sure we didn't get lazy here"; [arkansas-regions.md](../arkansas-regions.md), "Pass 2").

- Guide: `/arkansas-events/fort-smith/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/ar/reg_fs.py`; cards from `tools/regions/ar/ev_ar_all.py`, `pick('fs')`).
- Towns: Fort Smith and Van Buren. 13 cards (6 free) on December 12; a 12-card guide is justified by the Fort Smith town page's
  search demand (812 impressions, 25 clicks in 28 days). No new event pages.
- Weekend page: `/arkansas-events/fort-smith/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/fort-smith-area-ar.js`,
  test `worker/test/wk-city-fort-smith-area-ar.test.mjs` (fixture in `test/lib/arfixture.mjs`). Areas: Fort Smith; Van Buren.
- Placeholder base `/christmas-events/fort-smith-area-ar` (a `gone` D1 row joined to the guide by place `US-AR/fort-smith-area`).
- Search Console: the area's searches are trains (the Holiday Express ride page owns them; `guideSkip`). The guide leads with Christmas at
  the Parks, the weekend page with the Van Buren Christmas Parade (December 12).
- Redirects: `/christmas-events/fort-smith-ar` goes here through the Arkansas `guardMerge` block once the guide answers 200; until then it
  keeps going to the state guide (`RTT_GUARD_FALLBACK`). The Arkansas state weekend page pools this guide.
- SQL: `tools/regions/ar/ar-pass2.sql`.
