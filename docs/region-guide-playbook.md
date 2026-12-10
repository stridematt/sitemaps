# Region guide playbook (Dec 9 2026)

> The complete, step-by-step guide with code for a whole state (regions, state flagship, weekend pooling, redirects,
> breadcrumbs) is [state-build-guide.md](state-build-guide.md). This file is the shorter per-region record.

How a **region guide** and its **today-and-this-weekend page** are built, checked, written and released. Roanoke and the
Blue Ridge (`/virginia-events/roanoke-blue-ridge/best-christmas-activities`) is the worked example; every step below
was done on it, in this order, with the PR that did it. Use this for Northern Virginia, Hampton Roads, the Virginia
state flagship and any later region.

Related: [virginia-regions.md](virginia-regions.md) (which towns go where), [weekend-page-playbook.md](weekend-page-playbook.md)
(weekend pages in general), [city-flagship-playbook.md](city-flagship-playbook.md) (city guides),
[weekend-cities/roanoke-blue-ridge-va.md](weekend-cities/roanoke-blue-ridge-va.md) (the Roanoke settings).

## Standing rules (Matt)

- **Accuracy over volume.** Every event is checked on its host's own page (or the host's ticket calendar) before it
  goes on a page: 2026 date, every session's start time, price, ages only if the host states them, address, and
  coordinates. No 2026 date, no listing. Nothing already past. Past events stay in the database; only listings change.
- "No price listed" is not free. Free only when the host says free.
- Never invent a fact: no hours, no days, no "on Thursday" emails, no "every train museum in the state".
- Voice: Matt and Kelsey, for parents with kids, couples on a date night, and the whole family. Specific, plain, warm.
  No em or en dashes, no exclamation marks, no "magical"/"magic", none of the stock phrases in the voice check. Never
  claim we attended. Never name or age the kids.
- New pages stay out of Google (`RTT_NOINDEX`, `FLAGSHIP_HOLD`) until Matt reviews them. Matt requests indexing
  himself; agents hand him the URLs.
- Matt merges PRs and runs all D1 write SQL (one command from `cd ~/sitemaps && ...`). Agents read D1 only.
- No user-agent spoofing when fetching host pages. Use Matt's Chrome tab (one tab, reused) or Firecrawl.
- Don't make the page heavy: one element on the page and copies made in the browser, never the same block 55 times.

## 1. Research and data (tools/regions/va)

| File | What it is |
|---|---|
| `ev_br.py` | Every event on the guide: name, town, type tags (`ty`), venue, street, ZIP, lat/lng, dates `d`, `when`, cost, free, ages, body, parent tip, host, source URL, sign-up. Comments say why anything was left off. |
| `reg_br.py` | The region: key, name, `short`, `say` (the name people say, "Roanoke"), SEO title, prose (lede, how-to, day plans, trains, history, FAQ). |
| `blue-ridge-ledger.json` | The research ledger. |
| `events/*.json`, `pages/*.html` | New event pages (`mk_evjson.py`, then `build_listed.py` in Python 3.12). |
| `blue-ridge-region.sql` | Places, the region's two `pages` rows, venues, events, editions, occurrences, event pages, page_detail, page_listings. |

**Dates (`d`)** are `[date, start, end, last_date]`. Get them exactly right, because the weekend page reads them:
- **One date per open day** when the host's schedule has gaps. Illuminights runs select nights, so it gets 20 single
  dates from its Showpass calendar, not one range from Nov 21 to Jan 3. A range made the weekend page say "also open
  today" on closed nights.
- **Split a range where the hours change.** Valley View Mall's Santa is noon to 7 pm to Dec 10, then 11 am to 8 pm
  Monday to Saturday, so it gets one range plus a dated row per day. A single range made Saturday say "until 7 pm".
- Several sessions on one day are several rows (Fishburn Mansion: 6:30 and 8 pm on Dec 10 and 11).
- The guide's date label ends at the **last** date of all rows.

