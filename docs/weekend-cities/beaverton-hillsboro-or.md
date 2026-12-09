# Beaverton and Hillsboro: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Oregon in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[oregon-regions.md](../oregon-regions.md)).

- Guide: `/oregon-events/beaverton-hillsboro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/or/reg_bh.py`; every card comes
  from a live event page through `tools/regions/or/import_or.py`, rechecked on the host's page on Dec 9: `tools/regions/or/recheck.json`).
- Weekend page: `/oregon-events/beaverton-hillsboro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/beaverton-hillsboro-or.js` (written by `tools/regions/or/mk_wk.py`),
  test `worker/test/wk-city-beaverton-hillsboro-or.test.mjs`.
- Placeholder base `/christmas-events/beaverton-hillsboro-or` (a `gone` D1 row joined to the guide by place `US-OR/beaverton-hillsboro`).
- Search Console: titles use "Beaverton". The guide leads with Theatre in the Grove Christmas Story; the weekend page leads with Jackson Bottom Winter Wonderland.
- SQL: `tools/regions/or/or-all.sql` (guide rows, stored-event fixes and the merge, one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py or`) passed before the PR.
