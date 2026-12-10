# Chandler, Gilbert and the East Valley: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[arizona-regions.md](../arizona-regions.md)).

- Guide: `/arizona-events/east-valley/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/az/reg_ev.py`; cards in
  `tools/regions/az/ev_az_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/az/recheck.json`).
- Weekend page: `/arizona-events/east-valley/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/east-valley-az.js` (written by `tools/regions/az/mk_wk.py`),
  test `worker/test/wk-city-east-valley-az.test.mjs`.
- Placeholder base `/christmas-events/east-valley-az` (a `gone` D1 row joined to the guide by place `US-AZ/east-valley`; the key is not a town slug).
- Search Console: the title names "Chandler", "Gilbert" and "Tempe". The guide leads with the Fantasy of Lights Boat Parade in Tempe (December 12); the weekend page leads with Riparian After Dark in Gilbert; Christmas at Schnepf Farms and World of Illumination keep their own pages; the Mesa guide keeps Merry Main Street and the Mesa Temple lights.
- SQL: `tools/regions/az/az-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py az`) runs before the PR, the phone check on the live pages.
- Arizona keeps Mountain Standard Time all year: the guide's times use `America/Phoenix` (-07:00).
