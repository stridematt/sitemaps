# Oklahoma (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[oklahoma-regions.md](../oklahoma-regions.md)).

- Guide: `/oklahoma-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ok/reg_ok.py`; its own towns' cards
  in `tools/regions/ok/ev_ok_all.py`, the new Chickasha Festival of Light page from `tools/regions/ok/ev_new.py`, and five lead cards reused from the Tulsa guide).
- Weekend page: `/oklahoma-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/oklahoma-ok.js` (written by `tools/regions/ok/mk_wk.py`),
  test `worker/test/wk-city-oklahoma-ok.test.mjs`. It pools the Oklahoma City and Tulsa guides (`pool`, `poolTop: 50`) and leaves Oklahoma City's events to
  that city's own weekend page (`wkLeave`), which ranks (724 impressions, 14 clicks at 7.4 in the 28 days to Dec 10).
- Placeholder base `/christmas-events/oklahoma-ok` (a `gone` D1 row joined to the guide by place `US-OK/oklahoma`).
- Search Console: the title names "Oklahoma". The guide leads with the Chickasha Festival of Light; the weekend page with Holiday in the Park in Lawton; the
  Christmas Chute, the Sapulpa parade and the Oklahoma City Polar Express keep their own pages.
- SQL: `tools/regions/ok/ok-all.sql`. Indexing: released with the state (no hold list); the gate runs before the PR.
