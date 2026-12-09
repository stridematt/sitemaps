# Cary and Wake County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, North Carolina ([state-autopilot.md](../state-autopilot.md); split and status in
[north-carolina-regions.md](../north-carolina-regions.md)).

- Guide: `/north-carolina-events/wake-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nc/reg_wc.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py` and `tools/regions/nc/mk_reuse.py`, rechecked on the host's page on Dec 9: `tools/regions/nc/recheck.json`).
- Weekend page: `/north-carolina-events/wake-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/wake-county-nc.js` (written by `tools/regions/nc/mk_wk.py`),
  test `worker/test/wk-city-wake-county-nc.test.mjs`.
- Placeholder base `/christmas-events/wake-county-nc` (a `gone` D1 row joined to the guide by place `US-NC/wake-county`; the key is not a town slug, so no live town page shares the place).
- Search Console: titles use "Cary". The guide leads with Cary Christmas Parade (Cary Jaycees, December 12); the weekend page leads with Happy Holly Days Parade in Holly Springs.
- SQL: `tools/regions/nc/nc-all.sql` (the merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py nc`) passed before the PR, except the phone check, which runs on the live pages.
