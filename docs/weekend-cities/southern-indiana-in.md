# Clarksville and Southern Indiana: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[indiana-regions.md](../indiana-regions.md)).

- Guide: `/indiana-events/southern-indiana/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/in/reg_si.py`; cards in
  `tools/regions/in/ev_in_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/in/recheck.json`).
- Weekend page: `/indiana-events/southern-indiana/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/southern-indiana-in.js` (written by `tools/regions/in/mk_wk.py`),
  test `worker/test/wk-city-southern-indiana-in.test.mjs` (fixtures in `worker/test/lib/infixture.mjs`).
- Placeholder base `/christmas-events/southern-indiana-in` (a `gone` D1 row joined to the guide by place `US-IN/southern-indiana`; the key is not a town slug).
- Search Console: The title names "Clarksville", "New Albany" and "Jeffersonville". The guide leads with Charlestown's Christmas City; the weekend page with White Christmas at the Clark County museum; the Louisville guide keeps its own events.
- SQL: `tools/regions/in/in-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py in`) runs before the PR, the phone check on the live pages.
- Time: the guide runs on Eastern Time (`America/Indiana/Indianapolis`); cards in Northwest Indiana and Evansville carry Central Time.
