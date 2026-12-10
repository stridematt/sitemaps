# Davenport and the Quad Cities: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[iowa-regions.md](../iowa-regions.md)).

- Guide: `/iowa-events/quad-cities/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ia/reg_qc.py`; cards in
  `tools/regions/ia/ev_ia_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ia/recheck.json`).
- Weekend page: `/iowa-events/quad-cities/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/quad-cities-ia.js` (written by `tools/regions/ia/mk_wk.py`),
  test `worker/test/wk-city-quad-cities-ia.test.mjs`.
- A region guide: placeholder base `/christmas-events/quad-cities-ia` (a `gone` D1 row joined to the guide by place `US-IA/quad-cities`; the key is not a town slug).
- Search Console: the title names "Davenport" (516 impressions on its town page). The guide leads with the Family Museum's Train Mountain in Bettendorf; the weekend page leads with Letters to the North Pole in Davenport; The Polar Express Pajama Party and Fejervary Holiday Lights keep their own pages (guideSkip).
- 12 upcoming events after the recheck, under the 15-event floor: kept as a guide because the Davenport town page is one of the most searched in Iowa. Rock Island and Moline cards are in Illinois (the card's `st`).
- SQL: `tools/regions/ia/ia-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ia`) runs before the PR, the phone check on the live pages.
- Iowa is on Central Time: the guide's times use `America/Chicago` (-06:00).
