# Lakeland and Polk County: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Florida finish ([state-autopilot.md](../state-autopilot.md); split and status in
[florida-regions.md](../florida-regions.md)).

- Guide: `/florida-events/lakeland/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/fl/reg_polk.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py` (`tools/regions/fl/events_fin.json`), rechecked on the host's page on Dec 10: `tools/regions/fl/recheck_fin.json`).
- Weekend page: `/florida-events/lakeland/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/polk-county-fl.js` (written by `tools/regions/fl/mk_wk_fin.py`
  from `tools/regions/fl/wk_conf_fin.py`), test `worker/test/wk-city-polk-county-fl.test.mjs`.
- Placeholder base `/christmas-events/polk-county-fl` (a `gone` D1 row joined to the guide by place `US-FL/polk-county`); the key is never a town slug.
- Search Console: titles use "Lakeland". The guide leads with Christmas Bricktacular at LEGOLAND; the weekend page leads with the Fort Meade Christmas Parade.
- SQL: `tools/regions/fl/fl-finish.sql` (the merge first, then the guide rows, then the free flags; one file).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py fl`) passed before the PR.
