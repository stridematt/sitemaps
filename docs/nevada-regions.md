# Nevada: guides, towns and status

Nevada, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/nv/nv-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

Las Vegas and Reno were already city guides and keep their cards and weekend pages. "-nv" has no foreign look-alike pages in
D1 (every `/christmas-events/%-nv` town page carries a `US-NV/` place). `/christmas-events/nevada` has no D1 row (19
impressions); it goes to the state guide.

## The split (Dec 10 2026)

7 live town pages with 41 live event pages, plus 5 live event pages with no `city_path` (Henderson, Boulder City and Reno).
10 were over by their own dates or second pages for one event.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Nevada (state guide) | `/nevada-events/best-christmas-activities` | Boulder City, Carson City, Henderson, Mesquite, North Las Vegas, Pahrump, Sparks | 22 | Henderson (560 impressions, 24 clicks) and Boulder City (151; its weekend page 490) are the one cluster near the floor, and the recheck left them 12 (every Boulder City holiday train sold out; the Galleria breakfast with Santa sold out). North Las Vegas 5, Mesquite and Moapa Valley 3, Pahrump 3, Carson City 2 and Sparks 0 upcoming. A Henderson and Boulder City region guide, or moving Henderson and North Las Vegas onto the Las Vegas city guide as suburbs, is the option for a later pass |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 23 cards; the Las Vegas and Reno guides already card five town-page events, imported again with an empty guides folder
  (`events_extra.json`) so the Henderson and Carson City town pages land on a guide that lists them: the Ethel M cactus garden
  lights, Cowboy Christmas at the Firelight Barn, the Carson City Santa Train, The Muppet Christmas Carol at the Brewery Arts
  Center, and the Boulder City Santa Train (dropped on the recheck).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 28 host pages, one every 3 seconds.
  - Dropped: the Boulder City Santa Train (two pages) and North Pole Express (the museum page says all holiday trains are sold
    out), Breakfast with Santa at Galleria at Sunset (SOLD OUT), and the Reno letters to Santa (the host link is a shop's home
    page that no longer mentions it). The Las Vegas guide still carries the Boulder City train cards: a fix for that guide.
  - Dates: Cowboy Christmas loses December 18 (sold out).
  - No longer free: Henderson's Winter Preschool Party (the library page no longer says free); the card drops its "free"
    sentence and the SQL sets `editions.is_free` and `page_detail.is_free` to NULL.
  - Carried: 9 (the North Las Vegas city page answers 403, Facebook, the Moapa Valley ticket page, the Pahrump dinner).
- `ev_nv_all.py` fixes: the Duffy Hudson card's "feats of magic" sentence and a past program; the Ethel M lights have two
  event pages, and the town page's own (33rd annual, 251 impressions) is the card.
