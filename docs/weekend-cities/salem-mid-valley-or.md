# Salem and the Mid-Valley: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Oregon in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[oregon-regions.md](../oregon-regions.md)).

- Guide: `/oregon-events/salem/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/or/reg_salem.py`; every card comes
  from a live event page through `tools/regions/or/import_or.py`, rechecked on the host's page on Dec 9: `tools/regions/or/recheck.json`).
- Weekend page: `/oregon-events/salem/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/salem-mid-valley-or.js` (written by `tools/regions/or/mk_wk.py`),
  test `worker/test/wk-city-salem-mid-valley-or.test.mjs`.
- Placeholder base `/christmas-events/salem-mid-valley-or` (a `gone` D1 row joined to the guide by place `US-OR/salem-mid-valley`). The key is not `salem` so that it never collides with the real town page `/christmas-events/salem-or` (which 301s to this guide through guardMerge) or its place `US-OR/salem`.
- Search Console: titles use "Salem". The guide leads with Silverton Christmas Market; the weekend page leads with Keizer Holiday Lights Parade.
- SQL: `tools/regions/or/or-all.sql` (guide rows, stored-event fixes and the merge, one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py or`) passed before the PR.
