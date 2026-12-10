# Overland Park and Johnson County: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[kansas-regions.md](../kansas-regions.md)).

- Guide: `/kansas-events/johnson-county/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ks/reg_jc.py`; every card comes from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 10: `tools/regions/ks/recheck.json`). Towns: Overland Park, Olathe, Lenexa, Shawnee, Leawood, Prairie Village, Kansas City (Kansas), Bonner Springs and Leavenworth.
- Weekend page: `/kansas-events/johnson-county/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/johnson-county-ks.js` (written by `tools/regions/ks/mk_wk.py`), test `worker/test/wk-city-johnson-county-ks.test.mjs`. Areas: Overland Park and Leawood; Olathe, Lenexa and Shawnee; Kansas City, Kansas and Leavenworth.
- Placeholder base `/christmas-events/johnson-county-ks` (a `gone` D1 row joined to the guide by place `US-KS/johnson-county`); the key is not `overland-park` so the guide never shares a place with the Overland Park town page (California lesson).
- Search Console (28 days to Dec 10): the Overland Park town page is the most searched in Kansas (691 impressions, 29 clicks), so the title says Overland Park; "christmas events kansas city" stays with the Kansas City, Missouri guide. The guide leads with Holiday Lights on Farmstead Lane (2,631 impressions on its event page, now noindex), the weekend page with the Luminary Walk.
- SQL: `tools/regions/ks/ks-all.sql`.
- Indexing: released with the state (no hold list); the gate passed before the PR. Event pages stay noindex.
