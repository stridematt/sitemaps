# Rhode Island (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[rhode-island-regions.md](../rhode-island-regions.md)).

- Guide: `/rhode-island-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ri/reg_ri.py`; cards in
  `tools/regions/ri/ev_ri_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ri/recheck.json`).
- Weekend page: `/rhode-island-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/rhode-island-ri.js` (written by `tools/regions/ri/mk_wk.py`),
  test `worker/test/wk-city-rhode-island-ri.test.mjs`. No other guide in the state, so no pool: the weekend page lists the state guide's own cards.
- Placeholder base `/christmas-events/rhode-island-ri` (a `gone` D1 row joined to the guide by place `US-RI/rhode-island`; the key is not a town slug).
- Areas: Providence and the north (the fallback; Providence, Pawtucket, East Providence, Lincoln, Cranston), Warwick and Kent County (with North
  Kingstown), Newport and the bay (Bristol, Newport), South County (Westerly).
- Search Console: the title names "Rhode Island". The guide leads with the Newport Mansions at Christmas (a new event page); the weekend page leads
  with the Holiday Lights Spectacular at Roger Williams Park Zoo; the train searches stay with the train guide and the Woonsocket ride page (guideSkip).
- New event pages (RTT_NOINDEX, as every event page): Holidays at the Newport Mansions and Christmas at Blithewold (`tools/regions/ri/ev_new.py`).
- SQL: `tools/regions/ri/ri-all.sql` (merge first, then the guide rows, the two new event pages and three free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ri`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
