# Myrtle Beach and the Grand Strand: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[south-carolina-regions.md](../south-carolina-regions.md)).

- Guide: `/south-carolina-events/grand-strand/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/sc/reg_*.py`; cards in
  `tools/regions/sc/ev_sc_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/sc/recheck.json`).
- Weekend page: `/south-carolina-events/grand-strand/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/grand-strand-sc.js` (written by `tools/regions/sc/mk_wk.py`),
  test `worker/test/wk-city-grand-strand-sc.test.mjs`.
- Placeholder base `/christmas-events/grand-strand-sc` (a `gone` D1 row joined to the guide by place `US-SC/grand-strand`; the key is not a town slug).
- SQL: `tools/regions/sc/sc-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py sc`) runs before the PR, the phone check on the live pages.
