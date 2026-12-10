# North Carolina: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md): the split below was decided from data (D1 town pages and their
upcoming events, Search Console queries for the last 28 days), not sent for approval. One PR, one SQL file
(`tools/regions/nc/nc-all.sql`).

## The split (Dec 9 2026)

57 live town pages and 444 live event pages (D1, `ended_at IS NULL`). Read off the event pages' own dates, 129 of them were
already over by December 10 and 3 more were left out (`tools/regions/nc/events_left.json`); 131 had no card on any guide
and became cards (`tools/regions/ev_import_state.py` with `tools/regions/evparse.py`). The rest were already cards on the
five city guides.

| Guide | Address | Town pages it takes in | New cards | Why |
|---|---|---|---|---|
| Cary and Wake County (region) | `/north-carolina-events/wake-county/best-christmas-activities` | Cary, Apex, Fuquay-Varina, Holly Springs, Morrisville, Garner, Wake Forest, Knightdale, Clayton, Smithfield | 30 | parade searches for Cary, Apex, Holly Springs, Knightdale and Smithfield; too many for the Raleigh guide (895 KB) |
| Concord and Lake Norman (region) | `/north-carolina-events/concord-lake-norman/best-christmas-activities` | Concord, Kannapolis, Harrisburg, Salisbury, Huntersville, Cornelius, Davidson, Mooresville | 22 | Concord (10 upcoming) and Lake Norman (14) were each under 15 events; together they are the I-85 and I-77 towns north of Charlotte, searched for Speedway Christmas, the Kannapolis parade, Birkdale and the Polar Express in Spencer |
| Charlotte (city guide, existing) | `/north-carolina-events/charlotte/best-christmas-activities` | Matthews, Mint Hill, Indian Trail, Waxhaw, Monroe, Gastonia, Belmont, Cramerton, Mount Holly, Lincolnton | +14 (63) | Union County and Gaston County suburbs within about 30 minutes |
| Durham (city guide, existing) | `/north-carolina-events/durham/best-christmas-activities` | Chapel Hill, Carrboro, Hillsborough, Pittsboro, Siler City | +9 (39) | Orange and Chatham County towns |
| Greensboro (city guide, existing) | `/north-carolina-events/greensboro/best-christmas-activities` | Burlington, Graham, Mebane, Summerfield, Eden, High Point, Archdale, Thomasville, Asheboro | +20 (59) | High Point and its towns had 5 upcoming events, too few for a region; Alamance County is 25 minutes east |
| Winston-Salem (city guide, existing) | `/north-carolina-events/winston-salem/best-christmas-activities` | Clemmons, Kernersville | +2 (44) | Tanglewood and Korner's Folly were already on the guide |
| Raleigh (city guide, existing) | `/north-carolina-events/raleigh/best-christmas-activities` | none | 0 | 895 KB already; it carries Cary's lantern festival and Clayton's hayride, which the Wake County guide repeats |
| North Carolina (state guide) | `/north-carolina-events/best-christmas-activities` | Asheville, Wilmington, Leland, Rocky Mount, Fayetteville, Hope Mills, Hickory, Lenoir, Granite Falls, Newton, Havelock, Jacksonville, Mount Airy | 41 | Asheville and Wilmington (10 and 10 upcoming) are each under 15; the mountains, the coast and the east, plus a few headliners from the other guides |

`/christmas-events/north-carolina` goes to the state guide (guardMerge). It has no D1 page row, so the SQL line for it
changes nothing. Region keys (`wake-county`, `concord-lake-norman`) are not town slugs, so no live town page shares a
place with a guide (pg_one_live_city), and the SQL marks the town pages gone before it adds the guide rows.

City guide sizes after the new cards (stored block): Charlotte 1.08 MB, Greensboro 1.02 MB, Winston-Salem 0.88 MB,
Durham 0.80 MB. The new guides: Wake County 0.66 MB, Concord and Lake Norman 0.58 MB, the state guide 0.76 MB.

## Every live event on a guide

