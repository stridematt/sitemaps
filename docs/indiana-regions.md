# Indiana: guides, towns and status

Indiana, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for
the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/in/in-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

**Not this state:** "-in" is also India (Christmas Live hubs and town pages such as `mumbai-in`, `new-delhi-in`, `chennai-in`,
place `IN/...`). Indiana's town pages were listed by `place_id LIKE 'US-IN/%'` (every one has a place); `rfLiveCities`
(region-footer.js, `IN_IND`) leaves Indian cities out of Indiana's Christmas Live chips, and `inredirects.test.mjs` checks the
Indian pages stay put. Indianapolis and South Bend were already city guides. Time: the guides run on Eastern Time; cards in
Northwest Indiana (Lake, Porter, La Porte) and Evansville carry Central Time (`tz`/`off` per card, a small addition to
`build_region.py` that leaves every other state's build byte-identical).

## The split (Dec 10 2026)

41 live town pages with 256 live event pages; 119 were already over by their own dates. Portage has no live events.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Indianapolis (city guide) | `/indiana-events/indianapolis/best-christmas-activities` | Beech Grove, Lawrence, Greenwood, Avon, Plainfield, Brownsburg, Danville, Greenfield, Franklin, Martinsville, Shelbyville, Lebanon | +32 (45 to 77, 1.26 MB) | the inner, west, south and east suburbs within about 30 minutes; the guide was 0.91 MB, so it had room |
| South Bend (city guide) | `/indiana-events/south-bend/best-christmas-activities` | Mishawaka, Notre Dame, Elkhart, Goshen | +2 (29 to 31, 0.73 MB) | most of those towns' events were already over or already South Bend cards |
| Carmel, Fishers and Hamilton County | `/indiana-events/hamilton-county/best-christmas-activities` | Carmel, Fishers, Westfield, Noblesville, Zionsville | 19 (5 reused from the Indianapolis guide) | Fishers (161 impressions), Westfield (99), Zionsville (63), Carmel (46) and their weekend pages; "westfield tree lighting" |
| Fort Wayne and Northeast Indiana | `/indiana-events/fort-wayne/best-christmas-activities` (key `fort-wayne-area`) | Fort Wayne, New Haven | 18 | the most searched Indiana town page (1,078 impressions, 31 clicks); Fantasy of Lights, Festival of Gingerbread, the zoo lights |
| Clarksville and Southern Indiana | `/indiana-events/southern-indiana/best-christmas-activities` | Clarksville, New Albany, Jeffersonville, Charlestown, Corydon | 15 (3 reused from the Louisville guide) | Clarksville (255 with its weekend page), Corydon (239), Jeffersonville (124); the Louisville guide is in Kentucky, so the Indiana side has its own guide |
| Indiana (state guide) | `/indiana-events/best-christmas-activities` | Evansville, Lafayette, Kokomo, Muncie, Anderson, Bloomington, Nashville, Terre Haute, Greensburg, Gary, Crown Point, Valparaiso, Portage | 38 own + 6 reused | Evansville (734 impressions) had 11 upcoming after the recheck; Northwest Indiana (Gary, Crown Point, Valparaiso, Hammond, Michigan City) had 11 after the recheck (13 before it), under the 15 floor; the rest are single towns |

`/christmas-events/indiana` (190 impressions) goes to the state guide. The state guide's weekend page and its title, H1 and
description count every Indiana guide through `pool` (`poolTop: 50`); Indianapolis's own weekend page ranks (1,159 impressions,
52 clicks) and so does South Bend's (204, 11), so the state weekend page leaves their events to them (`wkLeave`).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 7 seconds (`fetch_pages.py`,
  256 pages, about 30 minutes). `tools/regions/ev_import_state.py` built 128 cards (`events_import.json`); `events_left.json`
  lists the rest (119 over).