**Recheck before review.** Recheck the coming week's events on their hosts' pages the night before review. On Dec 9 two
of 28 had changed. Library calendars (LibCal, librarycalendar.com) can be read for several events at once from one
same-site page in the Chrome tab. Ticket calendars (Showpass) show open nights in the date picker. Don't call their
APIs.

**Stored events** (already in D1 from earlier work) are brought to the host checks by `mk_fix_region.py ev_<key> <out.sql>`
(Northern Virginia, Dec 9): venue and coordinates, edition dates, price, source, free flag (1 only where the host says
free, NULL where it lists no price), and the coming dates (stored rows from today on that the host no longer lists are
removed; past rows are never touched). Test both SQL files on an in-memory SQLite copy of the schema before handing them over.
Since Hampton Roads (Dec 9) an edition keeps its earlier start date. A region whose searches are mostly parades goes in
`GUIDE_PARADE` with `paradeLocal` (its towns) and `paradeFirst` (the parades to name first) in its wk-cities file.
`build_region.py` rebuilds the share popup's event data and hashtag from the page's own cards; check a new build with
`grep -c Roanoke` (0 outside links) before publishing.

**SQL** is generated by `mk_region_sql.py reg_br <first event number> <out.sql>`:
- Reuses existing venues: `INSERT OR IGNORE` on (norm_name, place_id), then `UPDATE ... lat/lng WHERE lat IS NULL`. A
  plain insert failed on Gainsboro and Mt. Pleasant libraries and D1 rolled back the whole file.
- For a few added events, write a **delta file** (`blue-ridge-fishburn.sql`), not a rerun of the whole file.
- Fill `page_detail.is_free` for every listed event the host calls free (`blue-ridge-free.sql`). The guide's title
  counts free events from the database, so 16 blank flags made it say "29 Free" while the cards said 45.
- When a date fix replaces an occurrence row, say so in the SQL comment (`blue-ridge-illuminights.sql`).

New event numbers for Virginia regions start at `RTT-0099001`; Roanoke used 99001 to 99019 and Northern Virginia 99020 to
99027, so the next region starts at `RTT-0099028`. After the Virginia state flagship (RTT-0099028 to RTT-0099030) the next free number is `RTT-0099031`. North Alabama used RTT-0099031; Mobile and the Gulf Coast used RTT-0099032 and RTT-0099033; the Alabama state guide RTT-0099034 and RTT-0099035; Ohio pass 2 (Dayton and Toledo, Dec 10 2026) used RTT-0099036 to RTT-0099040; next free `RTT-0099041`.

## 2. The guide page (build_region.py)

