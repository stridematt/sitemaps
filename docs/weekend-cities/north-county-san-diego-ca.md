# North County San Diego: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 1 (Southern California) ([state-autopilot.md](../state-autopilot.md);
split and status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/north-county-san-diego/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ca/reg_ncsd.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/ca/recheck.json`).
- Weekend page: `/california-events/north-county-san-diego/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/north-county-san-diego-ca.js` (written by `tools/regions/ca/mk_wk.py`),
  test `worker/test/wk-city-north-county-san-diego-ca.test.mjs`.
- Placeholder base `/christmas-events/north-county-san-diego-ca` (a `gone` D1 row joined to the guide by place `US-CA/north-county-san-diego`).
- Search Console: titles use "Oceanside". The guide leads with Del Mar Coastal Christmas Lights; the weekend page leads with Oceanside Harbor Parade of Lights.
- SQL: `tools/regions/ca/ca-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
