# Hawaii: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split, head terms and status in
[hawaii-regions.md](../hawaii-regions.md)).

- Guide: `/hawaii-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/hi/reg_hi.py`; cards in
  `tools/regions/hi/ev_hi_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/hi/recheck.json`).
- Weekend page: `/hawaii-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/hawaii-hi.js` (written by `tools/regions/hi/mk_wk.py`),
  test `worker/test/wk-city-hawaii-hi.test.mjs`. A plain weekend page (no pool): Hawaii has one guide. Hawaii time (-10:00) on the cards.
- Placeholder base `/christmas-events/hawaii-hi` (a `gone` D1 row joined to the guide by place `US-HI/hawaii`; the key is not a town slug).
- SQL: `tools/regions/hi/hi-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py hi`) runs before the PR, the phone check on the live pages.
