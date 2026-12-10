# Texas (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot, the Texas finish ([state-autopilot.md](../state-autopilot.md); split and status in
[texas-regions.md](../texas-regions.md)).

- Guide: `/texas-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/tx/reg_tx.py`; every card comes from a live
  event page through `tools/regions/tx/ev_import_state.py`, `tools/regions/tx/fin/ev_extra.py` or `fin/reuse.py`, rechecked on the host's page on
  Dec 10: `tools/regions/tx/fin/recheck.json`; the card list is `tools/regions/tx/fin/ev_fin.py`).
- Weekend page: `/texas-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/texas-tx.js` (written by `tools/regions/tx/fin/mk_wk2.py`),
  test `worker/test/wk-city-texas-tx.test.mjs` (fixtures in `worker/test/lib/txfinfixture.mjs`).
- Placeholder base `/christmas-events/texas-tx` (a `gone` D1 row joined to the guide by place `US-TX/texas`; never a real town page).
- Search Console: titles use "Texas". The guide leads with the Concho Christmas Celebration in San Angelo; the weekend page leads with Starbright Village in Odessa.
- State page: its weekend page pools every Texas city and region guide with a weekend page (`pool`, `poolTop: 50`) and leaves San Antonio and Houston to their own weekend pages (`wkLeave`); the guide carries its own towns (West, North, East and South Texas) plus the lead events of the region guides, and its region finder (`NAV` in `reg_tx.py`) links every Texas guide.
- SQL: `tools/regions/tx/tx-finish.sql` (the merge, the guide rows and listings, the free flags; one file for the finish).
- Indexing: released with the PR (no hold list); the gate (`tools/regions/gate.py tx`) passed before the PR, except the phone check, which runs on the live pages.
