# Minnetonka, Chaska and the West Metro: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[minnesota-regions.md](../minnesota-regions.md)).

- Guide: `/minnesota-events/west-metro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mn/reg_wm.py`; cards in
  `tools/regions/mn/ev_mn_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/mn/recheck.json`).
- Weekend page: `/minnesota-events/west-metro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/west-metro-mn.js` (written by `tools/regions/mn/mk_wk.py`),
  test `worker/test/wk-city-west-metro-mn.test.mjs`.
- A region guide: placeholder base `/christmas-events/west-metro-mn` (a `gone` D1 row joined to the guide by place `US-MN/west-metro`; the key is not a town slug).
- Search Console: the title names "Minnetonka". The guide leads with Northern Lights at the Minnesota Landscape Arboretum in Chaska; the weekend page leads with the Black Family Light Show in Minnetonka; Meet Santa and Pet Night at Ridgedale Center keeps its own page (guideSkip), and so do the Minneapolis and Saint Paul guides' leads.
- SQL: `tools/regions/mn/mn-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py mn`) runs before the PR, the phone check on the live pages.
- Minnesota is on Central Time: the guide's times use `America/Chicago` (-06:00).