- 131 imported cards, each host page rechecked on Dec 9 (`tools/regions/nc/recheck.json`): a plain fetch first, then the
  browser for pages the fetch could not read. 9 dropped (Enchanted Airlie and four Latitudes and Cornelius events sold out
  or cancelled, two pages gone, a Christmas Eve service, a listing site posing as the host), 29 carried with their event
  page's check date (Nov 16 to 28), 13 changed to "No price listed by the host".
- Two Rocky Mount area pages (Tarboro Christmas Parade, Unwrap the Jazz) had no about text for the importer; their cards
  are written in `ev_nc_all.py` from the event pages' own facts (carried).
- Lead events a city guide already carries get their own card on the new guide (`mk_reuse.py`): Cary's lantern festival,
  Skate the Square and Lights on the Neuse on Wake County; the Polar Express, Speedway Christmas, Santa at Birkdale and
  Wintersville on Concord and Lake Norman; Tanglewood, Christmas Town U.S.A., the FestiBull and Kersey Valley on the state
  guide. The state pool counts each event once.
- The Santa Express in New Hill had 12 of 15 departures sold out on Dec 9; its card stays with a note in the FAQ.

## Head terms (Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Cary and Wake County | Cary | Cary Jaycees Christmas Parade (Dec 12) | Happy Holly Days Parade |
| Concord and Lake Norman | Concord | Speedway Christmas | Kannapolis Christmas Parade |
| North Carolina | North Carolina | Biltmore Candlelight | Winter Lights in Asheville |
| Raleigh, Charlotte, Durham, Greensboro, Winston-Salem (existing) | the city | (unchanged) | (unchanged) |

What people search: the Polar Express in Spencer (event page 7,022 impressions, 75 clicks, position 7.5; the Charlotte
guide leads with it), Tanglewood (5,562, position 8.9; the Winston-Salem guide's lead), "cary christmas parade 2026"
(1,235), "apex christmas parade" (785, past), "magic of lights concord" (1,684, mostly Concord, California), the Concord,
Kannapolis, Knightdale and Holly Springs parades, Birkdale, the Denton FarmPark train and Kersey Valley. Names our pages
already win stay out of the new guides' descriptions (`guideSkip`): the Polar Express, Tanglewood, the FestiBull, Pullen
Park, Kersey Valley, the Kannapolis lights (on the state guide), the lantern festival and Skate the Square (on Wake County,
the Raleigh guide carries them). Wake County is in `GUIDE_PARADE`: four parades on December 12.

## Status

| Step | Status |
|---|---|
| Split, import, recheck | done Dec 9 |
| Guides, city guide cards, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages) |
| PR, SQL, publish, live check | done Dec 9: #976 merged, `nc-all.sql` run; the three guides created published (cloned from the Durham guide, no tags); Charlotte, Durham, Greensboro and Winston-Salem saved with their new cards after an IndexedDB backup (`rtt-sqsp-sync`, store `backups`), each checked unchanged since the build |
| Live fix | Dec 9: the state guide's description said "in this city" because its H1 had no "Christmas Events in North Carolina"; the post title and `reg_nc.py` H1 now read "Christmas Events in North Carolina for Kids, Families and Couples (2026)" (live: "All 248 Christmas events and activities across North Carolina") |
| Phone check | done Dec 9 (`tools/regions/nc/phone.json`): every weekend page and the Wake County guide CLS 0.01 to 0.08, nothing wider than 390px. The Concord and state guides measured 0.9 to 1.3: the shared "Top picks" box (`nav#rtt-big`) shrinks from 1,434 to 472px when its late stylesheet loads. The published Massachusetts North Shore guide measured 1.58 the same way, so it is site-wide, not NC copy. The only small text is the third-party verification badge (11px) and the state guide's `rtt-wkx__k` label, both site-wide. |

## Files

`tools/regions/nc/`: `split.json` (the map, also in `guardMerge`), `events_import.json`, `events_left.json`,
`events_reuse.json` (`mk_reuse.py`), `recheck.json`, `ev_nc_all.py` (every card), `reg_nc_base.py`, `reg_wc.py`,
`reg_cln.py`, `reg_nc.py`, `mk_wk.py`, `phone.json`, `flagship_cards.py` (city guide cards), `gate.json`, `nc-all.sql`, `pages/`
(the three guides and the four city guides' stored blocks with the new cards).
