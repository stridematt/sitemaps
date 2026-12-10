# Eagan, Bloomington and the South Metro: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[minnesota-regions.md](../minnesota-regions.md)).

- Guide: `/minnesota-events/south-metro/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mn/reg_sm.py`; cards in
  `tools/regions/mn/ev_mn_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/mn/recheck.json`).
- Weekend page: `/minnesota-events/south-metro/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/south-metro-mn.js` (written by `tools/regions/mn/mk_wk.py`),
  test `worker/test/wk-city-south-metro-mn.test.mjs`.
- A region guide: placeholder base `/christmas-events/south-metro-mn` (a `gone` D1 row joined to the guide by place `US-MN/south-metro`; the key is not a town slug).
- Search Console: the title names "Eagan" (Bloomington is also a town in Illinois and Indiana). The guide leads with Trista Lights in Shakopee; the weekend page leads with Christmas in the Village at Dakota City in Farmington; Santa at the Minnesota Zoo keeps its own page (guideSkip).
- SQL: `tools/regions/mn/mn-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py mn`) runs before the PR, the phone check on the live pages.
- Minnesota is on Central Time: the guide's times use `America/Chicago` (-06:00).
