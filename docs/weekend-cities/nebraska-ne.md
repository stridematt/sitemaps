# Nebraska (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[nebraska-regions.md](../nebraska-regions.md)).

- Guide: `/nebraska-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ne/reg_ne.py`; its own towns' cards
  in `tools/regions/ne/ev_ne_all.py`, plus three lead cards reused from the Lincoln guide and three from the Omaha suburbs).
- Weekend page: `/nebraska-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/nebraska-ne.js` (written by `tools/regions/ne/mk_wk.py`),
  test `worker/test/wk-city-nebraska-ne.test.mjs`. It pools the Omaha and Lincoln guides (`pool`, `poolTop: 50`).
- Placeholder base `/christmas-events/nebraska-ne` (a `gone` D1 row joined to the guide by place `US-NE/nebraska`).
- Search Console: the title names "Nebraska". The guide leads with Christmas Past and Present at Stuhr Museum; the weekend page with Christmas at the Cody's in North Platte.
- SQL: `tools/regions/ne/ne-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
