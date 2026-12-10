# Colorado (state guide): guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[colorado-regions.md](../colorado-regions.md)).

- Guide: `/colorado-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/co/reg_co.py`; cards in
  `tools/regions/co/ev_co_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/co/recheck.json`).
- Weekend page: `/colorado-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/colorado-co.js` (written by `tools/regions/co/mk_wk.py`),
  test `worker/test/wk-city-colorado-co.test.mjs`.
- Placeholder base `/christmas-events/colorado-co` (a `gone` D1 row joined to the guide by place `US-CO/colorado`; the key is not a town slug).
- Search Console: the title names "Colorado". The guide leads with ElectriCritters at the Pueblo Zoo; the weekend page leads with the Estes Park Winter Lights in Bond Park; the Santa Express and Pueblo Express trains and every region's lead keep their own pages.
- The weekend page pools every Colorado guide (Denver, Aurora and the five regions) through `pool`, capped at the 50 biggest (`poolTop`), and leaves Denver's events to Denver's own weekend page (`wkLeave`); the guide's title and H1 count the whole state.
- SQL: `tools/regions/co/co-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py co`) runs before the PR, the phone check on the live pages.
- "-co" is also Colombia: only the listed Colorado towns move, and the Christmas Live chips leave out Bogota, Medellin and the rest.
