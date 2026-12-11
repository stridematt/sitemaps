# Nevada (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[nevada-regions.md](../nevada-regions.md)).

- Guide: `/nevada-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nv/reg_nv.py`; cards in
  `tools/regions/nv/ev_nv_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/nv/recheck.json`).
- Weekend page: `/nevada-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/nevada-nv.js` (written by `tools/regions/nv/mk_wk.py`),
  test `worker/test/wk-city-nevada-nv.test.mjs`.
- Placeholder base `/christmas-events/nevada-nv` (a `gone` D1 row joined to the guide by place `US-NV/nevada`; the key is not a town slug).
- Search Console: the title names "Nevada". The guide leads with the Ethel M cactus garden lights in Henderson; the weekend page leads with Christmas at the Farm in Moapa Valley; Santa photos at Galleria at Sunset, the Boulder City parade and trains, and the Las Vegas and Reno guides' leads keep their own pages (guideSkip). The weekend page pools the Las Vegas and Reno guides for its counts and leaves their events to their own weekend pages (wkLeave).
- SQL: `tools/regions/nv/nv-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py nv`) runs before the PR, the phone check on the live pages.
- Time zone: Pacific (`America/Los_Angeles`, -08:00).
