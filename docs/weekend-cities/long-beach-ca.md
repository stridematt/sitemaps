# Long Beach and the South Bay: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 1 (Southern California) ([state-autopilot.md](../state-autopilot.md);
split and status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/long-beach/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ca/reg_lb.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/ca/recheck.json`).
- Weekend page: `/california-events/long-beach/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/long-beach-ca.js` (written by `tools/regions/ca/mk_wk.py`),
  test `worker/test/wk-city-long-beach-ca.test.mjs`.
- Placeholder base `/christmas-events/long-beach-ca` (a `gone` D1 row joined to the guide by place `US-CA/long-beach`).
- Search Console: titles use "Long Beach". The guide leads with Queen Mary Gingerbread Workshop; the weekend page leads with Hermosa Beach Santa Stroll.
- SQL: `tools/regions/ca/ca-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
