# Wheaton and DuPage County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Illinois pass 1 (Chicagoland) ([state-autopilot.md](../state-autopilot.md);
split and status in [illinois-regions.md](../illinois-regions.md)).

- Guide: `/illinois-events/dupage-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/il/reg_dp.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/il/recheck.json`).
- Weekend page: `/illinois-events/dupage-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/dupage-county-il.js` (written by `tools/regions/il/mk_wk.py`),
  test `worker/test/wk-city-dupage-county-il.test.mjs` (fixture `worker/test/lib/ilfixture.mjs`).
- Placeholder base `/christmas-events/dupage-county-il` (a `gone` D1 row joined to the guide by place `US-IL/dupage-county`).
- Search Console: titles use "DuPage County". The guide leads with Oak Brook Winter Lights; the weekend page leads with Lilacia Park Holiday Lights.
- SQL: `tools/regions/il/il-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py il`) passed before the PR. Event pages stay noindex.
