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

## Status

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
