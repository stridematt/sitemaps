# Joliet and the Southwest Suburbs: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Illinois pass 1 (Chicagoland) ([state-autopilot.md](../state-autopilot.md);
split and status in [illinois-regions.md](../illinois-regions.md)).

- Guide: `/illinois-events/joliet-southwest-suburbs/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/il/reg_sw.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/il/recheck.json`).
- Weekend page: `/illinois-events/joliet-southwest-suburbs/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/joliet-southwest-suburbs-il.js` (written by `tools/regions/il/mk_wk.py`),
  test `worker/test/wk-city-joliet-southwest-suburbs-il.test.mjs` (fixture `worker/test/lib/ilfixture.mjs`).
- Placeholder base `/christmas-events/joliet-southwest-suburbs-il` (a `gone` D1 row joined to the guide by place `US-IL/joliet-southwest-suburbs`).
- Search Console: titles use "Joliet". The guide leads with Romeoville Festival of Lights; the weekend page leads with Winter WondORLAND in Orland Park.
- SQL: `tools/regions/il/il-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py il`) passed before the PR. Event pages stay noindex.
