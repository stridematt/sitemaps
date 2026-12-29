# City guide refresh playbook (Christmas events guides)

Matt, Dec 19 2026: refresh every `/<state>-events/<city>/best-christmas-activities` guide one at a time so each is
accurate for Christmas week, written in a real family voice, at least 85% unique, and safe from spam or manual action
flags. After each guide, add what you learned here in a PR and move on. Done so far: Chicago, Los Angeles, San Diego,
New York City, San Jose, San Francisco, Seattle, Denver, Jacksonville, Sacramento, West Palm Beach, Atlanta, Charlotte, Fresno, Salt Lake City, Baltimore, Kansas City, Nashville, Santa Rosa, Greensboro, Dallas, Fort Myers, Boston, Louisville, New Orleans, Houston, Wichita, Cleveland, Milwaukee, Sarasota, Tampa, Akron, Albuquerque, Portland, Tucson, Columbus, Las Vegas, Waukegan, Detroit, Grand Rapids, Naperville, Raleigh, Tacoma, Richmond, Shreveport, Philadelphia, Pittsburgh, Plano, St. Louis, Lancaster, Memphis, Winston-Salem, Cincinnati, Riverside, Baton Rouge, Corpus Christi, Durham, Phoenix, Knoxville, Saint Paul, Aurora, Port Orange, Reno, Savannah, Little Rock, Oklahoma City, Omaha, Stockton, Chula Vista, Fort Worth, Lansing, Port Saint Lucie, Springfield MO, Birmingham, Buffalo, Hartford, Montgomery, South Bend, Syracuse, Des Moines, Scottsdale, Gainesville, Virginia Beach, Athens, Minneapolis, Mesa, Norfolk, Topeka, Madison, Green Bay, Long Beach, Tulsa, Janesville, El Paso, Lincoln. Next: the list Matt sent on Dec 19, largest first (San Jose, San Francisco, Seattle, Denver,
Jacksonville, ...).

Personal "From our family" notes are only for places Matt and Kelsey have been. Never write one for another city.

## 0. Before you start

- Claim file in `docs/agents/claims/` (`YYYY-MM-DD-<city>-refresh.md`).
- Find the post ids in the admin tab: `fetch('<path>?format=json-pretty')` gives `.collection.id` and `.item.id`.
  Keep them in window variables, never print them.
- Fetch the stored page from the shell (no Worker):
  `curl -s -o page.html "https://rally-takes-the-train-site.squarespace.com/<path>?nc=$RANDOM"`.
  The shell cannot reach www (403). Check the live page in Chrome.
- **Check `wysiwyg.source` equals `body...blocks[0].value.html`.** On NYC they differed (the published html had a
  $15 snow slide, the source $7). The live page renders `html`. Set source = html before any edit, with a backup.

## 1. Archive, then remove ended cards

1. `tools/archive/archive_guide.py` writes the SQL of every card (PR, Matt loads it). `--status` is `id=removed:note`.
2. `remove_ended_browser.js` removes cards whose last date is before today. `FREE_REMOVED` = stored free count minus
   live free count from the archive.
3. The removal script misses a visible FAQ `<details>` that has attributes. Use `<details\b[^>]*>`.

## 2. Recheck every card that is still on the page

- Search the host's own page for each card (web search is fine for dates, then open the host when results disagree).
- Rewrite "When" lines that list old single dates (NYC Bryant Park listed Oct 28, Club Santa Nov 28 and a Dec 1
  lighting). Say what runs now and until when.
- Stamp each confirmed card `checked <time datetime="YYYY-MM-DD">Month D, YYYY</time>`. Leave older stamps alone if you
  could not confirm the card again. Do not invent a check.
- Cost lines: when a host shows tiered or changing prices (Stella 34 Breakfast with Santa), say the tier depends on
  the booking page instead of quoting a stale number.

## 3. Stale prose outside the cards (where ended events hide)

Every guide had stale text in the same places. Check all of them:

| Place | What went stale |
|---|---|
| Intro lede | "coming up" events that already happened |
| Quick answers box | Club Santa, parade, tree lighting |
| "What Rally found" summary | counts and "rechecked Dec N" date |
| How we'd plan + `#rtt-days` day plans | ended stops; update the matching TouristTrip schema (ids like `trip-family`) |
| Sensory section | single dates that passed |
| History and traditions | "opens Nov 14" in future tense |
| Train notes | "only seats left Dec 18" style lines |
| **Second FAQ (stored "questions parents ask")** | Counts like "53 events, 23 free" and past dates. The Worker hides it visually but **keeps it in FAQPage schema**, so Google still reads it. Fix both copies. |
| ItemList schemas | stops for removed cards, including the train list (NYC kept the Dec 4 NYBG Family Party) |
| `seoData.seoDescription` | "60 events, fact-checked Dec 3" (Worker rewrites the live meta, but keep stored honest) |
| Share script strings | "There are 53 Christmas events ... 23 of them are free" |

Count claims: recompute from the cards (Event nodes): total, free (from the live title), Christmas Eve or later
(endDate >= Dec 24), Santa (name or description mentions Santa), ticketed = total minus free. When a number cannot be
computed, rewrite the sentence without it.

## 4. Trust and spam checks

- Remove: email gate, "Look inside the book" flipbook, "min read", "Rally's promise to parents" (`aside.rtt-vf`) and
  "Meet Rally / The corgi behind this list" (`aside.rtt-meet`). The Worker hides the last two anyway; they were 100%
  shared across guides and pulled uniqueness down. Keep the Rally Shop gift box.
- "We last checked every listing on November 4" style lines claim a site-wide check. Say each listing shows its own
  check date.
- Voice: no dashes, no exclamations in prose (¡Buen Día! is a title), never "magic" or "magical" outside an event's
  own name (NYC had "Keep the Christmas magic going"), no stock AI phrases
  (`tools/guides/audit_guide.py` lists them: holiday magic, elevate, nestled, vibrant, unforgettable ...).
- `&#x27;` inside JSON-LD breaks matching. Replace with `'`.

## 4b. Coordinates (every event and the page)

Matt, Dec 19 2026: every event's place has latitude and longitude, and the page's schema has the city's coordinates.

