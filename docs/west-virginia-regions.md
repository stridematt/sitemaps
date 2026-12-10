# West Virginia: guides, towns and status

West Virginia, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/wv/wv-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

West Virginia had no city or region guide. "-wv" has no foreign look-alike pages in D1. The state's name contains
"Virginia": `GUIDE_STATE_RE` gets `west-virginia` (so `/west-virginia-events/` paths match it and not Virginia's), and
`wvredirects.test.mjs` checks Virginia's old state page and Charleston, South Carolina keep their own targets.
`/christmas-events/west-virginia` has no D1 row but 596 impressions and 32 clicks in 28 days; it goes to the state guide.

## The split (Dec 10 2026)

5 live town pages with 18 live event pages. 4 were already over; 2 more (the Charleston Christmas Parade and the Ohio University
Eastern Nutcracker, both on the evening of December 10) are left off because they are over by the time the guide is published.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| West Virginia (state guide) | `/west-virginia-events/best-christmas-activities` | Charleston, Huntington, Martinsburg, Princeton, Wheeling | 12 (one new) | Charleston and the Kanawha Valley hold 9 cards, under the 15-event floor; Charleston's town page (428 impressions) and the state page (596) have the demand. Huntington and Martinsburg have no upcoming event |

Every live town page lands in exactly one guide (`gate.py` merge map).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `tools/regions/ev_import_state.py`
  built 13 cards (`events_import.json`); `events_left.json` lists the rest. The St. Albans Festival of Lights was left out as a copy of the
  Santa House (same host page and first date); it is its own event, imported again alone into `events_extra.json`.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 13 host pages fetched one every 3 seconds, each flag read by hand.
  Dropped: the Family Gingerbread Workshop (sold out). Carried: two Clay Center programs whose host links are one session's page.
- Free: the Clay Center's "free with museum admission" programs (Early Explorers, Santa Saturday, Winter WonderLabs) are included with
  admission, not free, and the Belle library's Rudolph matinee lists no price now; their `editions.is_free` and `page_detail.is_free` go to NULL.
- **New event page** (`ev_new.py`, `RTT-0099702`, this agent's block; next free RTT-0099703): **Oglebay Festival of Lights** in Wheeling
  (oglebay.com: nightly to January 3, 2027, dusk to midnight, holidays included; no price printed). In `RTT_NOINDEX`; page and meta in `pages/`.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| West Virginia | West Virginia | Oglebay Festival of Lights (new page) | St. Albans Festival of Lights | the train guide (5,256 impressions), the North Pole Express in Romney (1,356) and Christmas at Cass (721); the Charleston parade (December 10) |

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/wv/wv-all.sql` |
| Publish (coordinator) | `/west-virginia-events` has no blog collection yet (`?format=json` answers 404): create it, then the state guide (published) and the new event page |
| Live check, phone check | after publishing |

## Files

`tools/regions/wv/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `events_extra.json`, `recheck_raw.json`, `recheck.json`,
`ev_new.py`, `events/`, `ev_wv_all.py`, `reg_wv.py`, `mk_wk.py`, `gate.json`, `pages/west-virginia-guide.html`, the new event page, `wv-all.sql`.
