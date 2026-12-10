# Lee's Summit and the Kansas City Suburbs: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Missouri ([state-autopilot.md](../state-autopilot.md); split and status in
[missouri-regions.md](../missouri-regions.md)).

- Guide: `/missouri-events/kansas-city-suburbs/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mo/reg_kcs.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/mo/recheck.json`).
- Weekend page: `/missouri-events/kansas-city-suburbs/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/kansas-city-suburbs-mo.js` (written by `tools/regions/mo/mk_wk.py`),
  test `worker/test/wk-city-kansas-city-suburbs-mo.test.mjs` (fixture `worker/test/lib/mofixture.mjs`).
- Placeholder base `/christmas-events/kansas-city-suburbs-mo` (a `gone` D1 row joined to the guide by place `US-MO/kansas-city-suburbs`).
- Why a region and not Kansas City suburb cards: the Kansas City guide's stored post is already 1.05 MB (60 cards); 26 more would pass 1.5 MB.
- Search Console: titles use "Lee's Summit". The guide leads with Christmas in the Park at Longview Lake; the weekend page leads with the Powell Gardens Festival of Lights. Both events are also on the Kansas City guide (the weekend pool keeps each once).
- SQL: `tools/regions/mo/mo-all.sql` (the merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py mo`) passed before the PR. Event pages stay noindex.
