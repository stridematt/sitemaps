# Arkansas: guides, split and status (state autopilot, Dec 10 2026)

Built under [state-autopilot.md](state-autopilot.md) in one pass: one PR, one SQL file (`tools/regions/ar/ar-all.sql`).
Scripts and data in `tools/regions/ar/` (copied from Kansas). The claim is `docs/agents/claims/2026-12-10-arkansas.md`.

**"-ar" is also Argentina.** About 150 Argentine city pages (`/christmas-events/navidad-con-ninos-<city>-ar`, place NULL or `AR/...`)
and Argentine event pages (`*-buenos-aires-ar`, places `AR-C/...`, `AR-B/...`) share the suffix. Only the Arkansas town pages below
(places `US-AR/...`, plus `rogers-ar`, which has no place) are in the split, the guarded merge and the SQL. `rfLiveCities` leaves
Argentina out of "-ar" (`AR_ARG` in `worker/src/region-footer.js`), and `worker/test/arredirects.test.mjs` checks that Argentine pages
and links stay put and their Christmas Live videos are never offered on an Arkansas guide. `/christmas-events/krismas-dubai-ar` is not
Arkansas either and is untouched.

## The split

16 live Arkansas town pages in D1 on Dec 10 (Little Rock had already moved to its city guide). 64 live event pages were read from the
Squarespace site domain (`?format=json` post bodies, one every 9 seconds); the 35 others had ended by their own dates. Arkansas is on
Central time (`America/Chicago`, `-06:00`). The `/arkansas-events` blog collection already exists (the Little Rock guide lives in it).

| Guide | Address | Towns it takes in | Cards | Why |
|---|---|---|---|---|
| Little Rock (city guide, existing) | `/arkansas-events/little-rock/best-christmas-activities` | Benton, Bryant, Conway, Maumelle, North Little Rock | +5 suburb cards (30 to 35, 0.70 to 0.75 MB) | all within about 35 minutes; Benton and Maumelle had no upcoming events. Conway gets its own weekend area |
| Fayetteville and Northwest Arkansas (new region) | `/arkansas-events/northwest-arkansas/best-christmas-activities` | Fayetteville, Springdale, Rogers, Bentonville | 19 | the I-49 corridor, about half an hour end to end; Springdale (373 impressions) and Rogers (337) town pages |
| Arkansas (state guide, new) | `/arkansas-events/best-christmas-activities` | Fort Smith, Jonesboro, Hot Springs, Searcy, Marion, West Memphis, Paragould, and `/christmas-events/arkansas` | 31 own + 6 lead cards | Fort Smith and Van Buren (13 cards) and Jonesboro (8) each fall under the 15-event floor; Hot Springs (1,382 impressions, the most searched Arkansas town page) has 4. Their towns are the state guide's own, and its title names them |

A Fort Smith and Van Buren region (13 cards, 855 impressions on the Fort Smith town page) was the one smaller guide the town page's
demand might justify; it stays on the state guide this pass, which names Fort Smith first in its H1.

## Events and checks

- `tools/regions/ev_import_state.py` built 57 cards (`events_import.json`). `events_extra.json` restores four the importer could not
  read (TheatreSquared's Every Christmas Story Ever Told Family Edition, Zing in the New Year at the Amazeum, Characters, Cocoa and
  Cookies in Searcy, the West Memphis Christmas Parade, which the importer took for a copy of its after party), each written from the
  host's page today. Pre-K Winter Crafts in Jonesboro was left out: the library's event page is now a different program.
  `events_lead.json` is the state guide's three Little Rock lead events, imported from their own event pages.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): dropped six (Stewart Family Christmas Lights: Eventbrite says
  sold out; Sweets with Santa in Fayetteville: full; Christmas Storytime at Full Sun Gifts: sold out; the Berryhill Park train rides in
  Searcy: host page 404; two copies: the SWEPCO Lights of the Ozarks page and Visit Bentonville's parade page). Thirteen carried
  (403s, script-drawn calendars, pages without every date). Library registration forms print a generic "exceeds maximum capacity"
  line on every event; those are not read as sold out.
- No longer free: Joy of Christmas in Rogers, Grinchmas at Kassi's Cookies in Conway, the Rock Creek light show in Little Rock (the
  church lists no price), and the West Memphis parade (the chamber's page does not say free). Their `editions.is_free` and
  `page_detail.is_free` go to NULL in the SQL. The Rock Creek card on the stored Little Rock guide still shows its old Free pill; it
  is left for the city guide's own pass.
- `ev_ar_all.py`: Lights of the Ozarks rebuilt from Experience Fayetteville's lights page (the event page mixed the parade and Light
  Night), first sentences written again for 31 event pages whose about text started mid-paragraph, no_free cards drop any sentence
  that calls them free, the Nutcracker Spectacular gets its four show times.
- No new event pages: the Arkansas flagships (Garvan Gardens, Lights of the Ozarks, GloWild, Christmas at the Park) already have one.

## Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Head term | Title (built by the Worker) | Leads with |
|---|---|---|---|
| Northwest Arkansas guide | christmas events northwest arkansas | Northwest Arkansas Christmas Events 2026: 19 Activities | Lights of the Ozarks |
| its weekend page | christmas events this weekend northwest arkansas | (weekend) | the Bentonville Christmas Parade |
| Arkansas state guide | christmas events arkansas | Arkansas Christmas Events 2026 (whole-state counts live) | Garvan Gardens Holiday Lights |
| its weekend page | christmas events this weekend arkansas | (weekend) | the Van Buren Christmas Parade |
| Little Rock guide and weekend page | unchanged | unchanged | GloWild; the state weekend page leaves Little Rock's events to it (`wkLeave`) |

Statewide searches are mostly Christmas trains ("van buren christmas train" 347 at 4.2 with 41 clicks), which stay with the train guide
and the ride pages (`guideSkip`). The Hot Springs, Jonesboro, Springdale and Rogers parades are over, so no guide uses a parade word.

## Status

| Step | Status |
|---|---|
| Split, import, host recheck | done Dec 10 |
| Guides, Little Rock suburb cards, weekend settings, tests, SQL, gate | done Dec 10; gate 10 of 11 (phone check runs on the live pages) |
| PR, SQL | PR open; SQL `ar-all.sql` waits for Matt |
| Publish | after Matt runs the SQL (coordinator) |
| Live and phone checks | after publishing |

## After the merge

1. Confirm the SQL landed: `SELECT path,status FROM pages WHERE path LIKE '/arkansas-events/%'` lists both new guides live; no live
   Arkansas town rows left (`place_id LIKE 'US-AR/%'` plus `rogers-ar`); every Argentine `-ar` page still live.
2. Create the two guides published (`RRP.createGuide`, template the Little Rock guide), files
   `tools/regions/ar/pages/northwest-arkansas-guide.html` and `arkansas-guide.html`, at the merge SHA. The state guide's post title is
   its H1 ("Christmas Events in Arkansas for Kids, Families and Couples (2026): Fort Smith, Hot Springs, Jonesboro and Every Region").
3. Little Rock: fetch post `6b12adccf7c6881627b07c55`, check its stored body still matches the one the cards were built on
   (updatedOn 1796407043424, sha256 prefix `978d32637a241b8a`), back it up to IndexedDB, then save
   `tools/regions/ar/pages/little-rock-city-guide-gated.html`.
4. Live check every guide and weekend page (weekend pages twice), the town redirects (Fayetteville, Rogers, Conway, Fort Smith, Hot
   Springs, Jonesboro) and `/christmas-events/arkansas`, a few Argentine pages (still 200, no redirect), then the 390px phone check
   (`phone.json`, gate 11 of 11).

## Pass 2: Fort Smith and Van Buren (Dec 10 2026)

Matt, Dec 10 4:42 pm PT: "make sure we didn't get lazy here". Pass 1 left Fort Smith and Van Buren (13 cards) on the state guide as
the one smaller guide the town page's demand might justify; Matt has since accepted 12-card guides with search demand, so it is
built. One PR, one SQL file (`tools/regions/ar/ar-pass2.sql`); nothing published by this agent.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Fort Smith and Van Buren | `/arkansas-events/fort-smith/best-christmas-activities` | fort-smith | 13 on December 12 (6 free) | the Fort Smith town page is the state's second most searched (812 impressions, 25 clicks at 7.1 in 28 days); under the 15 floor, so said here |
| Arkansas (state guide, rebuilt) | `/arkansas-events/best-christmas-activities` | jonesboro, hot-springs, searcy, marion, west-memphis, paragould, `/christmas-events/arkansas` | 26 (with the Little Rock, Northwest Arkansas and two Fort Smith lead cards) | keeps Garvan Gardens as its landmark; its weekend page now leads with Christmas at the Park in Jonesboro and pools the Fort Smith guide |

- Key `fort-smith-area` (place `US-AR/fort-smith-area`, placeholder base `/christmas-events/fort-smith-area-ar`).
- Redirects: `fort-smith` moves in the Arkansas `guardMerge` block; `RTT_GUARD_FALLBACK` keeps it on the state guide until the new guide
  answers 200 (`arredirects.test.mjs`).
- Head terms: "christmas events fort smith" to the new guide, which leads with Christmas at the Parks ("van buren christmas lights" 51);
  its weekend page leads with the Van Buren parade on December 12. Train searches ("van buren christmas train" 341, 41 clicks) stay with the
  train guide and ride pages (`guideSkip`).
- Thin after the first weekend: by December 19 the guide has about 5 events still to come (the park lights, the Creekmore train, Santa at
  Central Mall, the library craft and Noon Year's Eve). It is built for the town page's search demand.
- No new event pages. Gate 10 of 11 (phone check on the live pages).
