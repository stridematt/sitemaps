# West Virginia (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[west-virginia-regions.md](../west-virginia-regions.md)).

- Guide: `/west-virginia-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wv/reg_wv.py`; cards in
  `tools/regions/wv/ev_wv_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/wv/recheck.json`).
- Weekend page: `/west-virginia-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/west-virginia-wv.js` (written by `tools/regions/wv/mk_wk.py`),
  test `worker/test/wk-city-west-virginia-wv.test.mjs`. No other guide in the state, so no pool: the weekend page lists the state guide's own cards.
- Placeholder base `/christmas-events/west-virginia-wv` (a `gone` D1 row joined to the guide by place `US-WV/west-virginia`; the key is not a town slug).
- Areas: Kanawha Valley (the fallback; Charleston, St. Albans, Hurricane, Belle), Northern Panhandle (Wheeling), Southern West Virginia (Princeton),
  Eastern Panhandle (Martinsburg, no upcoming events today).
- Search Console: the title names "West Virginia". The guide leads with Oglebay's Festival of Lights (a new event page); the weekend page leads with
  the St. Albans Festival of Lights; the train searches stay with the train guide and the Romney and Cass ride pages (guideSkip).
- New event page (RTT_NOINDEX, as every event page): Oglebay Festival of Lights in Wheeling (`tools/regions/wv/ev_new.py`).
- SQL: `tools/regions/wv/wv-all.sql` (merge first, then the guide rows, the new event page and four free flags; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py wv`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
