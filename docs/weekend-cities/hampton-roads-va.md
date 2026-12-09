# Hampton Roads this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/hampton-roads-va.js`. Test: `worker/test/wk-city-hampton-roads-va.test.mjs`.
Region plan: [../virginia-regions.md](../virginia-regions.md). Built by [../region-guide-playbook.md](../region-guide-playbook.md),
the third region guide after Roanoke and the Blue Ridge and Northern Virginia.

**1. A region, not a city.** The guide `/virginia-events/hampton-roads/best-christmas-activities` never had an old
`/christmas-events/` page. Its base `/christmas-events/hampton-roads-va` is a placeholder: `tools/regions/va/hr-region.sql`
adds a `gone` row there and a `live` `main` row at the guide, both on place `US-VA/hampton-roads`, so `MOVES` joins them.
Norfolk and Virginia Beach keep their own guides; this one links to both.

**2. Events.** 45 upcoming events in 12 towns, all already in D1 (ledger `tools/regions/va/hr-ledger.json`, host checks
Dec 8; cards `tools/regions/va/ev_hr.py`). Matt asked for no new event pages unless a major event was missing; none was.
Rechecked Dec 9 on the hosts' pages: Busch Gardens' park calendar (open daily, hours by day), Colonial Williamsburg
(Grand Illumination Dec 12 and 19, 5 to 7 pm, fireworks at 7; its FAQ says every viewing area is free and open to the
public, so the card is free) and Sleepy Hole's nights (Dec 19 walk-through only; closed Dec 24 and 25).
Left off: the Pugh light show, Winter Whimsy and the Coleman nativity (no 2026 dates), Denbigh's Winter Wonderland
(no set times), the Chesapeake library bundle (not one event). Two names drop "Magical" (Suffolk tree tour, Newsoms
Singing Santa); their addresses keep it.

**3. Free flags.** 13 of 45 are free, only where the host says so. Library programs say "No fee listed by the
library" and the database flag is NULL.

**4. Areas** by ZIP: Williamsburg, Yorktown and Poquoson; Newport News and Hampton; Chesapeake and Portsmouth; Suffolk
and Smithfield; Franklin and Southampton County. `r` 0.75 reaches Williamsburg, Franklin and Boykins. Christmas Live hub
`suffolk-va`; train metro `norfolk` (no Santa train on the rails in the area this year).

**5. Search Console (GW, 28 days to Dec 8):** parades lead (Chesapeake ~480 impressions, Portsmouth ~240, Smithfield ~190,
Yorktown ~100, Suffolk and Hampton ~70 each), then Christmas Town (~140), the Newport News lights (~100) and Deck the
Hall. So:
- the guide is in `GUIDE_PARADE`. New wk-cities settings `paradeLocal` (a parade in any of the region's towns counts as
  local) and `paradeFirst` (Suffolk, then Smithfield) give "Hampton Roads Christmas Parades & Events 2026: 45 Activities"
  with the Suffolk Holiday Parade and Busch Gardens Christmas Town in the description. After Dec 13, when the parades are
  past, the title falls back to `guideWord` "Lights".
- `landmark` Busch Gardens Christmas Town (the name searchers use; the card name is on Richmond's page too, so the
  landmark name differs to keep the FAQ leak check clean).
- `wkLandmark` "Newport News Park Lights" (Celebration in Lights; that name alone reads as generic to `mdPlainName`), so
  the weekend description leads with a different event than the guide's.

**6. Share data fix (all three region guides).** The share popup's per-event data (when, town, free), its hashtag, the
filter gate line and the town search placeholder still carried the Roanoke guide's values, and some microcopy said
"magic" or ended in "!". `build_region.py` now rebuilds them from each page's cards. Northern Virginia and Roanoke and
the Blue Ridge are rebuilt with the fix and need republishing.

**7. SQL** (Matt runs both, region first):
- `tools/regions/va/hr-region.sql`: place, the two page rows, listings for all 45.
- `tools/regions/va/hr-fixes.sql`: the 45 stored events brought to the host checks (venues, coordinates, dates, prices,
  free flags); coming dates only. `mk_fix_region.py` now keeps an edition's earlier start date.

**8. Held out of Google** (`RTT_NOINDEX`, `FLAGSHIP_HOLD`): the guide and its weekend page, until Matt releases them.

**Dec 9 2026:** Matt reviewed the live pages and released the guide and its weekend page for indexing (out of
`RTT_NOINDEX` and `FLAGSHIP_HOLD`). Hampton Roads has no new event pages; the stored event pages keep whatever indexing
they already had. Only guides and weekend pages are being released.
