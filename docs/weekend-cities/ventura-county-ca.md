# Ventura County and Santa Barbara: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 1 (Southern California) ([state-autopilot.md](../state-autopilot.md);
split and status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/ventura-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ca/reg_vc.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/ca/recheck.json`).
- Weekend page: `/california-events/ventura-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/ventura-county-ca.js` (written by `tools/regions/ca/mk_wk.py`),
  test `worker/test/wk-city-ventura-county-ca.test.mjs`.
- Placeholder base `/christmas-events/ventura-county-ca` (a `gone` D1 row joined to the guide by place `US-CA/ventura-county`).
- Search Console: titles use "Ventura County". The guide leads with Oxnard Parade of Lights; the weekend page leads with Santa Barbara Parade of Lights.
- SQL: `tools/regions/ca/ca-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
