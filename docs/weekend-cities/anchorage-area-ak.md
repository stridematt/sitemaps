# Anchorage, Eagle River and Girdwood: region guide and this-weekend page

Built Dec 10 2026, Alaska pass 2 (Matt, 4:42 pm PT: "make sure we didn't get lazy here"; [alaska-regions.md](../alaska-regions.md), "Pass 2").

- Guide: `/alaska-events/anchorage/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/ak/reg_anc.py`; cards from `tools/regions/ak/ev_ak_all.py`, `pick('anc')`).
- Towns: Anchorage, Eagle River and Girdwood (the Municipality of Anchorage, Alyeska Resort included). 26 cards (15 free) on December 11.
  No new event pages.
- Weekend page: `/alaska-events/anchorage/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/anchorage-area-ak.js`,
  test `worker/test/wk-city-anchorage-area-ak.test.mjs`. Areas: Anchorage; Eagle River; Girdwood and Alyeska.
- Placeholder base `/christmas-events/anchorage-area-ak` (a `gone` D1 row joined to the guide by place `US-AK/anchorage-area`; the key is not a town slug).
- Search Console (28 days to Dec 10): the Anchorage town page 1,049 impressions (37 clicks at 7.8), now pointing here. The guide leads with
  Brighter Winter Nights, the weekend page with the Nordic Noel Market (`wkLandmark`); the Nutcracker, the Solstice Tree Tour, the Dimond
  Center Santa and Zoo Lights keep their own pages (`guideSkip`).
- Redirects: the three towns go here through the Alaska `guardMerge` block once the guide answers 200; until then they keep going to the
  state guide (`RTT_GUARD_FALLBACK`). The Alaska state weekend page pools this guide (`pool`, `poolTop: 50`).
- SQL: `tools/regions/ak/ak-pass2.sql`.
