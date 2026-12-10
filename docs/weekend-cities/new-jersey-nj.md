# New Jersey (state guide): guide and this-weekend page

Built Dec 9 2026 under the state autopilot, New Jersey in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[new-jersey-regions.md](../new-jersey-regions.md)).

- Guide: `/new-jersey-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nj/reg_nj.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/nj/recheck.json`).
- Weekend page: `/new-jersey-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-jersey-nj.js` (written by `tools/regions/nj/mk_wk.py`),
  test `worker/test/wk-city-new-jersey-nj.test.mjs`.
- Placeholder base `/christmas-events/new-jersey-nj` (a `gone` D1 row joined to the guide by place `US-NJ/new-jersey`).
- Search Console: the guide leads with McCarter Christmas Carol; the weekend page leads with Woodbridge Model Train Show.
- SQL: `tools/regions/nj/nj-all.sql` (the merge, then the guide rows and listings; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py nj`) passed before the PR.
- State guide: its weekend page and its title, H1 and description count every New Jersey guide through `pool` (`poolTop: 50`). It has a region finder (`NAV` in `reg_nj.py`, passed to `regions_nav.apply`).
