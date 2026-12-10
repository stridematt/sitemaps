# Allentown and the Lehigh Valley: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Pennsylvania pass 1 (the east) ([state-autopilot.md](../state-autopilot.md);
split and status in [pennsylvania-regions.md](../pennsylvania-regions.md)).

- Guide: `/pennsylvania-events/lehigh-valley/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/pa/reg_lv.py`
  with `PYTHONPATH=../pa`; every card comes from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9:
  `tools/regions/pa/recheck.json`).
- Weekend page: `/pennsylvania-events/lehigh-valley/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/lehigh-valley-pa.js` (written by
  `tools/regions/pa/mk_wk.py`), test `worker/test/wk-city-lehigh-valley-pa.test.mjs`.
- Placeholder base `/christmas-events/lehigh-valley-pa` (a `gone` D1 row joined to the guide by place `US-PA/lehigh-valley`).
- Search Console: titles use "Lehigh Valley". The guide leads with Coca-Cola Park Illumination (Dec 9 follow-up, #984; Christkindlmarkt is also on the Philadelphia and Lancaster guides); the weekend page leads with Easton Winter Village.
- SQL: `tools/regions/pa/pa-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py pa`) passed before the PR. Event pages stay noindexed.
