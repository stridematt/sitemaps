# South Dakota: guide, towns and status

South Dakota, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today). One PR, one SQL file (`tools/regions/sd/sd-all.sql`). Nothing is published until Matt has merged and run
the SQL; the coordinator publishes. **The `/south-dakota-events` blog collection does not exist yet: the coordinator creates it
before publishing the guide.**

No city guide in the state. "-sd" has no foreign look-alike pages in D1. `/christmas-events/south-dakota` has no live D1 row (70
impressions in 28 days); it goes to the state guide. Eastern South Dakota is on Central Time (`America/Chicago`, `-06:00`); the
Black Hills cards (Rapid City, Box Elder, Hill City, Deadwood) carry Mountain Time (`tz`/`off` on the card).

## The split (Dec 10 2026)

6 live town pages (Aberdeen and Pierre have no live events) with 34 live event pages. 11 were already over by their own dates
(`events_left.json`), 1 was dropped on the host recheck, 1 (Pettigrew, December 10 only) ends before publishing, and Winter
Wonderland at the Falls was restored by hand (`ev_extra.py`): 21 cards on one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| South Dakota (state guide) | `/south-dakota-events/best-christmas-activities` | Sioux Falls, Rapid City, Brookings, Mitchell, Aberdeen, Pierre | 21 | no cluster clearly supports its own guide: Sioux Falls has 13 cards (with Dell Rapids), the Black Hills 7; the two town pages have similar demand (Rapid City 571 impressions, Sioux Falls 456) |

A plain weekend page (no other South Dakota guide to pool).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 21 cards; `ev_extra.py` adds Winter Wonderland at the Falls (its event page has no about text and no host link; the text and
  host are from the City of Sioux Falls page).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 22 hosts by script one every 3 seconds, then our own Chrome tab
  over the 10 the script could not read (Visit Rapid City answers 403, the Empire Mall pages redirect).
  - Dropped: Breakfast with Santa at the Children's Museum in Brookings (the host marks the session sold out).
  - Carried: Prince of Peace (the Experience Sioux Falls list shows four of six dates).
  - Free: the Parade of Trees in Box Elder becomes free (its host listing says Free for Viewing); `sd-all.sql` sets its flag to 1.
    Every other card matches D1.
- `ev_sd_all.py` rewrites thin or cut bodies from the cards' own facts (the 1880 Train, WaTiki, the Grinch marketplace, the two
  Pavilion musicals, the symphony, Cookies with Santa, Mannheim Steamroller, Prince of Peace, the Empire Mall Santa, the Old
  Courthouse story time), and moves the Dell Rapids Museum trains to Dell Rapids.

## Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| South Dakota | South Dakota | Winter Wonderland at the Falls (its page 573, 4 clicks at 9.0) | Storybook Island Nights of Lights | the Empire Mall Santa Photo Experience (677, 130 clicks at 4.5), the 1880 Train Holiday Express (554, 9 at 7.1), Christmas Trains at the Dell Rapids Museum (110, 10 at 6.9), Homes That Shine (36, 8 at 5.1) |

Statewide searches are mostly Christmas trains (the South Dakota train guide: 2,316 impressions, 51 clicks). The Sioux Falls
(5,093) and Rapid City (1,132) parades were the most searched event pages; both are over.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/sd/sd-all.sql` |
| Publish (coordinator) | create the `/south-dakota-events` blog collection, then the state guide (published, with a live state guide post as the template) |
| Live check, phone check | after publishing |

## Files

`tools/regions/sd/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `ev_extra.py`, `events_extra.json`,
`recheck_raw.json`, `recheck.json`, `ev_sd_all.py`, `reg_sd_base.py`, `reg_sd.py`, `mk_wk.py`, `gate.json`, `sd-all.sql`, `pages/`.
Worker: `wk-cities/south-dakota-sd.js`, the `guardMerge("sd", ...)` block in `index.js`, tests `sdredirects`,
`wk-city-south-dakota-sd` (`lib/sdfixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../sd python3 -B build_region.py reg_sd /tmp/x.html ../sd/pages/south-dakota-guide.html`.
