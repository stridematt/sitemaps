# Glendale, Peoria and the West Valley: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[arizona-regions.md](../arizona-regions.md)).

- Guide: `/arizona-events/west-valley/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/az/reg_wv.py`; cards in
  `tools/regions/az/ev_az_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/az/recheck.json`).
- Weekend page: `/arizona-events/west-valley/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/west-valley-az.js` (written by `tools/regions/az/mk_wk.py`),
  test `worker/test/wk-city-west-valley-az.test.mjs`.
- Placeholder base `/christmas-events/west-valley-az` (a `gone` D1 row joined to the guide by place `US-AZ/west-valley`; the key is not a town slug).
- Search Console: the title names "Glendale", "Peoria" and "Surprise". The guide leads with the Peoria Holiday Festival and Tree Lighting (December 12); the weekend page leads with Glow on Monroe in Buckeye; the Desert Lights Festival (14,438 impressions on its own page), the True Star Hometown Christmas Parade, World of Illumination and Maricopa Live Steamers keep their own pages.
- SQL: `tools/regions/az/az-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py az`) runs before the PR, the phone check on the live pages.
- Arizona keeps Mountain Standard Time all year: the guide's times use `America/Phoenix` (-07:00).
