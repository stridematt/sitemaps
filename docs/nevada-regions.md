# Nevada: guides, towns and status

Nevada, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/nv/nv-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

Las Vegas and Reno were already city guides and keep their cards and weekend pages. "-nv" has no foreign look-alike pages in
D1 (every `/christmas-events/%-nv` town page carries a `US-NV/` place). `/christmas-events/nevada` has no D1 row (19
impressions); it goes to the state guide.

## The split (Dec 10 2026)

7 live town pages with 41 live event pages, plus 5 live event pages with no `city_path` (Henderson, Boulder City and Reno).
10 were over by their own dates or second pages for one event.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Nevada (state guide) | `/nevada-events/best-christmas-activities` | Boulder City, Carson City, Henderson, Mesquite, North Las Vegas, Pahrump, Sparks | 22 | Henderson (560 impressions, 24 clicks) and Boulder City (151; its weekend page 490) are the one cluster near the floor, and the recheck left them 12 (every Boulder City holiday train sold out; the Galleria breakfast with Santa sold out). North Las Vegas 5, Mesquite and Moapa Valley 3, Pahrump 3, Carson City 2 and Sparks 0 upcoming. A Henderson and Boulder City region guide, or moving Henderson and North Las Vegas onto the Las Vegas city guide as suburbs, is the option for a later pass |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 23 cards; the Las Vegas and Reno guides already card five town-page events, imported again with an empty guides folder
  (`events_extra.json`) so the Henderson and Carson City town pages land on a guide that lists them: the Ethel M cactus garden
  lights, Cowboy Christmas at the Firelight Barn, the Carson City Santa Train, The Muppet Christmas Carol at the Brewery Arts
  Center, and the Boulder City Santa Train (dropped on the recheck).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 28 host pages, one every 3 seconds.
  - Dropped: the Boulder City Santa Train (two pages) and North Pole Express (the museum page says all holiday trains are sold
    out), Breakfast with Santa at Galleria at Sunset (SOLD OUT), and the Reno letters to Santa (the host link is a shop's home
    page that no longer mentions it). The Las Vegas guide still carries the Boulder City train cards: a fix for that guide.
  - Dates: Cowboy Christmas loses December 18 (sold out).
  - No longer free: Henderson's Winter Preschool Party (the library page no longer says free); the card drops its "free"
    sentence and the SQL sets `editions.is_free` and `page_detail.is_free` to NULL.
  - Carried: 9 (the North Las Vegas city page answers 403, Facebook, the Moapa Valley ticket page, the Pahrump dinner).
- `ev_nv_all.py` fixes: the Duffy Hudson card's "feats of magic" sentence and a past program; the Ethel M lights have two
  event pages, and the town page's own (33rd annual, 251 impressions) is the card.
- No new event pages. Event numbers RTT-0099500 upward are reserved for this agent's states (none used for Nevada).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Nevada | Nevada | Ethel M cactus garden lights, Henderson (its page: 251 impressions at 9.9; "ethel m christmas lights" and variants about 140) | Christmas at the Farm, Moapa Valley | Santa photos at Galleria at Sunset (582 impressions, 84 clicks at 4.2), Santa's Electric Night Parade (266, 19 at 5.1, past), the Boulder City trains (sold out), the Las Vegas and Reno guides' leads |
| Las Vegas, Reno (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly trains (the Nevada train guide's 3,590 impressions; "santa train boulder city" 574). The Sparks
and Boulder City parades and Mesquite's Christmas in the Park (172) are past for 2026.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/nv/nv-all.sql` |
| Publish (coordinator) | after the SQL: the state guide created published, with a live state guide post as the template |
| Live check, phone check | after publishing |
