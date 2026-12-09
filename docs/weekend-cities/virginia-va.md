# Virginia state flagship and its this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/virginia-va.js`. Test: `worker/test/wk-city-virginia-va.test.mjs`.
Region plan: [../virginia-regions.md](../virginia-regions.md). Built by [../region-guide-playbook.md](../region-guide-playbook.md),
after Roanoke and the Blue Ridge, Northern Virginia and Hampton Roads.

**1. A state guide.** `/virginia-events/best-christmas-activities` has no city segment, the first guide like that. Its
base `/christmas-events/virginia-va` is a placeholder: `tools/regions/va/va-region.sql` adds a `gone` row there and a
`live` `main` row at the guide, both on place `US-VA/virginia` (a city-kind place of its own, so it never collides with
the `US-VA` state hub row). `wkcity.test.mjs` now accepts a guide path without a city segment.

**2. Events (38).** The towns outside the region guides had only 12 upcoming events, so the page is the state's best-of:
- 9 stored events in its own towns (Ashland, Powhatan, Spotsylvania, Fredericksburg, Harrisonburg, Danville), rechecked on
  the hosts' pages Dec 9, plus Light Up the Tracks in Ashland.
- 3 new big events: Monticello's Family Holiday Tour, Winter Wander at Boar's Head (Charlottesville) and the Historic
  Fredericksburg Foundation Candlelight Tour (RTT-0099028 to RTT-0099030, pages from `tools/regions/va/events/`).
- The biggest events of the Richmond, Norfolk and Virginia Beach guides (GardenFest, Legendary Santa, the Richmond and
  Ballet Virginia Nutcrackers, Sensory Santa, Garden of Lights, Winterfest, the Lynnhaven boat parade), from their cards.
- Six top picks from each region guide (`PICKS` in `ev_va.py`), the same host-checked cards.
Left off: VRE Santa Train (sold out), Santa's Little Helpers (no 2026 date), A Country Polar Express (ends Dec 9), and the
parades already past (Richmond, Ashland, Colonial Heights, Danville, the Oceanfront).

**3. SQL.** `va-region.sql` (place, page rows, the 3 new events, listings for all 38) and `va-state-fixes.sql` (made with
`mk_fix_region.py ev_va_fix`: only the 9 stored events in the state guide's own towns; the other cards' events belong to
their own guides' fixes).

**4. Build changes.** `build_region.py` takes `state`, `around` and `area` from `reg_<key>.py`: "across Virginia" instead of
"in and around Virginia", "Virginia Christmas events" instead of "Virginia-area", a three-step breadcrumb (Home >
Christmas Events for Kids > Virginia), a back link to the national hub, and a pointer to the region guides instead of
the state hub. Region guides build unchanged (checked byte for byte).

**5. Search Console (GW, 28 days to Dec 9).** Light Up the Tracks ~750 impressions at the best click rate in the state;
GardenFest ~1,400 (the Richmond guide's own); train searches ~1,000 (the train guide's own); the parades are past. So:
- `landmark` "Ashland's Light Up the Tracks" (Richmond's page names the card "Light Up the Tracks in Ashland", which would
  fail the FAQ leak check); `guideWord` "Lights". Guide title "Virginia Christmas Lights and Events 2026: 38 Activities",
  description led by Light Up the Tracks and Legendary Santa (GardenFest left to the Richmond guide).
- `wkLandmark` "Winter Wander at Boar's Head", so the weekend description leads with a different event.
- `wkfixture.mjs`: a name inside the page's own name ("Virginia" in "Northern Virginia") is not a cross-city leak.

**6. Areas** by ZIP: Richmond and Ashland; Charlottesville and the Shenandoah Valley; Fredericksburg and Spotsylvania;
Northern Virginia; Hampton Roads and Virginia Beach; Roanoke, Lynchburg and Danville. `r` 1 (offers from Richmond to Charlottesville; events come from the guide). Christmas Live hub
`richmond-va`; train metro `richmond`.

**7. Held out of Google** (`RTT_NOINDEX`, `FLAGSHIP_HOLD`): the guide, its weekend page and the 3 new event pages. At
release the guide and weekend page come out; the event pages stay held. Later: 301 `/christmas-events/virginia` and the
member town pages to this guide.

**Dec 9 2026, after Matt's review (PR #876):**
- No sign-up gate panel, December calendar, town search or "Looking further afield" list on the state page (`state=True`
  in `reg_va.py`; the region guides are unchanged).
- Search Console, 90 days: statewide queries are mostly Christmas trains (the train guide's) and "christmas events
  virginia" has almost none yet, so the title drops the season word: "Virginia Christmas Events 2026: 38 Kids
  Activities, 10 Free". The best-known events already have pages that rank (Light Up the Tracks' event page 1,222
  impressions and 81 clicks at position 4.2; GardenFest 922; Legendary Santa 571; Norfolk's Garden of Lights 206), so the
  new `guideSkip` setting keeps them out of the description, which names Monticello's Family Holiday Tour (the landmark)
  and Winter Wander. The weekend page leads with the Fredericksburg Candlelight Tour (December 12 and 13 only).
- The description says "across Virginia" (a wk-cities file with `placeWord` "state").

**Dec 9 2026, every Virginia event on the weekend page (Matt):** the state weekend page counted only the state guide's
own cards. `pool` in `virginia-va.js` lists the other Virginia guides (Richmond, Northern Virginia, Hampton Roads, Norfolk,
Virginia Beach, Roanoke and the Blue Ridge); `serveWeekend` fetches their guide pages and `wkPoolMerge` adds their cards
to the state guide's page before the weekend page is built, so the title, heading, day lists, areas and Event schema
cover the whole state. An event on two guides (same event page or card id) is kept once; other guides' past cards are
left out. Test: `worker/test/wkpool.test.mjs`.

**Dec 9 2026:** Matt released the guide and its weekend page for indexing (out of `RTT_NOINDEX` and `FLAGSHIP_HOLD`). The 3 new
event pages stay held: only guides and weekend pages are indexed for now.

**Dec 9 2026, state counts in the guide's title (Matt):** the state guide's title, description and main heading count
every Virginia event of the season, not only its own cards. `wkPoolCountsLoad` (run before `guideSeo` for a guide whose
wk-cities file has `pool`) pools the other guides' cards with `wkPoolMerge`, counts them once each, and keeps the numbers
for 10 minutes (memory and the edge cache); `guideSeo` uses them when they are for today and larger than the guide's
own. The page body keeps its own 38 cards; the region guides hold the rest. Test: `worker/test/wkpoolseo.test.mjs`.
