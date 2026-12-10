# Maryland (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Maryland in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[maryland-regions.md](../maryland-regions.md)).

- Guide: `/maryland-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/md/reg_md.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 10: `tools/regions/md/recheck.json`).
- Weekend page: `/maryland-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/maryland-md.js` (written by `tools/regions/md/mk_wk.py`),
  test `worker/test/wk-city-maryland-md.test.mjs`.
- Placeholder base `/christmas-events/maryland-md` (a `gone` D1 row joined to the guide by place `US-MD/maryland`).
- Search Console: the guide leads with Sailing Through the Winter Solstice; the weekend page leads with Frederick Museums by Candlelight.
- The state weekend page pools every Maryland guide (`pool`, `poolTop: 50`) and leaves Baltimore's events to Baltimore's own weekend page (`wkLeave`).
- SQL: `tools/regions/md/md-all.sql` (the merge, then the guide rows and listings, then free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py md`) passed before the PR.
