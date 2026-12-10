# New Haven and the Shoreline: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[connecticut-regions.md](../connecticut-regions.md)).

- Guide: `/connecticut-events/new-haven-shoreline/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ct/reg_*.py`; cards in
  `tools/regions/ct/ev_ct_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ct/recheck.json`).
- Weekend page: `/connecticut-events/new-haven-shoreline/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-haven-shoreline-ct.js` (written by `tools/regions/ct/mk_wk.py`),
  test `worker/test/wk-city-new-haven-shoreline-ct.test.mjs`.
- Placeholder base `/christmas-events/new-haven-shoreline-ct` (a `gone` D1 row joined to the guide by place `US-CT/new-haven-shoreline`; the key is not a town slug).
- SQL: `tools/regions/ct/ct-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ct`) runs before the PR, the phone check on the live pages.
