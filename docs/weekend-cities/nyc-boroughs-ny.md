# Brooklyn, Queens, the Bronx and Staten Island: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, New York pass 1 ([state-autopilot.md](../state-autopilot.md); split and status in
[new-york-regions.md](../new-york-regions.md)).

- Guide: `/new-york-events/nyc-boroughs/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ny/reg_bo.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 10: `tools/regions/ny/recheck.json`).
- Weekend page: `/new-york-events/nyc-boroughs/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/nyc-boroughs-ny.js` (written by `tools/regions/ny/mk_wk.py`),
  test `worker/test/wk-city-nyc-boroughs-ny.test.mjs`.
- Placeholder base `/christmas-events/nyc-boroughs-ny` (a `gone` D1 row joined to the guide by place `US-NY/nyc-boroughs`).
- Search Console: the guide leads with Bronx Zoo Holiday Lights; the weekend page leads with the Winter Lantern Festival at Snug Harbor.
- SQL: `tools/regions/ny/ny-pass1.sql` (the merge, then the guide rows and listings, then free flags; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ny`) passed before the PR, except the phone
  check, which runs on the live pages after publishing.
