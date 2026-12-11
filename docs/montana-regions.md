# Montana: guide, towns and status

Montana, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today). One PR, one SQL file (`tools/regions/mt/mt-all.sql`). Nothing is published until Matt has merged and run the
SQL; the coordinator publishes. **The `/montana-events` blog collection does not exist yet: the coordinator creates it before
publishing the guide.**

No city guide in the state. **"-mt" is also Malta**: ten live Maltese event pages end in "-mt" (Valletta, Qala, Ghajnsielem), with
no town page. The merge names Montana's towns only, so they stay put; `rfLiveCities` leaves Malta's hubs out of "-mt" (`MT_MLT` in
`region-footer.js`), and `mtredirects.test.mjs` checks both. `/christmas-events/montana` has no live D1 row (103 impressions in 28
days); it goes to the state guide. Montana is on Mountain Time (`America/Denver`, `-07:00`).

## The split (Dec 10 2026)

7 live town pages (Helena, Butte and Kalispell have no live events) with 46 live Montana event pages. 12 were over by their own
dates (`events_left.json`), one Great Falls concert ends December 10, one was dropped on the recheck, one is a duplicate of a Bozeman
card, and the Yellowstone Ballet Nutcracker (December 19 and 20) is left out: its event page has no host link and no organizer page
for it turned up. 30 cards on one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Montana (state guide) | `/montana-events/best-christmas-activities` | Billings, Bozeman, Missoula, Great Falls, Helena, Butte, Kalispell | 30 | no town near the 15-event floor (Billings 7, Great Falls 7, Missoula 7 with Huson, Bozeman 5, Belgrade 3) |

A plain weekend page (no other Montana guide to pool).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 32 cards (`events_import.json`).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 32 hosts by script one every 3 seconds, then our own Chrome tab
  over A Christmas Carol (Alberta Bair Theater) and Holiday Nights at ZooMontana (Visit Billings).
  - Dropped: the Winter Market at Oscar's Park (its host page is gone).
  - Dates: the Bozeman Symphony's Sunday matinee is sold out; its row is off.
  - Carried: Holiday Nights, Christmasville, A Charlie Brown Christmas, Missoula on Main, the Teddy Bear Tea Party.
  - No longer free: the Billings Public Library's two winter concerts ("No fee listed by the library"); `mt-all.sql` sets their
    flags to NULL.
- `ev_mt_all.py` rewrites cut or thin bodies (A Christmas Carol, Christmasville, Belgrade's three events, Christmas on Ice, the
  Yule Festival, the carriage rides, the Enchanted Christmas Village, the bazaar (without its contact's name), the lantern tours,
  Holiday Pops, Missoula on Main) and drops stray periods from names.

## Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Montana | Montana | Fort Missoula Lantern Tours | Bozeman Symphony Holiday Spectacular | Holiday Nights at ZooMontana (236, 4 clicks at 7.6), Christmasville (107, 13 at 6.5), the Garden City Ballet Nutcracker (152, 4 at 7.9), the Belgrade Holiday Market (100, 4 at 4.9), the Missoula carriage rides (28, 6 at 4.8), the Enchanted Christmas Village (39, 5 at 5.3) |

Statewide searches are mostly Christmas trains (the Montana train guide: 3,283 impressions, 73 clicks). Town pages: Missoula 814,
Billings 780, Great Falls 718, Helena 621, Bozeman 226. The most searched event pages (the Great Falls Christmas Stroll, the Billings
parade, the Belgrade truck convoy) are over.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/mt/mt-all.sql` |
| Publish (coordinator) | create the `/montana-events` blog collection, then the state guide (published, with a live state guide post as the template) |
| Live check, phone check | after publishing |

## Files

`tools/regions/mt/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `recheck_raw.json`, `recheck.json`,
`ev_mt_all.py`, `reg_mt_base.py`, `reg_mt.py`, `mk_wk.py`, `gate.json`, `mt-all.sql`, `pages/`. Worker: `wk-cities/montana-mt.js`,
`MT_MLT` in `region-footer.js`, the `guardMerge("mt", ...)` block in `index.js`, tests `mtredirects`, `wk-city-montana-mt`
(`lib/mtfixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../mt python3 -B build_region.py reg_mt /tmp/x.html ../mt/pages/montana-guide.html`.
