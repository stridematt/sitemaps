# Arkansas state guide and its this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[arkansas-regions.md](../arkansas-regions.md)).

- Guide: `/arkansas-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ar/reg_ar.py`, with the region finder from `regions_nav.apply`). Its own towns: Fort Smith and Van Buren, Hot Springs, Jonesboro and Paragould, Searcy and Judsonia, Marion and West Memphis (31 cards), plus lead cards from Little Rock (GloWild, the Rock Creek light show, the Nutcracker Spectacular, imported from their own event pages) and Northwest Arkansas (the Lights of the Ozarks, The Light Show NWA, Zing in the New Year). 37 cards.
- Weekend page: `/arkansas-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/arkansas-ar.js`, test `worker/test/wk-city-arkansas-ar.test.mjs`. It pools the Little Rock and Northwest Arkansas guides (`pool`, `poolTop: 50`) and leaves Little Rock's events to Little Rock's own weekend page (`wkLeave`: 383 impressions, 17 clicks in 28 days). Areas: Fort Smith and Van Buren; Hot Springs and Central Arkansas; Jonesboro and the Delta; Northwest Arkansas.
- Placeholder base `/christmas-events/arkansas-ar` (place `US-AR/arkansas`). `state` in the settings is the old state page `/christmas-events/arkansas` (Missouri lesson), which now redirects to this guide once it is live.
- Search Console (28 days to Dec 10): Hot Springs (1,382 impressions, 43 clicks) and Fort Smith (855, 27) are the most searched Arkansas town pages, so the post title names Fort Smith, Hot Springs and Jonesboro. Statewide searches are mostly trains (the train guide's). The guide leads with Garvan Woodland Gardens' Holiday Lights, the weekend page with the Van Buren Christmas Parade.
- SQL: `tools/regions/ar/ar-all.sql`. Indexing: no hold list; event pages stay noindex.
