# Idaho (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[idaho-regions.md](../idaho-regions.md)).

- Guide: `/idaho-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/id/reg_id.py`; cards in
  `tools/regions/id/ev_id_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/id/recheck.json`).
- Weekend page: `/idaho-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/idaho-id.js` (written by `tools/regions/id/mk_wk.py`),
  test `worker/test/wk-city-idaho-id.test.mjs`. Idaho has no city guide, so the weekend page is a plain one (no pool).
- Placeholder base `/christmas-events/idaho-id` (a `gone` D1 row joined to the guide by place `US-ID/idaho`; the key is not a town slug).
- Search Console: the title names "Idaho". The guide leads with Winter Garden aGlow in Boise; the weekend page leads with the Coeur d'Alene North Pole cruise; Santa at The Village at Meridian and the Village rink keep their own pages (guideSkip).
- "-id" is also Indonesia: `rfLiveCities` leaves Indonesian Christmas Live hubs out of "-id" (`ID_IDN` in `region-footer.js`), checked in `idredirects.test.mjs`.
- SQL: `tools/regions/id/id-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py id`) runs before the PR, the phone check on the live pages.
- Time zones: Mountain (`America/Boise`, -07:00); the Coeur d'Alene and Post Falls cards carry Pacific (`America/Los_Angeles`, -08:00).
