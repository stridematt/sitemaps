# North Dakota: guide, towns and status

North Dakota, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today). One PR, one SQL file (`tools/regions/nd/nd-all.sql`). Nothing is published until Matt has merged and run
the SQL; the coordinator publishes. **The `/north-dakota-events` blog collection does not exist yet: the coordinator creates it
before publishing the guide.**

No city guide in the state. "-nd" has no foreign look-alike pages in D1. `/christmas-events/north-dakota` has no live D1 row (40
impressions in 28 days); it goes to the state guide. Every card is on Central Time (`America/Chicago`, `-06:00`).

## The split (Dec 10 2026)

5 live town pages (Grand Forks and Minot have no live events) with 19 live event pages. 6 were already over by their own dates
(`events_left.json`) and 2 more end on December 10 (a Bismarck library movie night and Mrs. Claus story time), leaving 11 cards on
one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| North Dakota (state guide) | `/north-dakota-events/best-christmas-activities` | Fargo, West Fargo, Bismarck, Grand Forks, Minot | 11 | the whole state has 11 upcoming events: no cluster near a guide of its own |

A plain weekend page (no other North Dakota guide to pool).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 13 cards (`events_import.json`).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 13 hosts by script one every 3 seconds, then our own Chrome tab
  over Window Wonderland (403 to scripts) and Skate with Santa (the date did not match).
  - Date: Skate with Santa in West Fargo is Monday, December 21 on the city calendar (stored as December 15); the card and the
    SQL follow the city.
  - No longer free (the host page does not say free): the three Fargo Public Library programs ("No fee listed by the library") and
    Window Wonderland. `nd-all.sql` sets their `editions.is_free` and `page_detail.is_free` to NULL; their text keeps no sentence
    that calls them free.
- `ev_nd_all.py` rewrites cut bodies (the Dakota Zoo story time, the reindeer story time, the Santa Fly-In), trims the zoo and West
  Acres cards to their upcoming dates, and renames "2026 Window Wonderland" to "Window Wonderland in Downtown Fargo".

## Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| North Dakota | North Dakota | Mandan Holiday Lights on Main (its page 754, 15 clicks at 8.2) | Santa at the Dakota Zoo | Holiday Lights at the Fairgrounds in West Fargo (628, 9 clicks at 8.0) |

Statewide searches are mostly Christmas trains (the North Dakota train guide: 4,072 impressions, 89 clicks). Town pages: Fargo 632,
Bismarck 380, Grand Forks 319.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/nd/nd-all.sql` |
| Publish (coordinator) | create the `/north-dakota-events` blog collection, then the state guide (published, with a live state guide post as the template) |
| Live check, phone check | after publishing |

## Files

`tools/regions/nd/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `recheck_raw.json`, `recheck.json`,
`ev_nd_all.py`, `reg_nd_base.py`, `reg_nd.py`, `mk_wk.py`, `gate.json`, `nd-all.sql`, `pages/`. Worker: `wk-cities/north-dakota-nd.js`,
the `guardMerge("nd", ...)` block in `index.js`, tests `ndredirects`, `wk-city-north-dakota-nd` (`lib/ndfixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../nd python3 -B build_region.py reg_nd /tmp/x.html ../nd/pages/north-dakota-guide.html`.
