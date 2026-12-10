# Philadelphia Suburbs: guide and this-weekend page

Built Dec 9 2026 under the state autopilot, Pennsylvania pass 1 (the east) ([state-autopilot.md](../state-autopilot.md);
split and status in [pennsylvania-regions.md](../pennsylvania-regions.md)).

- Guide: `/pennsylvania-events/philadelphia-suburbs/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/pa/reg_ps.py`
  with `PYTHONPATH=../pa`; every card comes from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9:
  `tools/regions/pa/recheck.json`).
- Weekend page: `/pennsylvania-events/philadelphia-suburbs/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/philadelphia-suburbs-pa.js` (written by
  `tools/regions/pa/mk_wk.py`), test `worker/test/wk-city-philadelphia-suburbs-pa.test.mjs`.
- Placeholder base `/christmas-events/philadelphia-suburbs-pa` (a `gone` D1 row joined to the guide by place `US-PA/philadelphia-suburbs`).
- Search Console: titles use "Philadelphia Suburbs". The guide leads with Elmwood Park Zoo Wild Lights (Dec 9 follow-up, #984; Longwood is also on the Philadelphia and Lancaster guides); the weekend page leads with Rose Tree Festival of Lights.
- SQL: `tools/regions/pa/pa-pass1.sql` (the merge first, then the region rows; one file for the pass).
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py pa`) passed before the PR. Event pages stay noindexed.
