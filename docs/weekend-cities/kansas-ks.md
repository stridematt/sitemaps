# Kansas state guide: guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[kansas-regions.md](../kansas-regions.md)).

- Guide: `/kansas-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ks/reg_ks.py`, `state=True`, with a region finder). Its own towns: McPherson and Manhattan (Emporia and Hays have no upcoming events), plus the lead events of the Wichita, Topeka and Johnson County guides, each imported from its own event page (`tools/regions/ks/events_lead.json`) and rechecked on its host's page on Dec 10 (`tools/regions/ks/recheck.json`).
- Weekend page: `/kansas-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/kansas-ks.js` (written by `tools/regions/ks/mk_wk.py`), test `worker/test/wk-city-kansas-ks.test.mjs`. It pools every Kansas guide (`pool`, `poolTop: 50`) but leaves Wichita's events to Wichita's own weekend page, which already ranks (669 impressions in 28 days; `wkLeave`).
- Placeholder base `/christmas-events/kansas-ks` (a `gone` D1 row joined to the guide by place `US-KS/kansas`).
- Search Console: no `guideWord` (statewide searches are mostly Christmas trains). The guide leads with Winfield Isle of Lights, which no other Kansas guide leads with; the weekend page with the Hutchinson Zoo's Holiday Lights.
- The post title (H1) is "Christmas Events in Kansas for Kids, Families and Couples (2026): ..." so the Worker reads the place name (Missouri lesson). The wk-cities `state` is the old state page `/christmas-events/kansas`.
- SQL: `tools/regions/ks/ks-all.sql`.
- Indexing: released with the state (no hold list); the gate passed before the PR. Event pages stay noindex.
