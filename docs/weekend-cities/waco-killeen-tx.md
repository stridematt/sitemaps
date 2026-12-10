# Waco, Temple and Killeen: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, the Texas finish ([state-autopilot.md](../state-autopilot.md); split and status in
[texas-regions.md](../texas-regions.md)).

- Guide: `/texas-events/waco-killeen/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/tx/reg_wc.py`; every card comes from a live
  event page through `tools/regions/tx/ev_import_state.py`, `tools/regions/tx/fin/ev_extra.py` or `fin/reuse.py`, rechecked on the host's page on
  Dec 10: `tools/regions/tx/fin/recheck.json`; the card list is `tools/regions/tx/fin/ev_fin.py`).
- Weekend page: `/texas-events/waco-killeen/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/waco-killeen-tx.js` (written by `tools/regions/tx/fin/mk_wk2.py`),
  test `worker/test/wk-city-waco-killeen-tx.test.mjs` (fixtures in `worker/test/lib/txfinfixture.mjs`).
- Placeholder base `/christmas-events/waco-killeen-tx` (a `gone` D1 row joined to the guide by place `US-TX/waco-killeen`; never a real town page).
- Search Console: titles use "Waco". The guide leads with Wild Lights at the Cameron Park Zoo; the weekend page leads with Christmas at the Silos.
- SQL: `tools/regions/tx/tx-finish.sql` (the merge, the guide rows and listings, the free flags; one file for the finish).
- Indexing: released with the PR (no hold list); the gate (`tools/regions/gate.py tx`) passed before the PR, except the phone check, which runs on the live pages.
