# Colorado: guides, towns and status

Colorado, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 9 2026, night run): the split below was
decided from data (D1 town pages and the event pages' own dates, Search Console for the last 28 and 7 days), not sent
for approval. One PR, one SQL file (`tools/regions/co/co-all.sql`).

**Not this state:** "-co" is also Colombia (event pages such as `/christmas-events/navidad-es-cultura-bogota-co`). The merge
lists Colorado towns by name only, the redirect test checks Colombian pages stay put, and `rfLiveCities`
(region-footer.js) leaves Colombian cities out of Colorado's Christmas Live chips. `/christmas-events/colorado` has no D1
row but has Search Console impressions (97 in 28 days); it goes to the state guide.

## The split (Dec 9 2026)

45 live town pages and 298 town events; 120 were already over by their own dates, so about 175 are upcoming. Denver (57
cards, 1.04 MB) and Aurora (30 cards, 0.71 MB) were already city guides with all of their events as cards. Colorado
Springs and Woodland Park's town pages have no place_id in D1; Security-Widefield's page carries `US-CO/colorado-springs`.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Denver (city guide) | `/colorado-events/denver/best-christmas-activities` | Lakewood, Wheat Ridge, Englewood, Commerce City | +13 (57 to 70, 1.18 MB) | the closest west and south suburbs; stays under 1.5 MB |
| Aurora (city guide) | `/colorado-events/aurora/best-christmas-activities` | Centennial, Brighton | +6 (30 to 36, 0.77 MB) | Centennial borders Aurora; Brighton's parade and Barr Lake |
| Boulder and Longmont | `/colorado-events/boulder-county/best-christmas-activities` | Boulder, Longmont, Louisville, Lafayette, Erie, Niwot, Broomfield, Firestone, Frederick | 26 | Longmont (621 impressions), Lafayette (521), Broomfield, Boulder; the Longmont and Boulder parades |
| Fort Collins and Northern Colorado | `/colorado-events/northern-colorado/best-christmas-activities` | Fort Collins, Loveland, Greeley, Windsor, Estes Park, Johnstown, Milliken, Wellington | 43 | Fort Collins (1,042), Greeley (634), Loveland (592), Estes Park's parade searches |
| Littleton and the South Metro | `/colorado-events/south-metro/best-christmas-activities` | Littleton, Lone Tree, Castle Rock, Castle Pines, Highlands Ranch, Parker | 23 | Littleton (583, plus the candlelight walk and parade searches), Castle Pines (229) |
| Golden and the West Metro | `/colorado-events/west-metro/best-christmas-activities` | Golden, Arvada, Westminster, Evergreen, Georgetown, Thornton, Northglenn | 15 | Evergreen (385), Westminster (351), Golden (342), Golden's parade and candlelight walk searches |
| Colorado Springs and Pikes Peak | `/colorado-events/pikes-peak/best-christmas-activities` | Colorado Springs, Manitou Springs, Monument, Fountain, Security-Widefield, Woodland Park | 26 | Colorado Springs (2,028, the state's most searched town page) |
| Colorado (state guide) | `/colorado-events/best-christmas-activities` | Pueblo, Canon City, Grand Junction | 10 own + 13 reused | Pueblo and Canon City together are under the 15-event floor; Grand Junction (742) has 1 upcoming |

Region keys are not town slugs (California lesson), and the SQL runs the merge before the guide rows. The West Metro is at
the 15-card floor; Lakewood and Wheat Ridge went to Denver instead because the Denver guide already sorts them into its
"West and North Denver" area.

## Events and checks

- `tools/regions/ev_import_state.py` (with `evparse.py`) built 165 cards from the downloaded event pages (`/tmp/co-pages`,
  post bodies from `?format=json` on the Squarespace site domain at one request every 12.5 seconds); `events_left.json`
  lists the 125 left out (120 over).
- `tools/regions/co/ev_extra.py` restores three events: Santa's Workshop in Old Town Square (Fort Collins) and Cookies
  and Stories with Santa (Centennial), dropped by the duplicate rule (same host page and first date as the Old Town Square
  rink and the Colorado Christmas Bazaar), and the Longmont Lights Holiday Parade, whose event page has no about text
  (written from the City of Longmont's page, read Dec 9). Left out: Santa and the Dinos (only the visitor bureau's
  calendar) and a Columbine Library slime hour (no text, calendar drawn by script).
- Host recheck (Dec 9, `recheck.json`, raw in `recheck_raw.json`): 169 host pages fetched one every 3 seconds. 6 dropped
  (the Littleton Youth Ballet Nutcracker and Pancakes and Pajamas at Lyric sold out, two Windsor library programs full,
  the Butterfly Pavilion workshop page gone, Snowland at Great Wolf Lodge with only a visitor bureau link), 57 carried
  (the page could not be read by script; each keeps its event page's check, about November 17), 9 no longer marked free
  (their `editions.is_free` and `page_detail.is_free` go to NULL in the SQL). Kept with a note: the Lone Tree Muppet
  Christmas Carol (the movie and party package sold out, movie only on sale) and Garden of Lights (only Adult Night sold out).
- One duplicate dropped by hand (`_DUP` in `ev_co_all.py`): the Superior Winter Festival had two event pages.
- `ev_co_all.py` fixes: "Magic of Lights" (the importer's voice filter had renamed it), two "in the heart of" phrases,
  and FareHarbor host links get the affiliate code. The Denver guide's one FareHarbor link (the Georgetown Lighted
  Forest offer URL in its JSON-LD) now carries the code too.
- No new event pages this pass. Next free event number unchanged.

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Boulder and Longmont | Boulder | Lights of December Parade | Longmont Lights Holiday Parade | Lafayette, Erie, Niwot parades (past) |
| Northern Colorado | Fort Collins | Garden of Lights | Christmas Walk in the Woods | Santa's Workshop and Santa's arrival in Old Town Square, the Old Town Square rink, TUBA Christmas, the Snowman Scavenger Hunt |
| South Metro | Littleton | Dickens Carolers on Main Street | Highlands Ranch Hometown Holiday | Candlelight Walk, Trail of Lights, Hudson Holidays (Denver guide), Reindeer Games |
| West Metro | Golden | Golden Holiday Parade | Thornton WinterFest | The Polar Express in Golden (train guide) |
| Pikes Peak | Colorado Springs | Electric Safari | Old Colorado City Christkindlmarket | Magic of Lights (7.7, 7 clicks), Christmas in Magic Town (3.4, 17 clicks), Bass Pro Santa |
| Colorado | Colorado | ElectriCritters at the Pueblo Zoo | Estes Park Winter Lights | the Santa Express and Pueblo Express trains, every region's lead |
| Denver, Aurora (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly Christmas trains ("polar express colorado"), which belong to the Colorado train guide. The
state weekend page leaves Denver's events to Denver's own weekend page (`wkLeave`: 889 impressions, 31 clicks in 28 days).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 9 night; gate 10 of 11 (phone runs on the live pages) |
| PR | open, see the claim file |
| SQL | waiting for Matt: `tools/regions/co/co-all.sql` |
| Publish | after the SQL: five region guides and the state guide created published (California lesson: drafts do not hold), with the Aurora guide post as the template; Denver and Aurora blocks saved from `pages/denver-city-guide-gated.html` and `pages/aurora-city-guide-gated.html` after a backup and a check that the stored block still equals `/tmp/co-guides/<city>.json` |
| Live check, phone check | after publishing |

## Files

`tools/regions/co/`: `split.json`, `rows_towns.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json`,
`ev_extra.py`, `recheck_raw.json`, `recheck.json`, `ev_co_all.py`, `reg_co_base.py`, `reg_bc.py`, `reg_nc.py`, `reg_sm.py`,
`reg_wm.py`, `reg_pp.py`, `reg_co.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`, `co-all.sql`, `pages/`.
