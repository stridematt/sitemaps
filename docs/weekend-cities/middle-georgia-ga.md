# Macon, Warner Robins and Middle Georgia: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[georgia-regions.md](../georgia-regions.md)).

- Guide: `/georgia-events/middle-georgia/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ga/reg_mg.py`; cards in
  `tools/regions/ga/ev_ga_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ga/recheck.json`).
- Weekend page: `/georgia-events/middle-georgia/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/middle-georgia-ga.js` (written by `tools/regions/ga/mk_wk.py`),
  test `worker/test/wk-city-middle-georgia-ga.test.mjs`.
- Placeholder base `/christmas-events/middle-georgia-ga` (a `gone` D1 row joined to the guide by place `US-GA/middle-georgia`; the key is not a town slug).
- Search Console: the title names "Macon" and "Warner Robins". The guide leads with the Macon Christmas Light Extravaganza; the weekend page leads with the Macon Christmas Market (Marche de Noel, to December 13). Covers Macon, Warner Robins and Robins AFB, Perry, Forsyth, Milledgeville, Eatonton, Dublin and Hawkinsville.
- SQL: `tools/regions/ga/ga-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ga`) runs before the PR, the phone check on the live pages.
- Georgia is on Eastern Time: the guide's times use `America/New_York` (-05:00).
