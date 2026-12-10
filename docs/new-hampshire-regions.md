# New Hampshire: guides, towns and status

New Hampshire, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/nh/nh-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

New Hampshire had no city or region guide. "-nh" has no foreign look-alike pages in D1 (every `/christmas-events/%-nh` town
page carries a `US-NH/` place, except Lee, which has none). `/christmas-events/new-hampshire` has no D1 row but 532 impressions
and 32 clicks in 28 days; it goes to the state guide. The Portsmouth Illuminated Holiday Parade event page is filed under the
Boston guide and is over; it is left alone.

## The split (Dec 10 2026)

11 live town pages with 30 live event pages. 12 were already over by their own dates (the early December tree lightings, the
Nashua concerts and the Merrimack parade); one (Astronaut Santa Day) had no about text the importer could read and is restored
in `ev_extra.py`.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| New Hampshire (state guide) | `/new-hampshire-events/best-christmas-activities` | Bedford, Concord, Conway, Hooksett, Hudson, Jackson, Lee, Manchester, Nashua, Portsmouth, Rochester | 18 | No cluster reaches the 15-event floor: Manchester, Hooksett, Concord and Loudon 9, Derry and Nashua 4, the White Mountains 3, Portsmouth 2. Manchester's town page (747 impressions, 29 clicks) has search demand but only 9 events, too few for a guide of its own |

Every live town page lands in exactly one guide (`gate.py` merge map). Bedford, Hudson, Lee, Rochester and Conway have no
upcoming event of their own; their pages redirect to the state guide.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`/tmp/east1-pages`).
  `tools/regions/ev_import_state.py` built 17 cards (`events_import.json`); `events_left.json` lists the rest (12 over, 1 restored).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 17 host pages fetched one every 3 seconds, each flag read by hand.
  Nothing dropped or sold out (LaBelle's "sold out" hit is its FAQ about sold-out nights). Carried: the Inn to Inn Cookie Tour (Visit
  White Mountains answers 403). Dates corrected: the Manchester library's Polar Express party is Saturday, December 12 only; Cranmore's
  Cocoa and Cookies with Santa is Saturday, December 19 only.
- No longer free: the Manchester library's Polar Express party and Kids Holiday Tea Party (the library's pages say registration is required
  and list no price); `editions.is_free` and `page_detail.is_free` go to NULL in the SQL.
- `ev_nh_all.py` fixes: several event pages cut their first sentence, so those bodies are written again from the hosts' pages (Cranmore,
  the Inn to Inn tour, the Jackson sleighs, Gift of Lights, LaBelle Lights, Dave &amp; Buster's, the Nashua and Portsmouth libraries);
  LaBelle Lights gets a row per open night (closed Mondays, December 24 and 25) and the Jingle Bell Chocolate Tour a row per weekend day.
- No new event pages. Event numbers RTT-0099700 upward are reserved for this agent's states (none used for New Hampshire).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| New Hampshire | New Hampshire | Gift of Lights at New Hampshire Motor Speedway, Loudon (its page: 447 impressions, 5 clicks at 9.2) | Astronaut Santa Day, Concord | LaBelle Lights (1,460 impressions, 10 clicks at 7.7), the Jingle Bell Chocolate Tour (416, 16 at 7.0), the Portsmouth parade and the Nashua Winter Stroll (both past) |

Statewide queries are mostly trains (the New Hampshire train guide, 3,105 impressions; "north conway polar express 2026" 287) and
parades already past ("concord christmas parade 2026" 605, "bedford parade of lights 2026" 399). No guide is in `GUIDE_PARADE`.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/nh/nh-all.sql` |
| Publish (coordinator) | after the SQL: the state guide created published (California lesson: drafts do not hold), with a live state guide post as the template |
| Live check, phone check | after publishing |

## Files

`tools/regions/nh/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `ev_extra.py`, `events_extra.json`,
`recheck_raw.json`, `recheck.json`, `ev_nh_all.py`, `reg_nh.py`, `mk_wk.py`, `gate.json`, `pages/new-hampshire-guide.html`, `nh-all.sql`.
