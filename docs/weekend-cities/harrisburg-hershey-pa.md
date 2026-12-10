# Harrisburg, Hershey and York: region guide and this-weekend page

Built Dec 10 2026, Pennsylvania pass 2 (state autopilot; [pennsylvania-regions.md](../pennsylvania-regions.md), "Pass 2").

- Guide: `/pennsylvania-events/harrisburg-hershey/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/pa/reg_hh.py`; cards from `tools/regions/pa/ev_pa_all.py`, `pick2('hh')`).
- Towns: Harrisburg, Hershey, Mechanicsburg, Camp Hill, Enola, New Cumberland, Shippensburg, York, Hanover, Brogue and Elizabethville.
  20 cards (5 free) on December 11, three of them (Candylane, the Hershey Gardens trees, the Fort Hunter toy trains) also on the
  Lancaster guide, the same event pages.
- No new event pages: Hershey Sweet Lights is closed (Hersheypark sold its displays) and York's Christmas Magic at Rocky Ridge has no
  host page that prints its dates, hours or prices.
- Weekend page: `/pennsylvania-events/harrisburg-hershey/best-christmas-activities/this-weekend`, settings in
  `worker/src/wk-cities/harrisburg-hershey-pa.js`, test `worker/test/wk-city-harrisburg-hershey-pa.test.mjs`. Areas: Harrisburg and Dauphin
  County, Hershey, the West Shore and Cumberland County, York County.
- Placeholder base `/christmas-events/harrisburg-hershey-pa` (a `gone` D1 row joined to the guide by place `US-PA/harrisburg-hershey`; the
  key is not a town slug).
- Search Console (28 days to Dec 10): the Harrisburg town page 1,054 impressions and 43 clicks, York 525, Mechanicsburg 430. The guide leads
  with Hersheypark Christmas Candylane, the weekend page with the free Fort Hunter Festival of Trees (`wkLandmark`); parades and tree
  lightings are over (`guideSkip`).
- Redirects: the town pages go here through the Pennsylvania pass 2 `guardMerge` block once the guide answers 200.
- SQL: `tools/regions/pa/pa-pass2.sql`.
