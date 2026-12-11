# New York: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md): the split below was decided from data (D1 town pages and their
upcoming events, Search Console pages and queries for the last 28 days), not sent for approval. New York has 66 live town
pages (`/christmas-events/<town>-ny`) with 247 live event pages, plus three city guides that keep their addresses (New York
City, Syracuse, Buffalo). That is too much for one reviewable PR, so it runs in two passes, each its own PR and SQL file.

## Pass 1 (Dec 10 2026): the New York City metro outside the city guide

37 town pages, 146 live event pages on them. Read by their own dates, 54 were already over (mostly the early December tree
lightings and parades). On the Dec 10 host recheck 9 more came off: four full or sold out (the Mineola library Nutcracker,
West Islip's gingerbread hour, the Dyker Heights lights bus tour, Muscoot's Winter Candy Barns), two host pages gone
(the Bartow-Pell junior tea, the United European Ballet Nutcracker at Brooklyn College), Van Cortlandt by Candlelight (its only
date is December 10), the North Fork Trolley Polar Express (it has its own ride page, which wins "polar express long island")
and a Conference House card whose only remaining date repeats another card. 83 cards in all.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Brooklyn, Queens, the Bronx and Staten Island | `/new-york-events/nyc-boroughs/best-christmas-activities` | brooklyn, queens, bronx, staten-island | 33 | The four boroughs outside Manhattan. Staten Island (717 impressions), Brooklyn (684), the Bronx (495) and Queens (407) town pages; the Bronx Zoo lights and Snug Harbor lantern pages |
| Long Island | `/new-york-events/long-island/best-christmas-activities` | mineola, west-islip, southold, hempstead, wantagh, port-jefferson, riverhead, rockville-centre, levittown, freeport, garden-city, elmont, long-beach, port-washington, smithtown, massapequa, lindenhurst, huntington, glen-cove, bay-shore, bohemia, hewlett, merrick | 34 | Nassau and Suffolk; Jones Beach's Magic of Lights (event page 3,746 impressions), LuminoCity, the Lindenhurst town page (634) |
| Westchester and the Hudson Valley | `/new-york-events/westchester-hudson-valley/best-christmas-activities` | yonkers, new-rochelle, tarrytown, white-plains, pleasantville, croton-falls, orangeburg, tappan, stony-point, middletown | 16 | Westchester, Rockland and Orange counties; the Yonkers town page (937), Santa at Ridge Hill, Untermyer, LEGOLAND New York |

Why the boroughs are a region and not cards on the New York City guide: the city guide's stored post is already 1.10 MB with
60 cards (`?format=json` body, Dec 10), and a city guide past about 1.5 MB takes no more (Chicago, Illinois pass 1). The
Bronx Zoo lights, the NYBG Holiday Train Show and the Dyker Heights lights were already cards on the city guide; the first
two are cards on the boroughs guide too (the weekend pool keeps each event once).

## What people search (Search Console, 28 days to Dec 10)

The Utica Polar Express event page leads the state (9,076 impressions, pass 2). Around the city: "polar express long island"
in many forms (the Calverton ride page wins them), Jones Beach's light show ("jones beach light show" 232, "magic of lights
jones beach" 182 and a dozen more), LuminoCity in East Meadow (its page 1,168 impressions, 19 clicks, position 7.5), the past
Port Jefferson Dickens Festival and Freeport boat parade, Untermyer's illumination and Snug Harbor's lantern festival.

## Head terms (one per page)

| Page | Title names | Guide leads with | Weekend page leads with | Left out of the description |
|---|---|---|---|---|
| Boroughs | Brooklyn and Queens (Staten Island and the Bronx are in the H1 and description) | Bronx Zoo Holiday Lights (its page: position 10, no clicks) | Winter Lantern Festival at Snug Harbor | the NYBG Holiday Train Show, the Grand Army Plaza menorah and the Staten Island Mall Santa (their own pages rank with clicks), Dyker Heights |
| Long Island | Long Island | Jones Beach Magic of Lights (its page: position 8.6) | Nassau Coliseum Light Show | the Polar Express (ride page), LuminoCity (its page, position 7.5 with clicks) |
| Westchester and the Hudson Valley | Westchester | LEGOLAND Holiday Bricktacular (position 8.0 to 8.3) | Sleepy Hollow Winter Stroll | Santa at Ridge Hill, Watt Christmas Wonderland, Untermyer, Muscoot (their own pages rank with clicks) |

