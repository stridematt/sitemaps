# Wisconsin: state guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Wisconsin pass 2 ([state-autopilot.md](../state-autopilot.md); split and status in
[wisconsin-regions.md](../wisconsin-regions.md)).

- Guide: `/wisconsin-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/wi/reg_wi.py`;
  cards in `tools/regions/wi/ev_wi_all.py` (`pick_state`), built from the event pages and rechecked on each host's page, `tools/regions/wi/recheck2.json`).
  24 cards for its own towns (Eau Claire and the Chippewa Valley, Hudson, Onalaska, Baraboo and the Dells, Kenosha, Watertown) plus 8 light
  shows reused from the Madison, Green Bay and Janesville guides: 32 cards.
- Weekend page: `/wisconsin-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/wisconsin-wi.js`, test
  `worker/test/wk-city-wisconsin-wi.test.mjs`. It pools the Milwaukee, Madison, Green Bay and Janesville guides; Milwaukee's weekend page ranks on its own
  (730 impressions, 30 clicks at 8.0), so its events are left to it (`wkLeave`). Capped at the 50 biggest events (`poolTop`).
- Placeholder base `/christmas-events/wisconsin-wi` (a `gone` D1 row joined to the guide by place `US-WI/wisconsin`; the key is not a town slug).
- Search Console: the title names "Wisconsin". Statewide searches are Christmas trains (the train guide's), and the town queries are parades that are
  over. The guide leads with the Tree of Light in Wisconsin Dells (`landmark` "Wisconsin Dells Tree of Light"; its event page sits at 9.8); the
  weekend page with the Schoolhouse Christmas Trolley Express (`wkLandmark` "Eau Claire Christmas Trolley"). Irvine Park, Oakwood Mall, the Carnival
  of Lights and the other guides' leads are in `guideSkip`.
- Redirects: `guardMerge("wi", ..., "wisconsin", ...)` in `worker/src/index.js` sends the nine leftover town pages and `/christmas-events/wisconsin`
  here once the guide answers 200 (`worker/test/wiredirects.test.mjs`).
- SQL: `tools/regions/wi/wi-pass2.sql` (merge first, then the guide row and the free flags).
- Indexing: no hold list; the gate (`python3 tools/regions/gate.py wi`) runs before the PR, the phone check on the live pages.
