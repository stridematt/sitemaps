# Eugene and Springfield: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Oregon in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[oregon-regions.md](../oregon-regions.md)).

- Guide: `/oregon-events/eugene/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/or/reg_eugene.py`; every card comes
  from a live event page through `tools/regions/or/import_or.py`, rechecked on the host's page on Dec 9: `tools/regions/or/recheck.json`).
- Weekend page: `/oregon-events/eugene/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/eugene-springfield-or.js` (written by `tools/regions/or/mk_wk.py`),
  test `worker/test/wk-city-eugene-springfield-or.test.mjs`.
- Placeholder base `/christmas-events/eugene-springfield-or` (a `gone` D1 row joined to the guide by place `US-OR/eugene-springfield`). The key is not `eugene` so that it never collides with the real town page `/christmas-events/eugene-or` (which 301s to this guide through guardMerge) or its place `US-OR/eugene`.
- Search Console: titles use "Eugene". The guide leads with Eugene Ballet Nutcracker; the weekend page leads with Cottage Grove Speedway Lights.
- SQL: `tools/regions/or/or-all.sql` (guide rows, stored-event fixes and the merge, one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py or`) passed before the PR.
