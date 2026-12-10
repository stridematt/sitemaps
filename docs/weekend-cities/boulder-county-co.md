# Boulder and Longmont: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[colorado-regions.md](../colorado-regions.md)).

- Guide: `/colorado-events/boulder-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/co/reg_bc.py`; cards in
  `tools/regions/co/ev_co_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/co/recheck.json`).
- Weekend page: `/colorado-events/boulder-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/boulder-county-co.js` (written by `tools/regions/co/mk_wk.py`),
  test `worker/test/wk-city-boulder-county-co.test.mjs`.
- Placeholder base `/christmas-events/boulder-county-co` (a `gone` D1 row joined to the guide by place `US-CO/boulder-county`; the key is not a town slug).
- Search Console: the title names "Boulder" and "Longmont". The guide leads with the Lights of December Parade in Boulder (December 12); the weekend page leads with the Longmont Lights Holiday Parade (its event page sits at 8.4).
- SQL: `tools/regions/co/co-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py co`) runs before the PR, the phone check on the live pages.
- "-co" is also Colombia: only the listed Colorado towns move, and the Christmas Live chips leave out Bogota, Medellin and the rest.
