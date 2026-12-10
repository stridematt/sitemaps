# Missouri: guides, split and status (state autopilot, Dec 9 2026)

Built under [state-autopilot.md](state-autopilot.md) in one pass: one PR, one SQL file (`tools/regions/mo/mo-all.sql`).
Scripts and data in `tools/regions/mo/`. The claim is `docs/agents/claims/2026-12-09-missouri.md`.

## The split

28 live town pages in D1 on Dec 9 (Kansas City, St. Louis and Springfield had already moved to their city guides).
The event pages were read from the Squarespace site domain (`?format=json` post bodies, 5 a minute); 50 of 134 were
already over by their own dates.

| Guide | Address | Towns it takes in | Cards | Why |
|---|---|---|---|---|
| Lee's Summit and the Kansas City Suburbs (new region) | `/missouri-events/kansas-city-suburbs/best-christmas-activities` | Lee's Summit, Independence, Blue Springs, Excelsior Springs, Parkville, Liberty, Gladstone, Smithville | 26 (25 upcoming) | The Kansas City guide is already 1.05 MB (60 cards); 26 more cards would pass 1.5 MB. Search demand: Blue Springs 410 impressions, Lee's Summit 156, Smithville 138 |
| St. Louis (city guide, existing) | `/missouri-events/st-louis/best-christmas-activities` | St. Charles, Wentzville, O'Fallon, Ballwin, Maryland Heights, Overland | +12 suburb cards (33 to 45, 0.74 to 0.86 MB) | Suburbs within about 30 minutes; the guide had room |
| Springfield (city guide, existing) | `/missouri-events/springfield/best-christmas-activities` | Ozark, Nixa | +0 | Both Ozark cards were dropped in the recheck (the city calendar event is gone); the town pages still merge into Springfield |
| Missouri (state guide, new) | `/missouri-events/best-christmas-activities` | Branson, Ridgedale, Joplin, Columbia, Carthage, St. Joseph, Jefferson City, Osage Beach, Climax Springs, Cape Girardeau, Neosho, Hannibal, and `/christmas-events/missouri` | 35 own + 3 reused from the suburbs guide | Branson and Ridgedale had 9 upcoming events after the import, under the 15-event rule, so Branson is on the state guide (and leads it). Its title, H1 and weekend page count every Missouri guide (`pool`) |

No new event pages: every flagship we looked for (Silver Dollar City, the Branson light shows, the Way of Salvation, Powell
Gardens, Christmas in the Park) already has one.

## Host recheck (Dec 9)

