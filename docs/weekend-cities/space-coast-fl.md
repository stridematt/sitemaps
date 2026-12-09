# Melbourne and the Space Coast: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Florida pass 1 (Orlando and Central Florida) ([state-autopilot.md](../state-autopilot.md);
split and status in [florida-regions.md](../florida-regions.md)).

- Guide: `/florida-events/space-coast/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/fl/reg_space.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/fl/recheck.json`).
- Weekend page: `/florida-events/space-coast/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/space-coast-fl.js` (written by `tools/regions/fl/mk_wk.py`
  from `tools/regions/fl/wk_conf.py`), test `worker/test/wk-city-space-coast-fl.test.mjs`.
- Placeholder base `/christmas-events/space-coast-fl` (a `gone` D1 row joined to the guide by place `US-FL/space-coast`).
- Search Console: titles use "Space Coast". The guide leads with Holiday Lights at Brevard Zoo; the weekend page leads with Cocoa Beach Christmas Boat Parade.
- SQL: `tools/regions/fl/fl-pass1.sql` (region rows and the merge, one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py fl`) passed before the PR.
