# New Hampshire (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[new-hampshire-regions.md](../new-hampshire-regions.md)).

- Guide: `/new-hampshire-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/nh/reg_nh.py`; cards in
  `tools/regions/nh/ev_nh_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/nh/recheck.json`).
- Weekend page: `/new-hampshire-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/new-hampshire-nh.js` (written by `tools/regions/nh/mk_wk.py`),
  test `worker/test/wk-city-new-hampshire-nh.test.mjs`. No other guide in the state, so no pool: the weekend page lists the state guide's own cards.
- Placeholder base `/christmas-events/new-hampshire-nh` (a `gone` D1 row joined to the guide by place `US-NH/new-hampshire`; the key is not a town slug).
- Areas: Merrimack Valley (Manchester, Hooksett, Concord, Loudon; the fallback), Nashua and Derry, Seacoast, White Mountains. "Manchester and Concord" was
  dropped as an area name: the FAQ line "outside Manchester and Concord this weekend" read as the North Carolina guide's "Concord this weekend".
- Search Console: the title names "New Hampshire". The guide leads with Gift of Lights at New Hampshire Motor Speedway in Loudon; the weekend page leads with
  Astronaut Santa Day in Concord; LaBelle Lights and the Jingle Bell Chocolate Tour keep their own pages (guideSkip).
- SQL: `tools/regions/nh/nh-all.sql` (merge first, then the guide rows, then two free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py nh`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
