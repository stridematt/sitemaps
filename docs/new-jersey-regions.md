# New Jersey: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md): the split below was decided from data (D1 town pages and their
upcoming events, Search Console pages and queries for the last 28 and 7 days), not sent for approval. One PR, one SQL file
(`tools/regions/nj/nj-all.sql`).

## The split (Dec 9 2026)

52 live town pages (`/christmas-events/<town>-nj`), 157 live event pages on them, no city flagship guide in the state.
Read by their own dates, 84 were still to come (68 were already over, most of them the early December parades and tree
lightings). On the Dec 9 recheck 4 more came off (a Brick library storytime whose host page is gone, and three Christmas
train rides that have their own ride pages: the Whippany Polar Express, the Flemington Santa Express and Pine Creek
Railroad), Winslow's tree lighting was over (only its rain date was left), and one card was added back by hand (Santa's
meet and greet at Turtle Back Zoo, which the importer had folded into the zoo lights because they share a host page).
80 cards in all.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Newark, Jersey City and North Jersey | `/new-jersey-events/north-jersey/best-christmas-activities` | jersey-city, hoboken, secaucus, newark, elizabeth, rahway, westfield, west-orange, nutley, glen-ridge, roseland, clifton, hawthorne, wayne, wallington, lyndhurst, bergenfield, paramus, maywood, hasbrouck-heights, mahwah, morristown, randolph | 38 | Hudson, Essex, Union, Bergen, Passaic and Morris counties; the Newark (693 impressions) and Jersey City (426) town pages and the Turtle Back Zoo lights (the most searched event in the state) |
| Atlantic City and the Jersey Shore | `/new-jersey-events/jersey-shore/best-christmas-activities` | atlantic-city, barnegat, brick, toms-river, point-pleasant-beach, middletown, red-bank, long-branch, freehold | 17 | Monmouth, Ocean and Atlantic counties; the Atlantic City town page is the state's busiest (1,029, 34 clicks), with the Smithville, Manahawkin and Ship Bottom searches |
| Cherry Hill and South Jersey | `/new-jersey-events/south-jersey/best-christmas-activities` | camden, cherry-hill, mount-laurel, collingswood, voorhees, gloucester-township, pitman, glassboro, sewell, swedesboro, vineland, willingboro, vincentown | 15 | Camden, Burlington, Gloucester and Cumberland counties; the Vineland (936), Cherry Hill (533) and Pitman (299) town pages |
| New Jersey (state guide) | `/new-jersey-events/best-christmas-activities` | bridgewater, warren-township, north-plainfield, new-brunswick, edison, woodbridge, princeton | 10 own cards plus 10 from the region guides | Central Jersey had 10 upcoming events, too few for a region; Princeton (416) and New Brunswick searches |

`/christmas-events/new-jersey` (a Squarespace post, no D1 row) goes to the state guide. The state guide's weekend page
and its title, H1 and description count every New Jersey guide through `pool` (`poolTop: 50`).

## What people search (Search Console, 28 days to Dec 9)

The Turtle Back Zoo lights lead by far ("turtle back zoo christmas lights" 1,087, "turtle back zoo holiday lights 2026"
914 and a dozen variants; the event page had 8,295 impressions, 33 clicks, position 8.5). Then Christmas trains (the
Whippany and Phillipsburg Polar Express, the Flemington Santa Express, Wayne; the ride pages and the train guide win
them, and the last 7 days are almost all trains), the past Princeton tree lighting (1,125), the past Ship Bottom, Ocean
City, Red Bank and Vineland parades, the Smithville light show, the Manahawkin market and the Jersey Nutcracker.

## Head terms (one per page)

| Page | Title names | Guide leads with | Weekend page leads with | Left out of the description |
|---|---|---|---|---|
| North Jersey | North Jersey | Turtle Back Zoo Holiday Lights | Morristown Green Christmas Festival | the Whippany Polar Express (ride page), tree lightings, caroling |
| Jersey Shore | Jersey Shore | Smithville Light Show | Manahawkin Christmas Market | Pine Creek trains (ride page), the past Ship Bottom and Ocean City parades, tree lightings |
| South Jersey | South Jersey | Christmas Underwater at Adventure Aquarium | North Pole at Harbaugh Village | the past Collingswood and Vineland parades, Medford Dickens, Boro in Lights, Creamy Acres |
| New Jersey | New Jersey | McCarter Christmas Carol (Princeton) | Woodbridge Model Train Show | every region guide's lead and reused card, the train rides |

## Host recheck (Dec 9)

`tools/regions/nj/host_fetch.py` fetched each imported card's host page once (one every 3 seconds), and the pages it could
not date were read from the same fetch by hand. Claude in Chrome was not reachable tonight, so 9 pages the fetch could not
read (403s, a mall redirect, script calendars) are carried with their event page's check (Nov 17 to 26; they reach the
gate's 30 days on December 17). Liberty Science Center's pajama party page was read with one Firecrawl scrape. 10 cards no
longer say free on their hosts' pages and now read "No price listed by the host" (their D1 free flags become NULL in
`nj-all.sql`). The zoo's page moved the Holiday Lights to nightly through December 31, so that card's rows were rewritten.
All in `recheck.json` and `host_checks.json`.

Not carded (no "about" text on their event pages): the 19th Century Christmas Ballads at Longstreet Farm, a Grinch watch
party in North Plainfield and the Yuletide Carolers in Secaucus. The Liberty Science Center pajama party had two event
pages; one card.

## Open

- **Squarespace has no `new-jersey-events` collection yet** (`/new-jersey-events?format=json` answered 404 on Dec 9).
  Before publishing, a blog page with the URL slug `new-jersey-events` must exist, and `createGuide` clones into its
  template's collection, so the first guide needs a template post inside the new collection (or a collection id option).
- No new event pages in this pass. Candidates for later, flagship events missing from the site: Holiday in the Park at
  Six Flags Great Adventure in Jackson (host page read Dec 9: select dates, November 21, 2026 to January 3, 2027; its
  operating days are on a script calendar) and Cape May's Christmas events.
- Recheck the carried cards in a browser before December 17.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Every live event as a card (import, recheck) | done Dec 9 (`events_import.json`, `recheck.json`) |
| Build, SEO table, gate | done Dec 9; gate 10 of 11 (phone check runs on the live pages after publishing) |
| PR, SQL, publish, live check | PR open; waiting for Matt's merge and SQL, then the `new-jersey-events` collection |
| Phone check | after publishing |

## Files

`tools/regions/nj/`: `rows.json` (D1 live event pages on NJ town pages), `split.json`, `events_import.json`,
`events_left.json`, `host_fetch.py`, `host_checks.json`, `recheck.json`, `ev_nj_all.py` (every card), `reg_nj_base.py`,
`reg_nn.py`, `reg_shore.py`, `reg_south.py`, `reg_nj.py`, `mk_wk.py` (weekend settings), `gate.json`, `nj-all.sql`
(the merge, then the guide rows and listings, then free flags), `pages/` (the four built guides).
