# Georgia: guides, towns and status

Georgia, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search
Console for the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ga/ga-all.sql`). Nothing is
published until Matt has merged and run the SQL; the coordinator publishes.

Atlanta, Savannah and Athens were already city guides (their own town pages moved to them earlier). "-ga" has no foreign
look-alike pages in D1 (checked: every `/christmas-events/%-ga` city page carries a `US-GA/` place, except Sandy Springs,
which has no `place_id` and is listed by path). `/christmas-events/georgia` has no D1 row but 392 impressions in 28 days;
it goes to the state guide. Georgia is on Eastern Time (`America/New_York`, `-05:00`).

## The split (Dec 10 2026)

42 live town pages with 228 live event pages, plus two Georgia event pages with no town (Helen's Lighting of the Village,
over; Santa at Hay House in Macon, over). 107 were already over by their own dates on December 11. Sized by the events
still to come on the first weekend after publishing (Ohio lesson), after the host recheck (Tennessee lesson).

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Atlanta (city guide) | `/georgia-events/atlanta/best-christmas-activities` | Sandy Springs, Brookhaven, Chamblee, Tucker, Decatur | +1 (64 to 65, 1.12 MB) | towns at or inside the Perimeter; Atlanta already carded their headline events (Sparkle Sandy Springs, the Brookhaven rink, the Decatur tree lighting). Decatur's one uncarded event (Ballethnic's Urban Nutcracker) is added |
| Athens (city guide) | `/georgia-events/athens/best-christmas-activities` | Bogart, Commerce | +0 | no upcoming events left on either town page; Athens already carries Bogart's library events |
| Roswell, Alpharetta and Cumming | `/georgia-events/north-metro/best-christmas-activities` | Roswell, Alpharetta, Milton, Johns Creek, Cumming, Dunwoody, Duluth, Lilburn, Norcross, Lawrenceville | 31 | Cumming (541 impressions), Roswell (256), Alpharetta (213), Milton (113), Dunwoody (99), Lawrenceville (97), Duluth (94); north Fulton, Forsyth and Gwinnett along GA 400 and Peachtree Industrial |
| Marietta, Kennesaw and Canton | `/georgia-events/northwest-metro/best-christmas-activities` | Marietta, Kennesaw, Canton, Hiram, Villa Rica | 18 | Marietta (494 impressions, "marietta christmas parade 2026" 278), Villa Rica (324), Kennesaw (220); Lights of Life's own page had 2,096 impressions. 16 own events plus two Atlanta cards from Marietta and Kennesaw |
| Macon, Warner Robins and Middle Georgia | `/georgia-events/middle-georgia/best-christmas-activities` | Macon, Warner Robins, Perry, Forsyth, Milledgeville, Hawkinsville, Eatonton, Dublin | 17 | Warner Robins (578 impressions), Perry (548, 34 clicks), Dublin (142), Forsyth and Macon (133 each), "macon christmas market" 115. 17 is close to the floor; the Warner Robins and Perry town pages carry the most searched towns outside Atlanta, so the region stands |
| Georgia (state guide) | `/georgia-events/best-christmas-activities` | Augusta, Columbus, Valdosta, Gainesville, McDonough, Hampton, Stockbridge, Conyers, Newnan, Royston, Franklin, Bowdon | 44 own + 9 reused | Columbus (776 impressions), Augusta (673), Valdosta (311), Newnan (274), Gainesville (178). The south metro (McDonough, Hampton, Stockbridge, Conyers, Newnan) has 14 upcoming events after the recheck, under the 15-event floor, so it stays on the state guide; a south metro guide is the option for a later pass. Royston, Franklin and Bowdon have no live events |

Region keys are not town slugs (California lesson), and the SQL runs the merge before the guide rows. Two names were
shortened to fit the Worker's place reader (`mdCity` reads at most 40 characters): "Roswell, Alpharetta and North Metro
Atlanta" became "Roswell, Alpharetta and Cumming", and "Marietta, Kennesaw and the Northwest Suburbs" became "Marietta,
Kennesaw and Canton" (the weekend test caught the heading falling back to the old form).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 7 seconds (`/tmp/ga-pages`,
  230 pages, about 28 minutes, `fetch_pages.py`). `tools/regions/ev_import_state.py` (today = December 11) built 114 cards (two of them Decatur's, for the Atlanta guide)
  (`events_import.json`); `events_left.json` lists the 107 left out (106 over, one Lilburn play day with no host link).
- The Atlanta guide already carded nine suburb events. The import ran again with no guides (`events_extra.json`, Maryland
  lesson) so the regions carry the six still to come: Roswell's Christkindlmarket, Dunwoody Holiday Lights, Breakfast with
  Santa in Johns Creek, Gwinnett Ballet Theatre's Nutcracker (north metro), Lights of Life and the Southern Museum's train day
  (northwest). The weekend pool keeps each event once.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 120 host pages fetched one every 3 seconds.
  - Dropped (9): four sold out on Eventbrite or the ticket page (Dinner with Santa at Chick-fil-A Halcyon, Story Time with
    Santa at High Street, Brunch with Santa at You42 Studios, Night Before Night Before Christmas at Little Shop of Stories),
    four host pages gone (the North Point Mall maze, Perry's Pajama Bash, the Hahira parade file, the Wild Adventures New
    Year's Eve page), and Lights on the Loop in Alpharetta (the host page is the December 5 lighting night, sales ended).
  - Carried (19): pages a script could not read (403s, a Squarespace redirect) or that print dates differently (theater
    and park calendars). Each keeps its event page's checked date. The Alpharetta Winter Parade is carried: the Rotary page
    now shows only the entry form.
  - No longer free (11): the host page loaded but does not say free (the Cumming, Newnan, Alpharetta and Canton parades,
    Christmas in Canton, the Henry County festival, five Augusta library programs). Cards say "No price listed by the host",
    and the SQL sets `editions.is_free` and `page_detail.is_free` to NULL (Wisconsin lesson). D1 has no other non-free card
    stored as free (Michigan check).
  - Cancel hits on the Cumming, Duluth and Lilburn library calendars were other programs on the same page.
- `ev_ga_all.py` fixes: names with stray periods (Artrageous Family Sunday), the Canton card renamed "Canton Christmas
  Parade" (no " and " for the weekend lead), a "Holiday magic show" tag, two cards that still said free, and opening lines
  for six cards whose event page cut the first sentence (built from the card's own venue, date and time).
- No new event pages this pass. Next free event number unchanged (RTT-0099041).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| North metro | Roswell | Alpharetta Winter Parade (the description names one parade, and Alpharetta's scores first) | City of Cumming Christmas Parade | Dunwoody Holiday Lights (414 impressions, 8 clicks at 7.2), Avalon on Ice and the Duluth Santa train (Atlanta cards) |
| Northwest | Marietta | Lights of Life (its page: 2,096 impressions, 8 clicks at 8.7) | Canton Christmas Parade | Atlanta's Garden Lights, Six Flags Holiday in the Park, Avalon |
| Middle Georgia | Macon | Macon Christmas Light Extravaganza (its page: 102, 1 click at 8.6) | Macon Christmas Market (Marche de Noel) | the Robins AFB model railroad (over) |
| Georgia | Georgia | Wild Adventures Christmas in Valdosta (104, 3 clicks at 9) | Newnan Christmas Parade | A Christmas Carol in Valdosta (117, 10 clicks at 5.6), the Augusta Holiday Market at the Marina (132, 4 at 6.6), Santa's Magic Forest (139, 6 at 6.4), every region and city lead |
| Atlanta, Savannah, Athens (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly Christmas trains, which belong to the Georgia train guide. "winterfest columbus", "wanderlights
columbus" and the Columbus zoo lights are Columbus, Ohio; "duluth christmas train" is mostly Duluth, Minnesota. The state
weekend page pools every Georgia guide and leaves Atlanta's events to Atlanta's own weekend pages (`wkLeave`: the old
address 1,401 impressions, 35 clicks; the guide's 698, 23).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ga/ga-all.sql` |
| Publish (coordinator) | after the SQL: the three region guides and the state guide created published (California lesson: drafts do not hold), with a live Georgia guide post as the template; the Atlanta block saved from `pages/atlanta-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one this was built from (sha256 prefix on Dec 10: `54e49b6a00a8b62f`, 1,110,935 characters; post id `6b11d151db2f514aa01b3356`, 64 cards to 65) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ga/`: `split.json`, `rows.json` (D1 rows), `fetch_pages.py`, `events_import.json`, `events_left.json`,
`events_extra.json`, `recheck_raw.json`, `recheck.json`, `ev_ga_all.py`, `reg_ga_base.py`, `reg_nm.py`, `reg_nw.py`, `reg_mg.py`,
`reg_ga.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`, `ga-all.sql`, `pages/`. Worker: `wk-cities/north-metro-ga.js`,
`northwest-metro-ga.js`, `middle-georgia-ga.js`, `georgia-ga.js`, the `guardMerge("ga", ...)` block in `index.js`, tests
`garedirects`, `wk-city-*-ga` (`lib/gafixture.mjs`).
