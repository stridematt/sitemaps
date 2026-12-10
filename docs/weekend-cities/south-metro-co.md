# Littleton and the South Metro: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[colorado-regions.md](../colorado-regions.md)).

- Guide: `/colorado-events/south-metro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/co/reg_sm.py`; cards in
  `tools/regions/co/ev_co_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/co/recheck.json`).
- Weekend page: `/colorado-events/south-metro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/south-metro-co.js` (written by `tools/regions/co/mk_wk.py`),
  test `worker/test/wk-city-south-metro-co.test.mjs`.
- Placeholder base `/christmas-events/south-metro-co` (a `gone` D1 row joined to the guide by place `US-CO/south-metro`; the key is not a town slug).
- Search Console: the title names "Littleton". The guide leads with the Original Dickens Carolers and Santa on Main Street; the weekend page leads with Highlands Ranch Hometown Holiday (December 12); the Littleton Candlelight Walk and the Chatfield Trail of Lights keep their own pages.
- SQL: `tools/regions/co/co-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py co`) runs before the PR, the phone check on the live pages.
- "-co" is also Colombia: only the listed Colorado towns move, and the Christmas Live chips leave out Bogota, Medellin and the rest.
