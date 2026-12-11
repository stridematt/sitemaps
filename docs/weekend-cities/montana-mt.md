# Montana (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[montana-regions.md](../montana-regions.md)).

- Guide: `/montana-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mt/reg_mt.py`; cards in `tools/regions/mt/ev_mt_all.py`). The only Montana guide: no region finder (`nav=None`).
- Weekend page: `/montana-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/montana-mt.js` (written by `tools/regions/mt/mk_wk.py`), test `worker/test/wk-city-montana-mt.test.mjs`. A plain weekend page (no pool): areas Missoula, Bozeman and Belgrade, Billings, Great Falls, and Helena, Butte and the Flathead.
- Placeholder base `/christmas-events/montana-mt` (a `gone` D1 row joined to the guide by place `US-MT/montana`).
- Search Console: the title names "Montana". The guide leads with the Fort Missoula Lantern Tours; the weekend page with the Bozeman Symphony Holiday Spectacular.
- Malta: "-mt" is also Malta; `MT_MLT` keeps Maltese Christmas Live hubs off this page's footer.
- SQL: `tools/regions/mt/mt-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
