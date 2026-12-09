# Waxahachie, Cedar Hill and Ellis County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Texas pass 1 (the Dallas and Fort Worth suburbs) ([state-autopilot.md](../state-autopilot.md);
split and status in [texas-regions.md](../texas-regions.md)).

- Guide: `/texas-events/waxahachie-cedar-hill/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/tx/reg_wx.py`; every card comes
  from a live event page through `tools/regions/tx/ev_import_state.py` (with the Texas date fixes in `evparse.py`) or `reuse.py`, rechecked on the host's page on Dec 9: `tools/regions/tx/recheck.json`).
- Weekend page: `/texas-events/waxahachie-cedar-hill/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/waxahachie-cedar-hill-tx.js` (written by `tools/regions/tx/mk_wk.py`),
  test `worker/test/wk-city-waxahachie-cedar-hill-tx.test.mjs`.
- Placeholder base `/christmas-events/waxahachie-cedar-hill-tx` (a `gone` D1 row joined to the guide by place `US-TX/waxahachie-cedar-hill`; never a real town page).
- Search Console: titles use "Waxahachie". The guide leads with Waxahachie Christmas Tour of Homes; the weekend page leads with Penn Farm Christmas.
- SQL: `tools/regions/tx/tx-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py tx`) passed before the PR, except the phone check, which runs on the live pages.
