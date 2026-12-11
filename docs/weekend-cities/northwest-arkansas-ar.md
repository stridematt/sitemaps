# Fayetteville and Northwest Arkansas: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[arkansas-regions.md](../arkansas-regions.md)).

- Guide: `/arkansas-events/northwest-arkansas/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ar/reg_nwa.py`; every card comes from a live event page through `tools/regions/ev_import_state.py`, or from the host's page for the two restored in `events_extra.json`, rechecked on the host's page on Dec 10: `tools/regions/ar/recheck.json`). Towns: Fayetteville, Springdale, Rogers and Bentonville. 19 cards.
- Weekend page: `/arkansas-events/northwest-arkansas/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/northwest-arkansas-ar.js` (written by `tools/regions/ar/mk_wk.py`), test `worker/test/wk-city-northwest-arkansas-ar.test.mjs` (fixture `test/lib/arfixture.mjs`). Areas: Fayetteville; Springdale; Rogers and Bentonville.
- Placeholder base `/christmas-events/northwest-arkansas-ar` (a `gone` D1 row joined to the guide by place `US-AR/northwest-arkansas`), so the guide never shares a place with a town page.
- Search Console (28 days to Dec 10): Springdale (373 impressions) and Rogers (337) are the most searched town pages here; "lights of the ozarks" queries (about 700) have almost no clicks. The guide leads with the Lights of the Ozarks, the weekend page with the Bentonville Christmas Parade (December 12). Train rides (the Springdale Holiday Express) stay with their ride pages (`guideSkip`).
- SQL: `tools/regions/ar/ar-all.sql`.
- Indexing: released with the state (no hold list); the gate passed before the PR. Event pages stay noindex.
