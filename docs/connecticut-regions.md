# Connecticut: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026): the split below was decided from data (D1 town
pages and their upcoming events, Search Console pages and queries for the last 28 days), not sent for approval. One PR, one SQL
file (`tools/regions/ct/ct-all.sql`).

## The split (Dec 10 2026)

20 live town pages (`/christmas-events/<town>-ct`; Hartford's own moved to its city guide earlier) with 79 live event pages on
them, plus 8 Connecticut event pages (Mystic, Stonington, Groton) filed under `/christmas-events/westerly-ri` and one New Haven page
with no town page. Read by their own dates, 31 were already over (the early December tree lightings and parades). After the Dec 10
host recheck: 58 cards (21 + 20 + 8 own on the state guide, 6 reused, 3 Hartford suburb cards).

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Hartford (city guide) | `/connecticut-events/hartford/best-christmas-activities` | glastonbury, west-hartford, windsor, ellington, somers, southington | +3 (28 to 31, 0.72 MB) | the suburbs within about 30 minutes; West Hartford, Windsor, Ellington and Southington had no upcoming events of their own |
| Stamford and Fairfield County | `/connecticut-events/fairfield-county/best-christmas-activities` | stamford, norwalk, greenwich, darien, fairfield, bridgeport, danbury | 21 | Fairfield (998 impressions), Stamford (496), Danbury (414), Bridgeport (286) |
| New Haven and the Shoreline | `/connecticut-events/new-haven-shoreline/best-christmas-activities` | new-haven, east-haven | 20 | New Haven (886 impressions); the New Haven page carried West Haven, Hamden, Wallingford, Shelton and Essex events |
| Connecticut (state guide) | `/connecticut-events/best-christmas-activities` | meriden, woodbury, new-london, norwich, waterford | 8 own + 6 reused | Meriden and Middletown, Woodbury, and Mystic had 8 upcoming together, under the floor; Meriden (356 impressions) |

`/christmas-events/connecticut` (291 impressions, 13 clicks) goes to the state guide. The state guide's weekend page and its title,
H1 and description count every Connecticut guide through `pool` (`poolTop: 50`); Hartford's own weekend page ranks (1,016
impressions, 38 clicks at 7.0), so the state weekend page leaves Hartford's events to it (`wkLeave`).

## What people search (Search Console, 28 days to Dec 10)

Christmas trains lead: the North Pole Express in Essex (its event page 6,863 impressions at 8.2, the ride page 2,549, "polar
express connecticut" 623), won by the Connecticut train guide (4,876 impressions, 110 clicks) and the ride pages. Then Hubbard
Park's Festival of Silver Lights (its event page 7,780 impressions, 151 clicks at 6.8), Middletown's tree lighting and the
Stratford and Fairfield parades (all past), Magic of Lights in East Hartford (Hartford guide) and the Greenwich Reindeer Festival.

## Head terms (one per page)

| Page | Title names | Guide leads with | Weekend page leads with | Left out of the description |
|---|---|---|---|---|
| Fairfield County | Stamford | GLOW Wild at the Beardsley Zoo | Greenwich Reindeer Festival | the Holiday Wish Express (7.8, 9 clicks), the Danbury Santa trains (5.9, 7 clicks), the Christmas Express at FTC (5.3, 13 clicks) |
| New Haven and the Shoreline | New Haven | New Haven Symphony Holiday Extravaganza (the description leads with Saturdays of Holiday Cheer, one event per kind) | New Haven Ballet's Nutcracker | the North Pole Express, Winterfair (6.9, 13 clicks), the American Flyer show (5.5, 9 clicks), the ice carving (4.8), Next Stop, Santa |
| Connecticut | Connecticut | Lantern Lights at Mystic Seaport | Olde Mistick Village's Holiday Lights Spectacular | Hubbard Park (6.8, 151 clicks), the Mystic Festival of Lights (8.1, 15 clicks), Meet Santa in the Meeting House (6.4, 9 clicks), every region guide's lead, the train rides |
| Hartford (existing) | unchanged | unchanged | unchanged | |

## Host recheck (Dec 10)

`tools/regions/ct/host_fetch.py` fetched each card's host page once (one every 3 seconds): `host_checks.json`, `recheck.json`.
Dropped: two library events whose only date was December 10, and Visit with Santa at the Shore Line Trolley Museum (the same visit
as Next Stop, Santa; its page linked a news article). Five event pages linked a news article or a listing site instead of the
organizer; each was found and read on the organizer's own site (`_FIX` in `ev_ct_all.py`): Lantern Lights (mysticseaport.org,
the old page answers 404), Hubbard Park (City of Meriden: November 25 to January 3, not December 31), the Holiday Wish Express,
the Greenwich Reindeer Festival (closed Sundays, so its date rows are one per open day) and Winterfair New Haven. Carried with their
event page's check (Nov 17 to 26): 14 pages the fetch could not date (403s, the Maritime Aquarium's script-drawn pages, Eventbrite,
the Palace Theatre's list). Free flags: eight cards stored as free say no price, a paid price or "free with aquarium admission" on
their hosts' pages; `ct-all.sql` sets both flags to NULL.

## Open

- No new event pages this pass (no number used; RTT-0099250 and up are still free for Connecticut).
- The Squarespace `/connecticut-events` collection exists (the Hartford guide is in it).
- Recheck the carried cards in a browser before December 17.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR, SQL | PR open; waiting for Matt's merge and `tools/regions/ct/ct-all.sql` |
| Publish | after the SQL: two region guides and the state guide created published (drafts do not hold), with the Hartford guide post as the template; the Hartford block saved from `pages/hartford-city-guide.html` after a backup and a check that the stored block still equals the Dec 10 copy (post id `6b1463f8d5159a366cefe3f7`, 28 cards) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ct/`: `rows.json` (D1 live event pages on CT town pages), `rows_hartford.json`, `split.json`, `fetch_pages.py`,
`events_import.json`, `events_left.json`, `events_extra.json` (four New Haven events the importer's duplicate rule skipped),
`host_fetch.py`, `host_checks.json`, `recheck.json`, `ev_ct_all.py` (every card), `reg_ct_base.py`, `reg_fc.py`, `reg_nh.py`,
`reg_ct.py`, `flagship_cards.py` (Hartford suburb cards), `mk_wk.py`, `gate.json`, `ct-all.sql`, `pages/`.
