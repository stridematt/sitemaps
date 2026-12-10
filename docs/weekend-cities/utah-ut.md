# Utah (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[utah-regions.md](../utah-regions.md)).

- Guide: `/utah-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ut/reg_ut.py`; cards in
  `tools/regions/ut/ev_ut_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ut/recheck.json`).
- Weekend page: `/utah-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/utah-ut.js` (written by `tools/regions/ut/mk_wk.py`),
  test `worker/test/wk-city-utah-ut.test.mjs`.
- Placeholder base `/christmas-events/utah-ut` (a `gone` D1 row joined to the guide by place `US-UT/utah`; the key is not a town slug).
- Search Console: the title names "Utah". The guide leads with the Red Hills Desert Garden lights in St. George; the weekend page leads with Zoo Lights at Zootah in Logan; Tuacahn's Christmas in the Canyon, the Logan gingerbread homes, the North Pole at Barker Park and the Salt Lake City guide's events keep their own pages (guideSkip). The weekend page pools the Salt Lake City guide for its counts and leaves its events to Salt Lake City's own weekend page (wkLeave).
- SQL: `tools/regions/ut/ut-all.sql` (merge first, then the guide rows; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ut`) runs before the PR, the phone check on the live pages.
- Time zone: Mountain (`America/Denver`, -07:00 in December).
