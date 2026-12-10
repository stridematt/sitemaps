# Kentucky (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[kentucky-regions.md](../kentucky-regions.md)).

- Guide: `/kentucky-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ky/reg_ky.py`, with the region finder;
  cards in `tools/regions/ky/ev_ky_all.py`, rechecked on each host's page, `tools/regions/ky/recheck.json`).
- Weekend page: `/kentucky-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/kentucky-ky.js` (written by `tools/regions/ky/mk_wk.py`),
  test `worker/test/wk-city-kentucky-ky.test.mjs`. `pool` takes in the Louisville and Lexington guides (`poolTop: 50`); Louisville's own weekend pages rank, so its events stay there (`wkLeave`).
- Placeholder base `/christmas-events/kentucky-ky` (place `US-KY/kentucky`).
- Towns: Bowling Green, Owensboro, Elizabethtown, Radcliff and Fort Knox, Bardstown, Hopkinsville, Henderson and Paducah, plus lead cards from Louisville and Lexington. Hebron and Union (Northern Kentucky) go to the Cincinnati guide.
- Search Console: the title names "Kentucky". The guide leads with An Old Kentucky Christmas Carol at My Old Kentucky Home; the weekend page with the SoKY Ice Rink in Bowling Green. Christmas in the Park (Elizabethtown), Lights Under Louisville, Southern Lights and Kentucky Kingdom rank on their own pages or other guides (guideSkip).
- Time: the guide runs on Eastern Time; cards in Bowling Green, Owensboro, Hopkinsville, Henderson and Paducah carry Central Time.
- SQL: `tools/regions/ky/ky-all.sql`.
