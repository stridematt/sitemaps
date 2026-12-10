# Rhode Island: guides, towns and status

Rhode Island, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/ri/ri-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Rhode Island had no city or region guide. "-ri" has no foreign look-alike pages in D1. The Providence town page's place is
`US-RI/cranston` (a stored quirk the merge does not touch). Eight Connecticut event pages (Mystic, Stonington, Groton) are filed
under `/christmas-events/westerly-ri`; the Connecticut PR (#1061) points them at its own state guide, and this SQL skips any
`-ct` slug when it moves Westerly's events, so either file can run first. `/christmas-events/rhode-island` has no D1 row; it
goes to the state guide.

## The split (Dec 10 2026)

6 live town pages with 22 live Rhode Island event pages. 11 were already over by their own dates (Cirque du Soleil's run in
Providence, the Apponaug Winter Festival, Photos with Santa at Garden City, most of the library programs).

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Rhode Island (state guide) | `/rhode-island-events/best-christmas-activities` | Bristol, Newport, Providence, South Kingstown, Warwick, Westerly | 12 (two new) | Only 10 Rhode Island events on the site are still to come, so there is no cluster near the 15-event floor; Providence's town page (803 impressions, 43 clicks) has the demand, and Providence, Pawtucket and Cranston hold 6 of the cards |

The guide is small (12 cards) because the state is: Rhode Island's search demand is mostly Christmas trains (the train guide,
15,769 impressions), which belong to the train pages. Every live town page lands in exactly one guide (`gate.py` merge map).
South Kingstown and Newport have no upcoming event page of their own (Newport now has the new Mansions page).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `tools/regions/ev_import_state.py`
  built 11 cards (`events_import.json`); `events_left.json` lists the 11 over.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 11 host pages fetched one every 3 seconds, each flag read by hand.
  Dropped: Sing-Along with Santa at Blithewold (both nights sold out). Carried: the Warwick Symphony's Diamond Jubilee (Visit Rhode Island
  answers 403; the orchestra's own site did not answer). Dates: the Chorus of Westerly's page lists one Christmas Pops, Sunday, December 20
  at 5:30 pm. The Lewis Family show now links the family's own site, with its nightly hours.
- No longer free: three library programs (Lincoln, East Providence, Cranston) whose pages no longer print a price; `editions.is_free`
  and `page_detail.is_free` go to NULL in the SQL, and their bodies no longer say free.
- **New event pages** (2, `ev_new.py`, `RTT-0099700` and `RTT-0099701`, this agent's block above the D1 maximum RTT-0099401; next free
  RTT-0099702): **Holidays at the Newport Mansions** (newportmansions.org: The Breakers and Marble House daily and Chateau-sur-Mer on weekends,
  November 21 to January 3, closed December 25) and **Christmas at Blithewold** in Bristol (blithewold.org: Tuesday to Sunday, 11 am to 7 pm,
  Sparkle lights from 4 pm, closed December 24 and 25). Both in `RTT_NOINDEX`; built pages and meta in `pages/`.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Rhode Island | Rhode Island | Newport Mansions at Christmas (new page) | Holiday Lights Spectacular at Roger Williams Park Zoo (627 impressions, 10 clicks at 8.6) | the train guide and the Woonsocket Polar Express (5,133, 205 clicks); the Apponaug Winter Festival, Photos with Santa at Garden City and the Rhode Island Christmas Festival (all past) |

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ri/ri-all.sql` |
| Publish (coordinator) | `/rhode-island-events` has no blog collection yet (`?format=json` answers 404): create it, then the state guide (published) and the two new event pages (`pages/<slug>.html` with `.meta.json`) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ri/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `recheck_raw.json`, `recheck.json`,
`ev_new.py`, `events/` (new event JSON), `ev_ri_all.py`, `reg_ri.py`, `mk_wk.py`, `gate.json`, `pages/rhode-island-guide.html`, the two new
event pages, `ri-all.sql`.
