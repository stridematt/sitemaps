# South Dakota (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[south-dakota-regions.md](../south-dakota-regions.md)).

- Guide: `/south-dakota-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/sd/reg_sd.py`; cards in `tools/regions/sd/ev_sd_all.py`). The only South Dakota guide: no region finder (`nav=None`).
- Weekend page: `/south-dakota-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/south-dakota-sd.js` (written by `tools/regions/sd/mk_wk.py`), test `worker/test/wk-city-south-dakota-sd.test.mjs`. A plain weekend page (no pool): areas Sioux Falls and Dell Rapids, Eastern South Dakota, the Black Hills.
- Placeholder base `/christmas-events/south-dakota-sd` (a `gone` D1 row joined to the guide by place `US-SD/south-dakota`).
- Search Console: the title names "South Dakota". The guide leads with Winter Wonderland at the Falls; the weekend page with Storybook Island Nights of Lights.
- SQL: `tools/regions/sd/sd-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
