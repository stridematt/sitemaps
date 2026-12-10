# Lexington and the Bluegrass: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[kentucky-regions.md](../kentucky-regions.md)).

- Guide: `/kentucky-events/lexington/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ky/reg_lex.py`; cards in
  `tools/regions/ky/ev_ky_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ky/recheck.json`).
- Weekend page: `/kentucky-events/lexington/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/lexington-area-ky.js` (written by `tools/regions/ky/mk_wk.py`),
  test `worker/test/wk-city-lexington-area-ky.test.mjs` (fixtures in `worker/test/lib/kyfixture.mjs`).
- Placeholder base `/christmas-events/lexington-area-ky` (a `gone` D1 row joined to the guide by place `US-KY/lexington-area`; the key is not a town slug, so the old `/christmas-events/lexington-ky` town page can redirect to the guide).
- Towns: Lexington, Nicholasville, Georgetown, Frankfort, Lawrenceburg, Versailles and Danville (town pages lexington-ky, frankfort-ky, danville-ky).
- Size: 13 cards after the recheck, under the 15-event floor. The Lexington town page is the most searched in Kentucky (1,685 impressions, 50 clicks in 28 days), so the region has its own guide.
- Search Console: the title names "Lexington". The guide leads with Southern Lights at the Kentucky Horse Park (its event page 9.3, 16 clicks); the weekend page with Lexington Ballet's Nutcracker. The Louisville guide's leads stay off the description (guideSkip).
- SQL: `tools/regions/ky/ky-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ky`) runs before the PR, the phone check on the live pages.
