# Roswell, Alpharetta and Cumming: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[georgia-regions.md](../georgia-regions.md)).

- Guide: `/georgia-events/north-metro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ga/reg_nm.py`; cards in
  `tools/regions/ga/ev_ga_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ga/recheck.json`).
- Weekend page: `/georgia-events/north-metro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/north-metro-ga.js` (written by `tools/regions/ga/mk_wk.py`),
  test `worker/test/wk-city-north-metro-ga.test.mjs`.
- Placeholder base `/christmas-events/north-metro-ga` (a `gone` D1 row joined to the guide by place `US-GA/north-metro`; the key is not a town slug).
- Search Console: the title names "Roswell", "Alpharetta" and "Cumming". The guide leads with the Alpharetta Winter Parade (December 12); the weekend page leads with the City of Cumming Christmas Parade (the same night); Dunwoody Holiday Lights and the Atlanta guide's Avalon on Ice keep their own pages. Covers Roswell, Alpharetta, Milton, Johns Creek, Cumming, Dunwoody, Duluth, Norcross, Lilburn, Peachtree Corners and Sugar Hill.
- SQL: `tools/regions/ga/ga-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ga`) runs before the PR, the phone check on the live pages.
- Georgia is on Eastern Time: the guide's times use `America/New_York` (-05:00).