`python3 build_region.py reg_br <out.html> pages/<key>-guide.html` builds from the Roanoke guide's skeleton and **writes
the stored block itself** (the sign-up gate wrapper through its own closing `</div>`). It refuses to write a block whose
div, section, details or list tags don't balance. A stray `</section>` once closed Squarespace's page section and pushed
the FAQ and the nearby-cities strip out of the post (PR #835).

What the builder does:
- Cards grouped by town; filter chips; gate counts; calendar planner; day plans; trains; history; FAQ; full JSON-LD
  (BlogPosting, BreadcrumbList, ItemList, FAQPage, Person, an Event per listing with geo and schedule).
- **Region name, once:** `ROA()` rewrites the skeleton's Roanoke wording in **one regex pass**. Chained replaces rewrote
  their own output into "Roanoke and Blue Ridge and the Blue Ridge and the Blue Ridge" (PR #838). Wording: "in and
  around Roanoke", "Roanoke-area Christmas events". The full region name went from 127 visible uses to 17.
- **Counts in copied text:** the skeleton's share captions carried the old guide's "28 events, 17 free". `ROA()` now
  rewrites them from the guide's own counts. When reusing a skeleton, search it for numbers.
- **No repeated stock lines:** FAQ answers end with that event's own parent tip, not one sentence eight times. The
  per-card sign-up line names the card's town in four wordings.
- No "magical"/"magic" in template strings (`ROA()` list).

Publish in the Squarespace admin tab: GET the post through `/api/content/blogs/<collection>/text-posts/<id>`, check
`urlId`, put the stored block from `raw.githubusercontent.com/<sha>/...` into
`body.layout.rows[0].columns[0].blocks[0].value.html`, PUT it. New event posts are cloned from a template post
(`dinner-with-santa-roanoke-va`): set title, urlId, `publishOn` now minus 60 s, body, `excerpt.html` (never
`excerpt.raw`), and seoData. Publish anything that links to a new anchor or page only **after** the worker change that
creates it is live.

## 3. Worker settings for a region (worker/src/wk-cities/<key>-va.js)

The region's weekend settings file holds everything the worker needs. Add the region **last** in `wk-cities/index.js`;
a region added mid-list shifted other cities' wording and broke the cross-city uniqueness test.

| Setting | Roanoke value | Used for |
|---|---|---|
| `base` | `/christmas-events/roanoke-blue-ridge-va` | Placeholder old address (never a page). The region's SQL adds a `gone` row there and a `live` `main` row at the guide, both on place `US-VA/roanoke-blue-ridge`, so `MOVES` joins them. |
| `short` | `Roanoke` | FAQ questions ("in Roanoke this weekend"); 14 characters at most |
| `seo` | `Roanoke Area` | Titles ("Roanoke Area Christmas Parades & Events 2026: 55 Activities") |
| `inName` | `the Roanoke Area` | "in ..." titles and the weekend h1 ("15 Christmas Events in the Roanoke Area Today and This Weekend") |
| `say` | `Roanoke` | The weekend page's sentences. The breadcrumb and structured data keep the full region name (`cityFull`) |
| `placeWord` | `region` | "spread across 6 parts of the region" |
| `stayCity` | `Roanoke, Virginia` | Viator search term; a parade "in" the city counts as local |
| `landmark`, `demand` | City of Roanoke Christmas Parade; parades, Dickens, Illuminights ... | Which events titles and descriptions name first |
| `stay22`, `stay` | Downtown Roanoke map; hotel areas by ZIP | Weekend hotels |
| `footer` | stayH/P, todoH/P, todoTerm, state `-va`, stateName, links | The guide's bottom section (section 5) |
| `areas`, `order`, `unit` | Seven areas by ZIP, unit `area` | Weekend page area filter ("Pick an area") |

Worker lists to add to in the same PR: `flagship-pages.js` (guide path), `FLAGSHIP_HOLD` and `RTT_NOINDEX` (guide,
`/this-weekend`, every new event page), and `GUIDE_PARADE` when Search Console shows parade searches at 14% or more of
the area's impressions.

Region-specific worker behavior (all generic, keyed by settings):
- Every `wk-cities` base is in `MD_PAGES`, and `healerFor` treats it as a city page even though the placeholder was never
  crawled. Without these, the weekend page answered 404, then 302 (PRs #830, #832).
- `wkParadeLocal` also checks the plain city name from `stayCity` (PR #836).

## 4. SEO from Search Console (Supermetrics)

Pull `GW` for `sc-domain:rallytakesthetrain.com`, last 28 days, with queries matching the region's towns and landmarks,
by query and by page:
- Roanoke: parades were about 60% of impressions (Salem 225, Blacksburg 215, Christiansburg 138, Lynchburg 59,
  Bedford 15), so the guide joined `GUIDE_PARADE`. Its title and h1 lead with parades.
- "polar express train ride roanoke va" (282) had no licensed ride in the region, so the name stays out of titles (Nov 2
  rule: only where a licensed ride runs).
- Guide and weekend page must not compete. The guide targets the season and its biggest intent ("Christmas Parades &
  Events 2026"); the weekend page targets "today and this weekend"; each event page targets its own name.
- Hampton Roads (Dec 9): parades again led (Chesapeake ~480, Portsmouth ~240, Smithfield ~190, Yorktown ~100, Suffolk
  and Hampton ~70 each), but the region's name is in no parade's name, so `paradeLocal` (its towns) makes them count as
  local and `paradeFirst` puts Suffolk, then Smithfield, first. Title "Hampton Roads Christmas Parades & Events 2026: 45
  Activities"; h1 "... (2026): Christmas Parades, 45 Activities and Things to Do, 13 Free"; description names the Suffolk
  Holiday Parade and Busch Gardens Christmas Town. The weekend page leads with a different event (`wkLandmark`, the
  Newport News Park lights). A `wkLandmark` or `landmark` name made only of generic words ("Celebration in Lights") is
  dropped by `mdPlainName`, so give it a place word; a `landmark` name that appears on another city's page (Richmond lists
  "Christmas Town at Busch Gardens Williamsburg") fails the FAQ leak check, so name it the way people search ("Busch
  Gardens Christmas Town").
- Check the guide's title and description before the post exists: wrap the stored block in a page with the canonical and
  run `guideSeo` (the Hampton Roads PR used a small script with `loadAllMoves` and `freezeClock` from `test/lib/wkfixture.mjs`).
- Event titles drop whole parts to fit 60 characters and descriptions end at a sentence (`mk_evjson.py` `ttl`, `cut`).
  Eleven titles had been cut mid-word ("... Winter Wonder Lab 20") and were fixed in Squarespace.

## 5. Bottom of the guide (worker/src/region-footer.js, PR #843)

Before the nearby-cities strip (`nav.rtt-nb`), every region guide with a `footer` setting gets:
1. **`#hotels`**: a heading and a short note in Matt and Kelsey's voice about where to stay, with the Stay22 map
   (`wkStay22` fills the first `.rtt-wk__stay`).
2. **Things to book**: Viator's dynamic widget (`W-ee67ff2c-6488-4e1e-83bb-0b0d8e7f0a0b`, partner `P00336553`) on the
   region's `todoTerm`, for the next few days, with copy for that place.
3. **"More Christmas in <state> from Rally"**: the state's links (Christmas train rides in the state, the local train
   museum, the state's train museums, Christmas Eve services, the state events page, the other city guides), each checked
   live with a 200. Under them, **Christmas Live in each of the state's cities with videos**, the region's own city
   first, read from the globe at render time. Christmas Live has no state view; these `?city=` buttons are the shortcut,
   and the page's Christmas Live rewriter leaves `?city=` links alone.

The weekend page gets the links block (it already has its own hotels and booking slot).

**Place-to-stay button** (PRs #843, #847): one `<template>` and a short toggle listener. When a family opens a card
(`section.rtt-pe-ride`), a copy of "Looking for a place to stay?" goes in after that card's details link, linking to
`#hotels`. Never put the button in every card's HTML (55 copies were 12 KB).

**Booking cards with no offers** (PR #834): when FareHarbor and Viator have no Christmas items near the region, the
guide's "Book ahead" slot and the weekend page's booking slot show the Viator widget for `stayCity`. On the weekend
page it shows only when the offers were read and came back empty.

## 6. Checks before handing a page to Matt

Run all of these and report the numbers:
- **Events vs ledger:** every Event in both pages' JSON-LD matched against `ev_br.py`: date, start time, free flag,
  price, coordinates. Weekend page: every event sits under a day it runs; every visible start time matches.
- **Hosts:** the coming week's events rechecked on their hosts' pages.
- **Markup:** one h1; no duplicate ids of our own; alt on every image; labelled buttons and links; no broken `#`
  anchors; tags balance in the stored block.
- **Phone:** load each page in a 390 px iframe in the Chrome tab: no sideways scroll, no tap target under 24 px, no
  readable text under 12 px; the Viator widget and the Stay22 map fit the column. (Window resizing doesn't work in that
  Chrome; the iframe does.)
- **Links:** every internal link returns 200 (`/account` 307 and Cloudflare's email-protection 404 are expected).
- **Voice:** count the full region name, scan for the stock phrases, list sentences repeated more than twice, and read
  the page top to bottom.
- **Uniqueness:** five-word shingles. Guide vs weekend page (Roanoke: 97% and 99% unique); weekend page vs every other
  city (`wkcity` test, 80% floor); guide vs the old city guide it replaces (overlap should be only site template).
- **Breadcrumbs** (PR #846): guide Home > Christmas Events for Kids > State > Region; weekend page adds "This weekend"
  and names the guide in full; event pages State > Region > event, like NYC's.
- **Live after each deploy:** title, h1, robots `noindex, follow`, Event count, train links, Christmas Live links, the
  widget, the map, and the button on an opened card.

## 7. Release (after Matt approves)

Only guides and weekend pages are indexed for now (Matt, Dec 9 2026, to avoid a manual action): event pages stay in
`RTT_NOINDEX`. Never request indexing in Search Console.

1. Remove the guide and its weekend page from `RTT_NOINDEX` and the guide from `FLAGSHIP_HOLD`, in a PR of their own.
   New event pages stay held.
2. Note the release in `docs/weekend-cities/<key>-va.md` and the status line in `virginia-regions.md`.
3. After the merge (about 5 minutes for the worker caches), check both pages live: no `noindex` in the X-Robots-Tag
   header or the robots meta, title, h1 and description as built.
4. Later, with Matt: `RTT_REDIRECTS` for member towns, the `city_path` and `page_listings` move, older event pages.

## The whole flow, as run for Hampton Roads (Dec 9 2026)

1. Ledger of stored events (`hr-ledger.json`), D1 query for venues and coordinates, recheck the biggest events on their
   hosts' pages. New events only for a major event that is missing (none was).
2. `ev_<key>.py` (cards, per-day rows, no future range rows) and `reg_<key>.py` (picks, day plans, trains, break week,
   history, FAQ). Every link checked live from the Chrome tab (`fetch` with `redirect: 'manual'`; curl gets 403).
3. Search Console via Supermetrics (section 4), then the wk-cities file, test and doc.
4. `build_region.py`, then `mk_region_sql.py` and `mk_fix_region.py`; dry-run both SQL files on an in-memory schema.
5. PR held from Google. Matt merges and runs the SQL.
6. Create the guide post from the Squarespace admin tab: copy an existing region post's object, set `title`, `urlId`,
   `seoData` and `excerpt.html`, put the stored block from the merged commit in the code block, and POST it to the
   collection's text-posts.
7. Wait about 5 minutes, then check both pages live (section 6). Matt reviews.
8. Release PR (section 7).

## PRs (Roanoke and the Blue Ridge, Dec 8 and 9 2026)

| PR | What |
|---|---|
| #828 | Region guide, weekend settings, 16 event pages, SQL, hold |
| #830 | Weekend page 404: every wk-cities base in `MD_PAGES`; Fishburn Mansion and Eureka Park events; cut titles fixed |
| #832 | Weekend page 302: `healerFor` treats wk-cities bases as city pages |
| #834 | Viator widget when a page has no bookable offers |
| #835 | Guide layout (history section closed twice), stored block balance check, free flags SQL |
| #836 | Titles, descriptions and h1s from Search Console; `inName`; `GUIDE_PARADE` |
| #838 | Host-checked fixes (Illuminights nights, Valley View hours), voice (`say`, `placeWord`, a/an, `ROA()` one pass, FAQ tips) |
| #843 | `#hotels` with Stay22, Viator, Virginia links and Christmas Live by city; place-to-stay button as one template |
| #846 | Weekend breadcrumb names the guide in full |
| #847 | Place-to-stay button finds the guide's card sections |
