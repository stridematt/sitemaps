# Rancho Cucamonga and the Inland Empire: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 1 (Southern California) ([state-autopilot.md](../state-autopilot.md);
split and status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/inland-empire/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ca/reg_ie.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/ca/recheck.json`).
- Weekend page: `/california-events/inland-empire/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/inland-empire-ca.js` (written by `tools/regions/ca/mk_wk.py`),
  test `worker/test/wk-city-inland-empire-ca.test.mjs`.
- Placeholder base `/christmas-events/inland-empire-ca` (a `gone` D1 row joined to the guide by place `US-CA/inland-empire`).
- Search Console: titles use "Inland Empire". The guide leads with Greenspot Farms Christmas Hayride; the weekend page leads with Snow Much Fun Day in Rancho Cucamonga.
- SQL: `tools/regions/ca/ca-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
