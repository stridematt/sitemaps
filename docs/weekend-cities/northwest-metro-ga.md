# Marietta, Kennesaw and Canton: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[georgia-regions.md](../georgia-regions.md)).

- Guide: `/georgia-events/northwest-metro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ga/reg_nw.py`; cards in
  `tools/regions/ga/ev_ga_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ga/recheck.json`).
- Weekend page: `/georgia-events/northwest-metro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/northwest-metro-ga.js` (written by `tools/regions/ga/mk_wk.py`),
  test `worker/test/wk-city-northwest-metro-ga.test.mjs`.
- Placeholder base `/christmas-events/northwest-metro-ga` (a `gone` D1 row joined to the guide by place `US-GA/northwest-metro`; the key is not a town slug).
- Search Console: the title names "Marietta", "Kennesaw" and "Canton". The guide leads with Lights of Life at Life University (its own page sits at 8.7 with few clicks); the weekend page leads with the Canton Christmas Parade (December 12; the card is named without " and " so the weekend description can lead with it). Covers Marietta, Kennesaw, Canton, Hiram and Villa Rica.
- SQL: `tools/regions/ga/ga-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ga`) runs before the PR, the phone check on the live pages.
- Georgia is on Eastern Time: the guide's times use `America/New_York` (-05:00).
