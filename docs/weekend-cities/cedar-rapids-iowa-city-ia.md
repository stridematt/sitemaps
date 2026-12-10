# Cedar Rapids and Iowa City: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[iowa-regions.md](../iowa-regions.md)).

- Guide: `/iowa-events/cedar-rapids-iowa-city/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ia/reg_cr.py`; cards in
  `tools/regions/ia/ev_ia_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ia/recheck.json`).
- Weekend page: `/iowa-events/cedar-rapids-iowa-city/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/cedar-rapids-iowa-city-ia.js` (written by `tools/regions/ia/mk_wk.py`),
  test `worker/test/wk-city-cedar-rapids-iowa-city-ia.test.mjs`.
- A region guide: placeholder base `/christmas-events/cedar-rapids-iowa-city-ia` (a `gone` D1 row joined to the guide by place `US-IA/cedar-rapids-iowa-city`; the key is not a town slug).
- Search Console: the title names "Cedar Rapids" (480 impressions on its town page; Iowa City 413). The guide leads with Holiday Nights at Brucemore; the weekend page leads with Skate with Santa at ImOn Ice Arena; Santa's Holiday Photo Experience, Christmas in His Light, A Christmas Carol at Theatre Cedar Rapids and the TubaChristmas keep their own pages (guideSkip).
- 12 upcoming events after the recheck, under the 15-event floor: kept as a guide because the Cedar Rapids and Iowa City town pages are two of the most searched in Iowa.
- SQL: `tools/regions/ia/ia-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ia`) runs before the PR, the phone check on the live pages.
- Iowa is on Central Time: the guide's times use `America/Chicago` (-06:00).
