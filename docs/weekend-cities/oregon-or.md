# Oregon (state guide): guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Oregon in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[oregon-regions.md](../oregon-regions.md)).

- Guide: `/oregon-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/or/reg_or.py`; every card comes
  from a live event page through `tools/regions/or/import_or.py`, rechecked on the host's page on Dec 9: `tools/regions/or/recheck.json`).
- Weekend page: `/oregon-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/oregon-or.js` (written by `tools/regions/or/mk_wk.py`),
  test `worker/test/wk-city-oregon-or.test.mjs`.
- Placeholder base `/christmas-events/oregon-or` (a `gone` D1 row joined to the guide by place `US-OR/oregon`).
- Search Console: titles use "Oregon". The guide leads with Shore Acres Holiday Lights; the weekend page leads with Breakfast with Santa in Medford.
- SQL: `tools/regions/or/or-all.sql` (guide rows, stored-event fixes and the merge, one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py or`) passed before the PR.
- State guide: its weekend page and its title, H1 and description count every Oregon guide through `pool` (the Portland city guide and the three region guides),
  the same as the Virginia, Alabama and Massachusetts state guides. It has a region finder (`NAV` in `reg_or.py`, passed to `regions_nav.apply`).
