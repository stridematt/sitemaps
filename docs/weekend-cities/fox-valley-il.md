# St. Charles and the Fox Valley: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Illinois pass 1 (Chicagoland) ([state-autopilot.md](../state-autopilot.md);
split and status in [illinois-regions.md](../illinois-regions.md)).

- Guide: `/illinois-events/fox-valley/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/il/reg_fv.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/il/recheck.json`).
- Weekend page: `/illinois-events/fox-valley/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/fox-valley-il.js` (written by `tools/regions/il/mk_wk.py`),
  test `worker/test/wk-city-fox-valley-il.test.mjs` (fixture `worker/test/lib/ilfixture.mjs`).
- Placeholder base `/christmas-events/fox-valley-il` (a `gone` D1 row joined to the guide by place `US-IL/fox-valley`).
- Search Console: titles use "Fox Valley". The guide leads with Peck Farm Park Winter Wonder Lights; the weekend page leads with Horse-Drawn Carriage Rides in Geneva.
- SQL: `tools/regions/il/il-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py il`) passed before the PR. Event pages stay noindex.
