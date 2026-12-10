# Kansas: guides, split and status (state autopilot, Dec 10 2026)

Built under [state-autopilot.md](state-autopilot.md) in one pass: one PR, one SQL file (`tools/regions/ks/ks-all.sql`).
Scripts and data in `tools/regions/ks/`. The claim is `docs/agents/claims/2026-12-10-kansas.md`.

## The split

19 live town pages in D1 on Dec 10 (Wichita and Topeka had already moved to their city guides). The event pages were read
from the Squarespace site domain (`?format=json` post bodies, one every 9 seconds); 37 of 96 were already over by their own
dates. The Wichita guide already carried the lead events of Derby, Towanda, Hutchinson and Hesston, and the Topeka guide
Lawrence's upcoming events (its parade and the Kansas Ballet Nutcracker), so those town pages go to them.

| Guide | Address | Towns it takes in | Cards | Why |
|---|---|---|---|---|
| Overland Park and Johnson County (new region) | `/kansas-events/johnson-county/best-christmas-activities` | Overland Park, Olathe, Lenexa, Shawnee, Leawood, Prairie Village, Kansas City (Kansas), Bonner Springs, Leavenworth | 33 (11 free) | The Kansas side of the metro. Overland Park is the most searched town page in Kansas (691 impressions, 29 clicks in 28 days); the Kansas City, Kansas weekend page had 695. Key `johnson-county`, not `overland-park`, so the guide never shares a place with the town page (California lesson) |
| Wichita (city guide, existing) | `/kansas-events/wichita/best-christmas-activities` | Derby, Towanda, Newton (with Halstead), Hutchinson, Hesston | +5 suburb cards (51 to 56, 0.93 to 1.01 MB) | Derby, Towanda and Newton are within about 30 minutes; Hutchinson's and Hesston's lead events were already cards on it |
| Topeka (city guide, existing) | `/kansas-events/topeka/best-christmas-activities` | Lawrence | +0 | Lawrence's two upcoming events (the parade, the Nutcracker) are already cards on it; the rest are over |
| Kansas (state guide, new) | `/kansas-events/best-christmas-activities` | McPherson, Manhattan, Emporia, Hays, and `/christmas-events/kansas` | 3 own + 13 lead cards | Its own towns had 3 upcoming events (Emporia and Hays none). It carries 9 lead events of the Wichita and Topeka guides (imported from their own event pages, rechecked) and 4 of the Johnson County guide. Its title, H1 and weekend page count every Kansas guide (`pool`) |

No new event pages: the flagships we looked for already have one.

## Host recheck (Dec 10)

`recheck_hosts.py` (curl's own user agent, one host every 3 seconds), then a read of the flagged pages' text.
`recheck.json`: dropped 6, carried 13 (403s, a PDF calendar, Instagram, ticket widgets, calendars that draw their dates with
script; their event pages were checked November 17 to 28, inside the gate's 30 days), and one date fix.

Dropped: Breakfast with Santa at Chateau Avalon (Eventbrite says Cancelled), the Turner library paint parties (every session
waitlist only), both Graham Cracker Cottages classes (registration full), the Kuns-Collier House tea parties (every Sunday sold
out), Santa visits at Twinkle at Stroud's (page gone). The Luminary Walk card keeps only the traditional walk nights the
Arboretum lists (December 11, 12, 18 and 19). Pancakes with Santa in Towanda was restored by hand (`events_extra.json`): the
importer took it for a copy of A Country Christmas on the same farm, and its event page's host link was a tourism blog, so the
card links the farm. No free flags to fix: no card's D1 row says free where its host does not.

## Head terms (Search Console, 28 days to Dec 10 2026)

Statewide searches are mostly trains ("christmas train kansas", "polar express kansas"), which belong to the train guide. Since
Dec 9 every event page is noindex (PR #984), so guides lead with the events people search by name; `guideSkip` keeps out
events that are over and train rides.

| Page | Head term | Title (built by the Worker) | Leads with |
|---|---|---|---|
| Johnson County guide | christmas events overland park | Overland Park Christmas Events 2026: 33 Activities, 11 Free | Holiday Lights on Farmstead Lane (2,631 impressions on its event page, 34 clicks at 5.5) |
| its weekend page | christmas events this weekend overland park | (weekend) | the Luminary Walk |
| Kansas state guide | christmas events kansas | Kansas Christmas Events 2026 (whole-state counts live) | Winfield Isle of Lights, which no other guide leads with |
| its weekend page | christmas events this weekend kansas | (weekend) | the Hutchinson Zoo's Holiday Lights |
| Wichita and Topeka guides and weekend pages | unchanged | unchanged | unchanged; the state weekend page leaves Wichita's events to Wichita's weekend page (669 impressions, `wkLeave`) and pools Topeka's (108) |
| Kansas City, Missouri guide | christmas events kansas city | unchanged | the Johnson County guide's title says Overland Park, not Kansas City |

## Status

| Step | Status |
|---|---|
| Split, import, host recheck | done Dec 10 |
| Guides, Wichita suburb cards, weekend settings, tests, SQL, gate | done Dec 10; gate 10 of 11 (phone check runs on the live pages) |
| PR, SQL | #1062 open; SQL `ks-all.sql` waits for Matt |
| Publish | after Matt runs the SQL (coordinator) |
| Live and phone checks | after publishing |

## After the merge

1. Confirm the SQL landed: `SELECT path,status FROM pages WHERE path LIKE '/kansas-events/%'` lists both new guides live; no
   live `/christmas-events/*-ks` city rows left.
2. Create the two guides published (`RRP.createGuide`, template the Wichita guide), files
   `tools/regions/ks/pages/johnson-county-guide.html` and `kansas-guide.html`, at the merge SHA. The state guide's post title
   is its H1 ("Christmas Events in Kansas for Kids, Families and Couples (2026): ...").
3. Wichita: fetch post `6b11d038c07f1965c323d7d6`, check its stored body still matches the one the cards were built on
   (updatedOn 1796338652272, sha256 prefix `c587c55a4ee31663`), back it up to IndexedDB, then save
   `tools/regions/ks/pages/wichita-city-guide-gated.html`.
4. Live check every guide and weekend page (weekend pages twice), the town redirects (Overland Park, Olathe, Kansas City KS,
   Derby, Hutchinson, Lawrence, McPherson) and `/christmas-events/kansas`, then the 390px phone check (`phone.json`, gate 11 of 11).
