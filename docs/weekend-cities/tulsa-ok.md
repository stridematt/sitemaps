# Tulsa and Green Country: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[oklahoma-regions.md](../oklahoma-regions.md)).

- Guide: `/oklahoma-events/tulsa/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ok/reg_tulsa.py`; cards in
  `tools/regions/ok/ev_ok_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ok/recheck.json`, plus the new
  Rhema Christmas Lights event page from `tools/regions/ok/ev_new.py`).
- Weekend page: `/oklahoma-events/tulsa/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/tulsa-ok.js` (written by `tools/regions/ok/mk_wk.py`),
  test `worker/test/wk-city-tulsa-ok.test.mjs`.
- Base `/christmas-events/tulsa-ok`: the old Tulsa town page (the Wisconsin model: the guide reuses its place `US-OK/tulsa`; the merge SQL sets the town row
  `gone` before the guide row goes in, so `pg_one_live_city` does not skip it).
- Search Console: the title names "Tulsa". The guide leads with Rhema Christmas Lights in Broken Arrow; the weekend page leads with the Tulsa Botanic Garden of
  Lights; the Route 66 Christmas Chute and the Sapulpa Christmas Parade of Lights keep their own pages (guideSkip).
- SQL: `tools/regions/ok/ok-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ok`) runs before the PR, the phone check on the live pages.
- Oklahoma is on Central Time: the guide's times use `America/Chicago` (-06:00).
