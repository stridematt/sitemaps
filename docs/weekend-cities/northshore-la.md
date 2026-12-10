# Slidell, Mandeville and the Northshore: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[louisiana-regions.md](../louisiana-regions.md)).

- Guide: `/louisiana-events/northshore/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/la/reg_*.py`; cards in
  `tools/regions/la/ev_la_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/la/recheck.json`).
- Weekend page: `/louisiana-events/northshore/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/northshore-la.js` (written by `tools/regions/la/mk_wk.py`),
  test `worker/test/wk-city-northshore-la.test.mjs`.
- Placeholder base `/christmas-events/northshore-la` (a `gone` D1 row joined to the guide by place `US-LA/northshore`; the key is not a town slug).
- SQL: `tools/regions/la/la-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py la`) runs before the PR, the phone check on the live pages.
