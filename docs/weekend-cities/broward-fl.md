# Fort Lauderdale and Broward County: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Florida finish ([state-autopilot.md](../state-autopilot.md); split and status in
[florida-regions.md](../florida-regions.md)).

- Guide: `/florida-events/fort-lauderdale/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/fl/reg_broward.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py` (`tools/regions/fl/events_fin.json`), rechecked on the host's page on Dec 10: `tools/regions/fl/recheck_fin.json`).
- Weekend page: `/florida-events/fort-lauderdale/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/broward-fl.js` (written by `tools/regions/fl/mk_wk_fin.py`
  from `tools/regions/fl/wk_conf_fin.py`), test `worker/test/wk-city-broward-fl.test.mjs`.
- Placeholder base `/christmas-events/broward-fl` (a `gone` D1 row joined to the guide by place `US-FL/broward`); the key is never a town slug.
- Search Console: titles use "Fort Lauderdale". The guide leads with the Winterfest Boat Parade; the weekend page leads with Flamingo Gardens Winter Wonderland.
- SQL: `tools/regions/fl/fl-finish.sql` (the merge first, then the guide rows, then the free flags; one file).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py fl`) passed before the PR.
