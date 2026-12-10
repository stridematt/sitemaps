# Dearborn and Wayne County: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Michigan pass 1 (metro Detroit) ([state-autopilot.md](../state-autopilot.md);
split and status in [michigan-regions.md](../michigan-regions.md)).

- Guide: `/michigan-events/wayne-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mi/reg_wc.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/mi/recheck.json`).
- Weekend page: `/michigan-events/wayne-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/wayne-county-mi.js` (written by `tools/regions/mi/mk_wk.py`),
  test `worker/test/wk-city-wayne-county-mi.test.mjs` (fixture `worker/test/lib/mifixture.mjs`).
- Placeholder base `/christmas-events/wayne-county-mi` (a `gone` D1 row joined to the guide by place `US-MI/wayne-county`).
- Search Console: titles use "Wayne County". The guide leads with Wayne County LightFest (landmark name "Hines Park LightFest": the Detroit page names "Wayne County LightFest"); the weekend page leads with Fantasyland in Lincoln Park.
- SQL: `tools/regions/mi/mi-pass1.sql` (the merge first, then the region rows, then the free flags; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py mi`) passed before the PR. Event pages stay noindex.
