# Tennessee: guides, towns and status

Tennessee, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 9 2026): the split below was decided from
data (D1 town pages and the event pages' own dates, Search Console for the last 28 days), not sent for approval. One PR, one
SQL file (`tools/regions/tn/tn-all.sql`).

## The split (Dec 9 2026)

30 live town pages and 130 town events; 56 were already over by their own dates and 12 were already cards on the Nashville
and Knoxville guides, so 62 were imported. After the host recheck 9 were dropped (below), leaving 53 new cards. Nashville,
Memphis and Knoxville were already city guides.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Nashville (city guide) | `/tennessee-events/nashville/best-christmas-activities` | Brentwood, Franklin, Nolensville, Spring Hill, Fairview, Goodlettsville, Hendersonville, Gallatin, Springfield, Murfreesboro, Smyrna, La Vergne, Mt. Juliet, Lebanon | +21 (38 to 59, 1.14 MB) | Williamson, Sumner, Rutherford and Wilson county towns; the guide already carried Franktown, Dickens of a Christmas, Winterfest, Lucky Ladd and the Dancing Lights |
| Memphis (city guide) | `/tennessee-events/memphis/best-christmas-activities` | Germantown, Collierville, Bartlett, Arlington | +13 (31 to 44, 0.85 MB) | Shelby County suburbs |
| Knoxville (city guide) | `/tennessee-events/knoxville/best-christmas-activities` | Farragut, Maryville, Oak Ridge, Sevierville | +0 | their upcoming events were already Knoxville cards (the Oak Ridge parade's second event page is a duplicate) |
| Tennessee (state guide) | `/tennessee-events/best-christmas-activities` | Chattanooga, Clarksville, Columbia, Johnson City, Kingsport, Bristol, Blountville, Cookeville | 19 own + 6 reused | Chattanooga (8 upcoming), Clarksville (8 with Christmas on the Cumberland) and the Tri-Cities are each under the 15-event floor for a region |

**No region guide.** Murfreesboro, Smyrna, La Vergne, Mt. Juliet and Lebanon were planned as "Murfreesboro and Lebanon": 15
upcoming events with the four already on the Nashville guide, but the host recheck dropped Lebanon's Christmas on the Square
(host page gone), leaving 14, under the floor. They went to Nashville, 20 to 40 minutes away, which already carried four of
their events. Worth a region next season if the area has 15 or more.

The state guide's reused cards (the biggest of the city guides, same event pages, rechecked the same day): Christmas on the
Cumberland (Clarksville), the Dancing Lights of Christmas (Lebanon), Starry Nights and the Memphis Zoo Lantern Festival,
Dollywood's Smoky Mountain Christmas (Pigeon Forge) and Christmas in the Cave (Oak Ridge). Rock City's Enchanted Garden of
Lights is across the line in Georgia (Lookout Mountain, GA 30750); its card says so (`st` on the card, `build_region.py`).

## Events and checks

- `tools/regions/ev_import_state.py` built the cards from the event pages (downloaded from the Squarespace site domain at
  one every 12 seconds). `events_extra.json`: Christmas on the Cumberland and the five reused lead events.
- Host recheck (Dec 9, `recheck.json`, raw results in `recheck_raw.json`): 71 host pages fetched one every 3 seconds, then the
  46 a script could not read or that lacked dates opened in the built-in browser. Dropped 9: GingerSnapped (sold out), the
  Franklin flashlight candy cane hunt (all sessions full), Red Bank's parade, Fairview's Stories with Santa, Franklin's
  Reindeer Races and Visit with Santa, Lebanon's Christmas on the Square (host pages gone), the Clarksville Polar Express
  showing (the host link opens a theater in another state), and the duplicate Oak Ridge parade page. Carried 17 (bot checks,
  booking widgets, script-drawn pages). No longer free 10 (the hosts list no price); `tn-all.sql` sets their D1 free flags
  to NULL. Corrected from the hosts: A 19th Century Christmas costs $10; Live Ice Sculpting and Movie Night is free.
- Noted, kept: the North Pole Limited is mostly sold out (its tip says so), one Crafting with Claus design is sold out.
- No new event pages this pass.

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Head term | Leads with | Left to their own pages (guideSkip) |
|---|---|---|---|
| State guide | christmas events tennessee (the state page: 358 impressions, 19 clicks) | Asian Lantern Festival, Chattanooga Zoo (8.6, 2 clicks) | North Pole Limited (7.5, 81 clicks), Dancing Lights (7.4, 23), Starry Nights (8.2, 11), Christmas on the Cumberland (7.2, 6) |
| State weekend page | christmas events this weekend tennessee | Clarksville's Drive Thru Christmas Light Show | Nashville's and Memphis's weekend pages rank (547 and 265 impressions), so their events stay off it (`wkLeave`) |
| Nashville, Memphis, Knoxville | unchanged | unchanged | |

Statewide searches are mostly Christmas trains ("chattanooga christmas train", "polar express chattanooga"), which belong to
the Tennessee train guide. Parade searches (Bartlett, Mt. Juliet, Clarksville, Oak Ridge) are large, but every one of those
parades is over or on December 12 and leads no page.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 9 (gate 10 of 11; the phone check runs on the live pages) |
| SQL | waiting for Matt: `tools/regions/tn/tn-all.sql` (merge first, then the state guide rows, then the free flags) |
| Publish | after the SQL: create the state guide post (published, from the Knoxville guide as template), save the Nashville and Memphis blocks (`pages/*-city-guide-gated.html`) after a backup and a stored-equals-file check |
| Live and phone checks | after publishing |

## Files

`tools/regions/tn/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_extra.json`, `recheck.json`,
`recheck_raw.json`, `ev_tn_all.py`, `reg_tn_base.py`, `reg_tn.py`, `flagship_cards.py`, `gate.json`, `tn-all.sql`, `pages/`.

## Pass 3: Clarksville (Dec 10 2026)

Matt approved a guide of its own for Clarksville at 18:43 (the coordinator's list of towns folded into their state guides).
One PR, one SQL file (`tools/regions/tn/tn-pass3.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Clarksville | `/tennessee-events/clarksville/best-christmas-activities` | clarksville | 7 from December 11 (3 free) | Matt's decision; the Clarksville town page is the second most searched on the state guide (597 impressions, 12 clicks at 8.9 in 28 days). Under the 12-card line, so said here |
| Tennessee (state guide, rebuilt) | `/tennessee-events/best-christmas-activities` | chattanooga, columbia, johnson-city, kingsport, bristol, blountville, cookeville, `/christmas-events/tennessee` | 18 (with Christmas on the Cumberland and the Clarksville drive through reused) | its H1 now starts "Christmas Events in Tennessee" and names Chattanooga and the Tri-Cities; the region finder lists the Clarksville guide; its weekend page pools it and leads with Holidays at Ruby Falls |

- D1 had 15 live Clarksville event pages. Six are over (the parade, Noel Night, the tree lighting, the Gingerbuild, Spiritfest,
  the APSU showcase), the Polar Express listing was dropped on Dec 9, and the Christmas Light Run is left off because its host page
  says registration closed December 8. The Dec 10 evening recheck read the Visit Clarksville listings (403 to a plain fetch) in our
  own browser tab.
- `ev_tn_all.py` now leaves off cards whose last date is before December 11 (the Kingsport ornament program, December 10).
- Key `clarksville-area` (place `US-TN/clarksville-area`, placeholder base `/christmas-events/clarksville-area-tn`).
- Redirects: `clarksville` moves in the Tennessee `guardMerge` block; `RTT_GUARD_FALLBACK` keeps it on the state guide until the
  new guide answers 200 (`tnredirects.test.mjs`).
- Head terms: "christmas events clarksville" to the new guide, which (with its weekend page) leads with the Drive Thru Christmas
  Light Show; Christmas on the Cumberland keeps its own page (`guideSkip`), and the parade searches are for an event over for 2026.
- No new event pages. Gate 10 of 11 (phone check on the live pages).