`host_fetch.py` (curl's own user agent, one page every 3 seconds) then a read of the raw text for the lead events and
partial date matches; Eventbrite pages by their own `isFree` and `availability` fields. Chrome was not reachable, so there
was no browser pass. `recheck.json`: 49 verified, 23 carried (403s, script-drawn dates, generic calendars; their event pages
were checked November 17 to 28, inside the gate's 30 days), 7 dropped, 5 no longer free.

Dropped: Breakfast with Santa at the Wentzville Fire House (sold out), Free Pictures with Santa at Modern Med West (sold
out), the two Ozark events (city calendar page gone), the Parkville library Santa program (page gone), Yaya's Alpaca Farm
(the link was a tourism listing, not the farm), Santa's Mailbox in Liberty (its own text says letters closed December 4).
Left out by the importer: 50 past, the Branson Polar Express (its event page 301s to the ride page), the Cape Girardeau
Breakfast with Santa (no host link), two duplicates of cards already on the Kansas City guide.

No longer free (the D1 flag goes to NULL in `mo-all.sql`): Hall of Trees and Lane of Lights in Excelsior Springs, the
Monett Christmas Parade, Sparkle in the Park in Carthage, the Gladstone library storytime.

## Head terms (Search Console, 28 days to Dec 9 2026)

Statewide searches are mostly Christmas trains ("polar express branson" and variants, about 1,600 impressions on the
Branson ride page) and Carthage's Way of Salvation lights (807 on its event page, position 4, 42 clicks; "carthage
christmas lights" 357). Since Dec 9 every event page is noindex (PR #984), so guides lead with the events people search by
name; `guideSkip` keeps out train rides and events that are over.

| Page | Head term | Title (built by the Worker) | Leads with |
|---|---|---|---|
| Kansas City suburbs guide | christmas events lee's summit | Lee's Summit Christmas Events 2026: 25 Activities, 6 Free | Christmas in the Park at Longview Lake ("christmas in the park lee's summit" 219, position 10, no clicks) |
| its weekend page | christmas events this weekend lee's summit | (weekend) | Powell Gardens Festival of Lights |
| Missouri state guide | christmas events missouri | Missouri Christmas Events 2026: 38 Kids Activities, 6 Free (whole-state counts live) | Trail of Lights at the Shepherd of the Hills, Branson |
| its weekend page | christmas events this weekend missouri | (weekend) | The Way of Salvation lights in Carthage |
| Kansas City, St. Louis, Springfield guides and weekend pages | unchanged | unchanged | unchanged; the state weekend page leaves their events to them (`wkLeave`: their weekend pages rank, 854, 633 and 392 impressions) |

## Status

| Step | Status |
|---|---|
| Split, import, host recheck | done Dec 9 |
| Guides, St. Louis suburb cards, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check runs on the live pages) |
| PR, SQL | done: #1008 merged and `mo-all.sql` run Dec 10 (D1: both guide rows live, no live `-mo` town pages left) |
| Publish | done Dec 10: both guides created published (cloned from the Kansas City guide), helper loaded fresh at main 14c0eb0; checked with `?format=json`. St. Louis saved with its 12 suburb cards after an IndexedDB backup (`rtt-sqsp-sync`/`backups`, key `mo-st-louis-before-suburb-cards-2026-12-10@6b12ac8673a745061b1b6250@1796407036330`), only after its stored block matched the one the cards were built on; the stored block now equals the committed file |
| Live check | done Dec 10, about 25 minutes after publishing: both guides and both weekend pages 200 and indexable (no `x-robots-tag`, no noindex), weekend pages opened twice; state guide 38 cards, title and H1 count the whole state (144 events, 37 free); suburbs guide 25 cards; weekend pages 32 (state) and 14 (suburbs) events this weekend; St. Louis 45 cards; Lee's Summit, St. Charles, Ozark, Branson, Joplin and `/christmas-events/missouri` land on their guides |
| Fixes found live | the state guide's description and the weekend breadcrumb said "this city" (the Worker reads the place from an H1 in the form "Christmas Events in <place> ..."): the post title is now "Christmas Events in Missouri for Kids, Families and Couples (2026): ...", saved Dec 10 and live. The state guide showed the suburbs' "this weekend" box: follow-up PR sets the wk-cities `state` to `/christmas-events/missouri` |
| Phone check | done Dec 10 at 390px, two loads each: CLS 0 to 0.005, no overflow; only small text is the site-wide bell count (`rtb-n`) and the box above (`phone.json`, `phone-notes.md`) |

## After the merge (done Dec 10)

1. Confirm the SQL landed: `SELECT path,status FROM pages WHERE path LIKE '/missouri-events/%'` lists both new guides live;
   no live `/christmas-events/*-mo` city rows left.
2. Create the two guides published (`RRP.createGuide`, template the Kansas City guide), files
   `tools/regions/mo/pages/kansas-city-suburbs-guide.html` and `missouri-guide.html`, at the merge SHA.
3. St. Louis: fetch post `6b12ac8673a745061b1b6250`, check its stored body still matches the one the cards were built on
   (updatedOn 1796407036330, sha256 prefix `586b1eb56e606a4b`), back it up to IndexedDB, then save
   `tools/regions/mo/pages/st-louis-city-guide-gated.html`.
4. Live check every guide and weekend page (weekend pages twice), the town redirects and `/christmas-events/missouri`,
   then the 390px phone check (`phone.json`, gate 11 of 11).
