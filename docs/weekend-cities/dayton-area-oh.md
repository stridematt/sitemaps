# Dayton and the Miami Valley: region guide and this-weekend page

Built Dec 10 2026, Ohio pass 2 (Matt approved Dayton and Toledo as regions at 11:17 am PT; [ohio-regions.md](../ohio-regions.md), "Pass 2").

- Guide: `/ohio-events/dayton/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/oh/reg_dayton.py`; cards from `tools/regions/oh/ev_oh_all.py`, `pick('dayton')`, plus three new event pages in `ev_new.py`).
- Towns: Dayton, Kettering, Centerville, Beavercreek, Fairborn, Vandalia, Huber Heights, Englewood, Sidney, Piqua and Clifton. 19 cards
  (12 free) on December 11; most of the small ones are library hours.
- New event pages (noindex, `RTT_NOINDEX`): A Carillon Christmas (RTT-0099036), Legendary Lights of Historic Clifton Mill (RTT-0099037),
  Dayton Holiday Festival Santa Saturdays at the Dayton Arcade (RTT-0099038). The Grande Illumination (December 4) is over and left off.
- Weekend page: `/ohio-events/dayton/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/dayton-area-oh.js`, test
  `worker/test/wk-city-dayton-area-oh.test.mjs`. Areas: downtown and the city, Kettering/Centerville/Washington Township (Countryside Park by ZIP
  45458), Beavercreek/Fairborn/Clifton, Huber Heights to Sidney.
- Placeholder base `/christmas-events/dayton-area-oh` (a `gone` D1 row joined to the guide by place `US-OH/dayton-area`; the key is not a town slug).
- Search Console (28 days to Dec 10): the Dayton town page 618 impressions and its weekend page 565, both now pointing here. The guide leads with
  A Carillon Christmas, the weekend page with Clifton Mill's lights (`wkLandmark`); parades, tree lightings and holiday walks are over (`guideSkip`).
- Redirects: the Dayton area town pages go here through the Ohio `guardMerge` block once the guide answers 200; until then they keep going to the
  state guide (`RTT_GUARD_FALLBACK`, new in this pass).
- SQL: `tools/regions/oh/oh-pass2.sql`.
