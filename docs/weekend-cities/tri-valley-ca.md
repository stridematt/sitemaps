# Walnut Creek, Concord and the Tri-Valley: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 2 (the Bay Area and the coast) ([state-autopilot.md](../state-autopilot.md);
split and status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/tri-valley/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ca/reg_tv.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/ca/recheck2.json`).
- Weekend page: `/california-events/tri-valley/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/tri-valley-ca.js` (written by `tools/regions/ca/mk_wk.py`),
  test `worker/test/wk-city-tri-valley-ca.test.mjs`.
- Placeholder base `/christmas-events/tri-valley-ca` (never a town page; a `gone` D1 row joined to the guide by place `US-CA/tri-valley`).
- Search Console: titles use "Walnut Creek". The guide leads with Garden of D'Lights; the weekend page leads with Santa's Jolly Landing in Concord.
- SQL: `tools/regions/ca/ca-pass2.sql` (the merge first, then the region rows: one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
