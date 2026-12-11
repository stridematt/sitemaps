# Kentucky: guides, towns and status

Kentucky, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for
the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ky/ky-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

**Not this state:** "-ky" is also the Cayman Islands (event pages such as `camana-bay-holiday-market-ky`, `santa-photos-at-camana-bay-ky`,
place `KY/...`, `city_path` NULL). Kentucky's town pages were listed by `place_id LIKE 'US-KY/%'` and by path; `rfLiveCities`
(region-footer.js, `KY_CAY`) leaves Cayman hubs out of Kentucky's Christmas Live chips, and `kyredirects.test.mjs` checks the
Cayman pages stay put. Louisville was already a city guide. Time: the guides run on Eastern Time; cards in Bowling Green,
Owensboro, Hopkinsville, Henderson and Paducah carry Central Time (`tz`/`off` per card).

## The split (Dec 10 2026)

19 live town pages (plus Hebron and Union) with 89 live event pages outside the Louisville guide; 44 were already over by D1's end
date and were not downloaded (`over_by_d1.json`), 3 more were over by their own dates.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Louisville (city guide) | `/kentucky-events/louisville/best-christmas-activities` | Jeffersontown, St. Matthews, Crestwood, La Grange, Simpsonville, Shepherdsville | +9 (47 to 56, 1.0 MB) | suburbs within about 30 minutes; the guide was 0.91 MB, so it had room. Its own 39 events were all carded already |
| Lexington and the Bluegrass | `/kentucky-events/lexington/best-christmas-activities` (key `lexington-area`) | Lexington, Frankfort (with Georgetown, Versailles, Lawrenceburg), Danville | 13 | the most searched Kentucky town page (Lexington 1,685 impressions, 50 clicks; Frankfort 466, 28 clicks) and Southern Lights. **13 cards, under the 15 floor**: the town page's demand justifies the guide (runbook: a big metro town page with search demand) |
| Cincinnati (Ohio city guide) | `/ohio-events/cincinnati/best-christmas-activities` | Hebron, Union | 0 | Northern Kentucky suburbs with no live events; the Cincinnati guide already carries Covington, Erlanger, Independence and Newport |
| Kentucky (state guide) | `/kentucky-events/best-christmas-activities` | Bowling Green, Owensboro, Elizabethtown, Radcliff, Bardstown, Hopkinsville, Henderson, Paducah | 19 own + 2 reused | Bowling Green had 7 upcoming after the recheck and Elizabethtown 3, under the floor; the rest are single towns |

`/christmas-events/kentucky` (504 impressions; no D1 row) goes to the state guide. The state guide's weekend page and its title,
H1 and description count every Kentucky guide through `pool` (`poolTop: 50`); Louisville's own weekend pages rank (the guide's 628
impressions, 35 clicks; the old address's 1,011), so the state weekend page leaves Louisville's events to it (`wkLeave`). The
Louisville weekend file gained two suburb areas (Oldham, Shelby and Spencer Counties; Shepherdsville and Bullitt County) before
its "Beyond Louisville" fallback.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`fetch_pages.py`,
  49 pages). `tools/regions/ev_import_state.py` built 40 cards (`events_import.json`); `events_left.json` lists the rest.
- `events_extra.json` (`ev_extra.py`): Southern Lights at the Kentucky Horse Park, written from kyhorsepark.com (its event page
  has no host link the importer reads), and the Louisville guide's Lights Under Louisville and Christmas at Kentucky Kingdom
  cards, imported again with no guides folder so the state guide carries them.
