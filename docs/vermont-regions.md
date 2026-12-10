# Vermont: guides, towns and status

Vermont, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/vt/vt-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Vermont had no city or region guide. "-vt" has no foreign look-alike pages in D1. `/christmas-events/vermont` has no D1 row; it
goes to the state guide.

## The split (Dec 10 2026)

3 live town pages (Burlington, Montpelier, Rutland) with 5 live event pages; 2 were already over (Burlington's Jolabokaflod,
the Vermont Symphony's Holiday Pops). The site had none of Vermont's best-known Christmas events, so two flagships get new
event pages.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Vermont (state guide) | `/vermont-events/best-christmas-activities` | Burlington, Montpelier, Rutland | 5 (two new) | Only 3 Vermont events on the site are still to come (Montpelier, Berlin, Barre). The guide is small because the site's Vermont data is; Vermont's search demand is its Christmas trains (the train guide, 5,477 impressions, 300 clicks), which stay with the train pages |

Every live town page lands in exactly one guide (`gate.py` merge map). Burlington and Rutland have no upcoming event pages.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `tools/regions/ev_import_state.py`
  built 3 cards; `events_left.json` lists the 2 over.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): all three host pages loaded with every upcoming date; nothing dropped or carried.
- `ev_vt_all.py`: the Nutcracker's body is written again (its event page cut the first sentence) and its rows get the curtain times from its own
  when line.
- **New event pages** (`ev_new.py`, `RTT-0099703` and `RTT-0099704`, this agent's block; next free RTT-0099705): **Woodstock Wassail Weekend**
  (woodstockvt.com: December 11 to 13, 2026, its 42nd year; horse parade Saturday 2 pm, bonfire 3 pm, luminaries 4 pm) and **Winter Celebration on
  the Farm** at Billings Farm and Museum (billingsfarm.org: daily December 19 to January 3, 10 am to 4 pm, closed December 24 and 25; included with
  admission). Both in `RTT_NOINDEX`; pages and meta in `pages/`.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Vermont | Vermont | Billings Farm Winter Celebration (new page) | Woodstock Wassail Weekend (new page) | the train guide, the Polar Express in Burlington (2,231 impressions, 79 clicks at 4.1) and the North Pole Express in Lyndonville (586, 117) |

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/vt/vt-all.sql` |
| Publish (coordinator) | `/vermont-events` has no blog collection yet (`?format=json` answers 404): create it, then the state guide (published) and the two new event pages |
| Live check, phone check | after publishing |

## Files

`tools/regions/vt/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `recheck_raw.json`, `recheck.json`, `ev_new.py`, `events/`,
`ev_vt_all.py`, `reg_vt.py`, `mk_wk.py`, `gate.json`, `pages/vermont-guide.html`, the two new event pages, `vt-all.sql`.
