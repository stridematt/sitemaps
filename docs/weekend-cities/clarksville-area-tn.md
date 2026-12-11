# Clarksville: city guide and this-weekend page

Built Dec 10 2026, Tennessee pass 3 (Matt approved a guide of its own at 18:43; [tennessee-regions.md](../tennessee-regions.md), "Pass 3").

- Guide: `/tennessee-events/clarksville/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/tn/reg_cv.py`; cards from `tools/regions/tn/ev_tn_all.py`, `pick('cv')`).
- 7 cards (3 free) from December 11, under the 12-card line; built on Matt's decision and the town page's search demand
  (597 impressions, 12 clicks in 28 days). No new event pages.
- Weekend page: `/tennessee-events/clarksville/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/clarksville-area-tn.js`,
  test `worker/test/wk-city-clarksville-area-tn.test.mjs`. Areas by ZIP: Downtown and the river (37040); Around Clarksville.
- Placeholder base `/christmas-events/clarksville-area-tn` (a `gone` D1 row joined to the guide by place `US-TN/clarksville-area`).
- Search Console: the guide and the weekend page lead with the Drive Thru Christmas Light Show; Christmas on the Cumberland keeps its own page.
- Redirects: `/christmas-events/clarksville-tn` goes here through the Tennessee `guardMerge` block once the guide answers 200; until
  then it keeps going to the state guide (`RTT_GUARD_FALLBACK`). The Tennessee state weekend page pools this guide.
- SQL: `tools/regions/tn/tn-pass3.sql`.