The boroughs title is "Brooklyn and Queens" because a longer name ("Brooklyn and Staten Island") pushes the weekend title past
60 characters (the weekend test fails) and drops the guide title's count.

## Host recheck (Dec 10)

`tools/regions/recheck_hosts.py` fetched each imported card's host page once, one every 3 seconds (`recheck_raw.json`), and
every sold out and cancel hit was read in context (most were navigation to other events or refund policies). 27 pages the
fetch could not read or date (403s from NYC Parks, Ticketmaster and Eventbrite, ticketing widgets, a PDF) are carried with their
event page's check (Nov 14 to 26). Six cards no longer say free on their hosts' pages, and Holiday Tides at the New York
Aquarium is free only with paid admission: those seven read "No price listed by the host" or their admission price, and
their D1 free flags become NULL in `ny-pass1.sql`. Untermyer Gardens moved its page; the card now links
`grand-holiday-illumination.html` (closed December 25, which the old event page did not say). LEGOLAND's $49 online offer
ended December 2, so its cost line now points at the park's dated prices.

## Open

- **Pass 2** (its own PR and SQL): the 29 upstate town pages (Albany 21 events, Rochester 16, Endicott 11, Utica 9, plus
  Troy, Saratoga Springs, Schenectady, Ithaca, Elmira, Binghamton, Auburn, Henrietta, Cheektowaga, Niagara Falls, Lockport,
  Manlius, Morrisville, New Hartford, Rome, Oswego, Jamestown, Vestal, Brewerton, Dansville, Queensbury), likely an Albany and
  Capital Region guide, a Rochester guide, suburb cards for the Syracuse and Buffalo city guides (both under 1 MB stored), the
  state guide at `/new-york-events/best-christmas-activities` (pool, region finder) and `/christmas-events/new-york` going to it.
  The city guides' own live event pages with no card (New York City 51, Syracuse 24, Buffalo 23 rows) are checked in pass 2;
  the New York City guide takes no new cards at 1.10 MB.
