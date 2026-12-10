# Fort Collins and Northern Colorado: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[colorado-regions.md](../colorado-regions.md)).

- Guide: `/colorado-events/northern-colorado/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/co/reg_nc.py`; cards in
  `tools/regions/co/ev_co_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/co/recheck.json`).
- Weekend page: `/colorado-events/northern-colorado/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/northern-colorado-co.js` (written by `tools/regions/co/mk_wk.py`),
  test `worker/test/wk-city-northern-colorado-co.test.mjs`.
- Placeholder base `/christmas-events/northern-colorado-co` (a `gone` D1 row joined to the guide by place `US-CO/northern-colorado`; the key is not a town slug).
- Search Console: the title names "Fort Collins". The guide leads with Garden of Lights at The Gardens on Spring Creek (its page sits at 10.2); the weekend page leads with the Christmas Walk in the Woods in Loveland (opens December 12); Santa's Workshop in Old Town Square, the Old Town Square rink and TUBA Christmas keep their own queries.
- SQL: `tools/regions/co/co-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py co`) runs before the PR, the phone check on the live pages.
- "-co" is also Colombia: only the listed Colorado towns move, and the Christmas Live chips leave out Bogota, Medellin and the rest.
