# Fort Wayne and Northeast Indiana: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[indiana-regions.md](../indiana-regions.md)).

- Guide: `/indiana-events/fort-wayne/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/in/reg_fw.py`; cards in
  `tools/regions/in/ev_in_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/in/recheck.json`).
- Weekend page: `/indiana-events/fort-wayne/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/fort-wayne-area-in.js` (written by `tools/regions/in/mk_wk.py`),
  test `worker/test/wk-city-fort-wayne-area-in.test.mjs` (fixtures in `worker/test/lib/infixture.mjs`).
- Placeholder base `/christmas-events/fort-wayne-area-in` (a `gone` D1 row joined to the guide by place `US-IN/fort-wayne-area`; the key is not a town slug).
- Search Console: The title names "Fort Wayne". The guide leads with Wild Lights at the Fort Wayne Zoo; the weekend page with the Festival of Gingerbread; Blue Jacket's Fantasy of Lights and the Holiday Promenade keep their own pages.
- SQL: `tools/regions/in/in-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py in`) runs before the PR, the phone check on the live pages.
- Time: the guide runs on Eastern Time (`America/Indiana/Indianapolis`); cards in Northwest Indiana and Evansville carry Central Time.