- No new event pages. Event numbers RTT-0099500 upward are reserved for this agent's states (none used for Nevada).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Nevada | Nevada | Ethel M cactus garden lights, Henderson (its page: 251 impressions at 9.9; "ethel m christmas lights" and variants about 140) | Christmas at the Farm, Moapa Valley | Santa photos at Galleria at Sunset (582 impressions, 84 clicks at 4.2), Santa's Electric Night Parade (266, 19 at 5.1, past), the Boulder City trains (sold out), the Las Vegas and Reno guides' leads |
| Las Vegas, Reno (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly trains (the Nevada train guide's 3,590 impressions; "santa train boulder city" 574). The Sparks
and Boulder City parades and Mesquite's Christmas in the Park (172) are past for 2026.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/nv/nv-all.sql` |
| Publish (coordinator) | after the SQL: the state guide created published, with a live state guide post as the template |
| Live check, phone check | after publishing |

## Pass 2: Henderson, North Las Vegas and Boulder City onto the Las Vegas guide (Dec 10 2026)

Matt, Dec 10 18:06: "all in las vegas". One PR, one SQL file (`tools/regions/nv/nv-pass2.sql`); the Las Vegas block save is the
coordinator's (gated).

- **Las Vegas city guide** (`/nevada-events/las-vegas/best-christmas-activities`): 11 suburb cards added in the guide's own layout
  (`tools/regions/nv/flagship_cards.py` with `tools/flagship/batch/add_cards.py`; cards in `tools/regions/nv/lv_cards.json`), and the
  sold-out Santa Train at the Nevada State Railroad Museum card dropped (with its plan row, its share entry and its ItemList entry; the
  history paragraph now says the museum's 2026 holiday trains are sold out). The Galleria at Sunset breakfast is not on the guide (pass 1
  dropped it everywhere). Block file: `tools/regions/nv/pages/las-vegas-city-guide-gated.html` (39 cards to 49, 0.96 MB), built from
  the stored post fetched Dec 10 at about 18:15 PT (post id 6b11224fce81cb3c0b242d8d, body sha256 prefix 2030185faf781e62, 852,496 characters).
  - Added:
  - `#ev-boulder-city-duffy-hudson-presents-christmas-magic-at-boulder-city-library` (`#event-boulder-city-duffy-hudson-presents-christmas-magic-at-boulder-city-library`)
  - `#ev-henderson-noon-year-s-eve-celebration-in-henderson` (`#event-henderson-noon-year-s-eve-celebration-in-henderson`)
  - `#ev-henderson-santa-at-the-village-at-lake-las-vegas-in-henderson` (`#event-henderson-santa-at-the-village-at-lake-las-vegas-in-henderson`)
  - `#ev-henderson-santa-photos-and-visits-at-galleria-at-sunset-in-henderson` (`#event-henderson-santa-photos-and-visits-at-galleria-at-sunset-in-henderson`)
  - `#ev-henderson-the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve` (`#event-henderson-the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve`)
  - `#ev-henderson-winter-preschool-party-in-henderson` (`#event-henderson-winter-preschool-party-in-henderson`)
  - `#ev-north-las-vegas-annual-pool-plunge-at-silver-mesa-pool-in-north-las-vegas` (`#event-north-las-vegas-annual-pool-plunge-at-silver-mesa-pool-in-north-las-vegas`)
  - `#ev-north-las-vegas-gingerbread-house-creations-at-north-las-vegas-libraries` (`#event-north-las-vegas-gingerbread-house-creations-at-north-las-vegas-libraries`)
  - `#ev-north-las-vegas-holiday-crafts-and-lego-club-at-north-las-vegas-libraries` (`#event-north-las-vegas-holiday-crafts-and-lego-club-at-north-las-vegas-libraries`)
  - `#ev-north-las-vegas-holiday-storytimes-at-north-las-vegas-libraries` (`#event-north-las-vegas-holiday-storytimes-at-north-las-vegas-libraries`)
  - `#ev-north-las-vegas-polar-express-storytime-at-alexander-library-in-north-las-vegas` (`#event-north-las-vegas-polar-express-storytime-at-alexander-library-in-north-las-vegas`)
  - Removed: `#ev-boulder-city-santa-train` (`#event-boulder-city-santa-train`).
  - Already on the guide, not added again: the Ethel M cactus garden lights, Cowboy Christmas at the Firelight Barn, Henderson Winterfest,
    the North Las Vegas gingerbread boutique, the Boulder City parades.
  - Left off: Jingle Jam (December 11, over by the save).
- **Las Vegas weekend page:** `areas` sends Henderson and North Las Vegas cards to their areas by town (`wk-city-las-vegas-nv` test).
- **Redirects:** henderson, north-las-vegas and boulder-city move to the Las Vegas guide in the Nevada `guardMerge` block, with
  `RTT_GUARD_FALLBACK` to the state guide (`nvredirects.test.mjs`). The Las Vegas guide is already live, so they 301 as soon as the Worker
  deploys: save the Las Vegas block right after the deploy.
- **State guide (rebuilt):** Mesquite, Moapa Valley, Pahrump and Carson City (8 cards) plus three reused Henderson cards (Ethel M, Cowboy
  Christmas, the elf hunt): 11 cards, 3 free. Its H1 now names Mesquite, Moapa Valley, Pahrump and Carson City; landmark and weekend lead
  unchanged (Ethel M, Christmas at the Farm). Gate 10 of 11.
