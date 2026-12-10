# Missouri state guide: guide and this-weekend page

Built Dec 9 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[missouri-regions.md](../missouri-regions.md)).

- Guide: `/missouri-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/mo/reg_mo.py`, `state=True`, with a region finder; every card comes
  from a live event page through `tools/regions/ev_import_state.py`, rechecked on the host's page on Dec 9: `tools/regions/mo/recheck.json`). Its own towns: Branson, Ridgedale, Joplin, Carthage, Columbia, Jefferson City, St. Joseph, Osage Beach, Climax Springs, Cape Girardeau, Neosho and Hannibal, plus three lead cards of the Kansas City suburbs guide.
- Weekend page: `/missouri-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/missouri-mo.js` (written by `tools/regions/mo/mk_wk.py`),
  test `worker/test/wk-city-missouri-mo.test.mjs`. It pools every Missouri guide (`pool`, `poolTop: 50`), but leaves Kansas City, St. Louis and Springfield's events to their own weekend pages, which already rank (`wkLeave`).
- Placeholder base `/christmas-events/missouri-mo` (a `gone` D1 row joined to the guide by place `US-MO/missouri`).
- Search Console: no `guideWord`. The guide's description leads with the Trail of Lights at the Shepherd of the Hills in Branson (Silver Dollar City's card has no daily start time, so the Worker's picks skip it); the weekend page with the Way of Salvation lights in Carthage.
- SQL: `tools/regions/mo/mo-all.sql`.
- Indexing: released with the state (no hold list); the gate passed before the PR. Event pages stay noindex.
- Dec 10 2026: published and live. The post title (H1) is "Christmas Events in Missouri for Kids, Families and Couples (2026): ...": the Worker reads the place name from that form, and the first title made the description say "this city". The wk-cities `state` is the old state page `/christmas-events/missouri`, so the guide doesn't carry another guide's weekend box.
