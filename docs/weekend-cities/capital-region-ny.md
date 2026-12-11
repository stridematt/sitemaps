# Albany and the Capital Region: region guide and this-weekend page

Built Dec 10 2026, New York pass 3 (Matt, 4:42 pm PT: "make sure we didn't get lazy here"; [new-york-regions.md](../new-york-regions.md), "Pass 3").

- Guide: `/new-york-events/albany/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/ny/reg_cap.py`; cards from `tools/regions/ny/ev_ny2.py`, `pick('capital-region')`).
- Towns: Albany, Schenectady, Saratoga Springs, Clifton Park and Altamont (town pages albany, troy, schenectady, saratoga-springs,
  queensbury). 13 cards on December 12 (4 free); a 12-card guide justified by the Albany town page's demand (936 impressions, 33 clicks).
- Weekend page: `/new-york-events/albany/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/capital-region-ny.js`,
  test `worker/test/wk-city-capital-region-ny.test.mjs`. Areas: Albany and Altamont; Schenectady; Saratoga Springs and Clifton Park.
- Placeholder base `/christmas-events/capital-region-ny` (a `gone` D1 row joined to the guide by place `US-NY/capital-region`).
- The guide leads with the Festival of Trees in Schenectady, the weekend page with A Very Fairy Christmas Village; past parades, tree
  lightings and the Candy Cane Express stay out (`guideSkip`).
- Redirects: the five towns go here through the New York pass 2 `guardMerge` block once the guide answers 200; until then they keep going to
  the state guide (`RTT_GUARD_FALLBACK`). The state weekend page pools this guide.
- SQL: `tools/regions/ny/ny-pass3.sql`.
