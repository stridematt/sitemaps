# Mississippi: guides, towns and status

Mississippi, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ms/ms-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Mississippi had no city or region guide. "-ms" has no foreign look-alike pages in D1 (every `/christmas-events/%-ms` town page
carries a `US-MS/` place), so `rfLiveCities` needed no change. `/christmas-events/mississippi` has no D1 row but 286 impressions and
22 clicks in 28 days; it goes to the state guide. Mississippi is on Central Time: `tz` `America/Chicago`, `-06:00`.
**The `/mississippi-events` blog collection does not exist yet** (the Squarespace site domain answers 404 for `/mississippi-events?format=json`):
the coordinator creates it before publishing the guide.

## The split (Dec 10 2026)

14 live town pages (Columbus, Gulfport, Hernando, Horn Lake, Jackson, Laurel, Madison, Meridian, Natchez, Olive Branch, Oxford,
Ridgeland, Southaven, Tupelo) with 63 live event pages that are not marked ended. 34 still had a date on or after December 10; of
those, two were over by their own dates (Critter Christmas in Hernando, the Horn Lake tree lighting), one was sold out on the host
(Teddy Bear Christmas Tea in Ridgeland), and 31 became cards.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Mississippi (state guide) | `/mississippi-events/best-christmas-activities` | all 14 | 31 | No cluster reaches the 15-event floor: the Meridian area has 10 (with Chunky), Oxford 5, Jackson and Madison 6, DeSoto County 4 plus Tunica. The Jackson town page has the most search demand (1,018 impressions, 38 clicks) but only 6 upcoming events, too few for a guide of its own. |

DeSoto County (Olive Branch, Southaven, Hernando, Horn Lake) is Memphis's Mississippi side; its events stay on the Mississippi guide
(the Memphis guide is a Tennessee city guide), and the Mississippi guide links Memphis in its nearby list and weekend footer.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (34 pages).
  `tools/regions/ev_import_state.py` built 31 cards (`events_import.json`); `ev_extra.py` restores Reed's Tupelo Christmas Parade
  (December 11), whose page had a host link and date but no about text the importer could read.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 32 host pages fetched one every 3 seconds, then our own Chrome tab
  over every page the script could not fully read. Dropped: the Teddy Bear Christmas Tea (sold out). Host links changed: Mistletoe and
  Main Street (visitgulfport.com is now a domain for sale; the Gulfport Main Street Association's page lists December 18 to 19),
  Madison's Festival of Trees (page moved to madisonthecity.com/trees), A Christmas Dream (Ballet Magnificat's Christmas page lists all
  three shows). Carried: Southern Lights in Southaven (the city calendar entry prints one night and no range).
- `ev_ms_all.py` fixes: Elf at Meridian Little Theatre gets its show times (7 pm Thursday to Saturday, 2 pm Sunday), Lazy Acres its
  5 to 10 pm trail hours, Harbor Lights and A Christmas Dream their prices; eight bodies that opened mid-thought get an opening sentence
  from the same page (Maryland lesson).
- Free flags: three cards D1 stores as free are not free on the host (the Tupelo parade page never says free, Madison's Festival of
  Trees page gives no price, Noon Year's Eve charges non-members $10). `editions.is_free` and `page_detail.is_free` go to NULL in the SQL.
- No new event pages: no flagship event is missing from the site.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Mississippi | Mississippi | Gulfport Harbor Lights (its page: 1,117 impressions, 11 clicks at 8.2) | Olive Branch Light Garden (1,012, 19 clicks at 9.0) | Southern Lights in Southaven (880, 18 clicks at 5.4), Journey to the North Pole (428, 15 at 5.9), the Tupelo parade (1,044 at 5.1), the TrainTastic rides |

Statewide searches are mostly Christmas trains ("polar express train ride mississippi" 401 impressions, 48 clicks), which belong to the
Mississippi train guide. Parade searches are large (Tupelo, Olive Branch, Madison, Southaven, Hernando, Jackson) but every parade except
Tupelo's (December 11, its own page ranks) is past, so the guide is not in `GUIDE_PARADE`. Served live title from the harness:
"Mississippi Christmas Events 2026: 31 Activities, 4 Free".

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ms/ms-all.sql` (merge first, then the state guide rows and listings, then the free flags) |
| Publish (coordinator) | after the SQL: create the `/mississippi-events` blog collection, then the state guide, created published (`pages/mississippi-guide.html`, title "Christmas Events in Mississippi for Kids, Families and Couples (2026): Gulfport, Oxford, Meridian and Jackson") |
| Live check, phone check | after publishing |

## Files

`tools/regions/ms/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json`, `ev_extra.py`,
`recheck_raw.json`, `recheck.json`, `ev_ms_all.py`, `reg_ms.py`, `mk_wk.py`, `gate.json`, `ms-all.sql`, `pages/`. Worker:
`wk-cities/mississippi-ms.js`, the `guardMerge("ms", ...)` block in `index.js`, tests `msredirects`, `wk-city-mississippi-ms`.

Build: `cd tools/regions/va && PYTHONPATH=../ms python3 -B build_region.py reg_ms /tmp/x.html ../ms/pages/mississippi-guide.html`.
