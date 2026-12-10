# Spring Hill and the Nature Coast: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Florida finish ([state-autopilot.md](../state-autopilot.md); split and status in
[florida-regions.md](../florida-regions.md)).

- Guide: `/florida-events/spring-hill/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/fl/reg_nature.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py` (`tools/regions/fl/events_fin.json`), rechecked on the host's page on Dec 10: `tools/regions/fl/recheck_fin.json`).
- Weekend page: `/florida-events/spring-hill/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/nature-coast-fl.js` (written by `tools/regions/fl/mk_wk_fin.py`
  from `tools/regions/fl/wk_conf_fin.py`), test `worker/test/wk-city-nature-coast-fl.test.mjs`.
- Placeholder base `/christmas-events/nature-coast-fl` (a `gone` D1 row joined to the guide by place `US-FL/nature-coast`); the key is never a town slug.
- Search Console: titles use "Spring Hill". The guide leads with Winter Waterland at Weeki Wachee Springs; the weekend page leads with the Weeki Wachee Christmas Boat Parade.
- SQL: `tools/regions/fl/fl-finish.sql` (the merge first, then the guide rows, then the free flags; one file).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py fl`) passed before the PR.