- The `new-york-events` collection exists (the city guides live in it), so publishing needs no new collection.
- No new event pages in pass 1.
- Recheck the carried cards in a browser before December 14 (the oldest, Illuminate the Farm, reaches the gate's 30 days then).

## Pass 2 (Dec 10 2026): upstate, the Syracuse and Buffalo suburbs, and the state guide

25 upstate town pages (D1, live, Dec 10) with 95 live event pages: 43 were already over by their own dates, so 52 were imported
(`events_import2.json`, `events_left2.json`), plus three event pages the importer could not read whole (`events_extra2.json`: the Lockport Santa
cottage, the OSFL holiday concert in Elmira, Pet Night with Santa in New Hartford). The Syracuse and Buffalo guides' own 47 live event pages are
all cards already. On the Dec 10 host recheck (`recheck2.json`, raw in `recheck2_raw.json`, one host every 3 seconds) 2 came off (the Utica Polar
Express, which has its own ride page and keeps "polar express utica" on its event and ride pages; the Irondequoit North Pole Pancake Party,
whose registration closed December 7), 6 are carried (a Facebook page, a PDF brochure, a ticket page and two calendars drawn by script, plus the
Lockport town page), and 12 no longer say free on their hosts' pages (eleven library calendars in Rochester, Albany and Saratoga Springs, now "No fee
listed by the library", and Winterfare in Elmira). Their D1 free flags become NULL in `ny-pass2.sql`.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Syracuse (city guide) | `/new-york-events/syracuse/best-christmas-activities` | manlius, brewerton, auburn, oswego | +5 (26 to 31 live cards, 0.69 MB) | within about 30 to 40 minutes; Manlius was already one of the guide's weekend areas |
| Buffalo (city guide) | `/new-york-events/buffalo/best-christmas-activities` | cheektowaga, lockport, niagara-falls | +3 (28 to 31, 0.68 MB) | Cheektowaga (429 impressions) and Lockport (370); the Santa cottage page has 182 impressions and 9 clicks |
| New York State (state guide) | `/new-york-events/best-christmas-activities` | rochester, henrietta, dansville, albany, troy, schenectady, saratoga-springs, queensbury, utica, new-hartford, rome, morrisville, endicott, binghamton, vestal, ithaca, elmira, jamestown | 51: 45 own + 6 reused leads | everything no city or region guide reaches |

**No Rochester or Albany region guide.** Rochester and Henrietta have 13 upcoming events after the recheck and Albany, Saratoga Springs,
Schenectady and Clifton Park 13, under the 15-event floor (the Tennessee and Ohio lesson), and most of each is library hours. Both town pages
have real demand (Rochester 1,013 impressions and 30 clicks, Albany 989 and 36 in 28 days), so they lead the state guide (its H1 names them), and
both are the first candidates for region guides with their missing flagship events (Rochester's and Albany's light shows and theater
Nutcrackers are not on the site). Utica (781 impressions) and Binghamton are the same story with fewer events.

The state guide reuses six leads of the other guides (the same event pages): Magic of Lights at Jones Beach, the Bronx Zoo Holiday Lights,
LEGOLAND's Holiday Bricktacular, Lights on the Lake, the Erie Canal Museum's Gingerbread Gallery and Poinsettias After Dark (the last three
rechecked on their hosts Dec 10). The New York City guide takes no cards (1.10 MB) and its own uncarded event pages are not part of this pass.

The Syracuse and Buffalo weekend settings got areas for the new suburbs (`Auburn, Oswego and Brewerton`; `Lockport and Niagara Falls`), before
each city's "Beyond" fallback.

### Head terms (pass 2; Search Console, 28 days to Dec 10 2026)

| Page | Head term | Leads with | Left to their own pages (guideSkip) |
|---|---|---|---|
| State guide | christmas events new york state | Bright Nights at the Utica Zoo (`landmark` "Utica Zoo Bright Nights"; no page of ours ranks for it) | the Utica Polar Express (event page 9,076 impressions, 184 clicks at 6.2; ride page 2,643 at 6.8), the Broome County Festival of Lights (1,407, 21 clicks at 7.8), every other guide's lead, parades and tree lightings (all over) |
| State weekend page | christmas events this weekend new york state | Christmas Village at Cider Mill (Endicott) | pools all six other guides; New York City (1,008 impressions, 51 clicks at 8.7) and Buffalo (406, 14 at 8.9) weekend pages rank, so their events stay off it (`wkLeave`) |
| Syracuse, Buffalo | unchanged | unchanged | |

Statewide queries are few ("christmas events syracuse ny" 45, "christmas events buffalo ny" 39); the rest is Christmas trains, which belong to the
New York train guide and the ride pages.

### Redirects

A second `guardMerge("ny", ...)` block in `worker/src/index.js` maps the 25 towns and `/christmas-events/new-york` to their guides; each town page
301s once its guide answers 200. The state guide is new, so its towns answer 410 between the SQL and the publish (no `RTT_GUARD_FALLBACK`: there is
no older guide to fall back to). The Syracuse and Buffalo towns redirect as soon as the Worker deploys (both guides are live); their cards appear
once the coordinator saves the two blocks. `nyredirects.test.mjs` checks both passes and that Rochester (MN, MI) and Albany (OR, CA) stay put.

Seven Long Island town pages (bay-shore, garden-city, glen-cove, huntington, levittown, lindenhurst, massapequa) that pass 1 merged were marked
live again at 20:17 UTC on Dec 10 by another job (about 130 town pages in other states were too: Massachusetts, California, Florida, Pennsylvania
and more). `ny-pass2.sql` sets the seven back to gone; the other states' rows are for the coordinator.

### Publish (coordinator, after Matt runs `ny-pass2.sql`)

- Create the state guide post (published) at `best-christmas-activities` in `new-york-events`, from another state guide as the template (Ohio's),
  file `tools/regions/ny/pages/new-york-state-guide.html`. Post title: "Christmas Events in New York State for Kids, Families and Couples (2026):
  Rochester, Albany, Utica and Every Guide"; SEO title "New York State Christmas Events 2026: Rochester, Albany, Utica"; SEO description from
  `reg_nys.py` (`seo_desc`).
- Save the Syracuse and Buffalo blocks (`pages/syracuse-city-guide-gated.html`, `pages/buffalo-city-guide-gated.html`) after a backup and a
  stored-equals-file check against the posts downloaded Dec 10 (Syracuse post id 6b145fe7e8ef1a3f129d3d7a, Buffalo 6b14601421df376bc58ab44c).
- No new event pages in pass 2.

### Pass 2 status

| Step | Status |
|---|---|
| Split, import, recheck, build, weekend settings, redirects, SQL, gate | done Dec 10 (gate 10 of 11; the phone check runs on the live pages) |
| PR, SQL | waiting for Matt: `tools/regions/ny/ny-pass2.sql` |
| Publish, live and phone checks | after the SQL (coordinator) |

Pass 2 files: `rows2.json`, `split2.json`, `events_import2.json`, `events_left2.json`, `events_extra2.json`, `recheck2.json`, `recheck2_raw.json`,
`ev_ny2.py`, `reg_nys.py`, `flagship_cards2.py`, `gate.json` (now pass 2's), `ny-pass2.sql`, `pages/new-york-state-guide.html`,
`pages/syracuse-city-guide-gated.html`, `pages/buffalo-city-guide-gated.html`.

## Status (pass 1)

| Step | Status |
|---|---|
| Split | pass 1 done Dec 10 |
| Every live event as a card (import, recheck) | pass 1 done Dec 10 (`events_import.json`, `recheck.json`) |
| Build, SEO table, gate | pass 1 done Dec 10; gate 10 of 11 (phone check runs on the live pages after publishing) |
| PR, SQL, publish, live check | pass 1 PR open; waiting for Matt's merge and SQL, then publishing by the coordinator |
| Phone check | after publishing |

## Files

`tools/regions/ny/`: `rows.json` (D1 live event pages on the pass 1 town pages), `split.json`, `events_import.json`,
`events_left.json`, `recheck_raw.json`, `recheck.json`, `ev_ny_all.py` (every card), `reg_ny_base.py`, `reg_bo.py`,
`reg_li.py`, `reg_wh.py`, `mk_wk.py` (weekend settings), `gate.json`, `ny-pass1.sql` (the merge, then the guide rows and
listings, then free flags), `pages/` (the three built guides).

## Learnings (pass 1, for state-autopilot.md when the passes merge)

| What happened | Rule now |
|---|---|
| The boroughs weekend test failed: the test page's heading "Christmas Events for Kids in <inName> (2026)" is read by `mdCityIn`, which takes at most 40 characters there ("Brooklyn, Queens, the Bronx and Staten Island" is 45). | Keep `inName` at 40 characters or fewer; the guide's own H1 may be longer (64 in the "for Kids, Families and Couples" form). |
| A weekend lead named "Snug Harbor Lantern Festival" was not used: the description named the card by its plain name ("Winter Lantern Festival"). | Name `wkLandmark` the way the card's plain name reads, or check the weekend test's "landmark leads the description" before the gate. |
| The importer's voice filter renamed the proper name "Magic of Lights" (Jones Beach) to "Wonder of Lights". | Restore proper names in `ev_<st>_all.py` and list them in `allow_magic`. |
| A host's events page moved (Untermyer Gardens, 404 on the old URL). | Find the page from the host's home page and re-read the facts; the move also showed a Christmas Day closure the event page lacked. |

## Pass 3: Albany and the Capital Region (Dec 10 2026)

Matt, Dec 10 4:42 pm PT: "make sure we didn't get lazy here". Pass 2 kept Rochester and Albany on the state guide under the 15-event
floor; Matt has since accepted 12-card guides with search demand. One PR, one SQL file (`tools/regions/ny/ny-pass3.sql`); nothing published
by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Albany and the Capital Region | `/new-york-events/albany/best-christmas-activities` | albany, troy, schenectady, saratoga-springs, queensbury | 13 on December 12 (4 free) | the Albany town page is the most clicked upstate (936 impressions, 33 clicks at 7.5 in 28 days), Saratoga Springs 186; under the 15 floor, so said here |
| New York State (rebuilt) | `/new-york-events/best-christmas-activities` | rochester, henrietta, dansville, utica, new-hartford, rome, morrisville, endicott, binghamton, vestal, ithaca, elmira, jamestown, `/christmas-events/new-york` | 40 (with the leads of every other New York guide, the Festival of Trees and Nutcracker Notes among them) | keeps Bright Nights as its landmark and the Cider Mill as its weekend lead; region finder lists seven guides; its weekend page pools the Albany guide |

- Not built: Rochester. 11 cards on December 12 (13 on December 11; two library programs end that day), under 12, though its town page has
  1,013 impressions. Revisit if more Rochester events are added.
- Key `capital-region` (place `US-NY/capital-region`, placeholder base `/christmas-events/capital-region-ny`).
- Redirects: the five towns move in the pass 2 New York `guardMerge` block; `RTT_GUARD_FALLBACK` keeps them on the state guide until the
  Albany guide answers 200 (`nyredirects.test.mjs`).
- Head terms: "christmas events albany" to the new guide, which leads with the Festival of Trees; its weekend page leads with A Very Fairy
  Christmas Village. The area's other queries are past parades and tree lightings and the Candy Cane Express (`guideSkip`).
- Thin after the first weekends: most of the guide is library programs. No new event pages. Gate 10 of 11.
