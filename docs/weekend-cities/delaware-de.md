# Delaware (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[delaware-regions.md](../delaware-regions.md)).

- Guide: `/delaware-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/de/reg_de.py`; cards in
  `tools/regions/de/ev_de_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/de/recheck.json`).
- Weekend page: `/delaware-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/delaware-de.js` (written by `tools/regions/de/mk_wk.py`),
  test `worker/test/wk-city-delaware-de.test.mjs`. Since pass 2 (Dec 10 2026) it pools the Wilmington and New Castle County guide (`pool`, `poolTop: 50`).
- Placeholder base `/christmas-events/delaware-de` (a `gone` D1 row joined to the guide by place `US-DE/delaware`; the key is not a town slug).
- Areas: Wilmington and Brandywine (the fallback; Wilmington, Winterthur, New Castle, Newark, Delaware City), Middletown and Odessa (with Townsend),
  Dover and Kent County, Sussex County.
- Search Console: the title names "Delaware". The guide leads with Gift of Lights at Dover Motor Speedway; the weekend page leads with Yuletide at
  Winterthur; the Santa Claus Express keeps its own event page and its train ride page (guideSkip).
- Christmas Live chips: "-de" is also Germany, so `rfLiveCities` offers a Delaware page only hubs that are Delaware towns (`DE_US` in
  `worker/src/region-footer.js`); the same change keeps Montenegro's "-me" hubs off Maine pages (`ME_MNE`). Tested in `wk-city-delaware-de.test.mjs`.
- SQL: `tools/regions/de/de-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py de`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
