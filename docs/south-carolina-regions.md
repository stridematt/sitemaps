# South Carolina: guides, towns and status

South Carolina, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to
finish the United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search
Console for the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/sc/sc-all.sql`). Nothing is
published until Matt has merged and run the SQL; the coordinator publishes.

South Carolina had no city guides. "-sc" has no foreign look-alike town pages in D1 (every `/christmas-events/%-sc` town page
carries a `US-SC/` place except Greenville, whose place is empty), so `rfLiveCities` needed no change. `/christmas-events/south-carolina`
(377 impressions, 15 clicks in 28 days) goes to the state guide. Eastern time: `America/New_York`, `-05:00`.

## The split (Dec 10 2026)

32 live town pages with 168 live event pages (rows with no `ended_at`); 70 were already over by their own dates, so the import
built 94 cards before the recheck. Florence, Saint George and Simpsonville have town pages with no live events.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Charleston and the Lowcountry | `/south-carolina-events/lowcountry/best-christmas-activities` | Charleston, Mount Pleasant, North Charleston, Summerville, Goose Creek, Hanahan, Moncks Corner, Isle of Palms, Folly Beach, Kiawah Island, Edisto Beach | 42 | the one cluster well over the floor; Charleston's weekend page had 1,090 impressions, Moncks Corner's 210 |
| Myrtle Beach and the Grand Strand | `/south-carolina-events/grand-strand/best-christmas-activities` | Myrtle Beach, North Myrtle Beach | 13 (one new) | **under the 15-event floor**, kept for demand: the Myrtle Beach town page is the state's most searched (816 impressions, plus 394 and 152 on the two weekend pages) |
| Columbia and the Midlands | `/south-carolina-events/midlands/best-christmas-activities` | Columbia, Lexington, Sumter | 12 | **under the floor**, kept for demand: Columbia's town page had 757 impressions (26 clicks); Swan Lake's lights (Sumter) are the state's biggest searched event still on |
| South Carolina (state guide) | `/south-carolina-events/best-christmas-activities` | Rock Hill, Fort Mill, Lake Wylie, Greenville, Spartanburg, Anderson, Easley, Mauldin, Travelers Rest, Simpsonville, Westminster, Aiken, Bluffton, Hilton Head Island, Florence, Saint George | 17 own (one new) + 8 reused | the Upstate (7 after the recheck) and York County (6) are both under the floor even though Rock Hill (626), Greenville (602) and Spartanburg (464) have demand; an Upstate guide is the option for a later pass once more Upstate events are on the site |

Region keys are not town slugs (California lesson), and the SQL runs the merge before the guide rows.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 7 seconds (`/tmp/sc-pages`, 168
  pages). `tools/regions/ev_import_state.py` built 94 cards (`events_import.json`); `events_left.json` lists the 74 left out (70 over).
- `ev_sc_all.py` leaves off a Christmas Eve church pageant (own directory), the Hanahan tree lighting (December 4; its row ran on by
  mistake) and the Main Street Children's Museum's December 16 session (another winter holiday's week). Cards whose last date is
  December 10 are left off (`FIRST_DAY` December 11, Ohio lesson). It rewrites 16 first sentences the event pages cut mid-sentence
  (`_FIRST`, from the same pages' facts), and fixes "magic", "whimsical" and a Vermont mention in host copy.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 94 host pages fetched one every 3 seconds, then our own Chrome tab
  for the lead events the script could not read: the Holiday Festival of Lights, Aquarium Aglow, the Charleston Santa and Winter
  Wonderland at The Beach were confirmed there.
  - Dropped: Storytime with Mrs. Claus in Rock Hill (capacity reached, waitlist only) and the Greenville County Library holiday
    open house (its calendar page now shows canceled); two more library programs shown canceled were December 10 only.
  - Carried (the page could not be read by script or printed none of the dates; each keeps its event page check of November 17): 22.
  - No longer free: 19 event pages stored as free whose hosts' pages do not say free (library calendars, the Goose Creek, Summerville,
    Edisto, Conway and Easley parades, Shelter Cove's lights, Bluffton's Santa) plus the Indian Land parade, which the event page
    called free on its own inference. `sc-all.sql` sets `editions.is_free` and `page_detail.is_free` to NULL for all of them.
  - Winter Wonderland at The Beach now has its own site, which says the Boardwalk is free to walk: the card links it, and its flag goes to 1.
- New event pages (the next free number was RTT-0099042 on main; a high block was used so the states built in parallel today
  cannot collide): **RTT-0099150 Nights of a Thousand Candles at Brookgreen Gardens** (Grand Strand; facts from brookgreen.org's event
  and ticket pages, read through Firecrawl because the site blocks scripts) and **RTT-0099151 Magic of Lights at Hollywild Animal
  Preserve** (state guide; hollywild.org and its Magic of Lights page). Both in `RTT_NOINDEX`. Roper Mountain Holiday Lights in
  Greenville was left out: its own site shows no 2026 schedule. **Next free number: RTT-0099152** (or RTT-0099042 below the block).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Lowcountry | Charleston (parade guide: GUIDE_PARADE, Mount Pleasant and Summerville first) | Mount Pleasant Christmas Light Parade (its page: 350 impressions, 3 clicks at 8.2) | Aquarium Aglow | Holiday Festival of Lights (148, 5 clicks at 7.4), past parades and lightings |
| Grand Strand | Myrtle Beach | Nights of a Thousand Candles at Brookgreen Gardens ("Brookgreen Gardens" in the description: the full name does not fit beside the place name) | Winter Wonderland at The Beach | Great Christmas Light Show (229, 5 clicks at 7.1), Rivertown Christmas in Conway (306, 9 clicks at 7.2), Merry Myrtle Festival (74, 6 at 5.4) |
| Midlands | Columbia | Fireflies Holiday Lights | West Columbia Parade of Lights | Swan Lake Fantasy of Lights (1,984, 26 clicks at 5.2), Wild Lights (341, 14 at 7.4), Santa's Village at Swan Lake, Santa Saturdays, the Polar Express movie |
| South Carolina | South Carolina | Magic of Lights at Hollywild | Christmas Candlelight Tours (Brattonsville) | the Rock Hill, Seneca and Easley parades, every region's leads |

Statewide queries are mostly Christmas trains, which belong to the South Carolina train guide (6,197 impressions, 136 clicks). The
state weekend page pools the three region guides (`pool`, `poolTop: 50`); no `wkLeave`, since no South Carolina weekend page ranks
well yet. The wk-cities `state` setting is the old state page `/christmas-events/south-carolina` (Missouri lesson), not the guide.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/sc/sc-all.sql` |
| Publish (coordinator) | after the SQL: three region guides and the state guide created published (California lesson), with a live state guide post as the template and post titles exactly as the H1s in `gate.json` (the state guide's starts "Christmas Events in South Carolina for Kids, Families and Couples (2026)", Missouri lesson); the two new event pages from `pages/<slug>.html` with `pages/<slug>.meta.json` |
| Live check, phone check | after publishing |

## Files

`tools/regions/sc/`: `split.json`, `rows.json` (D1 rows), `fetch_pages.py`, `events_import.json`, `events_left.json`,
`recheck_raw.json`, `recheck.json`, `ev_new.py`, `ev_sc_all.py`, `reg_sc_base.py`, `reg_lc.py`, `reg_gs.py`, `reg_mid.py`, `reg_sc.py`,
`mk_wk.py`, `gate.json`, `sc-all.sql`, `events/`, `pages/`. Worker: `wk-cities/lowcountry-sc.js`, `grand-strand-sc.js`, `midlands-sc.js`,
`south-carolina-sc.js`, the `guardMerge("sc", ...)` block in `index.js` (with `GUIDE_PARADE.add` for the Lowcountry), tests
`scredirects`, `wk-city-*-sc` (`lib/scfixture.mjs`).
