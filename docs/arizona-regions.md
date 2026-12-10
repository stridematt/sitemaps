# Arizona: guides, towns and status

Arizona, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt approved the state at 10:12 am
PT): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for the last 28
days), not sent for approval. One PR, one SQL file (`tools/regions/az/az-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Phoenix, Mesa, Scottsdale and Tucson were already city guides (their own town pages moved to them earlier). "-az" has no
foreign look-alike pages in D1 (checked: every `/christmas-events/%-az` page carries a `US-AZ/` place), so `rfLiveCities`
needed no change. `/christmas-events/arizona` has no D1 row but 71 impressions in 28 days; it goes to the state guide.
Arizona keeps Mountain Standard Time all year: `tz` `America/Phoenix`, `-07:00`.

## The split (Dec 10 2026)

34 live town pages with 174 live event pages; 71 were already over by their own dates. Kingman, Lake Havasu City and Yuma
have town pages with no live events (Lake Havasu City 344 impressions, Yuma 135); they go to the state guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Tucson (city guide) | `/arizona-events/tucson/best-christmas-activities` | Oro Valley, Marana, Sahuarita, Green Valley, Vail | +5 (45 to 50, 0.94 MB) | the suburbs north and south of Tucson; 8 of their events were already Tucson cards |
| Scottsdale (city guide) | `/arizona-events/scottsdale/best-christmas-activities` | Fountain Hills, Cave Creek | +1 (29 to 30, 0.72 MB) | Cave Creek's three events and two of Fountain Hills' four are over |
| Chandler, Gilbert and the East Valley | `/arizona-events/east-valley/best-christmas-activities` | Chandler, Gilbert, Tempe, Queen Creek, San Tan Valley, Maricopa, Apache Junction | 35 | Chandler (965 impressions, the state's most searched town page), Gilbert (309), Tempe (215, plus "tempe boat parade" 332), Maricopa (164) |
| Glendale, Peoria and the West Valley | `/arizona-events/west-valley/best-christmas-activities` | Glendale, Peoria, Surprise, Buckeye, Goodyear, Avondale, Litchfield Park | 26 | Goodyear (258), Surprise (124 and its weekend page 238), Peoria (106); "glendale christmas parade" and "glendale glitters" |
| Arizona (state guide) | `/arizona-events/best-christmas-activities` | Flagstaff, Prescott, Sierra Vista, Bisbee, Tombstone, Benson, Douglas, Safford, Nogales, Casa Grande, Kingman, Lake Havasu City, Yuma | 25 own + 9 reused | Cochise County (Sierra Vista, Tombstone, Bisbee, Benson, Douglas, Willcox) has 15 upcoming, right at the floor, and Sierra Vista's town page has 406 impressions; it stays on the state guide, which would otherwise keep only 9 cards of its own (Flagstaff 4, Safford and Thatcher 2, Pinal County 3, Prescott 0). A Sierra Vista and Cochise County guide is the option for a later pass |

Mesa keeps its guide unchanged: Apache Junction went to the East Valley with its neighbors San Tan Valley and Queen Creek,
so no Mesa block has to be saved. Region keys are not town slugs (California lesson), and the SQL runs the merge before
the guide rows.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request about every 7 seconds
  (`/tmp/az-pages`, 174 pages, about 25 minutes). `tools/regions/ev_import_state.py` built 92 cards (`events_import.json`);
  `events_left.json` lists the 74 left out (71 over).
- The Phoenix guide already carded six suburb events (Desert Lights, World of Illumination Candy Rush, Maricopa Live
  Steamers, the Surprise Party, Riparian After Dark, the Tumbleweed parade). The import ran with the Phoenix guide left
  out of its "already carded" set so the regions carry them too (Washington lesson); the weekend pool keeps each event once.
- `ev_extra.py` restores The Rinq (Goodyear's free rink), dropped by the duplicate rule because it shares the City of
  Goodyear's events page and first date with Holidays on the Square. Left out: Movie in the Park (Apache Junction) and a
  Grinch plate paint night in Surprise, whose event pages have no host link.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 92 host pages fetched one every 3 seconds, then a
  browser pass in our own tab over the lead events the script could not read. Verified in the browser: the Fantasy of
  Lights Boat Parade, the Peoria Holiday Festival, Queen Creek Cowboy Christmas, Candy Cane Lane, Holidays on the Square,
  The Rinq, Winter Magic, Glow on Monroe, Buckeye's tree show and A Christmas Carol in Fountain Hills.
  - Dropped: Sensitive Santa at Surprise Stadium (every Santa appointment filled, waitlist only).
  - Dates: A Christmas Carol at Fountain Hills Theater loses December 20 (sold out or held seats only).
  - Changed: the Sierra Vista rink now runs to January 10, 2027 (was January 3); the three Buckeye cards linked the city's
    home page and now link its holiday activities page.
  - Carried (the page could not be read by script; each keeps its event page's check): 22, among them the Flagstaff
    Holiday Lights Parade (the Chamber page shows a security check), Facebook event pages, the Wigwam and visitor bureau pages.
  - No longer free (the host page loaded but no longer says free): six, whose `editions.is_free` and `page_detail.is_free`
    go to NULL in the SQL: four Chandler library programs, the True Star Hometown Christmas Parade and the Tombstone parade.
- `ev_az_all.py` fixes: two names with stray periods, "wonderian" (the importer's voice filter on "magician"), a "gem" and
  two "in the heart of" phrases, and the Tombstone card's "public parades are free" inference.
- No new event pages this pass. Next free event number unchanged.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| East Valley | Chandler | Fantasy of Lights Boat Parade (its page: 316 impressions, 1 click at 7.8) | Riparian After Dark in Gilbert | Christmas at Schnepf Farms (1,411, 15 clicks at 9.2), World of Illumination, the Tumbleweed parade (past), Mesa's events |
| West Valley | Glendale | Peoria Holiday Festival | Glow on Monroe in Buckeye | Desert Lights Festival (14,438 impressions, 71 clicks at 7.5), the True Star parade (667, 7 clicks at 7.7), World of Illumination, Maricopa Live Steamers, the Surprise Party |
| Arizona | Arizona | Old Frontier Christmas light tours in Benson | Douglas on Ice | the Flagstaff parade (1,772, 40 clicks at 5.6), the Prescott courthouse lighting (past), every region and city lead |
| Phoenix, Mesa, Scottsdale, Tucson (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly Christmas trains ("christmas train arizona", "polar express arizona 2026"), which belong to
the Arizona train guide and the Williams ride page. "peoria santa claus parade" (566) is Peoria, Illinois. The state
weekend page pools every Arizona guide and leaves Tucson's (413 impressions, 20 clicks) and Scottsdale's (536, 17) events
to their own weekend pages (`wkLeave`). The Tombstone parade was the first choice for the state lead, but the description
names one parade and Flagstaff's comes first; Benson's light tours lead instead.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/az/az-all.sql` |
| Publish (coordinator) | after the SQL: the two region guides and the state guide created published (California lesson: drafts do not hold), with a live Arizona guide post as the template; the Tucson and Scottsdale blocks saved from `pages/tucson-city-guide-gated.html` and `pages/scottsdale-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one these were built from (sha256 prefix on Dec 10: Tucson `e3ab012cc68dba28`, 891,740 characters; Scottsdale `12b53c61dbedc28e`, 705,598) |
| Live check, phone check | after publishing |

## Files

`tools/regions/az/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json`,
`ev_extra.py`, `recheck_raw.json`, `recheck.json`, `ev_az_all.py`, `reg_az_base.py`, `reg_ev.py`, `reg_wv.py`, `reg_az.py`,
`flagship_cards.py`, `mk_wk.py`, `gate.json`, `az-all.sql`, `pages/`. Worker: `wk-cities/east-valley-az.js`,
`west-valley-az.js`, `arizona-az.js`, the `guardMerge("az", ...)` block in `index.js`, tests `azredirects`,
`wk-city-*-az` (`lib/azfixture.mjs`).
