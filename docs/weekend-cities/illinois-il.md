# Illinois: state guide and this-weekend page

Built Dec 10 2026 under the state autopilot, Illinois pass 2 ([state-autopilot.md](../state-autopilot.md); split and status in
[illinois-regions.md](../illinois-regions.md)).

- Guide: `/illinois-events/best-christmas-activities` (stored post built by `tools/regions/va/build_region.py` from `tools/regions/il/reg_il.py`;
  cards in `tools/regions/il/ev_il_all.py` (`pick_state`), built from the event pages and rechecked on each host's page, `tools/regions/il/recheck2.json`).
  53 cards for its own towns (Rockford and Belvidere, DeKalb, Peoria and East Peoria, Champaign, Urbana and Monticello, Normal, Springfield, Chatham
  and Decatur, Kankakee, Moline, the Metro East, Carbondale) plus 6 lead events reused from the Chicagoland guides: 59 cards. One new event page,
  Santa at the Transfer House in Decatur (RTT-0099301, noindex).
- Weekend page: `/illinois-events/best-christmas-activities/this-weekend`, settings in `worker/src/wk-cities/illinois-il.js`, test
  `worker/test/wk-city-illinois-il.test.mjs`. It pools all eight Illinois guides (Chicago, Naperville, Waukegan and the five Chicagoland regions);
  no Illinois weekend page ranks strongly on its own (Chicago's 82 impressions at 8.5 in 28 days), so none is left out. Capped at the 50 biggest
  events (`poolTop`); the title, H1 and description count the whole state.
- Placeholder base `/christmas-events/illinois-il` (a `gone` D1 row joined to the guide by place `US-IL/illinois`; the key is not a town slug).
- Search Console: the title names "Illinois". Statewide and downstate searches are Christmas trains (the Monticello ride page's) and parades that
  are over. The guide leads with Holiday GLOW at Allerton Park (`landmark` "Allerton Park Holiday GLOW"; its event page has 883 impressions), the
  weekend page with Light Up the Park in Chatham (`wkLandmark` "Chatham Light Up the Park"). The Chicagoland guides' leads, parades and the
  Monticello train rides are in `guideSkip`.
- Redirects: `guardMerge("il", ..., "illinois", ...)` in `worker/src/index.js` sends the 17 downstate town pages and `/christmas-events/illinois`
  here once the guide answers 200 (`worker/test/ilredirects.test.mjs`, which also checks Israeli "-il" pages stay put).
- SQL: `tools/regions/il/il-pass2.sql` (merge first, then the guide rows, the orphan pages and the free flags).
- Indexing: no hold list; the gate (`python3 tools/regions/gate.py il`) runs before the PR, the phone check on the live pages.
