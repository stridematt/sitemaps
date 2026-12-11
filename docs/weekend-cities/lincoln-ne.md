# Lincoln, Nebraska: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[nebraska-regions.md](../nebraska-regions.md)).

- Guide: `/nebraska-events/lincoln/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ne/reg_lincoln.py`; cards in `tools/regions/ne/ev_ne_all.py`).
- Weekend page: `/nebraska-events/lincoln/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/lincoln-ne.js` (written by `tools/regions/ne/mk_wk.py`), test `worker/test/wk-city-lincoln-ne.test.mjs`. Areas by ZIP (downtown, north and south Lincoln) and Raymond and Hickman.
- Base: the old town page `/christmas-events/lincoln-ne` (place `US-NE/lincoln`; gone once the merge SQL runs), the Wisconsin model.
- Search Console: the title names "Lincoln". The guide leads with the Nebraska Christmas Lights Show, the weekend page with the Lincoln Midwest Ballet Nutcracker; Zoo Lights keeps its own page (guideSkip). `short` is "Lincoln NE" so it never matches another state's Lincoln.
- SQL: `tools/regions/ne/ne-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
