# California: state guide and this-weekend page

Built Dec 9 2026 under the state autopilot, California pass 3 ([state-autopilot.md](../state-autopilot.md); split and
status in [california-regions.md](../california-regions.md)).

- Guide: `/california-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from
  `tools/regions/ca/reg_ca.py`): its own towns' cards (Bakersfield, Chico, the Antelope Valley, the Coachella Valley, San
  Luis Obispo County, Truckee, Eureka), the biggest events of the region guides, and a region finder to all 19 California guides.
- Weekend page: `/california-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/california-ca.js`
  (written by hand: areas by ZIP code, `pool` of every California guide so it lists every California event this weekend),
  test `worker/test/wk-city-california-ca.test.mjs`.
- Placeholder base `/christmas-events/california-ca` (never a page; a `gone` D1 row joined to the guide by place `US-CA/california`).
- Search Console: the guide leads with Bakersfield Christmas Town; the weekend page with the Vine Street Victorian Showcase.
- SQL: `tools/regions/ca/ca-pass3.sql` (the merge first, then the state guide rows). `/christmas-events/california` goes to the state guide.
- Indexing: released with the pass (no hold list); the gate (`tools/regions/gate.py ca`) passed before the PR.
