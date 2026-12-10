# North Dakota (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[north-dakota-regions.md](../north-dakota-regions.md)).

- Guide: `/north-dakota-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nd/reg_nd.py`; cards in `tools/regions/nd/ev_nd_all.py`). The only North Dakota guide: no region finder (`nav=None`).
- Weekend page: `/north-dakota-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/north-dakota-nd.js` (written by `tools/regions/nd/mk_wk.py`), test `worker/test/wk-city-north-dakota-nd.test.mjs`. A plain weekend page (no pool): areas Fargo and West Fargo, Bismarck and Mandan, Grand Forks and Minot.
- Placeholder base `/christmas-events/north-dakota-nd` (a `gone` D1 row joined to the guide by place `US-ND/north-dakota`).
- Search Console: the title names "North Dakota". The guide leads with Mandan Holiday Lights on Main; the weekend page with Santa at the Dakota Zoo (the hyphenated "Santa Fly-In" did not lead the weekend description in the harness).
- SQL: `tools/regions/nd/nd-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
