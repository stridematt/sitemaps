# Georgia (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[georgia-regions.md](../georgia-regions.md)).

- Guide: `/georgia-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ga/reg_ga.py`; cards in
  `tools/regions/ga/ev_ga_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ga/recheck.json`).
- Weekend page: `/georgia-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/georgia-ga.js` (written by `tools/regions/ga/mk_wk.py`),
  test `worker/test/wk-city-georgia-ga.test.mjs`.
- Placeholder base `/christmas-events/georgia-ga` (a `gone` D1 row joined to the guide by place `US-GA/georgia`; the key is not a town slug).
- Search Console: the title names "Georgia". The guide leads with Wild Adventures Christmas in Valdosta; the weekend page leads with the Newnan Christmas Parade. The weekend page pools every Georgia guide (poolTop 50) and leaves Atlanta's events to Atlanta's own weekend page (wkLeave). Own towns: Augusta, Columbus, Valdosta, Gainesville, Newnan, McDonough, Hampton, Stockbridge and Conyers, plus lead cards reused from the three region guides.
- SQL: `tools/regions/ga/ga-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ga`) runs before the PR, the phone check on the live pages.
- Georgia is on Eastern Time: the guide's times use `America/New_York` (-05:00).
