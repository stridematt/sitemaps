# Iowa (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[iowa-regions.md](../iowa-regions.md)).

- Guide: `/iowa-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/ia/reg_ia.py`; cards in
  `tools/regions/ia/ev_ia_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/ia/recheck.json`).
- Weekend page: `/iowa-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/iowa-ia.js` (written by `tools/regions/ia/mk_wk.py`),
  test `worker/test/wk-city-iowa-ia.test.mjs`.
- A state guide: placeholder base `/christmas-events/iowa-ia` (a `gone` D1 row joined to the guide by place `US-IA/iowa`; the key is not a town slug).
- Search Console: the title names "Iowa". The guide leads with The Nutcracker: Symphony of Lights in Dubuque; the weekend page leads with A Christmas Carol in Dubuque; Santa Photos at Kennedy Mall and Reindeer Games in Cedar Falls keep their own pages, as do every region lead and the Des Moines guide's ranked events (guideSkip).
- The weekend page pools every Iowa guide (`pool`, `poolTop: 50`) and leaves the Des Moines events to the Des Moines weekend page (`wkLeave`; it ranks, 445 impressions and 23 clicks in 28 days).
- Post title: "Christmas Events in Iowa for Kids, Families and Couples (2026): Dubuque, Cedar Falls, Council Bluffs and Every Region" (the Worker reads the place from it).
- SQL: `tools/regions/ia/ia-all.sql` (merge first, then the guide rows, then the free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py ia`) runs before the PR, the phone check on the live pages.
- Iowa is on Central Time: the guide's times use `America/Chicago` (-06:00).