1. On the live page in Chrome, list every Event node whose location has no `geo` (name, street, town, ZIP).
2. Look each address up on OpenStreetMap from that tab (Nominatim, `format=jsonv2`, `countrycodes=us`, one request a
   second): first `street=` + `city=` + `state=` + `postalcode=`, then without the ZIP, then the venue name with the
   town. Accept a result only when the ZIP or town matches and, for a street hit, the house number is in the result.
   A wrong ZIP on our card with the right house number is fine (the Athenaeum, Macy's State Street).
3. What is left (no house number, intersections, "1200 block of", a name in the street field) goes by its landmark:
   "The Rink at Rockefeller Center", "Greeley Square", "Metropolitan Opera House". Never guess a number. An event with no
   single place (the CTA Holiday Train across Chicago) takes the city's coordinates.
4. Check every result is within about 100 km of the city (Campo at 66 km is real), then write
   `geo: {"@type":"GeoCoordinates", latitude, longitude}` into each Event's `location` Place in the stored post.
5. Give the page's BlogPosting and WebPage nodes in the stored post a `contentLocation` Place with the city's
   coordinates (rally-events D1 `places`, e.g. `US-CA/san-jose` 37.3394, -121.895). Squarespace's own small Article node
   can't be edited from the post: the Worker copies the page's contentLocation onto it (`pagegeo.js`, PR #1491).
6. `audit_guide.py` reports `events_without_coordinates` (must be 0) and `page_location` (every node "geo"); the live
   audit reports `noCoordinates` and `pageLocation`. Cards the Worker adds from D1 (NYC's Wollman Rink) take their
   coordinates from D1, so check the live page too.
7. Moving data between Chrome tabs: window variables reset on a new origin. Carry the results in the URL hash to the
   admin tab, keep them in localStorage there while saving, then clear both.

Done Dec 19 for Chicago (39 added), Los Angeles (27), San Diego (31), New York City (30) and San Jose (15): 142 events.

## 5. Ads (Mediavine)

- First ad after the intro: PR #1483 (`lede()` in `worker/src/mediavine.js`) moves any `aside.rtt-ad--mv` before
  `p.rtt-post__lede` to after the lede and its `p.rtt-fam` notes. `audit_live.js` reports `ads.beforeLede`.

## 6. Uniqueness (target 85%)

`python3 tools/guides/uniqueness.py page.html other1.html ...` (8-word phrases, against other stored guides). It prints
the most shared sentences. NYC: 84.7% before, 85.6% after removing the two shared boxes. Most of what stays shared is
card labels (Host, Address, sign-up lines) and the shop and footer, which are template UI, not prose.

## 7. Save safely

Back up to IndexedDB `rtt-sqsp-sync` / `backups` before each PUT, set `authorId` if missing, PUT with `X-CSRF-Token`
from the crumb cookie, check card count and that every JSON-LD block parses before saving, re-read after.

## 8. Final audit before moving on

1. Stored: `python3 tools/guides/audit_guide.py page.html --today YYYY-MM-DD --gone gone.json`.
2. Live (after the ~10 minute Worker cache): run `tools/guides/audit_live.js` in the guide's tab. Expect 0 bad
   schema, 0 ended, 0 stopsMissing, 0 noCoordinates, every pageLocation "geo", no schemaOnly FAQ that is stale, no stale sentences, gate 0, book false.
3. Add the city to the morning archive task so ended events keep coming off every day.
4. Give Matt the URL with 5 keywords. Agents never request indexing; Matt decides whether to.

## Per-city learnings

- **San Diego** (Dec 19): family notes from Matt; Lakehouse card copied from North County; Polar Express Immersive
  removed (could not confirm); intro, FAQ, summary, plans rebuilt.
- **New York City** (Dec 19): source/html mismatch; 24 ended cards removed; Bryant Park, A Christmas Carol and Stella 34
  rewritten; Club Santa leftovers in the Bryant Park card; second FAQ counts were 53/43/23 from an older build; the
  Family Party stop stayed in the train ItemList; two shared boxes removed for uniqueness (85.6%).
- **San Jose** (Dec 19): 52 of 73 cards had ended (21 left); archive PR #1488. The removal script missed the Holiday
  Spectacular Event node because its card id (`ev-holiday-spectacular-san-jose-ca`) and schema id
  (`#event-san-jose-holiday-spectacular`) differ: always rerun audit_guide.py after removal and clear `events_without_card`.
  Stale text sat in the "Our perfect day" plan footnote (`p.rtt-pl__x`) and the sensory list, and the first FAQ said
  Christmas in the Park runs to Jan 3 when the host says Jan 1. The long "Looking further afield" list of every
  California city is shared word for word across the state's guides; replacing it with the nearest guides took
  uniqueness from 84.6% to 85.3%.
- Also from San Jose: each card's own event FAQ ("When does Christmas in the Park open in 2026?", "Is there a sensory-friendly
  time?") holds dated sentences too, and the history timeline ("runs there to January 3, 2027") can disagree with the
  card. `audit_guide.py` now flags sentences whose dates, with or without a year, are all in the past unless written in
  the past tense. Removed-event names can hide behind a different apostrophe (Children’s vs Children's): search both.
  NYC follow-up the same day: two event FAQs still said Bryant Park "opens October 28" and Santaland "opens November 27".
- **San Francisco** (Dec 19): 39 of 71 cards had ended (32 left); archive PR #1493. All three day plans were built on
  dates that had passed (Dec 5, 10, 12) and two stops had ended, so the plans and their TouristTrip schema were rebuilt
  around Dec 22 and 23 with stops that run then (check each stop's own dates, Lightscape and ZooLights skip some nights).
  The "Plan the season" timeline (`li.rtt-plan__row`) kept rows whose `#ev-` anchor had no card any more: drop any row
  whose anchor has no card. Five FAQ questions about the Sausalito boat parade survived removal because the card was
  named "Sausalito 39th Annual Lighted Boat Parade and Fireworks": search the FAQ for the short name too. One SF Ballet
  card had Event nodes only for its first three dates (all past): one node spanning the run is enough. The page
  cross-linked to Philadelphia as "the biggest list in the area": cross-links must be nearby guides.
  Card text also held past dates ("pair it with the tree lighting on November 30", "enter the lottery before
  November 23"): `audit_guide.py` now lists these under `inside_cards`. `uniqueness.py` now skips the shared UI (card
  fact lists, share buttons, the shop box, the email gate) and must not be given the guide itself as a comparison.
  San Francisco: 86.7%.

- **Seattle** (Dec 19): 29 of 71 cards had ended (42 left); archive PR #1495. Two cards were the same event
  ("Winterfest" and "Seattle Center Winterfest": same Armory train, same dates), which also put "Winterfest" twice in
  the Worker's meta description. One came off (41 left) and every count in the FAQ, summary and schema moved with it:
  `audit_guide.py` now lists `duplicates` (cards with the same street number, ZIP and dates; review each, some are
  separate events at one venue). The date-night plan sent couples to a Christmas Ship sailing from Pier 55, but the
  ship's last week leaves Kirkland (Dec 19 to 22) and Lake Union Park (Dec 23): when a stop moves dock or venue by
  night, check the host's schedule for the plan's own date. In-card leftovers were mostly parent tips tied to a past
  date (a $5 night before Dec 14, a Dec 6 sensory dive); a tip that only works on a past date comes out whole
  (`<p class="rtt-ev__tip">`). A linked name splits a sentence across tags ("Occidental Square rink</a> returns"),
  so a plain text replace finds nothing: look at the raw HTML first. Coordinates: 35 events by address, four by
  landmark (Tulalip Amphitheatre, Bellevue Square for Snowflake Lane, Redmond Downtown Park, Meydenbauer Center).
  Seattle: 88.7%.
- Also from Seattle: the Worker title and description count only events still ahead today, so a card ending tonight
  (San Francisco's San Rafael boat parade on Dec 19) can make the title say 31 while the page shows 32. It settles the
  next morning when the daily task archives it; no fix needed.

- **Denver** (Dec 19): 36 of 70 cards had ended (34 left); archive PR #1496. Ten ended Event nodes were Polar Express
  departures copied in from the train ride page (`#event-2026-12-03-1700` and so on) with no card of their own:
  drop every dated departure node before today. Two of three day plans were built on past dates (the kids plan on a
  Tattered Cover reindeer hour, Dec 13; the family plan on Dec 19 with a Parade of Lights footnote): rebuilt for
  Dec 20 and Dec 22 around stops whose hosts list those days (Colorado Ballet's own calendar has a 1 pm matinee on
  Dec 22). The "biggest", "free", "Santa", "shows" and "lights" FAQ answers in the schema still said 63 events and
  named November events: recount them from the cards and name two events that are still ahead. A count of free cards
  is `data-xf-fl` containing `free`, not the old summary minus the removed ones (the summary had been one short).
  `RTT.stamp` matches on the start of a name, so "the nutcracker" also stamped two other Nutcracker cards that were
  not rechecked: give stamp a name long enough to be unique, and put back any date it should not have changed.
  The sensory and access list kept five sessions that had passed, and the trains list two rides: check those lists
  line by line. Uniqueness 89.3%.

- **Jacksonville** (Dec 19): 38 of 70 cards had ended (32 left); archive PR #1497. The summary said "1 free events"
  because it had claimed 20 when 27 cards were free: always recount free from the cards. The Glowing Gardens card id
  (`ev-glowing-gardens-jacksonville-fl`) did not match its Event node (`#event-jacksonville-glowing-gardens`), so the
  audit showed a card with no event and an ItemList stop with no card: rename the card id (and its `-h` heading id,
  and any `#event-` reference to the old slug) to the node's, never the `/christmas-events/` page slug. The kids
  plan (Dec 5) was rebuilt for Monday Dec 21 around a free library gingerbread hour and the Riverside rink, whose
  weekday hours start at 4 pm. A card ZIP was wrong (Tulua Springfield at 1705 N Main St said 32233; the geocoder
  returned 32206): when the geocoder disagrees with a card's ZIP, check and fix the card. An FAQ question "When is
  Light-Up! Night" carried an exclamation mark from the event's own name: drop it from the question. Uniqueness 87.7%.

- **Sacramento** (Dec 19): 34 of 66 cards had ended (32 left); archive PR #1498. All three day plans were on past
  dates (Dec 5, 13 and 18) and two stops had ended; rebuilt for Dec 20, 22 and 23 from the hosts' own schedules
  (Theatre of Lights: Sundays at 6:30, plus Dec 23 and 24; the Ballet's 7 pm shows on Dec 22 and 23), and the three
  TouristTrip nodes were written fresh as JSON rather than patched. Eight event FAQs about past tree lightings (Fair
  Oaks, Orangevale, Citrus Heights, Folsom) sat in the schema and three of them on the page: remove a past event's
  FAQ from both (`RTT.ld` to filter `mainEntity`, and the matching `<details>`). Removing every item under "Calmer by
  design" left an empty heading: delete the empty group. The "Looking further afield" list of every California city
  was shared again; replaced with a sentence about the nearest guides. Uniqueness was 81.3% with the site navigation
  counted; `uniqueness.py` now also skips the per-card weekly email box (`rtt-alc`), the nearby-cities nav (`rtt-nb`),
  the "More for Christmas week at home" links and the area towns line (`rb-n`), which every guide carries. Measured
  that way: Sacramento 91.1%, San Francisco 92.5%, Denver 94.5%, Jacksonville 93.6%.

- **West Palm Beach** (Dec 19): 37 of 65 cards had ended (28 left), then two duplicates came off (26 left); archive PR
  #1499 marks them `removed`. The CityPlace snowfall had two cards (one free with a vague address, one with the
  street), and the Cox Science Center Noon Year's Eve had two. All three day plans were rebuilt (Dec 21, 22 and 23);
  the date plan's fallback named two Kravis concerts that had already played. A "Built for sensory needs" group held
  only a Dec 5 session: removing it leaves an empty group, so delete the group and fix the sentence that counted it.
  **`RTT.rx` does not expand `$1` in a replacement string** (it passes the string through a function): a `$1`
  replacement wrote a literal "$1, then the $3" into Sacramento's "How we'd plan" list and "$1 sailed" into West
  Palm Beach's history. Write the full text, or pass a function. After any `rx` with groups, grep the stored page for
  `\$[0-9]`. When building ids from a page with a regex, anchor the id's closing quote: one lookup returned
  `holiday-in-paradise" aria-labelledby=` and it went into three TouristTrip stops until fixed.

- **Atlanta** (Dec 19): 32 of 65 cards had ended (33 left); archive PR #1500. **Load the post again after the removal
  script saves**: `__rttRemove` saves on its own, and edits made on the copy loaded before it would put the removed
  cards back. `RTT.save` refused (65 cards found, 33 expected), which is what the card count check is for; the edits
  were redone on a fresh load, keeping the geocoding results (`S.geo`) across the reload. The "Christmas events in
  towns near Atlanta" section named two dated events per town, all of them past: keep the town links and drop the
  event names. Geocoding a bare place name can land in the wrong state or county ("Decatur, Georgia" returned
  Decatur County, 300 km away); `geoSet` skips the distance check, so give the county or a street, and look at the
  result. The Holiday Ride-on Train card had no Event node at all; one was written from the card's own data.
  Uniqueness 94.3%.

- **Charlotte** (Dec 19): 42 of 63 cards had ended (21 left); archive PR #1501. Three runs (the Grinch musical, the
  Nutcracker, Doggie on My Doorstep) each had one Event node dated to their first performance, so the live audit
  would call them ended while the cards ran to Dec 23: stretch `endDate` to the run's last date (node ids carry a
  `-YYYYMMDD` suffix, so match the start of the id). The kids plan's evening stop (a free Polar Express movie on
  Dec 12) had ended; the plan moved to Tuesday Dec 22 with a weekday Grinch show and the Ballantyne lights, whose
  closed nights the card lists. Uniqueness 92.6%.

- **Fresno** (Dec 19): 38 of 61 cards had ended (23 left); archive PR #1502. Every plan was built on Dec 11 to 13
  (parade, fairgrounds, LAF Nutcracker, art museum day, all ended); rebuilt for Dec 20, 21 and 26 from the cards'
  own schedules (ZooLights lists Dec 26 as an open night). Four more Event nodes ended on their first date while
  their cards ran on; the same `endDate` fix as Charlotte. Five schema FAQs for a Kingsburg library craft that had
  come off were still in the FAQPage: after the removal script, filter the schema FAQ by the removed names too.
  Replaced the California city list again. Uniqueness 88.9% before that swap.

- **Salt Lake City** (Dec 19): 41 of 63 cards had ended (22 left); archive PR #1503. The family plan was built on a
  one-day Utah Symphony concert on Dec 19; rebuilt for Dec 21 around Asher Adams (Santa photos and a free Polar
  Express screening Dec 21 to 23), the Macy's candy windows and the Temple Square lights. The "How we'd plan" list
  pointed to library Mrs. Claus visits that had all ended and to sold-out breakfasts that came off: check the
  `rtt-how` lists, not just the FAQ, against the cards that remain. Uniqueness 93.2%.

- **Baltimore** (Dec 19): 30 of 61 cards had ended (31 left); archive PR #1504. A `stops_missing_card` entry is not
  always a card with the wrong id: here the card and its Event node agreed (`maryland-holiday-light-spectacular-
  timonium-md`) and only one ItemList stop used another slug. Renaming the card broke seven references; the fix was
  to point the one stop at the node. Check `cards_without_event` and `events_without_card` first: rename the card
  only when the card itself has no node. Removing a dated sentence can orphan the next one ("with a 7 p.m." ended
  one sentence and "departure from the Marriott" began the next): read the card after a cut. Uniqueness 93.9%.

- **Kansas City** (Dec 19): 34 of 60 cards ended (24 left after two more ended on the UTC rollover). New lessons:
  - Cards copied in from a neighboring guide (here Overland Park) bring that city's email box ("New Overland Park events
    every week") and `data-xf-town`. Grep the stored page for every other city name in a `rtt-alc` block, and set
    `data-xf-town` from the card's real town, not blindly to the guide city (the two real Overland Park cards had to go back).
  - The remover drops every FAQ that names a removed card's event. When the duplicate you remove shares a name with the
    card you keep (Holiday Reflections), it takes the kept card's FAQ too: diff the FAQ list before and after and restore.
  - The Worker title counts only cards whose last date is on or after the UTC day, so after 4 pm Pacific the title
    already drops the cards ending today. Use the next day as `--today` for evening work, archive those cards too
    (`archive_guide.py --only ev-a --only ev-b`, one flag per id), and remove them in the same pass.
  - A series card whose earlier stops ended (three library branches) keeps only the last stop: rewrite When, Where, the
    data-cal dates and address, and the Event node's dates and location, then geocode the new address.
  - Archive SQL for the rest of the run goes on one shared branch, `data/guide-archives-batch2`, with one PR, so the
    README table never conflicts after a merge. Give Matt the SQL command with `git pull` first.
  - Live QA: card FAQs in a card's `<dl>` count as visible. A card FAQ that exists only in the FAQPage data (San Jose,
    San Francisco, Baltimore had them) is hidden markup: drop it from the schema.

- **Nashville** (Dec 19): 35 of 59 cards ended (24 left). Lessons:
  - Multi-date cards carry one Event node per performance, so `event_nodes` (49) runs far above the card count (24).
    That is normal; trust `cards_without_event` and `events_without_card`.
  - The train section (`#rtt-trains`) lists rides and shows that are not cards and not in any ItemList. Read it for ended
    rides by hand: drop each ended `<li>`, drop a whole `data-tr` group that empties, and rewrite the section lede.
  - The "Reserve early for the big ones" step in How we'd plan and the history block's "New lights" and "Traditions
    today" lines name events too. The audit's past_dates catches them; rewrite or put them in the past tense.
  - Fact check the plan text against its card: the old plan said Glow Wild charges kids under 2, and the card says they
    are free. The card wins.
  - A venue on a private road (199 Terrapin Pvt Run, Gallatin) has no OpenStreetMap match by name or address. With no
    landmark to fall back on, use the town's own coordinates and say so here; never a street-only hit.
  - `RTT.geoRun` on 20 or more events runs past Chrome's 45 second limit. Start it without `await`
    (`window.__gp=RTT.geoRun(...)`), then poll `RTT.S.geoDone` in later calls.

- **Santa Rosa** (Dec 19): 41 of 59 cards ended (18 left, several more ending Dec 20). Lessons:
  - With most of the season gone, build the plans from what runs after Christmas: museum camps, rinks, self guided
    hunts and driving tours. A plan with two good stops beats three thin ones.
  - The remover can leave an Event node whose slug differs from the card id (`...-at-petaluma` against
    `...-in-petaluma`), plus its ItemList stop and card FAQs that only live in the FAQPage. Remove all three.
  - Empty plan groups (`<h3>Workshops</h3><ul></ul>`) are left behind when every linked card goes. Drop the group div.
  - `RTT.geoRun` works only on the list that `RTT.geoNeed()` builds. Call `geoNeed()` first, every page.
  - Quoted host copy counts as our text: "whimsical" in a card's paraphrase of the host was reworded.

- **Greensboro** (Dec 19): 47 of 59 cards ended (12 left). Lessons:
  - The remover's name match is loose: removing "Festival of Lights" (downtown, Dec 4) also dropped two Tanglewood
    Festival of Lights FAQs. Here nothing kept named Tanglewood, but always diff the FAQ list against the cards that stay.
  - The history block's "Traditions today" list links ended events by URL, not by card anchor, so the anchor check
    misses them. Grep it for `/christmas-events/` links and check each one against the cards that stay.
  - Search OpenStreetMap by the venue name alone ("McLaurin Farms") before adding the city: the city can stop a good
    match when the venue sits outside city limits with only a ZIP.

- **Dallas** (Dec 19): 37 of 57 cards ended (20 left). Lessons:
  - The remover treats any `<details>` with a summary that names a removed event as a FAQ. It dropped a whole train
    group ("Worth the drive: Santa by train in Denison, and The Polar Express in the pines") that still held the Texas
    State Railroad Polar Express through Dec 28, and two parade history FAQs (first parade in 1988, the 2025 parade)
    that stay true. Read `faqRemoved` every time; restore groups and history questions from the pre-removal page
    (p0.html), minus the ended item.
  - Update the post's "Updated" date in `rtt-post__meta` to the refresh day.
  - Venues OpenStreetMap only knows by street (Baker Theater, 5938 Skillman St): a postal-code lookup
    (`postalcode=75231`) is a ZIP match and is acceptable when nothing better exists.

- **Fort Myers** (Dec 19): 47 of 57 cards ended (10 left). Lessons:
  - With one free card left, rewrite the "N free events" link and FAQ in the singular ("1 free event", "See the free
    event") instead of a count that reads oddly.
  - The How we'd plan step ("Watch the bridges and the weekends") and a plan-section footnote ("A warning about
    Saturday, December 5") both named a date that has passed. Grep for the weekday-plus-date pattern after the plans.
  - A marina known only by its dead-end road (Port Sanibel Marina, Port Comfort Rd, 33908) can take the road's point
    when the ZIP and the area (Punta Rassa) match; note it here.

- **Boston** (Dec 19): 38 of 56 cards ended (18 left). Lessons:
  - Shows with one Event node per performance can have nodes only for the first few dates (Urban Nutcracker had Dec
    12, 13 and 17, none for Dec 18 to 20). Dropping the past nodes left the card with none. Before removing per-date
    nodes, count the ones that stay; if none would, copy one, set it to a remaining date and give it the date suffix,
    and point its ItemList stop at it.
  - `RTT.ld` runs on every JSON-LD block. When inserting a node into `@graph`, guard on the block (the one holding
    BlogPosting), or it lands twice: once next to the TouristTrips too.
  - `/tmp/corpus` already holds an older copy of some guides (massachusetts-events_boston.html), which drags the
    uniqueness score to 15%. Leave the guide's own older copies out of the comparison set.
  - Apostrophes in stored HTML can be `&#x27;` in one place and `'` in another; match both in regex.

- **Louisville** (Dec 19): 37 of 56 cards ended (19 left). Lessons:
  - The remover dropped three evergreen Light Up Louisville history FAQs (how long it has run, why it moved off the
    Friday after Thanksgiving, how to explain the tree to kids) along with the dated one. Restore history questions
    from p0.html with `restoreq.py`; leave out only the ones about this year's date.
  - Multi-date cards often end today or tomorrow while their per-date Event nodes are already past. The page helper
    `__fixNodes(today)` groups nodes by card, drops past per-date nodes when a later one stays, and otherwise
    stretches `endDate` to the card's last data-cal date. Run it on every guide before saving.
  - Train-section items can link to a removed card's page by URL (Gingerbread Junction, Jolly Jingle Express): check
    each `rtt-pl__t` date label in `#rtt-trains`, not only the `#ev-` anchors.

- **New Orleans** (Dec 19): 35 of 55 cards ended (20 left). Lessons:
  - When every item in a plan group has passed (both sensory sessions here), drop the whole `rtt-plan__g` div rather
    than leave a heading over an empty list.
  - ItemList stops can name an event that is neither a card nor a node (`metairie-santa-s-arrival-celebration-at-
    lakeside`); `stops_missing_card` catches it, and the stop comes out of the list.
  - TouristTrip `name` can carry the old day ("A Christmas Sunday ..."); update the name along with the description.

- **Houston** (Dec 19): 32 of 54 cards ended (22 left). Lessons:
  - `curl` on the www host now returns a bot block ("Boop"). Always fetch the stored page from the `squarespace.com` host for audits.
  - `RTT.geoApply` changes the page in memory only. Call `RTT.save(n)` after it, then re-audit; the first audit after geoApply still showed 22 events without coordinates.
  - The street geocoder missed 16 of 22 Houston addresses. Landmark coordinates (zoo, museum, park, theater, mall) were set by hand with `geoSet`; none rest on a street-only hit.
  - Count "ticketed or paid" from the Cost line, not from the card total. Cards that say "Price not listed" or "No admission price listed" are not counted as paid (Houston: 18, not 21).
  - Official titles with an exclamation mark (Junie B. in Jingle Bells, Batman Smells!) go into our own prose without it, matching the card title.
  - When a plan's swap line pointed at a past free event, swap it for a still running free or low cost one nearby (Snow Flurry next to Hermann Park, Market Street in Lights) instead of deleting the line.

- **Wichita** (Dec 19): 37 of 56 cards ended (19 left). Lessons:
  - All three day plans pointed at ended or about to end events, so each was rebuilt with the same `<details data-plan>` markup from a small template function, using only facts already on the remaining cards.
  - When many cards end on the next day (here five end Dec 20), keep their cards and FAQs, but build the plans, who list and lede on events that run past it. The morning task then has less prose to fix.
  - The Worker had written a second "When is Illuminations at Botanica in 2026?" FAQ with an old "pricing to be announced" answer. Remove a Worker FAQ whose answer contradicts the card, in both the visible list and the schema.
  - A card whose Santa nights have all passed (Somewhere in Winter) loses its spot in the "Where to see Santa" list even though its card flag stays.
  - Fulton Valley Farms only geocoded to the town; Towanda town coordinates are used for both of its cards.

- **Cleveland** (Dec 19): 26 of 53 cards ended (27 left). Lessons:
  - A calm list group can end up empty (`<h3>Library afternoons</h3><ul></ul>`) after the remover runs. Search for `<ul></ul>` and refill the group with free, still running events or remove it.
  - Train groups with only expired rides (Wellington, Orrville) keep their "All year" museum link; retitle the group instead of leaving a heading for rides that are over.
  - The ItemList had a stop for a card that no longer exists (Medina Candlelight Walk). Filter `itemListElement` by card slug and renumber `position`.
  - Edits to an Event `description` in the JSON-LD do not always match the card text word for word (curly vs straight apostrophe). After the visible edit, grep the stored page for the old phrase and fix the schema copy separately.
  - A card whose When line listed only its first two dates (A Christmas Carol) was rewritten to the full run, matching the FAQ and the card body.

- **Milwaukee** (Dec 19): 37 of 53 cards ended (16 left). Lessons:
  - The remover's `faqRewrite` list can name a day plan or a card tip, not only FAQs. Diff the remaining cards against p0 (dump both and compare by slug) to be sure no card text was cut.
  - Candy Cane Lane's data-cal dates end December 19 while its own text says nightly through December 25. The card stayed on the page; the morning task will decide it. Do not build a plan stop on a card whose dates and text disagree.
  - Official titles ending in "!" (Dr. Seuss's How the Grinch Stole Christmas!) appear in the card title, the When line and the schema name. Strip the mark everywhere in one pass so the page has none.
  - A plan stop that is not its own card (the Jingle Bus) gets no `data-card` attribute; only `#ev-` links carry it.

- **Sarasota** (Dec 19): 26 of 53 cards ended (27 left). Lessons:
  - The "how to use this guide" list can hold a dated tip ("Watch the two big Saturdays"). Search the whole page for each removed date, not only the sections the audit names.
  - History paragraphs link to removed events with `/christmas-events/...` URLs, not `#ev-` anchors, so the remover does not see them. Grep the stored page for the removed slugs and rewrite those sentences.
  - The North Pole Express ride card carries five FAQs inside its own details block. The audit counts them as schema-only; they were that way before the refresh and are visible on expand, so they stay.
  - Cost lines can carry a past date too ("registration opens November 16"). Check the When, Cost and Ages lines along with the card body.

- **Tampa** (Dec 19): 33 of 52 cards ended (19 left). Lessons:
  - An Event node can outlive its card when the card was never on the page (Santa Fest had only a schema node and an ItemList stop). `__fixNodes` keeps it because it groups by card; remove such a node by its `@id` and drop its ItemList stop.
  - When trimming a clause with a regex that ends in a period, check what comes before it. Cutting "has been nominated ... November 30." after "presented by Manthey Hospitality and" left "and." on the page; re-read the edited sentence in the stored page.
  - "every day from December 19 to 24" still trips the past-date check once the 19th has gone. Write "every day through December 24".
  - Don't reload the post with `RTT.load` while `geoRun` is still polling; it finished here, but finish geocoding first to be safe.

- **Akron** (Dec 19): 32 of 52 cards ended (20 left). Lessons:
  - Train sections hold dated rides that are not cards on the page (Dennison, Sugarcreek, Wellington, Orrville). The remover never sees them; drop every train item whose time label ("To Dec 13", "Dec 11 and 12") is past and keep the "All year" museum links, then retitle the group to match what is left.
  - Value Night and sensory night prices sit in four places on one card: the When line, the Cost line, the body and the schema description. Fix all four.
  - A "past date" hit on the "Christmas events for kids in nearby cities" block came from script text after it, not page copy. Read the block before chasing it.

- **Albuquerque** (Dec 19): 38 of 51 cards ended (13 left). Lessons, including one that sent me back over the whole batch:
  - The day plans have their own JSON-LD block, `<script type="application/ld+json" id="rtt-plan-ld">`, with three TouristTrip nodes and a Christmas break ItemList. A regex for `<script type="application/ld+json">` with no attributes misses it, and the audit's stale check does not read it. Houston through Akron had kept the old plan dates there until I caught it here.
  - `window.__fixTrips2(city)` (defined in the admin tab) rebuilds each TouristTrip from its `details[data-plan]` block: name by audience, description from the stop names and the lede's day and date, itinerary from the `#ev-` links that have an Event node. It also drops ItemList entries whose Event node is gone. Run it after any plan rewrite, before `save`.
  - The calendar intro "The first is X on November N" names a removed card when the first card ended. Replace it with "The last event runs to ..." (the regex must allow `&#x27;` inside the name).
  - The glance block's "The first event on this page is ..." can name a removed card too.

- **Portland** (Dec 19): 24 of 50 cards ended (26 left). Lessons:
  - Chicago, Los Angeles and San Diego are already under "Done so far" and are kept current by the morning task. Check that list before running prep; I ran prep on Chicago by mistake and reverted the archive commit on the shared branch.
  - Five schema-only FAQs about the Pioneer Courthouse Square tree lighting (November 27) sat in the FAQPage with no visible copy. Drop schema-only FAQs about an ended event; keep the one the Worker hides on purpose.
  - Sold-out notes ("the November 28 sailing is already sold out") are past-date facts too. Remove them from the When line and the card body.
  - A who line or plan that leaned on a car-free night that has passed (Peacock Lane, December 15 and 16) now points to the nights still ahead, when cars roll through slowly.

- **Tucson** (Dec 19): 38 of 50 cards ended (12 left). Lessons, the second of which went back over the batch:
  - History paragraphs can tell a removed event's 2026 date in the present tense ("The 32nd parade steps off at 6:30 pm on Saturday, December 5"). Cut the sentence; keep the older history around it.
  - The December calendar inside "See every event on a December calendar" (`li.rtt-plan__row`) keeps rows for events with no card on the page, so the remover leaves them. `window.__fixPlanner()` drops every row whose last date is before the day we refresh and rewrites "The last event runs to ..." from the rows that remain. Houston had 13 such rows and Portland 10; all ten pages from this session were cleaned, and on Dec 19 it also ran on every earlier guide that has the calendar (San Jose through San Diego, plus Kansas City through New Orleans): Denver dropped 17 past rows, San Diego 24, Boston 15. New York City and Los Angeles have no rows to drop.
  - Its intro could also name the wrong end date (Tucson said December 26 while LightsUp runs to January 10). `__fixPlanner` computes it from the rows.

- **Columbus** (Dec 19): 40 of 50 cards ended (10 left). Lessons:
  - The "Where to see Santa" quick list can hold plain text for events with no card ("Holiday Tree Lighting at The Joseph · Nov 18 · Free") and a card label for a Santa night that has ended (Wander Nights). Rebuild that `<p class="rb-n rb-c">` from cards whose Santa dates are still ahead.
  - With only 10 cards left, day plans lean on what runs past Christmas (the library train, Conservatory Aglow, Wanderlights). Plans for the week after Christmas are fine as long as the hours quoted are for that week.
  - The run order for a page is now: remover, prose and FAQ edits, `__fixTrips2(city)`, `__fixPlanner()`, `__fixNodes`, `trust()`, `save`, geocode, audit.

- **Las Vegas** (Dec 19): 30 of 49 cards ended (19 left). Lessons:
  - Price tiers keyed to past dates ("$42.99 from November 27 to December 10 and $49.99 from December 11 to 24") become one price "through December 24", and a tip like "book early because the price rises on December 11" goes too.
  - "Sold out when we checked on December 3" is a dated claim. Say "listed as sold out" with no check date, or drop it.
  - A busy-night warning ("skip December 18 to 23") turns stale the morning after the 19th; describe the nights ("the ones just before Christmas") instead of listing dates that start in the past.

- **Waukegan** (Dec 19): 39 of 49 cards ended (10 left). Lessons:
  - `__rttRemove` reloads the post from Squarespace and refuses to run while any link still points at a card it is removing ("still linked ev-..."). With that many ended cards, first rewrite the plans and who list, drop list items and calendar rows that link to removed ids (`__fixPlanner()` handles the rows), save with the old card count, then run the remover.
  - A page this thin (4,400 words) still clears 91% uniqueness, but its light and story time FAQs have nothing left to point at. Say so plainly and point to what is left instead of naming ended events.

- **Detroit** (Dec 19): 27 of 47 cards ended (20 left). Lessons:
  - Some pages carry orphan Event nodes from an older suburb slug (`dearborn-supper-with-santa-20261204`, `royal-oak-wild-lights-20261122`) next to the current card's nodes. They show up as "ended nodes" and "stops missing card". Remove them by `@id` pattern and drop their ItemList entries in the same `RTT.ld` pass.
  - The remover dropped an evergreen parade FAQ ("Who are the clowns in America’s Thanksgiving Parade?") because it named a removed event. Restore it from p0 into both the visible list and the FAQPage, in the same place.
  - A free-day note on a museum ("free on the Sundays of December 6, 13 and 20") keeps only the Sundays still ahead.

- **Grand Rapids** (Dec 20): 35 of 47 cards ended (12 left). Lessons:
  - Prep runs with a `--today` date. When you work a page on that same day, check for cards whose last date is today (the Coopersville Santa Train and the Ballet Nutcracker both ended Dec 20). Add them to `__IDS` before the remover so the page is not stale by tomorrow. The archive keeps every card anyway.
  - Quick-link rows (`p.rb-n`) hold plain `<a>` tags, not `<li>`, so the list purge misses them. Remove those anchors too, then drop any row that has no links left, along with its `h3`.
  - The remover can leave a FAQ answer that is only a trailing tip ("Bring your own camera; most visits allow photos."). Search for very short FAQ answers after the remover and rewrite them from the live cards.
  - Check the "Lock in the ticketed nights early" step in the how-to list. It names specific ticketed and free events and goes stale like the who list.
  - A host calendar drawn as a colored table (Meijer Gardens ENLIGHTEN) can be read by each cell's computed background color. This gave the exact nights still ahead, including the Value Pricing nights.
  - #1511 was merged, so new learnings go on `docs/guide-playbook-batch4`.

- **Naperville** (Dec 20): 29 of 47 cards ended (18 left). Lessons:
  - **SEO fields were stale on every refreshed guide.** `RTT.save` only writes the body, so `seoData.seoTitle` and `seoDescription` still showed the original counts ("21 Events, 5 Free", "fact-checked Dec 5", events long gone). The BlogPosting `description` in the stored JSON-LD did too. On Dec 20 all 40 refreshed guides were fixed in one sweep:
    - Title: `Christmas Events in <City> 2026: <n> Events, <free> Free`.
    - Description: `<n> Christmas events in <City> still ahead, rechecked <date>: <A>, <B> and <C>. <free> are free.` Names come from the plan cards first. Skip names with dashes, a pipe or "Activity:".
    - Free count comes from `data-xf-fl` containing `free`. Strip ", KS" style suffixes from the city name.
    - Write it with GET, then PUT `/api/content/blogs/<collectionId>/text-posts/<id>` (full item, `X-CSRF-Token` set to the crumb cookie). Then set the JSON-LD BlogPosting description to the same text with `RTT.ld` and save. Make this part of step 5 for every city.
  - A lede can hold inline links (`<a>Santa’s Naperville Workshop</a> takes reservations`), so a plain text replace misses it. Match it with a regex that allows the anchor.
  - Ticketed host calendars (Morton Arboretum) show the real entry times and prices once a date is clicked. Clicking a date is fine; never add anything to a cart.
  - `wrangler d1 execute --remote --file` asks to confirm each file, so a loop stalls after the first one. Every SQL command given to Matt now includes `-y`. The archive files use plain INSERT, so never rerun a city that is already loaded.

- **Raleigh** (Dec 20): 39 of 47 cards ended (8 left). Lessons:
  - The remover can leave the "Biggest Christmas events" nav (`#rtt-big`) with an empty `<ul></ul>`. Rebuild it from the live cards using the same `rb-d` / `rb-t` markup, and rewrite its intro count.
  - When most cards are gone, the glance FAQ "When does the Christmas season start" points to a removed event. Turn it into "When does the season end" and answer from the live cards.
  - A host site can be compromised. lightsontheneuse.com was showing injected casino spam on Dec 20. Do not use it as a source, keep its event out of the plans, and tell Matt.
  - Schema-only FAQs about an ended train (the five Santa Express questions) are not caught by the remover. Drop them in the same `RTT.ld` pass as the visible FAQ fixes.

- **Tacoma** (Dec 20): 32 of 47 cards ended (15 left). Lessons:
  - A card with dates in the future can have Event nodes only for past dates. Creation Stations had nodes for Dec 6, 13 and 20 but none for Dec 27. Dropping the ended nodes then leaves `cards_without_event: 1`. Clone the last node, move its id and dates to the next real date, and insert it next to the card's other nodes.
  - Glance list links (`<b>Model Train Festival:</b> ... <a>from December 18</a>`) put the date inside the anchor. Rewrite the anchor text, not just the sentence around it.
  - A museum's own visit page can carry a live notice, such as the History Museum's elevator repair and the door to use instead. A notice like that makes a strong, specific plan detail for stroller families.

- **Richmond** (Dec 20): 36 of 47 cards ended (11 left). Lessons:
  - A live show can have only one Event node, dated on its opening day (the Nutcracker, Dec 5). It reads as ended even while shows remain. Move the node's id suffix, startDate and endDate to the remaining run, and rename the id everywhere it is referenced, including plan stop links and `@id` refs.
  - Check card notes for adults-only nights before you place a light show in a family plan. GardenFest's Dec 30 is a Grownups night, so the family plan warns about it.
  - Hotel lobbies with visiting hours (the Jefferson) make good no-ticket stops. Match the plan's day and time to the posted no-reservation window: Sunday from 5 pm through Friday at 4 pm.

- **Shreveport** (Dec 20): 32 of 46 cards ended (14 left). Lessons:
  - **The ended list can be wrong.** `ended_cards.py` reads only `data-cal`, and Christmas in Roseland's `data-cal` stopped at Dec 20 while its own When line listed encore nights on Dec 21 to 23, 26 and 27, confirmed on the tourism calendar. Before running the remover, read the When line of every "ended" card that is a big seasonal event, and look for "encore", "extended", "plus" or "also". If a card is still running, take it out of `__IDS`, extend its `data-cal` `d` ranges, the `.rtt-xt__s` badge and the Event node's endDate, then use it in the plans. The D1 archive row will say `past`, which is harmless because the data is kept either way.
  - Card body sentences are sometimes duplicated in a second paragraph, and a schema description can carry a third copy. Count the matches (`2x`, `3x`) and confirm each one is the stale copy before replacing it everywhere.

- **Philadelphia** (Dec 20): 24 of 45 cards ended (21 left). Lessons:
  - When most cards are still live, the old plans often need only new dates. Here the kids day moved to Dec 23, the last late Wednesday on Germantown Avenue; the family day moved to the Dec 22 matinee; and the date night moved to Dec 26. Only the swap lines that named ended events were rewritten.
  - New helper `__fixPastNodes(today)` (saved as `localStorage.rttpast`; load it with `eval(localStorage.rttpast)`). For each live card, it drops Event nodes dated before today if the card has later nodes. If not, it moves the last node to the card's next `data-cal` date and renames the id in the HTML. Run it after `__fixNodes` on every page, because the audit kept finding single-node shows dated on opening night.
  - `tools/archive` D1 check, Dec 20: five cards in earlier batches were archived as `past` even though their When line runs to Dec 24. They are mall Santa cards in Milwaukee (3) and Greensboro, plus Brewsters in Petaluma (Santa Rosa). Their `data-cal` held only special sub-dates. Find them with `when_text LIKE '%through December 2%'` and similar patterns. Restoring them is a separate task.

- **Pittsburgh** (Dec 20): 30 of 45 cards ended (15 left). Lessons:
  - When every real train ride in the trains section has ended, put the one still running, often a model layout that is a live card, at the top of the near group. Then drop the far group entirely rather than leaving it empty.
  - Schema-only FAQ sets for ended events (National Aviary, Northland library) came in blocks of five, so drop them by name pattern.

- **Plano** (Dec 20): 29 of 45 cards ended (16 left). Lessons:
  - A retargeted node must keep the card's full remaining run. Moving a multi-night show's node to its next date only (Nutcracker, Lights on the Farmstead) made it look ended again the next day. `__fixPastNodes` now sets endDate to the card's last `data-cal` date. `__fixEnd(path, n)` repairs single-node cards whose endDate is earlier than the card's last date. On Dec 20 it was swept across all 46 refreshed guides. Remember that `RTT.ld` serializes when its callback returns, so every node change has to happen inside the callback.
  - Two FAQs with the same question can survive the remover. After rewriting, de-duplicate by name in both the visible FAQ and the FAQPage.

- **St. Louis** (Dec 20): 32 of 45 cards ended. White Christmas was kept and a duplicate was dropped, leaving 13. Lessons:
  - **`data-cal` can be truncated.** White Christmas at the Rep listed 17 dates in its When line, but `data-cal` stopped at Dec 19, leaving out Dec 20, 22 and 23. `encore.py` flagged it. Add the missing dates to `data-cal` and the node endDate, then keep the card. A D1 search of all earlier archives found one more real case: Holiday Magic at Brookfield Zoo on the Chicago page, whose When line runs to Jan 3. It is on the restore list.
  - Two cards for one festival (St. Charles Christmas Traditions, under two slugs) can pass the duplicate check. Keep the one with the free flag and remove the other through the remover by adding it to `__IDS`.

- **Lancaster** (Dec 20): 30 of 44 cards ended (14 left). Lessons:
  - **Zero free events left.** Do not write "0 free events" anywhere. Drop the "Free Christmas events" quick row and the free count from the summary. Have the free FAQs name what is still free inside paid events (free Santa photos at the ballpark, kids free at Wheatland). For the SEO title, use `<n> Events Still Ahead` instead of `0 Free`.
  - FAQ questions with straight apostrophes (`Santa's`) need the regex to accept `'`, `’` and `&#x27;`, or the visible answer stays stale while the schema copy updates. `answers_differ` in the audit catches this.

- **Memphis** (Dec 20): 31 of 44 cards ended. A Christmas Carol at Theatre Memphis was kept with its run extended to Dec 23, leaving 13. Lessons:
  - A card whose `data-cal` is one range across select nights (Holiday Wonders: "Nov 27 to Dec 30") lets `__fixPastNodes` retarget the node to tomorrow, which is a night the garden is closed. When the When line lists the real nights, set `data-cal` and the node to the actual remaining night (Dec 26). Never trust a range for a select-nights event.
  - "Later dates through December 23 are listed generally" style notes are what `encore.py` catches. Add a range entry `["2026-12-13","","","2026-12-23"]` to `data-cal` rather than inventing showtimes.

- **Winston-Salem** (Dec 20): 35 of 44 cards ended (9 left, 5 free). Lessons:
  - **The "Top picks" box (`#rtt-big`) has its own counts that the usual stale-text pass missed.** Its intro says "The 8 events <City> families look for first" and its glance list repeats the season-wide free count ("Yes. 12 of the 34 events on this page are free") and "The first event on this page is ... on November 12". After the remover these no longer match the cards. Drop the number from the intro, set the free line from the cards' `data-xf-fl`, and make the season line "The events still on this page run through <last data-cal date>". A sweep on Dec 20 found 46 guides where that free line disagreed with the card count and fixed the stored copy with `__fixBig2(path)`. The free sentence sometimes continues (", and the ..."), so match it without the final period.
  - Moravian background sections (lovefeasts, Candle Tea, the Moravian star) sit outside the cards and keep dated sentences ("The 2026 Lovefeast is Sunday, December 6"). They do not link a removed id, so the purge leaves them; the audit's `past_dates` list is what catches them. Rewrite them in the past tense and keep the history.
  - A schema-only FAQ for an event that is still running (Tanglewood dates) should be dropped from the FAQPage when the visible copy is gone; the card already carries the dates.
  - Nominatim had no house number for a rural road address (3420 Shiloh Church Rd). Use the road's own point from a street search in the right county and note that it is the road, not the house.

- **Cincinnati** (Dec 20): 28 of 43 cards were marked ended, but two were still running, so 26 came off and 17 stay (4 free). Lessons:
  - **A card can hold only its opening date.** WinterFest at Kings Island had a `data-cal` of just Nov 27 and a When line of "Friday, November 27", but the park runs it on select dates to Dec 31. `encore.py` cannot catch this because nothing in the card says it continues. Before removing an ended card for a big seasonal attraction (theme park, zoo, garden, nature center light walk), open the host page. Light in the Forest had the same problem: its When line said "Select dates Dec 4 to 29", but `data-cal` held only opening weekend.
  - When the host gives "select dates" and no list, add a range entry that ends on the last date and set the node endDate to match. Do not invent single nights.
  - The admin geocoder returned nothing for all 13 cards this time. Nominatim with the venue name (not the house number) worked for most; for a farm on a rural road, use the road's own point.
  - Dropping a duplicate FAQ from the visible list by question text can catch the wrong container if you remove `dt.parentElement`. Remove the `details` element for summary-style FAQs.

- **Riverside** (Dec 20): 35 of 43 cards ended (8 left, 2 free). Lessons:
  - Two cards can cover one festival from two hosts (the Mission Inn's own lights to Jan 3, and the city's Main Street displays, Santa's House and rink to Dec 31). Keep both when they differ in dates or what is free, and make the FAQ that asks how long the festival runs give both end dates.
  - Tiered prices inside a card ("$15 before December 18, $20 after") go stale once the cheap tier has passed. Rewrite them to the price that is left, and fix the parent tip that told readers to pick the cheap nights.
  - Parent tips sit inside `<strong>Parent tip:</strong>`, so match the sentence after the label, not the label and sentence together.
  - `RTT.geoMiss()` returns an empty list when `geoRun` has not finished. Check `RTT.geoNeed()` too before you call `geoApply`; otherwise the save reports `geoAdd: 0` and the audit still shows events without coordinates.

- **Baton Rouge** (Dec 20): 31 of 40 cards ended (9 left, 2 free). Lessons:
  - An event node can survive the remover when its `@id` slug differs from the card id (card `ev-santas-jingle-bell-brunch-at-the-hilton-capitol-center-baton-rouge-la`, node `#event-baton-rouge-santas-jingle-bell-brunch-...`). The audit shows it as `ended_nodes: 1` plus a `stops_missing_card` entry. Remove the node and its ListItem by slug fragment inside `RTT.ld`, then renumber the ItemList positions.
  - Its five event FAQs also stayed in the FAQPage after the visible ones went. Drop schema FAQs by name pattern for every removed event that had its own FAQ set.
  - Guides with long history FAQs (Goudchaux's, the old depot, Papa Noel) keep most of their uniqueness after a big cut; Baton Rouge stayed at 92.5% with 9 cards. The history answers only need edits where they quote a 2026 date that has passed (Barks and Bright nights, the Lutcher festival).
  - A "regex across the whole page" for one list item (`<li>[^]*?Polar Express[^]*?</li>`) can match from the first `<li>` on the page. Find the item through the DOM under its h3 instead.

- **Corpus Christi** (Dec 20): 28 of 39 cards ended (11 left, 4 free). Lessons:
  - **Do not wait inside the admin tab's JavaScript.** Twice a `setTimeout` of 35 to 45 seconds inside one `javascript_tool` call froze Chrome's connection, and once it restarted Chrome and dropped the tab group. Start `RTT.geoRun` and return straight away, sleep in Bash, then call `RTT.geoMiss()` in a second call.
  - After a Chrome restart the admin tab has a new id. Open `/config/` in the new group and run `eval(localStorage.rttlib); eval(localStorage.rttremove); eval(localStorage.rttpast); eval(localStorage.rttcity)`. `rttcity` holds the per-city helpers `__plans`, `__purge`, `__text`, `__std`, `__finish`, `__geo` and `__seo`.
  - Nominatim answers fetches from the admin tab directly, so a second research tab is not needed for geocoding. For a street segment ("Chaparral St between Taylor and Lomax") or a town square address it cannot find, use the street or town point and say so in the PR notes.
  - Lede sentences that promise a dated highlight ("Our kids would ask first for the Illuminated Boat Parade on December 5") need a rewrite toward what is still on, even when the lede has no link to a removed card.

- **Durham** (Dec 20): 31 of 39 cards ended (8 left, 1 free). Lessons:
  - **`__fixPlanner`, `__fixTrips2` and `__fixNodes` lived only in the admin tab's memory.** Chrome restarted and they were gone, and localStorage on the admin origin is full (old header, footer and SEO backups), so they cannot be stored there. They are rebuilt in `tools/guides/admin_fix_helpers.js`; paste that file into the admin tab after the `eval(localStorage...)` lines.
  - `RTT.geoMiss()` lists only nodes the geocoder tried and missed. When the geocoder never answers, it returns `[]` while `RTT.geoNeed()` still counts the gaps. The new `__geo` walks `RTT.S.need` directly and sets every node that has no coordinates yet.
  - Plan groups that lose every item ("Short library programs", "Outdoors and unhurried") leave an empty `ul`. Remove each `.rtt-plan__g` whose list is empty.
  - Train sections list rides that end on the refresh day (Carolina Christmas Train to Dec 20); they go with the cards, by the same cutoff.

- **Phoenix** (Dec 20): 26 of 39 cards came off; Sparkling Surprise was kept and extended, leaving 13 (3 free). Lessons:
  - `encore.py` caught a card that pairs a two-night party with a month of lights ("Surprise Party Dec 4 and 5. Sparkling Surprise lights nightly Dec 4 to 27"). Keep it, add a range entry to `data-cal`, and set the badge and node endDate to the lights' last night.
  - The admin geocoder answered nothing all afternoon, so every node needed Nominatim. Call `RTT.geoNeed()` first; it fills `RTT.S.need`, which `__geo` reads. Check each Nominatim hit: "Mesa City Center" came back in Arkansas, "Camelback Ranch" in Scottsdale and a Surprise street address 5 miles west. Query the street address instead, and for a grid address Nominatim cannot place, estimate from the street grid and note it.
  - Count free cards from `data-xf-fl` before writing the summary and free FAQ. A card that holds two things (a party and a light display) is still one free event.
  - History FAQs that repeat this year's date in the present tense ("The 39th parade starts at 7 pm on Saturday, December 5") need a tense change, not a removal.

- **Knoxville** (Dec 20): 31 of 39 cards ended (8 left, none free). Lessons:
  - **The "Free / Ticketed and paid" jump bar (`p.rtt-fp__jump`) keeps its own counts** and nothing in the pipeline updated it. A scan on Dec 20 found 94 guides where it disagreed with the cards, refreshed and not refreshed alike (Phoenix said Free 22 with 3 free cards). `__fixJump(path)` sets both numbers from the cards' `data-xf-fl`; with no free cards it removes the Free link and the `h2.rtt-fp__h--free` heading rather than print 0. 89 guides were fixed; Belfast, Cardiff, Glasgow, Sheffield and London refuse the save ("html and source differ").
  - With no free events, also drop the "Free Christmas events in <City>" quick row and "See all N free events" link in the top picks box, and make the free FAQs say plainly that nothing left is free, then name what costs nothing nearby (watching the Market Square rink, the city tree).
  - The email gate panel (`section.rtt-ul--open`, `data-al-src="gate_panel"`) is still in the stored HTML of every refreshed guide, NYC and Boston included, and its teaser shows dates and counts of events that have ended ("Dec 1 Tue, Dec 4 Fri ... Rally has 35 more Knoxville events"). Section 4 of this playbook says to remove the gate; that step was never run in the batch work. Waiting on Matt before removing it across the site.

- **Saint Paul** (Dec 20): 30 of 37 cards ended (7 left, 2 free). Lessons:
  - **Pass the whole id list to `__purge`.** A list copied from truncated tool output held 6 of the 30 ids, so the remover took off only those. Nothing broke: running it again with the other 24 and the new card count finished the job. Read the full list from `ids.json` before calling.
  - When the lede tells the city's story through events that have all ended (North Pole Express, CPKC Holiday Train, the European Christmas Market), rewrite it around what is left rather than deleting sentences, and keep the train history in past tense; that is what keeps the page's voice.
  - Guides with their own FAQ wording ("What is the best Christmas event for kids in Saint Paul to start with?", "Which Saint Paul Christmas events need tickets or sign-up?") do not match `__std`; pass those questions by their exact text.
  - Some guides have no jump bar; `__fixJump` returns `nojump` and changes nothing.

- **Aurora** (Dec 20): 28 of 36 cards ended (8 left, none free; seven of the eight are at Gaylord Rockies). Lessons:
  - When the remaining events sit at one venue, write the plans as a day inside it (breakfast, ICE, tubing, Mrs. Claus) and say so in the summary instead of padding with ended events.
  - Another orphan node survived from a card whose id differs from its node (`ev-santas-grand-arrival-aurora-co` and `#event-aurora-santa-s-grand-arrival`), with its own FAQ set in the schema. Remove both by slug fragment and drop the FAQs by name pattern (`Town Center at Aurora|Santa on the Trolley`).
  - Run `__fixJump` on every page after its SEO update: with no free cards it now removes the Free link and still sets the paid count (Aurora said 18 paid for 8 cards).

- **Port Orange** (Dec 20): 32 of 36 cards ended (4 left, none free). Lessons:
  - **Four cards put the page at 84.6% unique**, under the 85% bar, because the shared template is a larger share of a short page. Two new evergreen FAQs fixed it (85.3%): a free quiet-day stop and the story behind it (Dunlawton Sugar Mill Gardens and the Bongoland dinosaurs), each checked against at least two sources before writing. Add facts like these only when a search confirms them, and add them to the FAQPage too.
  - `__purge` threw on a save that returned `{"unchanged":true}` (the second pass had nothing new to unlink). It now accepts `unchanged` and goes on to the remover.
  - `city.sh` no longer prints the id list, which got cut off in tool output twice; read `ids.json` instead.

- **Reno** (Dec 20): 31 of 36 cards came off; Home for the Holidays was kept, leaving 5 (2 free). Lessons:
  - `encore.py` caught a ballpark light show whose `data-cal` stopped at Dec 18 while its When line ran to Dec 23. Add the missing nights and set the node endDate.
  - A live card had no Event node at all (Write a Letter to Santa), so the audit showed one fewer node than cards. Build the node from a sibling node on the same page (copy, then set `@id`, name, description, dates, place and a free offer) and drop the card's schema-only FAQ set.
  - Summary headings can use the bare city name ("What Rally found in Reno") even when the FAQs say "Reno, NV"; check which one the page uses before running `__text`.
  - A text edit made with `__text` in visible HTML does not reach a schema answer that is not in the FAQ map; when `answers_differ` shows it, patch the schema answer with the same replacement inside `RTT.ld`.

- **Savannah** (Dec 20): 26 of 36 cards ended (10 left, 6 free). Lessons:
  - Weekend-only light trails (Wild Lights at Oatland Island, Saturdays and Sundays to Dec 20) end on the refresh weekend; check the When line, not just `data-cal`, before deciding a lights card is wrongly ended. This one was right.
  - Plan-group items that list two dates where one has passed ("Wednesdays, December 16 and 30") are rewritten to the date left, and a card with several programs (Ships of the Sea) gets its list item pointed at the one that is still ahead.

- **Little Rock** (Dec 20): 32 of 35 cards ended (3 left, 1 free). Lessons:
  - With 3 cards the page started at 80.1% unique. Rewriting the template FAQs, summary and lede from the cards that are left brought it to 85.6%, because the generated answers ("Rally Takes the Train has confirmed 30 events ...") were the most shared text. Measure uniqueness again after the text pass before adding anything new.
  - The top picks glance list can hold a per-event question ("When is the Little Rock Holiday Parade in 2026?") for an ended event. Remove that `dt`/`dd` pair with its wrapper.
  - The long history FAQs (the 1938 Capitol lights, the disco dome, The Jackson 5 as grand marshals) are what keep a thin page worth reading; keep them all.

- **Oklahoma City** (Dec 20): 23 of 35 cards ended (12 left, 4 free). Lessons:
  - The guide calls itself "OKC" in the summary heading ("What Rally found in OKC") but "Oklahoma City" in the FAQs; run `__text` twice, once per name, when they differ.
  - When the only sensory option left is a different event (the ballet's sensory-friendly Nutcracker on Dec 21 instead of the sensory Polar Express on Dec 13), swap the plan-group item and the trains note to it rather than leaving the group empty.

- **Omaha** (Dec 20): 21 of 35 cards ended (14 left, 4 free). Lessons:
  - Another orphan Event node and ItemList stop for an event that never had a card on this page (`council-bluffs-holiday-greenscreen-photos`); remove by slug fragment as with Baton Rouge and Aurora.
  - Cards that list several special dates inside one sentence ("Monday and Tuesday nights on December 14, 15, 21, 22, 28 and 29", "live reindeer from December 16 to 20") need the past dates cut from the sentence, not the whole sentence.

- **Stockton** (Dec 20): 33 of 35 cards ended (2 left, none free). Lessons:
  - **Two cards cannot reach 85% unique honestly.** After the text pass the page was 78.7%; four checked evergreen FAQs (the Bob Hope Theatre's history, the Haggin Museum, why the parade is on the water, rail stops within an hour) brought it to 81.5%. The largest shared block is the statewide California paragraph that links every California city guide (67 shared phrases), which is template the guide should keep. Reported to Matt with options (noindex or fold into a regional page until next season, or accept the lower score) instead of padding further.
  - An orphan node and its five schema FAQs survived for a film screening (`white-christmas-classic-film`); drop them by slug fragment and name pattern.
  - "Show all N picks" in the top picks box is another stored count (Stockton said 12); it now reads "Show all picks".

- **Chula Vista** (Dec 20): 23 of 33 cards ended (10 left, 1 free). Lessons:
  - Newer regional guides ("Chula Vista and East County") use a different template: the date plan is `data-plan="couple"`, the summary heading uses the regional name, the history block is a short "Traditions today" list, and there is a "busy day" tip in the how-to list. `__plans` now accepts `couple` as the third plan key; pass the regional name to `__text` for the summary.
  - Mall Santa cards often carry sensory-session and pet-night sentences with their own past dates; cut those sentences and the matching "Sensory friendly" plan items rather than leave a calm-visit promise that has passed.
  - Nominatim has no point for a named residential street display (Starlight Circle); use the town point and say so.

- **Fort Worth** (Dec 20): 24 of 32 cards ended (8 left, none free). Lessons:
  - **Recheck evergreen claims while writing new copy.** The lede and history said Santa's North Pole Express runs "behind a steam engine the locals call Puffy". The railroad's own page lists Puffy (1896 Cooke 4-6-0) as out of service for restoration, with the 1953 diesel Vinny pulling the coaches. Both places were rewritten and a sourced FAQ added; it also lifted the page from 84.4% to over 85% unique.
  - When nothing free is left, point readers to what costs nothing that the page already documents (the Fort Worth Herd cattle drive at 11:30 am and 4 pm daily).

- **Lansing** (Dec 20): 32 of 33 cards ended (1 left, none free). Lessons:
  - **The filter bar stores its own counts.** "What are you looking for?" kept All 29, Santa 2 and every old town in the page HTML. The Worker trims towns at runtime, but crawlers read the stored numbers. New helper `__fixXF(path)` recounts the chips from `data-xf-ty`, drops empty chips and towns, and resets the count line ("1 event" when one is left). Run it after `__fixJump` on every guide from now on, and sweep the guides already refreshed.
  - **A card's own day names can be last year's.** The Wonderland of Lights card said "extra nights on Monday, Dec 22 and Tuesday, Dec 23", copied from 2025; in 2026 those dates are a Tuesday and Wednesday. Check weekday names against the calendar year in every card that survives.
  - **Santa schedules end before the event does.** Santa came to the zoo on Fridays and Saturdays only, so after Dec 19 the card, the Santa FAQ, the top picks Santa row and the `santa` filter type all had to go, even though the lights run to Dec 23.
  - `__seo` wrote "1 Events Still Ahead"; it is patched to say "1 Event Still Ahead" for a single card.
  - `__fixJump` takes the page path as its argument.
  - A one-card page reached 85.0% only with three checked local FAQs (Durand's peak traffic, Amtrak's Blue Water stops in East Lansing and Durand, Pere Marquette 1225 parked near Spartan Stadium from 1957 to 1985). Reported to Matt with Stockton as a thin page.

- **Port Saint Lucie** (Dec 20): 23 of 32 cards ended (9 left, 2 free). Lessons:
  - **Train groups in the trains section are `details.rtt-pl__d`, not lists with headings.** Removing the Sebring Santa Express left an empty "About 90 minutes, Sebring" group; drop the whole `details` when it has no `li` left, and change "trains run ... from Clewiston and from Sebring" to the one origin still running.
  - A light walk with Santa "on select nights" keeps that wording, but say to check the host for the remaining dates and take it out of the top picks Santa row.
  - Nominatim found the fairgrounds only as "St. Lucie County Fair Grounds" (with "Fair Grounds" as two words); the street search put it miles east.

- **Springfield MO** (Dec 20): 24 of 32 cards removed (8 left, 3 free). Lessons:
  - **Remove a card that is "live" only on paper.** Santa and Mrs. Claus on Park Central Square visit on Friday and Saturday evenings "during December". The stored end date was December 26, but no Friday or Saturday falls between December 21 and 24, so the card came off with the ended ones. `archive_guide.py` archives every card, so it is still in the SQL as `live`.
  - **When a multi-program card keeps only its last date, move its place too.** The library crafts card kept Winter Crafternoon (December 30), which meets at The Library Station on North Kansas Expressway, not The Library Center on Campbell where the card pointed. Change the When line, badge (`.rtt-xt` day and weekday), `data-cal` dates, location and map link, the schema node's location, geo and dates, and the planner lines.
  - `__seo` takes the city name as the title shows it; pass "Springfield, MO", not "Springfield".

- **Birmingham** (Dec 20): 27 of 31 cards ended (4 left, 2 free). Lessons:
  - **Check the top picks free row for dead anchors.** It linked "Holiday in the Hills Tree Lighting · Nov 19" to a card id that no longer exists on the page, so `__purge` never saw it. Rebuild the row from the free cards that are left, and list every `a[href^="#ev-"]` whose target id is missing before saving.
  - **The same FAQ question can appear twice** (the hand-written Glow Wild answer and the generated one). `__text` reports `faq2`; keep the first and remove the second from the visible list and the schema.
  - The summary heading uses the plain city name ("What Rally found in Birmingham") while the template FAQs use "Birmingham, AL"; run `__text` once per name. For the SEO title use "Birmingham, AL", since there is also a Birmingham, UK guide.
  - Glow Wild's Santa dates sat inside the card text (Nov 27 to Dec 23 nights); keep only the nights still ahead and drop the passed sensory and adults-only nights.

- **Buffalo** (Dec 20): 27 of 31 cards ended (4 left, 2 free). Lessons:
  - **Ledes with linked shows need the DOM, not a plain string replace.** "Shea’s 710 has Frozen on stage, and the Philharmonic plays Holiday Pops" held links, so the string replace missed silently while the second sentence changed. Slice the lede's innerHTML between two text markers instead, and reread the lede in the post check.
  - When the trains section loses two of three trains, rewrite its intro to name the one still running and say the others are worth booking next season, and rename the group ("Medina, Arcade and Gowanda" to "Medina").
  - Mall Santa cards carry side programs with their own end dates (Pet Photo Nights to December 15); cut those sentences.

- **Hartford** (Dec 20): 23 of 31 cards ended (8 left, 1 free). Lessons:
  - **A Museum Verified card was wrongly marked ended, and I removed it.** Winterfest and the Tunnel of Lights (Connecticut Trolley Museum, `rtt-pe-ride--verified rvc`) had `data-cal` holding only its opening night (Nov 27), while its When line ran to December 30. That is the Kings Island pattern again, and `encore.py` missed it. My ended-list review printed an empty When for it, because Museum Verified cards lay the When line out differently. The audit then showed it as a stop with no card. I restored it from `p0.html`: gzip and base64 the section, decompress it in the admin tab with `DecompressionStream`, insert it before the next card, set `data-cal` to the real nights, and fix its When line, body and in-card FAQ.
  - **New rule:** in the ended-list review, any card with an empty When, and every Museum Verified (`rvc`) card, gets its text read before removal. Run the audit's `stops_missing_card` before *and* after the purge; a new entry after the purge means a live card was removed.
  - Cards whose Santa dates have passed but whose event runs on (Holiday Enchantment) keep the card. Cut the Santa sentences, shorten the When line to the season, reduce `data-cal` to the range, and take them out of the top picks Santa row.
  - Top picks dt/dd answers ("When does Winterfest Hartford open in 2026? November 27, 2026.") are not in the schema; fix them in the HTML.

- **Montgomery** (Dec 20): 26 of 31 cards removed (5 left, 1 free). Lessons:
  - **`tools/guides/endrev.py dir` caught a second Museum Verified card on its first run.** Elf The Musical at ASF had `data-cal` with only opening night (Nov 25) but runs to December 27. Keep it out of the purge, set `data-cal` to the range, fix the node `endDate` and the `.rtt-xt` badge ("2 dates" to "to Dec 27").
  - **Check the trains section against the host, not only dates.** The page sold the zoo train at $4 a ride, but the city's own festival page says the train ride is not operating this season because of maintenance repairs. The card had this right. Fixed the lede, trains section and FAQ.
  - A Thursday-to-Saturday market that ends on a Wednesday (December 23) has no nights left after December 19; remove it as ended.
  - The week-by-week calendar (`section.rtt-weeks`) and the parades section (`aria-labelledby="parades-h"`) are stored lists. Rebuild the weeks from the cards still ahead, and when every parade has passed, replace the list with one past-tense line.
  - **Page geo needs `geoApply` even when every event already has coordinates.** When `RTT.S.need` is empty, I skipped `__geo`, and Montgomery and Lansing were left with `BlogPosting:none`. Always run `__geo(city, st, lat, lng, n, {})` and check `page_location` in the post audit.

- **South Bend** (Dec 20): 27 of 31 cards ended (4 left, 1 free). Lessons:
  - "Season opening" cards for ice rinks (Howard Park, Ironworks) end on opening day, though the rinks run into March. They came off as ended. Next season, list a rink as a season card ("Skating at Howard Park, Nov 27 to March") so it stays useful all winter.
  - A Santa house open only on scattered weekends plus December 23 and 24 keeps its card. Its FAQ and the "how to plan" tip should name only those two days.

- **Syracuse** (Dec 20): 23 of 31 cards ended (8 left, 3 free). Lessons:
  - When a planner group empties ("Small library programs") but matching cards are still ahead (the Manlius story times), refill its list from those cards instead of deleting the group.
  - Ledes often link the event name in the middle of a sentence ("The zoo opens for <a>Holiday Nights</a>"), so search for the words before the link.

- **Des Moines** (Dec 20): 26 of 31 cards ended (5 left, 4 free). Lessons:
  - **A Museum Verified card can leave pieces behind under a different slug.** Tinseltown's card id was `ev-tinseltown-in-water-works-park-des-moines-ia`, but the top picks linked `#ev-des-moines-tinseltown-in-water-works`, and its event node, ItemList stop and four in-card FAQs (now in the page FAQPage) used that second slug. `__purge` matched none of them. The dead-anchor check found the links. Remove the schema pieces by name pattern, then renumber the ItemList positions.
  - When no Santa is left, drop the whole "Where to see Santa" row in the top picks rather than leave an empty heading.

- **Scottsdale** (Dec 20): 24 of 30 cards ended (6 left, 4 free). Lessons:
  - **The "bigger day out" line can point to the wrong metro.** `p.rtt-metro-up` on Scottsdale and on Aurora, CO said "families also use our guide to Philadelphia Christmas events for kids, the biggest list in the area". It now points to Phoenix and Denver (`/christmas-events/phoenix-az`, `/christmas-events/denver-co`, both 200). Sweep every guide for a metro link outside its state. Done on Dec 20 across all 269 guides: seven pointed to Philadelphia. Mesa now points to Phoenix. For Jacksonville, Orlando, Tampa, Louisville, Minneapolis and Portland, OR, which are the metro themselves, the line was removed.
  - **A suburb that shares its cards with the big-city guide starts lower on uniqueness.** Scottsdale shares Holiday Lights and Christmas at the Princess with Phoenix. It reached 85.0% after three things: rewording those two card bodies in the page's own voice (same facts), three checked FAQs about the railroad park (the Roald Amundsen Pullman car, Magma Arizona No. 6, the depots and carousel), and a Christmas-week schedule FAQ built from the card.
  - **Don't reuse one summary sentence frame from city to city.** "N events still ahead in X, the last on …" began to match across the batch. Write each summary from what is special about the city.
  - The Museum Verified Farmers Market Santa left an ended node, an ItemList stop and a "dogs with Santa" FAQ under a different slug; removed by pattern as in Des Moines.

- **Gainesville** (Dec 20): 27 of 29 cards ended (2 left, none free). Lessons:
  - **When no top pick is left,** the top picks box shows its heading over an empty list. Replace the intro line with a sentence that links the cards still ahead, and drop the free row ("See all 0 free events" would be false).
  - The rich history FAQs (the 2023 parade revival, the grand marshals, the 1860 depot, Depot Park) carry a two-card page to 85.8% unique. Keep them.
  - Nominatim has no point for Kirby Family Farm's rural address, so the event uses the Williston town point.
  - Thin page, like Lansing and Stockton; listed for Matt.

- **Virginia Beach** (Dec 20): 20 of 29 cards ended (9 left, 6 free). Lessons:
  - The audit showed two ItemList stops with no card (the Norfolk Grand Illumination Parade and a Nutcracker) that were there before the refresh, along with one orphan node. Remove them by slug and renumber the ItemList.
  - Library cards often say "Registration opens December 8 at 7 am". After that date, say only that registration is required.
  - Nominatim sent "Town Center of Virginia Beach" to a car dealer on Virginia Beach Boulevard. Use the Columbus Street, Town Center result, or the Sandler Center next to Fountain Plaza, and always read the display name.

- **Athens** (Dec 20): 20 of 27 cards ended (7 left, 6 free). Lessons:
  - **Check library card addresses against the library system's own page.** Three Bogart Library cards gave "2065 Monroe Rd", and the Lexington cards gave "861 Athens Rd". The Athens Regional Library System lists 200 South Burson Avenue and 858 Athens Road. Fixed the text, map links and schema, then geocoded the real buildings. A wrong address is easy to miss when Nominatim returns the library by name.
  - A seasonal sentence like "closes to daytime visitors at 4 pm each day from November 10" reads as stale once that date has passed; say "during the season".

- **Minneapolis** (Dec 20): 22 of 27 cards ended (5 left, none free). Lessons:
  - **The guide carried generated FAQs for events with no card on the page** (Mall of America, Excelsior, the Union Depot North Pole Express, the CPKC Holiday Train, the Union Depot tree lighting), left over from an earlier merge. Drop the past ones and keep the one still running (Mall of America's Santa Experience to December 24).
  - A schema question with a straight apostrophe ("Santa's Arrival") can slip past `drop`; remove it by pattern, visible and schema.
  - Shows with accessibility performances list them in the card ("sensory friendly performance on Wednesday, December 2"). Cut the sentence once those dates pass.

- **Mesa** (Dec 20): 18 of 26 cards removed (8 left, 5 free). Lessons:
  - **`endrev.py` flagged a third Museum Verified card that was not finished.** Holiday Movies on the Plaza had `data-cal` with only November 27, but its last showing is January 1, 2027. Keep it, add the January date to `data-cal` and the node `endDate`, and rewrite the in-card FAQ answers (they hold the full lineup) so the remaining date leads.
  - A Santa card whose only date left is Christmas Eve gets its When line, `data-cal` and badge cut down to that one date, and its body says the weekend visits are over.
  - The lede named the light-rail Santa Express inside a sentence with a link, so the first replace missed. Check every lede in the final post output.

### Norfolk, VA (Dec 20): 5 of 26 left, all ticketed
- 21 of 26 cards had ended, including every free one, so the page went from 17 free to 0. When free drops to zero, rewrite the free, Santa and story time FAQs to say so plainly rather than deleting them; parents still search those questions.
- An accessibility group in the plan ("Made for access needs") pointed at a sensory night that had passed. Refill it with the gentlest live option (here a matinee) instead of deleting the group.
- The Grand Illumination Parade still had an ItemList stop and an Event node after its card was gone. Search the schema by slug for any removed card, not only the ids printed by the purge.
- A schema only FAQ (Garden of Lights dates) survived from an earlier run. Remove schema only questions; Google wants FAQ markup to match visible text.
- A train section whose only Santa train has ended: keep the museum stops and say the ride finished, so the section still answers "is there a Christmas train near Norfolk".

### Topeka, KS (Dec 20): 5 of 25 left, 2 free
- Read the host page for every multi-night card again. Winter Wonderland was stored as open Sunday to Thursday and closed December 21; the host says nightly 6 to 9 pm, closed only Nov 30, Dec 1, 7 and 14. Its event calendar also had a Santa visit (Dec 22, 6 to 8 pm) that made the Santa FAQ answerable again.
- Cards with one entry per date (Topeka Bible Church: live shows Dec 11 to 13, automated shows Dec 18 to 31) get an Event node per date. Removing the past dates by slug pattern also took the live node, so the card lost its Event. Remove only the dated ids (bible-church-...-20261211), then check cards_without_event.
- If you must rebuild an Event node by cloning a neighbour, replace every field that came from the neighbour: alternateName, sameAs, organizer, performer, mainEntityOfPage, offers and geo. Geocode the address; do not type coordinates from memory.
- Official event names with exclamation marks ("Brrr! It's cold!") break the no exclamation rule. Use a comma and title case in the card title, plans and schema.
- For the date plan, a car only evening (two light displays on Christmas night) works when nothing ticketed is left for adults.

### Madison, WI (Dec 20): 12 of 24 left, 2 free
- Three cards that the data marked as ended were still running: Henry Vilas Zoo Lights (bonus nights Dec 21 to 23 on the ticket page), West Towne Santa and Cabela's Santa (both daily to Dec 24). The clue was in each card's own When line ("the zoo lists the season to December 23", "Through December 24"). Read every ended card's When line, not just the endrev flags, before you purge.
- For a kept card, update four things together: the When line, data-cal, the date chip (in the card and in the top picks list) and the Event node dates. Delete the extra per-date Event nodes and their ListItems.
- `__geo` only matches slug fragments against `RTT.S.need`, so call `RTT.geoNeed()` after any `RTT.load`. Slugs are cut at about 50 characters ("...memories-at-enchante"), so use a fragment from the middle of the slug.
- Geocoding twelve venues in one JS call times out the tab (45 s). Split into batches of about five, or read `window.__C` after a short wait.
- A bad address ("Cabela's Sun Prairie, Sun Prairie, Sun Prairie, WI") left 12 events with no geo. Fix it in the card text, data-cal and the Event location before geocoding.

### Green Bay, WI (Dec 20): 6 of 23 left, 1 free
- The Garden of Lights card was marked ended because its data-cal stopped at Dec 19, while its own When line listed nights to Dec 30 and the garden's page has a Dec 27 party. Same lesson as Madison: compare data-cal's last date with the When line on every ended card.
- New helper `__fixChips(path, today)` in admin_fix_helpers.js resets the date chips in each card and in the top picks list from data-cal, counting only dates from today. Run it after any data-cal edit. It also showed stale chips on pages done earlier today ("Dec 10" starts), so run it on every refreshed guide.
- Check that data-cal still parses after an edit. A regex edit on Topeka left `"d":[[[...]]}`, which is invalid JSON, so the calendar button and the chip helper skipped that card. Build data-cal with JSON.parse and JSON.stringify, not string replace.
- If the only free event left is a drive-thru, replace the free-row link text ("Lights walk with Santa, then drive-thru") and the "See all 1 free events" link by hand.
- Nominatim refused requests after about 10 in a row from the admin tab ("Failed to fetch"). Wait 20 seconds and retry with a single query.

### Long Beach, CA (Dec 20): 1 of 21 left, 76.9% unique
- Twenty of 21 cards had ended (the South Bay season peaks Dec 12 to 20). Only Santa at Lakewood Center is left, to Dec 24. The page is now about 1,760 words, and 76.9% unique, because the template blocks (calendar intro, signup boxes, disclaimer) are a bigger share of a short page.
- With one card, `__plans` cannot fill three plans. Write the kids plan with `__pl`, remove the family and date `details` by hand, and set the plan intro, h2 and who list to match.
- Put past events in the history section in the past tense with the year ("hosted ... on December 19 and 20, 2026") instead of deleting the history; it is what is left of the page's own voice.
- Do not pad a one-card page to reach 85%. Report it to Matt with the Stockton options: noindex until next season, fold it into the Los Angeles guide, or accept the lower score.

### Tulsa, OK (Dec 20): 10 of 19 left, 2 free
- **The top picks Q&A (`#rtt-big dl`) is not reliably rewritten by `__text`.** Its "lead the list above" answer still named Woolaroc (ended) on Tulsa, Santa on State on Madison and the Queen Mary on Long Beach, and its free answer said "Yes. 0 of the 5 events" on Norfolk and "Yes. 1 of the 6 events ... are free". New helper `__fixBigQA(path, biggest)` rewrites both from the cards (free counted from `data-xf-fl`, numbers in words, "No." when none). I ran it on every page done today plus eight earlier ones whose free answer was wrong (Chula Vista, Durham, Hartford, Lansing, Little Rock, Minneapolis, Montgomery, South Bend).
- A corpus scan found more pages where the "lead the list above" answer may name ended events (Chula Vista, Birmingham, Port Saint Lucie, Saint Paul, Oklahoma City and others). Many hits are short names for live cards, so each needs a look. That is a sweep for after the batch.
- `__fixChips` now shows nightly runs listed one date at a time (Rhema, 13 dates) as "to Jan 1".
- If a card body is split across two paragraphs, overwriting the first one leaves old dates in the second (the Botanic Garden's Dec 2 sensory night and Dec 17 opera). Check `inside_cards` after every card rewrite.

### Janesville, WI (Dec 20): 7 of 17 left, 2 free, 85.2% unique
- Card bodies often point to companions that are gone ("pairs well with the Tour of Lights and Breakfast with Santa", "combine it with the November 28 parade"). Read the parent tip as well as the body of every live card; tips carry dates too.
- When a parent tip has to change, replace the whole `.rtt-ev__tip` (keep the bold label) rather than a phrase inside it.
- Nominatim gave a street centroid for "341 South Fremont Street, Whitewater". The park's name returned the park itself. Try the venue name when a house number returns only the street.
- Uniqueness came in at 85.2% with the standard text pass; the plans, lede, card rewrites and the custom FAQ answers were enough.

### El Paso, TX (Dec 20): 5 of 16 left, 1 free, 89.7% unique
- **`__purge` removed live cards on this page.** Its list cleanup drops any `li` that links a removed id, and on El Paso some `li` elements wrap card sections, so the save was refused ("cards":7 instead of 16). `__purge` now skips an `li` that contains a card (`l.querySelector('[id^="ev-"][data-cal]')`); the fix is saved in `localStorage.rttcity`. The refusal is the safety net: never force a save past a card count mismatch.
- The top picks box can hold extra Q&A pairs for single events ("When is the Scherr Legate Lights Parade?"). `__fixBigQA` only rewrites the biggest and free answers, so remove dt/dd pairs for ended events by hand.
- Official event names can break the house rules ("NUTCRACKER! Magical Christmas Ballet" has an exclamation mark and a banned word). Use a plain descriptive name in the card title, links and schema, and keep the slug.
- A free filter count of 1 when the FAQ said two: the Old Mesilla luminarias card has "No price listed", so it is not tagged free. Word the free answers to match the tags ("costs nothing to walk, though the town lists no price") rather than retagging a card without a host statement.

### Lincoln, NE (Dec 20): 4 of 14 left, 0 free, 85.1% unique
- Search the news for a big light show before keeping it. The Nebraska Christmas Lights Show closed on Nov 23 after its generators were sabotaged; the show's own site (open Tuesday to Sunday from 5:30 pm, $15) confirmed it reopened. The visitor bureau listing had no hours or price, and the show's site filled both in.
- A museum event card said "no description posted yet". The event page now had the details (balloon drop at noon, free for members), so recheck pages that were thin when first checked.
- Two cards gave different addresses for the same museum (1450 vs 1420 P Street). Nominatim and the event page agree on 1420; fix the card text, data-cal and schema together.
- At 83.7% unique after the text pass, five checked local FAQs (why the lights show moved, LES Energy Night, Zoo Lights food, the size of Zoo Lights, the winter break day camp) brought it to 85.1%. Add new FAQs to both the visible box and the FAQPage schema, and update the "N questions" counter.

## Browser helpers (admin tab)

To save tokens, the admin tab keeps two helpers in localStorage: `rttlib` (window.RTT: load, rep, rx, cut, trust,
stamp, when, ld, dropEvent, save, geoNeed, geoRun, geoQ, geoSet, geoApply) and `rttremove` (window.__rttRemove, the
removal script reading window.__C, __I, __IDS, __FREE). Load once per page with `if(!window.RTT)eval(localStorage.rttlib)`;
evaluating it again starts a new RTT and loses any geocoding in progress. If localStorage was cleared, paste them again
from this repo's `tools/guides/` copies.
