# Minnesota (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[minnesota-regions.md](../minnesota-regions.md)).

- Guide: `/minnesota-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mn/reg_mn.py`; cards in
  `tools/regions/mn/ev_mn_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/mn/recheck.json`).
- Weekend page: `/minnesota-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/minnesota-mn.js` (written by `tools/regions/mn/mk_wk.py`),
  test `worker/test/wk-city-minnesota-mn.test.mjs`.
- The state guide: placeholder base `/christmas-events/minnesota-mn` (a `gone` D1 row joined to the guide by place `US-MN/minnesota`; the key is not a town slug).
- Search Console: the title names "Minnesota". The guide leads with Bentleyville Tour of Lights in Duluth (its own page sits at position 10.8); the weekend page leads with The Nutcracker: A Duluth Tale; every region and city lead stays on its own guide (guideSkip). The weekend page pools every Minnesota guide (poolTop 50) and leaves the Minneapolis and Saint Paul weekend pages' events to them (wkLeave).
- SQL: `tools/regions/mn/mn-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py mn`) runs before the PR, the phone check on the live pages.
- Minnesota is on Central Time: the guide's times use `America/Chicago` (-06:00).
