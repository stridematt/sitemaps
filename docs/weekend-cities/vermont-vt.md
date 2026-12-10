# Vermont (state guide): guide and this-weekend page

Built Dec 10 2026 under the state autopilot ([state-autopilot.md](../state-autopilot.md); split and status in
[vermont-regions.md](../vermont-regions.md)).

- Guide: `/vermont-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/vt/reg_vt.py`; cards in
  `tools/regions/vt/ev_vt_all.py`, built from the event pages and rechecked on each host's page, `tools/regions/vt/recheck.json`).
- Weekend page: `/vermont-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/vermont-vt.js` (written by `tools/regions/vt/mk_wk.py`),
  test `worker/test/wk-city-vermont-vt.test.mjs`. No other guide in the state, so no pool: the weekend page lists the state guide's own cards.
- Placeholder base `/christmas-events/vermont-vt` (a `gone` D1 row joined to the guide by place `US-VT/vermont`; the key is not a town slug).
- Areas: Woodstock and the south (the fallback), Central Vermont (Montpelier, Barre, Berlin), Burlington and the north.
- Search Console: the title names "Vermont". The guide leads with Billings Farm's Winter Celebration and the weekend page with Woodstock's Wassail
  Weekend (both new event pages); the train searches stay with the train guide and ride pages (guideSkip).
- New event pages (RTT_NOINDEX, as every event page): Woodstock Wassail Weekend and Winter Celebration on the Farm (`tools/regions/vt/ev_new.py`).
- SQL: `tools/regions/vt/vt-all.sql` (merge first, then the guide rows and the two new event pages; one file for the state).
- Indexing: released with the state (no hold list); the gate (`tools/regions/gate.py vt`) runs before the PR, the phone check on the live pages.
- Time zone: Eastern (`America/New_York`, -05:00 in December).
