# Wyoming (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[wyoming-regions.md](../wyoming-regions.md)).

- Guide: `/wyoming-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wy/reg_wy.py`; cards in `tools/regions/wy/ev_wy_all.py`). The only Wyoming guide: no region finder (`nav=None`).
- Weekend page: `/wyoming-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/wyoming-wy.js` (written by `tools/regions/wy/mk_wk.py`), test `worker/test/wk-city-wyoming-wy.test.mjs`. A plain weekend page (no pool): areas Cheyenne and Laramie County, Casper, Laramie, Rock Springs.
- Placeholder base `/christmas-events/wyoming-wy` (a `gone` D1 row joined to the guide by place `US-WY/wyoming`).
- Search Console: the title names "Wyoming". The guide leads with Once Upon A Skate in Casper; the weekend page with Skate with Santa.
- SQL: `tools/regions/wy/wy-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
