# Arizona (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[arizona-regions.md](../arizona-regions.md)).

- Guide: `/arizona-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/az/reg_az.py`; cards in
  `tools/regions/az/ev_az_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/az/recheck.json`).
- Weekend page: `/arizona-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/arizona-az.js` (written by `tools/regions/az/mk_wk.py`),
  test `worker/test/wk-city-arizona-az.test.mjs`.
- Placeholder base `/christmas-events/arizona-az` (a `gone` D1 row joined to the guide by place `US-AZ/arizona`; the key is not a town slug).
- Search Console: the title names "Arizona". The guide leads with Old Frontier Christmas light tours in Benson; the weekend page leads with Douglas on Ice; the Flagstaff Holiday Lights Parade (its own page ranks at 5.6 with 40 clicks), the Prescott courthouse lighting and every region and city guide lead keep their own pages; the weekend page pools every Arizona guide and leaves Tucson and Scottsdale to their own weekend pages (wkLeave).
- SQL: `tools/regions/az/az-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py az`) runs before the PR, the phone check on the live pages.
- Arizona keeps Mountain Standard Time all year: the guide's times use `America/Phoenix` (-07:00).
