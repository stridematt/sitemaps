# Annapolis, Columbia and Central Maryland: guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Maryland in one pass ([state-autopilot.md](../state-autopilot.md); split and status in
[maryland-regions.md](../maryland-regions.md)).

- Guide: `/maryland-events/annapolis-columbia/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/md/reg_ac.py`; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 10: `tools/regions/md/recheck.json`).
- Weekend page: `/maryland-events/annapolis-columbia/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/annapolis-columbia-md.js` (written by `tools/regions/md/mk_wk.py`),
  test `worker/test/wk-city-annapolis-columbia-md.test.mjs`.
- Placeholder base `/christmas-events/annapolis-columbia-md` (a `gone` D1 row joined to the guide by place `US-MD/annapolis-columbia`).
- Search Console: the guide leads with Frosty Follies in Gambrills; the weekend page leads with Savage Mill Yuletide.
- SQL: `tools/regions/md/md-all.sql` (the merge, then the guide rows and listings, then free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py md`) passed before the PR.