- `events_extra.json`: the Indianapolis guide's Hamilton County cards (Christkindlmarkt, Forest of Lights, Reindeer Express, the
  Ice Ribbon, the VIP celebration) and the Louisville guide's Southern Indiana cards, imported again without those guides so the
  regions carry them (Washington and Maryland lessons), plus two events `ev_extra.py` writes from the hosts' pages: Wild Lights at
  the Fort Wayne Zoo (its event page had no about text) and Christmas at the Seiberling in Kokomo (a range with no day list, so
  the importer called it over).
- Host recheck (Dec 10, `host_fetch.py` into `host_checks.json`, then a browser pass in our own tab; `recheck.json`):
  - Dropped (6): A Christmas Story The Musical and Christmas in Candyland at Derby Dinner Playhouse (all performances sold out),
    the Chick-fil-A cows breakfast in Avon and the Polar Express story time in Beech Grove (sold out), the Fort Wayne Great Santa
    Run (both races full), the Crown Point Tour of Lights trolley (the city says sold out). A second Crown Point courthouse Santa
    page is the same event (`_DUP`).
  - Verified in the browser: the Festival of Gingerbread, Santa Saturdays (noon to 4, now on the card), the Forest of Lights,
    Lights Over Seminary, White Christmas at the Clark County museum, Santa Land in Evansville.
  - Carried (48, their event page's check of Nov 17 to 28; the Nov 17 ones reach the gate's 30 days on December 17): pages the
    fetch could not read (Visit Fort Wayne and several city sites answer 403, booking widgets). Notes: the Holiday Promenade is at
    Ruoff Mortgage Stadium (Visit Fort Wayne lists $10; the event page says $14; kept as carried); the Merry Country Christmas
    hayride site still shows 2025 dates.
  - No longer free (4): the Crown Point courthouse Santa photos, the Monroeville Santa storytime, Stories with Santa at EVPL East
    and the Clarksville toddler storytime. `in-all.sql` sets `editions.is_free` and `page_detail.is_free` to NULL. Every other
    non-free card was compared with D1: none stored as free.
- Cards whose last date is December 10 are left off (the guides go live December 11 at the earliest).
- No new event pages this pass. Next free event number unchanged (`RTT-0099041`).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Hamilton County | Fishers | Carmel's Christkindlmarkt | Forest of Lights in Noblesville | the Reindeer Express (its ride page, 981 impressions, 14 clicks at 8.8), the Indianapolis guide's leads |
| Fort Wayne | Fort Wayne | Fort Wayne Zoo Wild Lights (its page 849, 2 clicks at 8.5) | Festival of Gingerbread (9.1) | Blue Jacket's Fantasy of Lights (3,455 impressions, 14 clicks at 7.9), the Holiday Promenade (235, 5 at 8.0) |
| Southern Indiana | Clarksville | Charlestown's Christmas City (8.3) | White Christmas in Jeffersonville | Light Up Clarksville, New Albany and Corydon (past), the Derby Dinner shows (sold out) |
| Indiana | Indiana | Nights of Lights at Mounds State Park (11.4) | Skate with Santa in Bloomington | Ritzy's Fantasy of Lights (7.6), the Michigan City Festival of Lights (7.2), Kokomo's City of Lights (7.1), the Christmas Story house in Hammond (6.5), the Lafayette Living Nativity (6.2), every region lead |
| Indianapolis, South Bend (existing) | unchanged | unchanged | unchanged | |

Statewide searches are Christmas trains ("polar express train ride indiana" 541; the Indiana train guide 10,279 impressions),
which belong to the train guide and the French Lick ride page. Most of the parade searches (Evansville, Kokomo, Lafayette,
Anderson, Chesterton, Hobart, Clarksville) are for parades already over.

## Open (pass 2 or follow-ups)

- A Northwest Indiana region guide (Crown Point, Valparaiso, Hammond, Gary, Michigan City) once it has 15 upcoming events next
  season; the towns' redirects would then move with `RTT_GUARD_FALLBACK`, as Ohio pass 2 did.
