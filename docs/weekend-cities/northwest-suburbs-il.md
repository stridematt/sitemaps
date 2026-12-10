# Schaumburg and the Northwest Suburbs: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Illinois pass 1 (Chicagoland) ([state-autopilot.md](../state-autopilot.md);
split and status in [illinois-regions.md](../illinois-regions.md)).

- Guide: `/illinois-events/northwest-suburbs/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/il/reg_nw.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/il/recheck.json`).
- Weekend page: `/illinois-events/northwest-suburbs/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/northwest-suburbs-il.js` (written by `tools/regions/il/mk_wk.py`),
  test `worker/test/wk-city-northwest-suburbs-il.test.mjs` (fixture `worker/test/lib/ilfixture.mjs`).
- Placeholder base `/christmas-events/northwest-suburbs-il` (a `gone` D1 row joined to the guide by place `US-IL/northwest-suburbs`).
- Search Console: titles use "Schaumburg". The guide leads with Santa at Cabela's in Hoffman Estates; the weekend page leads with Lollipop Lane in Wheeling.
- SQL: `tools/regions/il/il-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py il`) passed before the PR. Event pages stay noindex.
