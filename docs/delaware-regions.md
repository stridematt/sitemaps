# Delaware: guides, towns and status

Delaware, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/de/de-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Delaware had no city or region guide. **"-de" is also Germany**: about 70 live German event pages end in "-de" with no
`city_path` (Frankfurt, Giessen, Stralsund and others) and another 24 sit under `/weihnachten-mit-kindern/frankfurt`. Every
Delaware town page carries a `US-DE/` place (Greenwood's is `US-DE/bridgeville`); the split, the guardMerge block and the SQL
name exact Delaware town paths, so no German page moves. `rfLiveCities` offers a Delaware page only Christmas Live hubs that
are Delaware towns (`DE_US`), and `deredirects.test.mjs` checks German pages stay put. `/christmas-events/delaware` has no
D1 row; it goes to the state guide.

## The split (Dec 10 2026)

8 live town pages with 47 live event pages. 19 were already over by their own dates (the early December parades and tree
lightings, Santa at Hagley and at the Brandywine Zoo, Auburn Heights' trains on December 5 and 6).

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Delaware (state guide) | `/delaware-events/best-christmas-activities` | Dover, Frankford, Greenwood, Harrington, Middletown, Newark, Seaford, Wilmington | 26 | The Wilmington area comes closest to a guide of its own (12 cards with Newark and New Castle, 769 impressions on the Wilmington page), under the 15-event floor; Dover and Kent County 10; Middletown and Odessa 3 |

Every live town page lands in exactly one guide (`gate.py` merge map). Frankford and Seaford have no upcoming event of their own.

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `tools/regions/ev_import_state.py`
  built 27 cards (`events_import.json`); `events_left.json` lists the rest (19 over, 1 restored).
- Restored (`ev_extra.py`): the Santa Claus Express, left out as a copy of the Holiday Lights Express because both event pages linked the same
  Visit Wilmington page. Both trains now link the Wilmington and Western Railroad's own pages, with their days and first departures from the
  railroad's schedule (wwrr.com/schedule, a booking calendar read once with Firecrawl, 1 credit).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 27 host pages fetched one every 3 seconds, each flag read by hand.
  Dropped: Brunch in Whoville with the Grinch (sold out on Eventbrite) and the Orchard Point Reindeer Games (Eventbrite says it has ended).
  Carried: Riverbright (Visit Wilmington answers 403) and Storybook Time at Historic Odessa (its calendar draws the dates with script).
  Historic Odessa's "sold out" is the December 17 candlelight tour, not the daytime exhibit; the Dover parade's "cancelled" is its rain rule.
- `ev_de_all.py` fixes: several event pages cut their first sentence, so those bodies are written again from the event pages' own facts and the
  hosts' pages (the Dover parade and Nutcracker, the Biggs Museum series, Autism Delaware's party, three libraries, the Felton parade, Gift of
  Lights, Historic Odessa, Riverbright, Nemours and the Holiday Lights Express).
- Free flags: no change. The one card stored as free (Storybook Time at Historic Odessa) says free on its host's page.
- No new event pages. Event numbers RTT-0099700 upward are reserved for this agent's states (none used for Delaware).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Delaware | Delaware | Gift of Lights at Dover Motor Speedway ("gift of lights dover" 101 impressions at 10.5) | Yuletide at Winterthur | the Santa Claus Express (1,089 impressions, 19 clicks at 7.5) and its ride page (650, 12 at 6.9); the Wilmington Jaycees parade, Light Up Middletown and Twinklefest (past) |

Statewide queries are mostly trains (the Delaware train guide, 2,425 impressions) and parades already past ("wilmington christmas parade
2026" 313, "light up middletown" 1,109). No guide is in `GUIDE_PARADE`.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | #1082 |
| SQL | waiting for Matt: `tools/regions/de/de-all.sql` |
| Publish (coordinator) | `/delaware-events` has no blog collection yet (`?format=json` answers 404): create it, then the state guide, published |
| Live check, phone check | after publishing |

## Files

`tools/regions/de/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `ev_extra.py`, `events_extra.json`,
`recheck_raw.json`, `recheck.json`, `ev_de_all.py`, `reg_de.py`, `mk_wk.py`, `gate.json`, `pages/delaware-guide.html`, `de-all.sql`.

## Pass 2: Wilmington and New Castle County (Dec 10 2026)

Matt, Dec 10 4:42 pm PT: "make sure we didn't get lazy here". Pass 1 counted the Wilmington area at 12 cards with Newark and New
Castle; with Odessa, Townsend and Delaware City (the rest of New Castle County, Middletown's town page) it has 15 on December 12,
the floor. One PR, one SQL file (`tools/regions/de/de-pass2.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Wilmington and New Castle County | `/delaware-events/wilmington/best-christmas-activities` | wilmington, newark, middletown | 15 on December 12 (1 free) | meets the floor, and the Wilmington town page is the state's most searched (739 impressions, 25 clicks at 8.4 in 28 days) |
| Delaware (state guide, rebuilt) | `/delaware-events/best-christmas-activities` | dover, frankford, greenwood, harrington, seaford, `/christmas-events/delaware` | 15: its own 11 (Dover and Kent County, Greenwood) plus 4 reused (Yuletide at Winterthur, Noël at Nemours, the Townsend zoo lights, the Odessa story time, the state's one free event) | keeps Gift of Lights as its landmark; its weekend page now leads with Donuts with Santa at Fifer&rsquo;s and pools the Wilmington guide; region finder |

- Key `new-castle-county` (place `US-DE/new-castle-county`, placeholder base `/christmas-events/new-castle-county-de`).
- Redirects: wilmington, newark and middletown move in the Delaware `guardMerge` block; `RTT_GUARD_FALLBACK` keeps them on the state guide
  until the new guide answers 200 (`deredirects.test.mjs`). German "-de" pages stay put.
- Head terms: "christmas events wilmington" to the new guide, which leads with Yuletide at Winterthur; its weekend page leads with Noël at
  Nemours. The Santa Claus Express and its ride page keep the train searches (`guideSkip`).
- Free events: Delaware has one upcoming free card (Storybook Time at Historic Odessa); it is on both guides, so each keeps a free card.
- Uniqueness: the rebuilt state guide's train section, story and train FAQ were rewritten for Kent County (77% before, over 80% after).
- No new event pages. Gate 10 of 11 (phone check on the live pages).
