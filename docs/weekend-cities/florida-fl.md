# Florida (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Florida finish ([state-autopilot.md](../state-autopilot.md); split and status in
[florida-regions.md](../florida-regions.md)).

- Guide: `/florida-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/fl/reg_florida.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py` (`tools/regions/fl/events_fin.json`), rechecked on the host's page on Dec 10: `tools/regions/fl/recheck_fin.json`).
- Weekend page: `/florida-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/florida-fl.js` (written by `tools/regions/fl/mk_wk_fin.py`
  from `tools/regions/fl/wk_conf_fin.py`), test `worker/test/wk-city-florida-fl.test.mjs`.
- Placeholder base `/christmas-events/florida-fl` (a `gone` D1 row joined to the guide by place `US-FL/florida`); the key is never a town slug.
- Search Console: titles use "Florida". The guide leads with the Holiday Light Display at Dorothy B. Oven Park in Tallahassee; the weekend page leads with Pensacola Winterfest.
- State weekend page: pools every Florida guide (`pool`, `poolTop: 50`); the nine city guides whose own weekend pages rank keep their events (`wkLeave`). Its title, H1 and description count the whole state through `pool` (`wkPoolCountsLoad`).
- Region finder: `NAV` in `reg_florida.py` (eleven city guides, six region guides, this page).
- SQL: `tools/regions/fl/fl-finish.sql` (the merge first, then the guide rows, then the free flags; one file).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py fl`) passed before the PR.
