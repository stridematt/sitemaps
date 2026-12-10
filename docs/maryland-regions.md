# Maryland: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026): the split below was decided from data (D1 town
pages and their upcoming events, Search Console pages and queries for the last 28 and 7 days), not sent for approval. One PR,
one SQL file (`tools/regions/md/md-all.sql`).

**Not this state:** "-md" is also Moldova (Christmas Live hubs such as `chisinau-md`). `rfLiveCities` (region-footer.js) leaves
Moldovan cities out of Maryland's Christmas Live chips, and the merge lists Maryland towns by name only (`mdredirects.test.mjs`).

## The split (Dec 10 2026)

34 live town pages (`/christmas-events/<town>-md`; Catonsville and Germantown have no place_id), 143 live event pages on them, plus
the Baltimore city guide (49 cards, 0.93 MB stored). Read by their own dates, 61 town events were already over (most of the
early December tree lightings and parades). The Baltimore guide already carried the biggest suburban events (the Eastport boat
parade, Merriweather, the Timonium lights, the train gardens); those cards are reused on the region and state guides.
Two event pages with no town page (Christmas at Gaylord National with ICE and the National Harbor tree and fireworks) and the
Bel Air Winter Wonderland (dropped by the importer's duplicate rule, a different event on the same host) were added.
After the Dec 10 host recheck: 78 cards.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Baltimore (city guide) | `/maryland-events/baltimore/best-christmas-activities` | towson, white-marsh, catonsville, owings-mills, middle-river, monkton | +12 (49 to 61, 1.06 MB) | the suburbs within about 30 minutes; Upperco's Yuletide Village (the Monkton page) is Baltimore County |
| Bethesda, Rockville and the DC Suburbs | `/maryland-events/dc-suburbs/best-christmas-activities` | bethesda, rockville, gaithersburg, germantown, silver-spring, wheaton, college-park, hyattsville, bowie, laurel, greater-upper-marlboro | 30 | Montgomery County (17 upcoming) and Prince George's (14, under the 15 floor alone) as one guide; Bethesda (493 impressions), Germantown (275), Gaithersburg, Bowie; Gaylord's ICE and Brookside |
| Annapolis, Columbia and Central Maryland | `/maryland-events/annapolis-columbia/best-christmas-activities` | annapolis, severna-park, glen-burnie, pasadena, brooklyn-park, columbia, ellicott-city | 14 own + 2 reused | Anne Arundel (8) and Howard (6) are each under the floor; Annapolis (385 + 188 on its weekend page), Columbia (238), Severna Park (207) |
| Maryland (state guide) | `/maryland-events/best-christmas-activities` | frederick, hagerstown, cumberland, mount-airy, westminster, bel-air, havre-de-grace, north-east, chestertown, salisbury | 20 own + 6 reused | Frederick and Western Maryland had 10 upcoming after the recheck; Harford and Cecil 9; Mount Airy, Westminster, Chestertown and Salisbury had none |

`/christmas-events/maryland` (no D1 row; 215 impressions, 11 clicks) goes to the state guide. The state guide's weekend page
and its title, H1 and description count every Maryland guide through `pool` (`poolTop: 50`); Baltimore's own weekend pages
rank (1,316 and 819 impressions), so the state weekend page leaves Baltimore's events to them (`wkLeave`).

## What people search (Search Console, 28 days to Dec 10)

Christmas trains lead by far: the Cumberland and Baltimore Polar Express ("polar express cumberland md" 1,373, "polar express
train ride maryland" 815), won by the Maryland train guide and the ride pages, and the last 7 days are almost all trains. Then
Merriweather's Symphony of Lights (its event page 4,205 impressions at 7.6), Gaylord National's ICE (2,467 at 11.0), the
Annapolis boat parade (1,919 at 7.8), the past Middle River boat parade and Catonsville tree lighting, Brookside Gardens and the
Kensington temple lights, Frederick's Kris Kringle Procession and the Carroll Creek boats.

## Head terms (one per page)

| Page | Title names | Guide leads with | Weekend page leads with | Left out of the description |
|---|---|---|---|---|
| DC suburbs | Bethesda | Brookside Garden of Lights | Gaylord National ICE | the Garden Railway (4.2, 60 clicks), both Rockville Nutcrackers, the Winter Jubilee, Butler's Orchard, the trolley rides |
| Annapolis and Columbia | Annapolis | Frosty Follies in Gambrills | Savage Mill Yuletide | the Eastport parade (7.8, 21 clicks), Merriweather (7.6, 16 clicks), the North Pole Lights Walk (6.6, 10 clicks), the train garden |
| Maryland | Maryland | Carroll Creek Boats in Frederick (Sailing Through the Winter Solstice, 9.6) | Frederick Museums by Candlelight | the Kris Kringle Procession (7.2), every region guide's lead and reused card, the train rides |
| Baltimore (existing) | unchanged | unchanged | unchanged | |

## Host recheck (Dec 10)

`tools/regions/md/host_fetch.py` fetched each card's host page once (one every 3 seconds): `host_checks.json`, `recheck.json`.
Dropped: Breakfast with Santa in Bowie (the city lists it SOLD OUT). Carried with their event page's check (Nov 17 to 28; they
reach the gate's 30 days from December 17): 19 pages the fetch could not date (the Frederick hosts answer 403, the Eastport
parade's page prints no date, booking pages). Two 404 host links were found again on the hosts' own sites and verified (the City
of Rockville's Nutcracker, National Harbor's holiday page). Not carded: the Cumberland Polar Express and Holly TrolleyFest (their
ride pages carry them; the guides' train sections link them). Free flags: the Fairplay breakfast ($0 to $12.51) and the Bel Air
Winter Wonderland (no price listed) were stored as free; `md-all.sql` sets them to NULL.

## Open

- No new event pages this pass. Next free event number unchanged (`RTT-0099036` in region-guide-playbook.md; other states may
  have used more).
- Recheck the carried cards in a browser before December 17 (the Frederick hosts answer 403 to a plain fetch).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR, SQL | PR open; waiting for Matt's merge and `tools/regions/md/md-all.sql` |
| Publish | after the SQL: two region guides and the state guide created published (drafts do not hold), with the Baltimore guide post as the template; the Baltimore block saved from `pages/baltimore-city-guide-gated.html` after a backup and a check that the stored block still equals the Dec 10 copy (post id `6b11d3441c951831b2bdbad5`, 49 cards) |
| Live check, phone check | after publishing |

## Files

`tools/regions/md/`: `rows.json` (D1 live event pages on MD town pages and the Baltimore guide), `split.json`, `fetch_pages.py`,
`events_import.json`, `events_left.json`, `events_extra.json` (the Baltimore guide's suburban cards reused, and the Bel Air Winter
Wonderland), `host_fetch.py`, `host_checks.json`, `recheck.json`, `ev_md_all.py` (every card), `reg_md_base.py`, `reg_dc.py`,
`reg_ac.py`, `reg_md.py`, `flagship_cards.py` (Baltimore suburb cards), `mk_wk.py`, `gate.json`, `md-all.sql`, `pages/`.
