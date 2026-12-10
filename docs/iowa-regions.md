# Iowa: guides, towns and status

Iowa, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for
the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ia/ia-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

Des Moines was already a city guide (its own town page moved to it earlier). "-ia" has no foreign look-alike pages in D1 (every
`/christmas-events/%-ia` city page carries a `US-IA/` place), so `rfLiveCities` needed no change. `/christmas-events/iowa`
(326 impressions, 16 clicks in 28 days) goes to the state guide; it has no D1 row. Iowa is on Central Time: `tz`
`America/Chicago`, `-06:00`. The Squarespace collection `/iowa-events` already exists (the Des Moines guide is in it).

## The split (Dec 10 2026)

17 live town pages with 100 live event pages (and 25 on the Des Moines guide), plus five live event pages with no town page (`city_path` NULL), four of them over;
the fifth (Noon Year's Eve Party in West Des Moines) is already a Des Moines card and the SQL points it at that guide. 67 event
pages were still running on December 11 by D1's end date and were downloaded; the importer built 43 cards and `ev_extra.py`
restored three it had left out. Newton, Ottumwa, Sioux City, Altoona, Amana, Ames and Waukee have no upcoming events; each still
lands in one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Des Moines (city guide) | `/iowa-events/des-moines/best-christmas-activities` | Ankeny, Altoona, Johnston, Waukee | +1 (30 to 31, 0.72 MB) | the northern and eastern suburbs, all within about 30 minutes; the Ankeny and Waukee events were already Des Moines cards, so only Coffee with a Cop and Santa in Johnston is new |
| Davenport and the Quad Cities | `/iowa-events/quad-cities/best-christmas-activities` | Davenport, Bettendorf | 12 | **under the 15-event floor**, kept because the Davenport town page is one of Iowa's most searched (516 impressions, 18 clicks) and the Quad Cities are the state's biggest metro after Des Moines; two cards are Rock Island, Illinois library events that were filed under Davenport (card `st` IL) |
| Cedar Rapids and Iowa City | `/iowa-events/cedar-rapids-iowa-city/best-christmas-activities` | Cedar Rapids, Iowa City, Amana | 12 | **under the 15-event floor**, kept because Cedar Rapids (480 impressions, 25 clicks) and Iowa City (413, 25) are two of the state's most searched town pages, 30 minutes apart on I-380 |
| Iowa (state guide) | `/iowa-events/best-christmas-activities` | Dubuque, Ames, Cedar Falls, Waterloo, Council Bluffs, Sioux City, Newton, Ottumwa | 15 own + 6 reused | Dubuque (566 impressions, the most of any Iowa town page) had 13 upcoming before the recheck and 8 after it, too few for a guide; Waterloo (412, mostly Waterloo, Ontario searches), Sioux City (337), Ames (278) and Council Bluffs (114) are single towns |

The state guide's weekend page and its title, H1 and description count every Iowa guide through `pool` (`poolTop: 50`); the Des
Moines weekend page ranks (445 impressions, 23 clicks), so the state weekend page leaves its events to it (`wkLeave`).

The state guide's post title must be **"Christmas Events in Iowa for Kids, Families and Couples (2026): Dubuque, Cedar Falls,
Council Bluffs and Every Region"** (Missouri lesson).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`fetch_pages.py`,
  67 pages and the Des Moines guide). `tools/regions/ev_import_state.py` (today = December 11) built 43 cards; `events_left.json`
  lists the three it left out, all restored by `ev_extra.py` into `events_extra.json`: Christmas in His Light (a nightly range the
  importer read as over), Letters to the North Pole (read as a copy of Fejervary's card because both link the same Davenport page)
  and the Superhero Christmas Rescue Mission (no about text; dropped later anyway).
- Host recheck (Dec 10): `recheck_hosts.py` with 3 seconds between hosts (`host_checks.json`), then a browser pass in our own tab.
  - Dropped (6): Pancakes with Santa at the Waterloo Convention Center (Eventbrite says Cancelled); four Goose and Giggles Play
    Cafe events in Dubuque (their product pages answer 404 and the cafe's site no longer lists them); the Treat-Filled Santa Craft
    at the Carnegie-Stout Library (capacity reached, waitlist only).
  - Verified in the browser: Holiday Nights at Brucemore (the event page linked the December 6 date of the series; the card now
    links the December 13 page, which lists 5 to 8 pm, $18).
  - Notes on cards: the Putnam's Saturday, December 19, 4 pm Polar Express showing is sold out (in the card's tip); Phoenix
    Theatres lists The Polar Express in Dubuque December 11 to 17.
  - Carried: none. Every other host page loaded and printed the card's dates.
  - Free flags: Coffee with a Cop and Santa (Johnston) and the December Holiday Scavenger Hunt (Dubuque) were stored as free but
    their hosts name no price; `ia-all.sql` sets `editions.is_free` and `page_detail.is_free` to NULL. Every other card matches D1.
- `ev_ia_all.py` fixes: card text for the two Five Flags Theater shows in Dubuque (their about text was one line), the remaining
  Holiday Nights dates, the Lindale Mall Santa and scavenger hunt date lines, the Hyatt Regency Coralville venue name.
- No new event pages this pass (no flagship event missing from the site). Next free event number unchanged; the Iowa block, if
  needed later, is `RTT-0099450` upward.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Quad Cities | Davenport | Family Museum Train Mountain (its page 67 impressions at 7.0) | Letters to the North Pole in Davenport | The Polar Express Pajama Party (685, 19 clicks at 5.7), Fejervary Holiday Lights (309, 9 at 7.0), the past Festival of Trees |
| Cedar Rapids and Iowa City | Cedar Rapids | Brucemore Holiday Nights | Skate with Santa in Cedar Rapids | Santa's Holiday Photo Experience at Lindale Mall (197, 12 at 5.0), Christmas in His Light (121, 4 at 7.3), A Christmas Carol at Theatre Cedar Rapids (87, 5 at 5.7), the TubaChristmas (48, 4 at 4.1) |
| Iowa | Iowa | The Nutcracker: Symphony of Lights in Dubuque | A Christmas Carol in Dubuque | Santa Photos at Kennedy Mall (35, 8 at 4.3), Reindeer Games in Cedar Falls (14, 5 at 4.2), the Des Moines guide's Holiday Promenade (1,901, 13 at 8.1) and Jingle in the Junction (1,856, 16 at 6.7), every region lead |
| Des Moines (existing) | unchanged | unchanged | unchanged | |

Statewide searches are Christmas trains ("polar express boone iowa" 367, "christmas train iowa" 353, "polar express iowa" 288),
which belong to the Iowa train guide and the Boone, Mount Pleasant and Hawarden ride pages. No parades are still to come, so no
guide is in `GUIDE_PARADE`.

## Open (pass 2 or follow-ups)

- A Dubuque guide next season, once it has 15 upcoming events (8 this year after the recheck); its town redirect would then move
  with `RTT_GUARD_FALLBACK`, as Ohio pass 2 did.
- The Quad Cities and Cedar Rapids guides are under the floor (12 each); revisit after Christmas.
- Brucemore's daytime "A Brucemore Christmas" tours run into December on its site, but its event page carries only November 27;
  fix that event page in its own pass.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | see the claim file |
| SQL | waiting for Matt: `tools/regions/ia/ia-all.sql` |
| Publish (coordinator) | after the SQL: the two region guides and the state guide created published (drafts do not hold), with a live guide post as the template; the Des Moines block saved from `pages/des-moines-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one it was built from (Dec 10: sha256 prefix `deefd6ef59d67a66`, 705,922 characters, post `6b12ad29b945da075b2d71d1`) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ia/`: `split.json`, `rows.json` (D1 rows), `fetch_pages.py`, `events_import.json`, `events_left.json`,
`events_extra.json`, `ev_extra.py`, `host_checks.json`, `recheck.json`, `ev_ia_all.py`, `reg_ia_base.py`, `reg_qc.py`, `reg_cr.py`,
`reg_ia.py`, `flagship_cards.py`, `mk_wk.py`, `gate.json`, `ia-all.sql`, `pages/`. Worker: `wk-cities/quad-cities-ia.js`,
`cedar-rapids-iowa-city-ia.js`, `iowa-ia.js`, the `guardMerge("ia", ...)` block in `index.js`, tests `iaredirects`,
`wk-city-*-ia` (`lib/iafixture.mjs`).
