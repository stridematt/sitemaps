# Toledo and Northwest Ohio: region guide and this-weekend page

Built Dec 10 2026, Ohio pass 2 (Matt approved Dayton and Toledo as regions at 11:17 am PT; [ohio-regions.md](../ohio-regions.md), "Pass 2").

- Guide: `/ohio-events/toledo/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/oh/reg_toledo.py`; cards from `tools/regions/oh/ev_oh_all.py`, `pick('toledo')`, plus two new event pages in `ev_new.py`).
- Towns: Toledo, Maumee, Perrysburg, Sylvania, Findlay, Bellevue (closer to Findlay and Toledo than to any other guide) and Archbold. 14 cards
  (7 free) on December 11.
- New event pages (noindex, `RTT_NOINDEX`): Holidays at the Manor House at Wildwood Preserve (RTT-0099039, through December 13) and Merry and
  Bright Holiday Nights at Sauder Village (RTT-0099040, December 12).
- Weekend page: `/ohio-events/toledo/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/toledo-area-oh.js`, test
  `worker/test/wk-city-toledo-area-oh.test.mjs`. Areas: Toledo/Maumee/Perrysburg, Findlay and the south, Archbold and the west.
- Placeholder base `/christmas-events/toledo-area-oh` (a `gone` D1 row joined to the guide by place `US-OH/toledo-area`).
- Search Console (28 days to Dec 10): the Toledo town page 1,349 impressions (53 clicks) and Findlay 409, both now pointing here. The guide leads
  with Lights Before Christmas (its event page 1,320 at 8.2, so no page of ours wins it at 8 or better); the weekend page with Holidays at the
  Manor House. The Findlay North Pole Express ride page wins its own searches (`guideSkip`).
- Redirects: the Toledo, Findlay and Bellevue town pages go here once the guide answers 200; until then they keep going to the state guide
  (`RTT_GUARD_FALLBACK`).
- SQL: `tools/regions/oh/oh-pass2.sql`.
