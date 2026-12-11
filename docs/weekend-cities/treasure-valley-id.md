# Boise and the Treasure Valley: region guide and this-weekend page

Built Dec 10 2026, Idaho pass 2 (Matt, 4:42 pm PT: "why does Boise not have its own guide"; [idaho-regions.md](../idaho-regions.md), "Pass 2").

- Guide: `/idaho-events/boise/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/id/reg_tv.py`; cards from `tools/regions/id/ev_id_all.py`, `pick('tv')`).
- Towns: Boise, Meridian, Nampa, Caldwell and Kuna (Eagle and Star land here too when they get events). 20 cards on December 11,
  17 still to come on Saturday, December 12. No new event pages: the valley's searched events (Festival of Trees, the tree
  lightings, the Meridian parade) are over for 2026.
- Weekend page: `/idaho-events/boise/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/treasure-valley-id.js`, test
  `worker/test/wk-city-treasure-valley-id.test.mjs`. Areas: Boise; Meridian, Kuna and Eagle; Nampa and Caldwell.
- Placeholder base `/christmas-events/treasure-valley-id` (a `gone` D1 row joined to the guide by place `US-ID/treasure-valley`; the key is not a town slug).
- Search Console (28 days to Dec 10): the Boise town page 1,360 impressions (45 clicks at 9.0), Nampa 146, Meridian 43, the Boise weekend
  page 19, all now pointing here. The guide leads with Winter Garden aGlow, the weekend page with Holidays on the Grove (`wkLandmark`);
  Santa at The Village at Meridian and the Village rink keep their own pages (`guideSkip`).
- Redirects: the five towns go here through the Idaho `guardMerge` block once the guide answers 200; until then they keep going to the
  state guide (`RTT_GUARD_FALLBACK`). The Idaho state weekend page pools this guide (`pool`, `poolTop: 50`).
- SQL: `tools/regions/id/id-pass2.sql`.
