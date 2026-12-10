# Carmel, Fishers and Hamilton County: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[indiana-regions.md](../indiana-regions.md)).

- Guide: `/indiana-events/hamilton-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/in/reg_hc.py`; cards in
  `tools/regions/in/ev_in_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/in/recheck.json`).
- Weekend page: `/indiana-events/hamilton-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/hamilton-county-in.js` (written by `tools/regions/in/mk_wk.py`),
  test `worker/test/wk-city-hamilton-county-in.test.mjs` (fixtures in `worker/test/lib/infixture.mjs`).
- Placeholder base `/christmas-events/hamilton-county-in` (a `gone` D1 row joined to the guide by place `US-IN/hamilton-county`; the key is not a town slug).
- Search Console: The title names "Fishers" (the most searched town page). The guide leads with the Carmel Christkindlmarkt; the weekend page with the Forest of Lights in Noblesville; the Reindeer Express keeps its ride page, and the Indianapolis guide keeps its own leads.
- SQL: `tools/regions/in/in-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py in`) runs before the PR, the phone check on the live pages.
- Time: the guide runs on Eastern Time (`America/Indiana/Indianapolis`); cards in Northwest Indiana and Evansville carry Central Time.