- An Evansville guide, same reason (11 upcoming this year).
- Recheck the carried cards in a browser before December 17.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | #1041 |
| SQL | waiting for Matt: `tools/regions/in/in-all.sql` |
| Publish (coordinator) | after the SQL: the three region guides and the state guide created published (drafts do not hold), with a live guide post as the template; the Indianapolis and South Bend blocks saved from `pages/indianapolis-city-guide-gated.html` and `pages/south-bend-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one these were built from (sha256 prefix on Dec 10: Indianapolis `9a4a61f6c049e22e`, 908,513 characters, post `6b111ed09f86fa7f3c5e28ff`; South Bend `0a30a255ed3bed6f`, 702,894, post `6b1461fd8e42bd409ace56a6`) |
| Live check, phone check | after publishing |

## Files

`tools/regions/in/`: `split.json`, `rows.json` (D1 rows), `fetch_pages.py`, `events_import.json`, `events_left.json`,
`events_extra.json`, `ev_extra.py`, `host_fetch.py`, `host_checks.json`, `recheck.json`, `ev_in_all.py`, `reg_in_base.py`,
`reg_hc.py`, `reg_fw.py`, `reg_si.py`, `reg_in.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`, `in-all.sql`, `pages/`.
Worker: `wk-cities/hamilton-county-in.js`, `fort-wayne-area-in.js`, `southern-indiana-in.js`, `indiana-in.js`, suburb areas in
`indianapolis-in.js`, the `guardMerge("in", ...)` block in `index.js`, `IN_IND` in `region-footer.js`, tests `inredirects`,
`wk-city-*-in` (`lib/infixture.mjs`).

## Pass 3: Evansville (Dec 10 2026)

Matt approved a guide of its own for Evansville at 18:43 (the coordinator's list of towns folded into their state guides). One
PR, one SQL file (`tools/regions/in/in-pass3.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Evansville | `/indiana-events/evansville/best-christmas-activities` | evansville | 8 from December 11 (2 free) | Matt's decision; the Evansville town page is the most searched one left on the state guide (720 impressions, 26 clicks at 7.2 in 28 days). Under the 12-card line, so said here |
| Indiana (state guide, rebuilt) | `/indiana-events/best-christmas-activities` | lafayette, kokomo, muncie, anderson, bloomington, nashville, terre-haute, greensburg, gary, crown-point, valparaiso, portage, `/christmas-events/indiana` | 37 (with Ritzy's Fantasy of Lights and Santa Land reused from Evansville) | its H1 now names Lafayette, Kokomo and Bloomington; the region finder lists the Evansville guide; its weekend page pools it |

- D1 had 21 live Evansville event pages on the state guide; 12 are over for 2026 (the parade, Peppermint Pops, the Santa Run,
  Winterfest, most library Santa hours) and the Dec 10 evening host recheck found the Oaklyn library's Polar Express watch party
  marked Cancelled on the library's page (left off, `EV_DROP` in `ev_in_all.py`). Explore Evansville answers a plain fetch with 403,
  so its three listings (the Ballet Indiana Nutcracker, Grinch Night, Elf at the museum) were read in our own browser tab.
- Key `evansville-area` (place `US-IN/evansville-area`, placeholder base `/christmas-events/evansville-area-in`).
- Redirects: `evansville` moves in the Indiana `guardMerge` block; `RTT_GUARD_FALLBACK` keeps it on the state guide until the new
  guide answers 200 (`inredirects.test.mjs`).
- Head terms: "christmas events evansville" to the new guide, which leads with Ritzy's Fantasy of Lights ("fantasy of lights
  evansville" 41 sits weakly on the event page); its weekend page leads with Santa Land. The parade and Santa Run searches are for
  events over for 2026. The state guide's weekend page skips Santa Land in its description (`guideSkip`).
- Thin: by December 19 the guide has 4 events still to come. No new event pages. Gate 10 of 11 (phone check on the live pages).
