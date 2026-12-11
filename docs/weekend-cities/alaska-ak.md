# Alaska: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[alaska-regions.md](../alaska-regions.md)).

- Guide: `/alaska-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ak/reg_ak.py`; cards in
  `tools/regions/ak/ev_ak_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ak/recheck.json`).
- Weekend page: `/alaska-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/alaska-ak.js` (written by `tools/regions/ak/mk_wk.py`),
  test `worker/test/wk-city-alaska-ak.test.mjs`. Since pass 2 (Dec 10 2026) it pools the Anchorage, Eagle River and Girdwood guide (`pool`, `poolTop: 50`). Alaska time (-09:00) on the cards.
- Placeholder base `/christmas-events/alaska-ak` (a `gone` D1 row joined to the guide by place `US-AK/alaska`; the key is not a town slug).
- SQL: `tools/regions/ak/ak-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ak`) runs before the PR, the phone check on the live pages.
