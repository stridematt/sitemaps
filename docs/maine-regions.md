# Maine: guides, towns and status

Maine, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/me/me-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Maine had no city or region guide. **"-me" is also Montenegro**: D1 has no Montenegrin town or event pages ending in "-me"
today, every Maine town page carries a `US-ME/` place, and the merge names exact Maine paths (`meredirects.test.mjs` checks
look-alikes stay put). Montenegro's Christmas Live hubs are kept off Maine pages by `ME_MNE` in `region-footer.js`, added in the
Delaware PR (#1082). `/christmas-events/maine` has no D1 row; it goes to the state guide.

## The split (Dec 10 2026)

4 live town pages with 22 live event pages. 10 were already over (the Boothbay Lights opening weekend, the Kennebunkport Prelude
boat arrival, the Portland Nutcracker, the Copper Beech tree lighting); Storybook Christmas in Kennebunkport is on December 10 and
over by publishing.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Maine (state guide) | `/maine-events/best-christmas-activities` | Bangor, Boothbay, Kittery, Portland | 11 | The Boothbay region holds 6 cards and Portland with Kennebunkport 3, all under the 15-event floor; Portland's town page (597 impressions, 36 clicks) and Bangor's (446, 22) have the demand. Bangor has no upcoming event page |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `tools/regions/ev_import_state.py`
  built 11 cards (`events_import.json`); the Boothbay Railway Village's North Pole Express had no about text the importer could read and is
  restored in `ev_extra.py` from the museum's page.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 11 host pages fetched one every 3 seconds, each flag read by hand.
  Carried: three Boothbay Harbor events (the chamber's site did not answer the script). The Polar Express gets a row per running day
  (December 11 to 13, 17 to 23, 26 to 28) with its first departure, from the Maine Narrow Gauge Railroad's series page; the event page
  carried only its first weeks. Gardens Aglow's "sold out" and "cancelled" hits are its FAQ.
- Free: the Kittery library's movie night lists no price now, and the Boothbay Harbor potluck says no tickets are needed but not that it
  is free; their flags go to NULL in the SQL.
- `ev_me_all.py` rewrites the bodies the event pages cut at the first sentence. No new event pages; RTT-0099703 is the next free number
  in this agent's block.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Maine | Maine | Gardens Aglow, Boothbay | Gingerbread Spectacular, Boothbay Harbor | the Polar Express in Portland (event page 5,525 impressions at 8.1; ride page 3,966) and the train guide (5,139); the Damariscotta Villages of Light parade and the Kennebunkport lobster boat (past) |

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/me/me-all.sql` |
| Publish (coordinator) | `/maine-events` has no blog collection yet (`?format=json` answers 404): create it, then the state guide, published |
| Live check, phone check | after publishing |

## Files

`tools/regions/me/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `ev_extra.py`, `events_extra.json`, `recheck_raw.json`,
`recheck.json`, `ev_me_all.py`, `reg_me.py`, `mk_wk.py`, `gate.json`, `pages/maine-guide.html`, `me-all.sql`.
