# Mississippi (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[mississippi-regions.md](../mississippi-regions.md)).

- Guide: `/mississippi-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ms/reg_ms.py`;
  every card in `tools/regions/ms/ev_ms_all.py`). Mississippi has no city or region guide, so this page carries every upcoming event in the state (31 cards).
- Weekend page: `/mississippi-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/mississippi-ms.js` (written by
  `tools/regions/ms/mk_wk.py`), test `worker/test/wk-city-mississippi-ms.test.mjs`. No pool (there is no other Mississippi guide); `poolTop: 50` is set
  for the state rule. Areas: the Gulf Coast, DeSoto County and Tunica, Oxford and Tupelo, Jackson and Madison, Meridian and the Pine Belt.
- Placeholder base `/christmas-events/mississippi-ms` (a `gone` D1 row joined to the guide by place `US-MS/mississippi`).
- Search Console: the title names "Mississippi". The guide leads with Gulfport Harbor Lights; the weekend page with the Olive Branch Light Garden;
  Southern Lights in Southaven, Journey to the North Pole, the Tupelo parade and the TrainTastic rides keep their own pages (`guideSkip`).
- SQL: `tools/regions/ms/ms-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