- Host recheck (Dec 10, `host_fetch.py` into `host_checks.json`, then a browser pass in our own Chrome tab; `recheck.json`):
  - Dropped (3): Gingerbread House Craft Night at Chick-fil-A Frankfort (sold out on Eventbrite); Christmas at the State Movie
    Celebration (Elizabethtown Tourism lists only December 5); the Kentucky Railway Museum's Santa Claus Express and North Pole
    Express (every December 12 to 20 departure sold out on its FareHarbor calendar, `tools/trains/trains.json`, reread Dec 9).
    **The Louisville guide still carries a Santa Claus Express card**: a small follow-up (not changed here).
  - Verified in the browser: Visit BGKY (the Bowling Green Nutcracker, Santa Sundays, the SoKY Ice Rink, Trees of Christmas),
    Elizabethtown (Christmas in the Park, Holly Jolly, Christmas on Main), the Lexington Ballet Nutcracker (nine shows; card
    dates corrected), the Outlet Shoppes rink, An Old Kentucky Christmas Carol, Christmas on Main in Taylorsville, Southern
    Lights, Lights Under Louisville, Kentucky Kingdom.
  - Carried (6, their event page's check of Nov 17 to 26): the Lexington library calendar app (3 programs), the Grinch at Flea
    Land (no dates on the page), the Alhambra movie list (images), the Sauerbeck drive-in (booking widget).
  - No longer free (3): Santa Shop on the Square and the HES parade (hosts do not say free), Pioneer Christmas ($0 to $12.51).
    `ky-all.sql` sets `editions.is_free` and `page_detail.is_free` to NULL. Every other non-free card was compared with D1: none
    stored as free.
- Card bodies cut at an abbreviation (Mrs. Claus, J.C. Kirby) or too short were rewritten from the card's facts (`_BODY`).
- No new event pages this pass. Next free event number: RTT-0099310 (the block the coordinator gave Kentucky; Illinois used 0099301).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Lexington | Lexington | Southern Lights at the Kentucky Horse Park ("southern lights lexington ky" 553 at 11.4; its page 9.3, 16 clicks) | Lexington Ballet's Nutcracker | Lights Under Louisville, Kentucky Kingdom, Christmas in the Park, past parades |
| Kentucky | Kentucky | An Old Kentucky Christmas Carol (its page 8.3, 4 clicks) | SoKY Ice Rink in Bowling Green | Christmas in the Park in Elizabethtown (2,715 impressions, 16 clicks at 7.6), Lights Under Louisville, Southern Lights, Kentucky Kingdom, the Lexington Nutcracker, past parades |
| Louisville (existing) | unchanged | unchanged | unchanged | |

Statewide searches are Christmas trains ("polar express kentucky" 119, the Kentucky train guide 9,145 impressions), which belong to
the train guide and the ride pages. Most Kentucky train rides are sold out this year (New Haven, Versailles, Bardstown); the guides
point at the Polar Express at Stearns and Brunch with Santa in New Haven.

## Open

- Squarespace: the `/kentucky-events/` blog collection already exists (the Louisville guide is in it), so the two new guides go
  there.
- The Louisville guide's sold-out Santa Claus Express card (drop it in a small follow-up).
- Recheck the carried cards before December 17 (the Nov 17 checks reach the gate's 30 days then).
- A Bowling Green guide next season if it reaches 15 upcoming events.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | #1057 |
| SQL | waiting for Matt: `tools/regions/ky/ky-all.sql` |
| Publish (coordinator) | after the SQL: the Lexington region guide and the state guide created published (drafts do not hold), with a live guide post as the template; the Louisville block saved from `pages/louisville-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one this was built from (sha256 prefix on Dec 10: `3e31a7a0a134084d`, 906,030 characters, post `6b11240cda50f34576fe68f3`) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ky/`: `split.json`, `rows.json` (D1 rows), `over_by_d1.json`, `fetch_pages.py`, `events_import.json`,
`events_left.json`, `events_extra.json`, `ev_extra.py`, `host_fetch.py`, `host_checks.json`, `recheck.json`, `ev_ky_all.py`,
`reg_ky_base.py`, `reg_lex.py`, `reg_ky.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`, `ky-all.sql`, `pages/`.
Worker: `wk-cities/lexington-area-ky.js`, `kentucky-ky.js`, suburb areas in `louisville-ky.js`, the `guardMerge("ky", ...)` block
in `index.js`, `KY_CAY` in `region-footer.js`, tests `kyredirects`, `wk-city-*-ky` (`lib/kyfixture.mjs`).

## Pass 3: Bowling Green (Dec 10 2026)

Matt approved a guide of its own for Bowling Green at 18:43 (the coordinator's list of towns folded into their state guides).
One PR, one SQL file (`tools/regions/ky/ky-pass3.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Bowling Green | `/kentucky-events/bowling-green/best-christmas-activities` | bowling-green | 7 from December 11 (4 free) | Matt's decision; the Bowling Green town page is the most searched one left on the state guide (425 impressions, 13 clicks at 8.1 in 28 days). Under the 12-card line, so said here |
| Kentucky (state guide, rebuilt) | `/kentucky-events/best-christmas-activities` | owensboro, elizabethtown, radcliff, bardstown, hopkinsville, henderson, paducah, `/christmas-events/kentucky` | 16 (with the SoKY Ice Rink and Trees of Christmas reused from Bowling Green) | its H1 now names Elizabethtown, Bardstown and Paducah; the region finder lists the Bowling Green guide; its weekend page pools it and now leads with the Holly Jolly Christmas Experience |

- D1 had 21 live Bowling Green event pages; 14 are over for 2026 (the Jaycees parade, Light Up BGKY, the Railpark's Polar Express
  storytimes, the library Santa visits). The Dec 10 evening recheck read the five Visit Bowling Green listings (403 to a plain
  fetch) in our own browser tab; every date and price still matches.
- Key `bowling-green-area` (place `US-KY/bowling-green-area`, placeholder base `/christmas-events/bowling-green-area-ky`).
- Redirects: `bowling-green` moves in the Kentucky `guardMerge` block; `RTT_GUARD_FALLBACK` keeps it on the state guide until the
  new guide answers 200 (`kyredirects.test.mjs`).
- Head terms: "christmas events bowling green" to the new guide, which (with its weekend page) leads with the SoKY Ice Rink. The
  Polar Express storytime and parade searches are for events over for 2026. The state guide skips the rink and the trees in its
  weekend description (`guideSkip`).
- Thin: after December 20 only the rink and Trees of Christmas remain. No new event pages. Gate 10 of 11 (phone check on the live pages).
