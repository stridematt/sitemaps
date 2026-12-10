# Colorado Springs and Pikes Peak: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[colorado-regions.md](../colorado-regions.md)).

- Guide: `/colorado-events/pikes-peak/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/co/reg_pp.py`; cards in
  `tools/regions/co/ev_co_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/co/recheck.json`).
- Weekend page: `/colorado-events/pikes-peak/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/pikes-peak-co.js` (written by `tools/regions/co/mk_wk.py`),
  test `worker/test/wk-city-pikes-peak-co.test.mjs`.
- Placeholder base `/christmas-events/pikes-peak-co` (a `gone` D1 row joined to the guide by place `US-CO/pikes-peak`; the key is not a town slug).
- Search Console: the title names "Colorado Springs". The guide leads with Electric Safari at Cheyenne Mountain Zoo; the weekend page leads with the Old Colorado City Christkindlmarket; Magic of Lights (7.7, 7 clicks) and Christmas in Magic Town (3.4, 17 clicks) keep their own queries.
- SQL: `tools/regions/co/co-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py co`) runs before the PR, the phone check on the live pages.
- "-co" is also Colombia: only the listed Colorado towns move, and the Christmas Live chips leave out Bogota, Medellin and the rest.
