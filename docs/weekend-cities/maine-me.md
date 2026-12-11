# Maine (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[maine-regions.md](../maine-regions.md)).

- Guide: `/maine-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/me/reg_me.py`; cards in
  `tools/regions/me/ev_me_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/me/recheck.json`).
- Weekend page: `/maine-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/maine-me.js` (written by `tools/regions/me/mk_wk.py`),
  test `worker/test/wk-city-maine-me.test.mjs`. No other guide in the state, so no pool: the weekend page lists the state guide's own cards.
- Placeholder base `/christmas-events/maine-me` (a `gone` D1 row joined to the guide by place `US-ME/maine`; the key is not a town slug).
- Areas: Portland and the south coast (the fallback; Portland, Kennebunkport, Kittery), Midcoast (Boothbay, Boothbay Harbor), Central and northern
  Maine (Bangor, no upcoming events today).
- Search Console: the title names "Maine". The guide leads with Gardens Aglow at Coastal Maine Botanical Gardens; the weekend page leads with the
  Gingerbread Spectacular in Boothbay Harbor; the Polar Express keeps its own event page and ride page (guideSkip).
- "-me" is also Montenegro: Christmas Live chips leave Montenegro's hubs off Maine pages through `ME_MNE` in `worker/src/region-footer.js`, added in the
  Delaware PR (#1082); until that PR is merged a Montenegrin hub could appear in the footer chips.
- SQL: `tools/regions/me/me-all.sql` (merge first, then the guide rows, then two free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py me`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
