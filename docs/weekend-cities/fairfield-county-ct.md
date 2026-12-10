# Stamford and Fairfield County: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[connecticut-regions.md](../connecticut-regions.md)).

- Guide: `/connecticut-events/fairfield-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ct/reg_*.py`; cards in
  `tools/regions/ct/ev_ct_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ct/recheck.json`).
- Weekend page: `/connecticut-events/fairfield-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/fairfield-county-ct.js` (written by `tools/regions/ct/mk_wk.py`),
  test `worker/test/wk-city-fairfield-county-ct.test.mjs`.
- Placeholder base `/christmas-events/fairfield-county-ct` (a `gone` D1 row joined to the guide by place `US-CT/fairfield-county`; the key is not a town slug).
- SQL: `tools/regions/ct/ct-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ct`) runs before the PR, the phone check on the live pages.
