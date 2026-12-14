# This-weekend page playbook (NYC built Dec 7 2026; 11 cities live Dec 7; use it for every flagship city)

The NYC "this weekend" page is the reference:
`https://www.rallytakesthetrain.com/new-york-events/new-york-city/best-christmas-activities/this-weekend`

This doc tells an agent how to give another flagship city the same page: new address, 301 from the old one, its own
sections, revenue blocks (FareHarbor booked on the page, family hotel searches), sharing, AI search answers, a light
page (under 500 KB of HTML), and SEO that doesn't compete with the city guide. Read it all before you start.
FareHarbor and hotels are the money makers: every change should make booking easier, never harder.
Related docs: `docs/today-pages.md` (the old today pages), `docs/city-flagship-playbook.md` (the city guides),
`docs/train-pages.md`.

## 0. Replicate it for the next city (the exact order)

Each city is one settings file, `worker/src/wk-cities/<city>.js` (for example `chicago-il.js`, named after the old base
`/christmas-events/chicago-il`). The code reads only that file for city-specific things (names, areas, hotels, Stay22,
intro, landmark question, inbound links, the guide's season SEO, the 301, the sitemap entry, the page weight work,
booking on the page). So a new city is three new files (settings, test, record), two lines in a registry, a FareHarbor
check and a live check. Do it in this order, one city per PR. Several agents can build different cities at the same
time: see section 0b.

1. **Prerequisites** (section 3), all checked on the live site from a browser (the shell gets 403 from the site), as
   for Chicago in section 12: the old city address redirects to the moved guide, the old weekend page answers 200, the
   state guide's path, the Christmas Live hub id (`/api/globe` on rally-social, then `/api/live?hub=<id>` has posts),
   and the old weekend path in `tools/sitemap/fix.json` (`rewriteMoves` then lists the new address in the sitemaps).
2. **FareHarbor, our database first** (Matt, Dec 7: "refer to our db that has the affiliate links first"). FareHarbor
   is the money maker. In order:
   - **rally-offers D1** (`offers`, `offer_avail`): every offer within the city's box, then
     `/__rtt/offers?lat=<lat>&lng=<lng>&r=<r>&from=<Sat>&to=<Sun>` in the console for what the cards will show. Set `r`
     from these offers (Houston needed 0.5 to reach the Galveston carriage tour). Under 4 partners with weekend dates is
     thin (NYC shows 6).
   - **Then the Marketplace** for what the database lacks (section 12, step 8): `tools/offers/scan_city.js` in a
     partner.fareharbor.com tab signed in as hello@, dates and prices from a fareharbor.com tab, then
     `tools/offers/cities/<city>.json` and `node tools/offers/build_city.mjs <city>`.
   - **Every offer found goes into rally-offers** (Matt, Dec 7), even ones that won't show this weekend. Matt runs the
     SQL, or you run it with the Cloudflare D1 tool (`d1_database_query`, database `rally-offers`) when he asks.
3. **Trains: no thin train pages** (Matt, Dec 7). Count `rtt_trains` (rally-events D1, season 2026) live rides within 100
   miles. Under `TR_METRO_MIN` (5) the city gets **no** `TR_METROS` entry and no metro train page (Houston 2, San Antonio
   2, Austin 2, LA 4). The page still shows "Christmas trains near <city> this weekend", and its link goes to the
   state's Christmas trains page (`/christmas-train-rides/<state>`), which Matt confirmed is right. `metro` in the
   settings is then only a slug for the settings test; say so in a comment.
4. **Search Console names before any title** (section 7a). Pull the city's queries for the last 90 days through
   Supermetrics and set `seo`, `guideName`, `demand` and `h1Things` in the settings from what people type, not from
   what we'd call it (LA's titles say Los Angeles; Dallas's guide says DFW; Salt Lake City's guide says "Christmas
   Activities").
5. **Ask Matt** for two things: approval of the two intro paragraphs (draft them in his voice, section 6; he can approve
   them in the PR) and the landmark parents ask about (NYC: Rockefeller Center; Chicago: the Christkindlmarket; skip it
   if the city has none). The intro's first sentence must be the city's own: never another city's opener or closer.
6. **Settings** (section 4): copy `worker/src/wk-cities/chicago-il.js` to `<city>.js` and change every field; add one
   import line and one list line to `worker/src/wk-cities/index.js`, each in alphabetical order. Areas and hoods come
   from ZIP prefixes or localities; check them against the city guide's events (read its JSON-LD in the console and
   count by postal code, as in `docs/weekend-cities/chicago-il.md`).
7. **Tests**:
   - `node worker/test/wkcity.test.mjs` checks every `WK_CITY` entry: required fields and types, `areas()` always returns
     a name from `order`, `hood()` returns a name, hotel search strings, two intro paragraphs of 200 to 700 characters
     opening with Matt and Kelsey, and the voice rules (no dashes, exclamation marks, emoji, banned words, visit claims
     or kids' ages). It names the field that's wrong. In CI it also builds every city's weekend page from its saved live
     guide and fails if any two cities are under 80% unique (section 7); locally that part says "skip" unless the
     guides are saved, so read the CI log line "ok cross-city uniqueness: N cities".
   - Copy `worker/test/wk-city-chicago-il.test.mjs` to `wk-city-<city>.test.mjs`: change `BASE` and the events (a few
     real-looking ones in the city's own areas and ZIPs, one for the landmark if it has one). `commonChecks` (in
     `test/lib/wkfixture.mjs`) checks the address, the title (the searched name, at most 60 characters), the description
     (searched name, at most 160 characters, no dashes, no "presents", the landmark first), both main headings, the
     guide's season title, the area word, the city's own intro, an area button for every weekend event, Stay22, the
     landmark question, the mobile and share CSS, complete list Events (description, startDate, location with its area,
     Christmas keywords, no ended events), both authors, and that nothing from any other city appears.
     CI runs every `test/wk-city-*.test.mjs` by name, so no workflow edit.
   - `wkcity.test.mjs` also fails until the test file and the record (`docs/weekend-cities/<city>.md`) exist.
   - Then every test: `cd ~/sitemaps/worker && for t in test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
     (`heal` and `sqsp` fail on main too).
8. **PR**: confirm it merges cleanly (`git fetch origin main && git merge-tree --write-tree origin/main HEAD`, then the
   PR's `mergeable_state` is `clean`; rerun the "served city page matches runHealer" flake if it fails). Use the REST
   API (`gh api repos/stridematt/sitemaps/pulls ...`): `gh pr` commands need GraphQL, which is blocked. Matt merges.
9. **Live check** after the deploy (a few minutes; watch the "rtt-hreflang Worker" run finish): open any
   rallytakesthetrain.com page in the browser, paste `tools/wk-live-check.js` into the console, then run
   `await wkCheck("<old base>", "<guide's new path>")`. It checks the 301, canonical, indexable, title and description
   lengths, HTML under 1.5 MB, facts first, the intro's voice, the schema (complete list Events with their area, the
   #book list when booking cards show), the AI answers, every section, booking links tagged by placement, the booking
   sheet, time buttons, hotel searches, thumbnails and the guide's season title and link. PASS everything; a WARN only
   means a section has no data right now. Firecrawl (`firecrawl_scrape`, `maxAge: 0`) is a quick second look at the
   title, description and H1 as a crawler sees them.
10. **Phone test** (Matt or you): at 390 px nothing scrolls sideways, every tap target is at least 44 px, no text under
   12 px; tap a time on a booking card and a partner result in search, go as far as payment.
11. **Squarespace SEO fields for the guide** (Matt, Dec 7: same format as Chicago, written for clicks): set the guide
   post's SEO title and description in Squarespace (Houston's record, step 7, shows how and the table of old and new).
   The Worker's `guideSeo` rewrites what Google sees, but the stored fields show in Squarespace's own lists and feeds.
12. **Check Google found it** (three days after launch): Search Console by day (section 7a) should show impressions on
   the new weekend address. On Dec 7 Google had seen only 2 of the 11 new weekend addresses three days after launch
   and was showing the guides, with stale weekend titles it wrote itself, for weekend searches. AGENTS.md says never to
   request indexing: agents never do it. Matt requests indexing himself (Dec 7), so give him the new weekend page and
   guide addresses, weekend pages first, and report what Search Console shows.
13. **Event-page titles for the city** (section 7c): the city's own event pages that Google shows a lot but nobody
   clicks get titles in the words people searched.
14. **Search Console again a week later** through Supermetrics: the new address has impressions; the guide and the
   weekend page don't share queries (section 7); the city's titles still match what people search.
15. **Stay22** is in the settings file (`stay22: { lat, lng, v, c }`); after the deploy, check the "Where to stay" links
   turn into stay22.com links and the map shows (the live check's hotel line covers the links).
16. **Write it down** in `docs/weekend-cities/<city>.md` (copy chicago-il.md's headings): prerequisites, areas and the
   ZIP counts, settings and why (including what Search Console said), FareHarbor (database and Marketplace, what was
   added), trains, tests, the live check, Squarespace fields, what's still open, PRs.
   Then regenerate the flagship inventory (`docs/flagship-inventory.md`) and remove the city's claim file, if it has one.

## 0b. Several cities at once (one agent per city)

The layout is built so agents on different cities never edit the same lines:
- **Own files only**: `worker/src/wk-cities/<city>.js`, `worker/test/wk-city-<city>.test.mjs`,
  `docs/weekend-cities/<city>.md`, `tools/offers/cities/<city>.json` and its `.sql`. The only shared file is
  `worker/src/wk-cities/index.js`, one import line and one list line per city in alphabetical order: different cities
  land on different lines and merge cleanly; if git reports a conflict there, keep both lines.
- **Don't edit** `worker/src/index.js`, `wkmove.test.mjs`, `.github/workflows/worker.yml` or this playbook for a city.
  If the code needs a change for every city (like `landmark.tip` for Chicago), that's a separate PR by one agent first.
- **Before asking Matt to merge**: `git fetch origin main && git merge origin/main`, rerun the tests, and confirm the PR is
  `clean`. When another city merges first, this is a two-line registry merge at most.
- **Browser**: each agent works in its own Chrome tabs. The FareHarbor scan and the live check only read, so they can run
  at the same time. Nothing in a city build edits Squarespace any more (Stay22 moved into the Worker); if anything ever
  must, one agent does it and the others wait.
- **Matt** runs each city's offers SQL on D1 and approves each intro (in the PR is fine). Give him one command per city.
- **Name the cities up front** so no two agents pick the same one, and check `worker/src/wk-cities/` for one already
  there.
- **How many**: 3 agents (San Antonio, Austin, LA) and then 5 (Seattle, Atlanta, Salt Lake City, Denver, Dallas) ran at
  once on Dec 7 without trouble. Denver's PR hit a conflict in `wk-cities/index.js` after the others merged: merge
  `origin/main`, keep both lines in alphabetical order, rerun the tests.
- **After a batch merges**, one agent does the shared follow-up: the cross-city uniqueness result in the CI log, the
  live check on every new city, the indexing requests (step 12, about 10 a day) and the flagship inventory.

## 1. What the page is

- **One page per flagship city** for "christmas events <city> this weekend / today" searches. The city guide next to it
  owns the season ("christmas events <city> 2026", "for kids"). They must never target the same words (section 7).
- **Built by the Worker** (`rtt-hreflang`, `worker/src/index.js`) from the city guide's own HTML and Event data, each
  request, cached 10 minutes. There is no Squarespace page to edit.
- **Address:** `<city guide path>/this-weekend`, for example `/new-york-events/new-york-city/best-christmas-activities/this-weekend`.
  The old `/christmas-events/<city>/this-weekend` answers 301 to it. The old address was held out of Google
  (manual action on `/christmas-events/`); the new one is indexable.

## 2. Where the code is

All in `worker/src/index.js` unless noted. Search for these names:

| Name | What it does |
|---|---|
| `worker/src/wk-cities/<city>.js`, `index.js` | One settings file per city and the registry (`WK_CITIES`). Adding a city there turns everything on. |
| `WK_MOVED`, `WK_CITY` | Built from `WK_CITIES`: the old bases, and the settings keyed by old base. |
| `wkStay22(S)` | The Stay22 script and hotel map for a moved page, from the city's `stay22` setting. |
| `test/lib/wkfixture.mjs` | Builds a city guide fixture for any city and runs the checks every city must pass (`commonChecks`). |
| `wkNewBase(base)` | Old base to new guide path (from `MOVES`, the `pages` table in D1). |
| `rewriteMoves` | Points every link to `/christmas-events/<city>/this-weekend` at the new address, in HTML, JSON-LD, sitemaps and llms.txt. |
| 301 block (search `a moved today-and-this-weekend page`) | Old weekend address answers 301 to the new one. |
| `handle()` (search `the moved today-and-this-weekend pages`) | Serves the new address with `serveWeekend(oldBase, path)`. |
| `WK_CITY[oldBase]` | The city's own settings and copy (section 4), from its file in `wk-cities`. |
| `wkData(base, env, day, ctx)` | Async data for the sections: plan counts, search opens, FareHarbor offers and trains, Christmas Live posts, Christmas trains near the city. Each source capped at 900 ms; a slow source only drops its section. |
| `wkPlus(o)` | Builds the city's own sections and extra quick answers. |
| `mdWeekendPage0` | The page itself: title, description, H1, intro, share rows, summary, lists, schema. Look for `WP` (the wkPlus result). |
| `wkGuideMoved(html)` + `guideSeo` | Makes the city guide target the season once its weekend page has moved. |
| `wkShareHtml`, `WK_SHARE_CSS`, `WK_SHARE_JS` | Share row and share block. |
| `WK_GOLD_CSS`, `WK_AREA_CSS`, `wkAreaCss`, `WK_AREA_JS` | Styles and the area filter, collapse and click tracking. |
| `trWeekendNearHtml` (`worker/src/trains.js`) | "Christmas trains near <city> this weekend", with drive times and the metro trains page. |
| `planCount` (`worker/src/sitesearch.js`) | `/rtt/plan-count`: Create Your Christmas sends one beacon per add (event slug only). |
| `fhSlots(offers, days)` | FareHarbor time slots, spots left and a family-of-four price for the booking cards (section 8). |
| `WK_BOOK_CSS`, `WK_BOOK_JS` | The on-page booking sheet for the weekend page's FareHarbor links (section 8). |
| `bookRedirect` (`worker/src/offers.js`) | `/__rtt/book/<offer>?from=<placement>&a=<slot>`: counts the click, 302 to FareHarbor; `a` opens one slot's booking form. |
| `wkSlim(n)` | Slims each Event in the two lists (no per-item BlogPosting copy, description up to 300 characters). |
| `externalize`, `spriteIcons` | Big inline scripts and styles move to cached `/rtt/s/<hash>` files; called from `serveWeekend` for moved cities only. |
| `serveLiveThumb`, `LIVE_THUMB` | `/rtt/live-thumb/<id>.webp`: Christmas Live thumbnails as 240x320 WebP, made once with the Images binding, kept in R2. |
| `wkInbound(html, path)`, `wkHubLinks(html)` | Links into the weekend page from the city's event pages, the state guide and the events hub. |
| `TR_LF` (`worker/src/trains.js`) | Train pages: FareHarbor Lightframe on wider screens, our own booking sheet on phones. |
| `bookOpen`, `bookClose` (`worker/src/sitesearch.js`) | Site search: a partner experience opens its booking in a sheet over the search. |
| `wkCities()` | Returns `WK_MOVED` and `WK_CITY` for `worker/test/wkcity.test.mjs`. |
| `wkVariant(base, key, n)`, `V`, `WV` | Picks one of four wordings for a general line by the city's place in `WK_CITIES`, so neighbours in the list never match (section 7). |
| `wkLdEnrich`, `wkLdExtra` | Complete structured data: every list Event gets a description, its area (`containedInPlace`), keywords and `isAccessibleForFree`; adds the #book and #trains ItemLists and a TouristTrip per day plan (section 7b). |
| `warmWeekend(env, ctx)`, `wkSharedPath` | The `*/10` cron rebuilds every moved weekend page, 3 at a time, so no visitor or crawler waits for a cold build; `sharedPage` serves the finished page from the edge cache and KV. New cities are included automatically. |
| `WK_MOBILE_CSS` | Phone rules for every moved city: 44 px tap targets, 12 px minimum labels, no sideways scrolling. |
| `wkGuideCounts(html)` | The guide's upcoming and free counts, shared by its title (`guideSeo`) and its main heading (`mdAudience`). |
| `mdAudience` | Writes the guide's main heading; for a moved guide it adds the title's count, the free count and `h1Things`. |
| `mdHookName`, `mdSponsorless` | Shorter event names for descriptions ("presents" and "powered by" dropped; never cut to one plain word). |
| `tools/wk-live-check.js` | Browser-console live check of a moved city's weekend page and guide (section 0, step 6). |
| Tests | `worker/test/wkcity.test.mjs` (settings), `wkmove.test.mjs`, `lightframe.test.mjs`, `offers.test.mjs`, `sitesearch.test.mjs` (all in CI). |

## 3. Before you start a city (checklist)

1. **The city guide has moved** to the per-state collection and the D1 `pages` table maps the old path to the new one
   (`MOVES.to` has it). If not, that's the city flagship job first (`docs/city-flagship-playbook.md`).
2. **The old weekend page exists** (`mdHasWk(oldBase)` is true; the city is in `MD_PAGES` with 4+ events).
3. **FareHarbor offers are loaded** near the city (`offers` and `offer_avail` in rally-offers D1), Christmas ones and
   trains. Without them the booking sections simply don't show.
4. **Christmas Live has a hub** for the city (`/api/live?hub=<hub>` on rally-social returns posts). Find the hub id on
   `/api/globe`.
5. **A trains metro page exists** if you want the "Every Christmas train near <city>" link (`TR_METROS` in trains.js).
6. **Stay22:** comes from the city's settings file (`stay22: { lat, lng, v, c }`: the map center of the busiest area,
   the area name for the map title, a campaign like `chicago-this-weekend-map`) and is loaded by the Worker (`wkStay22`).
   Until Dec 7 it lived in Squarespace's HEADER code injection with a path list; that block steps aside when present
   (the Worker's script skips if `window.Stay22` is set) and can be deleted. To edit Squarespace code injection safely:
   the editor is CodeMirror (`document.querySelectorAll('.CodeMirror')[0].CodeMirror` is the HEADER, about 320 KB);
   replace only the block's text with `replaceRange`, check it parses (`new Function(js)`), then Save; pages pick it up
   within about 10 minutes.
7. **Event pages and the state guide** link to the guide in a way `wkInbound` can find (the event page's `p.rvx-micro`
   line and its "more" list; the state guide's `div.blog-item-title`). Check one of each before relying on it.

## 4. Add the city (code)

1. Create `worker/src/wk-cities/<city>.js` (copy `chicago-il.js`) and add it to `wk-cities/index.js` (one import line,
   one list line, alphabetical).
2. Fields (all checked by `wkcity.test.mjs`):
   - `base` (the old `/christmas-events/<city>` path), `guide` (the moved guide path), `stay22` (section 3, item 6).
   - `short`: the short name for the body and the quick answers ("NYC", "LA", "Chicago"), 14 characters at most.
   - `seo` (optional, section 7a): the city as people type it in Google, when that differs from `short` (LA's is
     "Los Angeles", Salt Lake City's "Salt Lake City"). Titles and descriptions use it.
   - `guideName` (optional, section 7a): the season guide's title name when people search a region (Dallas: "DFW").
   - `demand` (section 7a): a pattern of the events people search by name in the city, from Search Console. They are
     named right after the landmark in both pages' descriptions.
   - `h1Things` (optional, section 7a): the end of the guide's main heading, default "Things to Do" (Salt Lake City:
     "Christmas Activities"; Dallas: "Things to Do in Dallas and Fort Worth").
   - `city`, `hub` (Christmas Live hub id), `lat`, `lng`, `r` (offer search radius in degrees, NYC 0.35), `metro` (TR_METROS slug).
   - `areas(postalCode, locality)`: returns the area name for an event. NYC uses boroughs from ZIP prefixes. For other
     cities use neighborhoods or nearby towns, from ZIP or locality. Return a "Beyond <city>" name for the rest.
   - `order`: area order for the filter. `unit`: the area word ("borough", "neighborhood", "area").
   - `hood(zip, area)`: finer neighborhoods for day plans and hotels (NYC splits Manhattan by ZIP). Return `area` if you
     have nothing finer.
   - `stay`: `{ area name: "Booking.com search string" }` for each area that has hotels; `stayCity` for the whole-city button.
   - `intro`: two paragraphs in Matt and Kelsey's voice (section 6). Different from the city guide's intro.
   - `around`: one getting-around note for the city (transit, parking), factual, no visit claims.
   - `landmark` (optional): `{ name: "Rockefeller Center", re: /rockefeller/i, main: /tree/i, tip: "..." }` (`tip`
     optional: the crowd advice sentence, default "Weekend evenings are the busiest time there, so with kids we would go
     in the morning"). Turns on "Is it worth
     going to <name> with kids this weekend?" when one of its events is on the weekend list; `main` picks the event to
     lead with. Leave it out if the city has no single landmark parents ask about.
3. Inbound links need nothing extra: `wkInbound` loops over `WK_MOVED`, so every event page that links to the city's guide
   gets "More on this weekend in <short>", the guide at `WK_CITY[...].state` gets the same callout, and `wkHubLinks`
   adds the city to the hub's "This weekend, city by city" list (city buttons, folded to three by the hub's "Show N
   more" button since Dec 9 2026; the list was one sentence of links and became a wall of text at 93 cities).
4. Add `worker/test/wk-city-<city>.test.mjs` (copy `wk-city-chicago-il.test.mjs`).
5. Run every test: `for t in worker/test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
   (`heal` and `sqsp` fail on main too; anything else failing is yours).

## 5. The page, top to bottom (what each part is for)

1. Breadcrumb from the guide's own trail: hub > state > city > This weekend (page and schema).
2. H1 `<n> Christmas Events in <City> This Weekend (<Mon d> and <d>) and Today` ("and Today" drops on Saturday), the
   title's count and dates, so Google has no reason to rewrite the title from it.
3. **Summary first** (facts first for AI search, Dec 7): "The weekend at a glance: <n> Christmas events, <f> free, spread
   across <k> parts of the city ..." with the updated time. Its own sentence, never the guide's agenda line. AI answers
   quote the first plain statement under the title, so the facts sit above the intro.
4. **How we keep this current** (`.rtt-wk__src`): "every event comes from the organizer's own page, where we check the
   dates, times and prices, and this page rebuilds through the day, so anything that has finished drops off."
5. **Intro** in Matt and Kelsey's voice, parents first (section 6), with the byline "Matt and Kelsey Cecil, the husband
   and wife behind Rally Takes the Train".
6. **Compact share row**: "Planning with someone? Send them this weekend's list".
7. Search row, weather (on phones the days swipe side by side and the outdoors tip and shop-the-look rows hide: 1,392 px
   down to 530 px), Christmas Live banner, nav chips (Book, Watch live, Today, Saturday, Sunday, Open all weekend,
   Trains, Day plans, Where to stay, Free only).
8. **The best Christmas experiences to book this weekend**: FareHarbor partner photo cards with open days from the
   availability mask, one per seller, photos first, nearest first. Each card shows "Pick a time" with the real
   Saturday and Sunday start times (a time opens that slot's booking form), "N left" when FareHarbor reports 10 or
   fewer, and "About $X for a family of four, before fees". Cards without times keep "Book now". Booking opens in a
   sheet on the page (section 8). Revenue (15%).
9. **Watch Christmas in <City> live**: Christmas Live video cards (same design as the events hub), "This weekend" badge
   on videos of events on the page.
10. **This weekend by <area>**: one real sentence with the split, and buttons that filter every list on the page.
11. Today and the weekend lists, 8 per day with "Show all N" (everything stays in the HTML).
12. **Christmas trains you can book this weekend** (FareHarbor trains), then **Christmas trains near <City> this weekend**
    (every running ride within 100 miles, licensed Polar Express first, drive time each).
13. **Ready-made day plans**: per weekend day, morning, afternoon and evening stops in one neighborhood, from the events'
    own times; "Text this plan", "Email it", "Stay in <area> the night before".
14. **Make it a weekend: where to stay**: area cards, busiest first, Booking.com searches for Saturday night and Fri to
    Sun, for 2 adults and 2 children (ages 4 and 7) so the first results are family rooms at family prices; the Stay22
    script turns them into affiliate links.
15. Last chance this weekend, **Date night and after dark this weekend**, getting-around note (side by side on desktop).
    Date night picks are grown-up events from the after dark list plus anything open until 7 PM or later on the
    weekend days (lights, markets, rinks, shows); kids' events, Santa and church services never count.
16. **What <City> families are picking**: plan saves (counted double) and search opens in the last 7 days; the searches
    that led there, as chips (plain words, 2+ searches, nothing personal). Hidden until there's enough data.
17. **Going with family or friends?** share block, then quick answers (FAQPage, section 7b), then the guide link and more links.

## 6. Voice and content rules (Matt's)

- First person from Matt and Kelsey, husband and wife who research Christmas events for their kids, extended family
  outings and date nights. Plain, concrete, warm.
- Never claim a visit ("we went", "we visited"). Never name or age the kids. Opinions are fine ("we'd start here").
- No dashes (en or em), no exclamation marks, no emoji. Never: magical, unforgettable, nestled, boasts, "in the heart of".
- Every fact comes from the event data or a source page. "No price listed" is not "free".
- The weekend intro must read differently from the city guide's intro. NYC's (Dec 7, approved by Matt): parents first,
  helping other parents find what's worth doing with the kids this weekend, family days out (the day plans), and date
  night with a sitter (the after dark list); book before Friday. Two paragraphs, no claim that the page "updates" (the
  how-we-keep-this-current line says that).

## 7. SEO rules

- **No cannibalization.** Once a city is in `WK_MOVED`, `guideSeo` gives the guide season wording:
  title `<short> Christmas Events <year>: <n> Things to Do with Kids`, description "All <n> Christmas events in <City>
  for <year>, <f> of them free, researched by Matt and Kelsey: <top picks>. Dates, prices and day plans for the whole
  season.", and the H1 becomes "Christmas Events in <City> for Kids, Families and Couples (<year>): <n> Things to Do,
  <f> Free". The guide never says today or weekend in title, description, H1, head microdata or the WebPage schema name
  (`seoSwap` keeps them in step). The weekend page keeps "This Weekend" in all three.
- Weekend title `<n> Christmas Events in <seo> This Weekend (<Mon d> and <d>)`, at most 60 characters; a long name goes
  first (`<n> <seo> Christmas Events This Weekend`), then the date shortens to "Dec 12, 13", before the count goes.
  Description: count, dates, free count, then the best-known events that fit in 158 characters (the landmark first,
  then `demand` events, then the top picks; a long name is skipped, never cut), then "By <unit>, with times, prices
  and weather." At most 160.
- **Uniqueness**: the weekend page must not repeat the guide's text. Its rows drop the event descriptions; its summary,
  intro and every section are its own. Check it (section 9). Shared event names, times and prices are expected.
- Schema: CollectionPage, BreadcrumbList, ItemList #today and #weekend with dated Events, FAQPage. Don't remove schema.
- **Cities must not read alike** (Dec 7): every H2 names the city, each section opens with that weekend's own facts, and
  the general lines come in four wordings picked per city (`wkVariant`, by the city's place in `WK_CITIES`). The intro's
  first sentence must be the city's own (don't copy another city's opener or closer). `wkcity.test.mjs` builds every
  weekend page from its saved live guide (CI saves them in worker.yml) and fails if any two cities are under 80% unique
  (5-word phrases in the weekend content; share buttons, the Christmas Live banner and commission notes left out).
  Dec 7 result: every pair 83% or more (was 67 to 78%).
- Check Search Console through Supermetrics (`GW`, account `sc-domain:rallytakesthetrain.com`, report `STANDARD`, fields
  `page,query,impressions,clicks,position`, filter on both paths) for queries where both pages show.
- **Agents never request indexing** (AGENTS.md safety rule); Matt does it himself (Dec 7). The 301 and the sitemap were
  slow here: three days after launch Google had impressions for only 2 of 11 new weekend pages and showed the guides
  for weekend searches, with titles it wrote itself from the old cached pages ("Christmas Events in Salt Lake City This
  Weekend: Dec 5 & 6"). So after a city's live check, hand Matt its new weekend page and guide addresses, weekend page
  first. Never the old `/christmas-events/` addresses under the manual action.

### 7a. Search Console decides the names (Dec 7 2026)

Supermetrics reads Search Console (site `sc-domain:rallytakesthetrain.com`, data source GW, report `STANDARD`). Before
a city's titles are final, pull its queries and set these in the city's file. The queries that worked on Dec 7:

- **What the city is called**: `data_query` with fields `query,impressions,clicks,position`, `last_90_days`, no page
  filter, and a query regex on Christmas words plus every spelling of the city (`christmas.*(los angeles|\bla\b|l\.a\.)`
  and the reverse order). Compare the spellings' impressions.
- **The events people search by name**: the same pull; the event names that recur are `demand`.
- **The city's pages**: fields `pagepath,query,impressions,clicks,ctr,position`, `last_28_days`, filter `pagepath =~` the
  old and new guide and weekend paths. Results over about 25k characters land in a file: parse it with Python.
- **By day**, to see a move land: fields `Date,pagepath,impressions,clicks,position`, `last_14_days`.
- Query rows are a sample: Google hides rare queries, so page totals are bigger than the sum of their queries.

Set:

- `seo`: the city as people type it, when that differs from `short`. "christmas events los angeles" had 173 impressions
  and "la christmas events" 8, so LA's titles say Los Angeles; Salt Lake City likewise (81 against 6). `short` stays for
  the body and the FAQ.
- `guideName`: the season guide's name when people search a region, not the city. Dallas's guide is "DFW Christmas
  Events 2026" ("christmas events dfw 2026" was its top query); the weekend page stays "Dallas".
- `demand`: a pattern for the events people search by name in that city (NYC's Holiday Nostalgia Train, Fort Worth's
  Cowboy Santa, Denver's Zoo Lights). They are named right after the landmark in both descriptions.

What the last 28 days of every weekend page's queries showed: searches with "today", "tonight", "free", "santa" or
"december" click far more often than plain "christmas activities" (13 to 44 percent against 3), so the free count and
the dates stay in every description. Titles stay within 60 characters; a long name moves the city first, then shortens
the date to "Dec 12, 13", before it gives up the count. Re-pull after two weeks: the new addresses only started
collecting data on Dec 6.

Main headings follow the titles (Dec 7 2026), so Google has no reason to rewrite a title from the H1: the weekend page's
H1 has the title's count and dates ("21 Christmas Events in Salt Lake City This Weekend (Dec 12 and 13) and Today"), and
the guide's H1 keeps "Christmas Events in <city> for Kids, Families and Couples (2026)" (mdCity reads the city from it)
and adds the title's count and the free count in the city's words (`h1Things`: "Christmas Activities" for Salt Lake City,
"Things to Do in Dallas and Fort Worth" for Dallas).

## 7b. AI search (ChatGPT, Perplexity, Claude, Google AI answers)

- AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) are allowed by robots.txt; keep it that way.
- **Facts first**: summary right under the H1, then the how-we-keep-this-current line, then the intro (section 5).
- **Every quick answer carries the facts**: event name with day and time, area and price or "free", for example
  "Winter Village at Bryant Park (Saturday until 10 pm, Manhattan, free)". Built by `named(c)` / `fact(c)` in `wkPlus`
  from the events' own data (`priceOf` reads the Event offers; "free" only from the free flag or a $0 offer).
- **Questions parents type into ChatGPT**, each answered from that weekend's events, in both the page and the FAQPage:
  - What are the best Christmas events for kids in <short> this weekend? (what parents saved most, else events made for kids)
  - Where can we go for a Christmas date night in <short> this weekend?
  - What's free for kids in <short> this weekend?
  - Is it worth going to <landmark> with kids this weekend? (`WK_CITY.landmark`; NYC is Rockefeller Center; only when
    one of its events is on the weekend list; pairs it with events in the same neighborhood).
  - What can we do in <short> this weekend if it rains? (the weekend forecast, then indoor events; squares, parks,
    piers, rinks and lights never count as indoor)
  - plus the base ones: today, this weekend, free, outside <main area>, ending this weekend, after dark, day plans.
- **Schema is as complete as we can make it** (Matt, Dec 7: "comprehensive ... so we rank in AI search"; this reverses
  the slimming of #721). Every list Event keeps everything the guide knows (every image crop, the full description) and
  `wkLdEnrich` adds what this page knows: a description when the guide has none (venue and town, else "A Christmas event
  in and around <city>"), `location.containedInPlace` (the area, inside the City), `keywords` from the event's kinds,
  and `isAccessibleForFree`; ended events are dropped. `wkLdExtra` adds an ItemList `#book` (the FareHarbor experiences
  with start times carrying the time zone offset, offers, geo and one subEvent per slot), an ItemList `#trains`, and a
  TouristTrip per day plan. The CollectionPage names both authors (`#kelsey` and `#matt`). Only the BlogPosting copy on
  each item is removed (`wkSlim`). JSON-LD always stays inline in the HTML; only scripts and styles move to files.
- Still to do (Matt agreed in principle): a plain-text copy at `<weekend path>.md` (the page's `rel=alternate` markdown
  link still points at the old `/christmas-events/new-york-ny.md`), and a short llms.txt (it is 3.5 MB today) with the
  full list in llms-full.txt.

## 7c. The city's event pages (Dec 7 2026)

The weekend page lists the city's event pages, and Google shows some of them far more than it clicks them (Dec 7, last
28 days: Denver Zoo Lights 4,476 impressions and 8 clicks; Santa's North Pole Express in Grapevine 12,427 and 44). Their
titles were "<Name> 2026 | <City>", missing the words people searched ("denver zoo lights 2026", "zoo lights tickets",
"grapevine christmas train", "nasa lights christmas"). For each new city:

1. **Find them**: Supermetrics, fields `pagepath,impressions,clicks,position`, `last_28_days`, filter
   `pagepath =~ ^/christmas-events/.+-(<city slugs and nearby towns>)$ AND impressions > 400`. Keep pages under about
   1.5% clicks.
2. **Drop** pages whose event has ended (`page_detail.end_date` in rally-events D1) and pages the Worker redirects (search
   the slug in `worker/src/index.js`: the Holiday Nostalgia Rides event page 301s to its train page).
3. **Their queries**: fields `pagepath,query,impressions,clicks,position` on those paths.
4. **Write** an SEO title (at most 60 characters) with the searched words first (the venue, the town, "Christmas Train",
   "Tickets"), and a description (at most 155) that only restates dates and prices the page already has. No "free"
   unless the page or the host says free; "No price listed" stays that way. No dashes or exclamation marks (a name like
   "ICE!" stays as it is). Keep the list in `/home/claude/patches/gsc-titles.json`.
5. **Apply** in the Squarespace admin tab (collection `6ae8c64da7d5c013a6eb8e11`): the item id from
   `/christmas-events/<slug>?format=json`, then `GET` and `PUT /api/content/blogs/<collection>/text-posts/<id>` with only
   `seoData.seoTitle` and `seoData.seoDescription` changed, the crumb cookie as `crumb` and `X-CSRF-Token`. Check
   `urlId` equals the slug before each PUT, do one page first, then the rest in a background loop, then read each back.
   Only counts and booleans in the console output. The live site shows the new title when the page's cache refreshes.
6. The full page upgrade (about, FAQ, schema, share button) is a separate job: the `rally-event-page-upgrade` skill.

## 8. Revenue and tracking

- FareHarbor booking links go through `/__rtt/book/<id>` (rel sponsored). Commission note under each block.
- **Placement tags**: every booking link says where it was tapped: `?from=wk_card` (card), `from=wk_time` (a time
  button), `from=site_search` (search). `offer_clicks` in rally-offers stores day, offer and page; compare with
  FareHarbor's affiliate report to see which placements turn into bookings.
- **Time slots** (`fhSlots`, called from `wkData` for the cards and FareHarbor trains): FareHarbor's public booking-page
  calls, cached 10 minutes, 2.5 s timeout each, failures leave the card as it was:
  - `https://fareharbor.com/api/embed/<company>/availabilities-at-date/v1/?date=<d>&item_pks=<item>&allow_unlisted_items=yes`
    gives each slot's `id`, `start_at`, `remaining_capacity` (often null) and `status` (only `bookable` is shown).
  - `.../price-preview/per-item/v2/?date=<d>&item_pks=<item>&include_breakdown=yes&allow_unlisted_items=yes` gives
    customer types and prices in cents; family = 2 adults + 2 children, or 4 x adult when adult is the only paid type;
    never for per-group prices or non-USD; "before fees" when `prices_include_booking_fees` is false.
  - A slot's booking form: `https://fareharbor.com/embeds/book/<company>/items/<item>/availability/<slot id>/book/?<our referral params>`
    (`bookRedirect` builds it when the link has `a=<slot id>`; anything not a number is ignored).
- **Booking stays on the page** (Matt, Dec 7: "keep them on page"):
  - Weekend page: `WK_BOOK_JS` opens any `a[data-wk-book][href^='/__rtt/book/']` (cards and time buttons) in a sheet:
    full screen on phones, a large centered panel on wider screens. "Back to the weekend", Escape, a tap outside or the
    back gesture close it; "New tab" is the fallback. GA `wk_book` with `lightframe: "sheet"`.
  - Site search: `bookOpen` in `sitesearch.js` does the same over the search panel ("Back to search"; the results stay).
    It lives inside the search panel because search makes the rest of the page `inert`. GA `site_search_book_sheet`.
  - Train pages (`TR_LF` in trains.js, rides with `"lightframe": true`): wider screens use FareHarbor's own Lightframe
    (`FH.autoLightframe`), phones our sheet ("Back to the ride"), because FareHarbor's Lightframe replaces the page on a
    phone. GA `train_ticket_click` with `lightframe: "overlay"` or `"phone_sheet"`.
  - FareHarbor's booking pages allow framing (no X-Frame-Options or frame-ancestors, checked with an iPhone user agent).
    FareHarbor's own Lightframe script only recognizes fareharbor.com links, so it can't be used for our counted
    `/__rtt/book/` links; that's why the weekend page and search use our sheet on every screen size.
  - Booking.com does not allow framing, so hotel links always open normally.
  - Matt tested booking on his phone and it works (Dec 7).
- Stay22: Booking.com search links, converted by the Stay22 script on the page. Check it works: inject a Booking.com
  link in the browser console and confirm its href becomes `www.stay22.com/allez/...` within a few seconds.
- GA events: `wk_book` (bookings and trains; `lightframe: "sheet"` when the sheet opens), `wk_book_new_tab`, `wk_hotel` (by area), `wk_area` (filter), `share` (method),
  `live` CTAs `wk_watch`, `wk_watch_all`. Shared links carry `utm_source=<network>&utm_medium=share&utm_campaign=wk_share`
  (`wk_plan` for day plans).
- D1 table `plan_counts` (rally-offers) must exist: `cd ~/sitemaps && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/search.sql`.

## 8b. Speed and page weight

- Google reads the first **2 MB of each HTML file**, uncompressed (images, CSS and JS files count separately). Keep the
  weekend page's HTML under 1.5 MB; NYC went from 996 KB to 489 KB.
- For moved cities, `serveWeekend` runs `spriteIcons` and `externalize` (the same as the city guides): inline scripts and
  styles over 1.5 KB become cached `/rtt/s/<hash>.js|css` files in KV `RTT_ASSETS`. JSON-LD and JSON data stay inline.
- Booking photos: Filestack `resize=width:480,height:320,fit:crop/output=format:webp,quality:70/<handle>` (29 KB instead of 131 KB).
- Christmas Live thumbnails: `/rtt/live-thumb/<id>.webp` (`serveLiveThumb`): the first request turns the 720x1280
  Instagram JPEG (150 to 300 KB) into a 240x320 WebP with the Cloudflare Images binding (`[images] binding = "IMAGES"`
  in wrangler.toml), stores it in R2 (`TR_PHOTOS`, bucket rally-event-images, `live-thumb/<id>.webp`) and serves it with
  a year of cache; on any failure it redirects to the original. The cards use `data-wk-src` and load when the section is
  300 px away (IntersectionObserver in `WK_AREA_JS`). Instagram's CDN URLs are signed, so their size can't be changed
  in the URL; Cloudflare `/cdn-cgi/image` is not enabled on the zone.
- The route sits next to the `/rtt/s/` files in the fetch handler, before the rule that hands every address ending in a
  file extension to Squarespace (it 404'd behind that rule at first).
- PageSpeed mobile (pagespeed.web.dev in Chrome; the API fetch fails from here): before 53, LCP 5.4 s, 6.7 MB; after the
  first round LCP 3.5 s, 4.6 MB. What's left is mostly Squarespace's own CSS and JS (about 1.4 MB, render-blocking CSS
  about 1.8 s), the Facebook pixel (270 KB) and ads, none of it in the Worker. The site-wide announcement bar
  (`.rh-bar`, Squarespace header code) slides in after load and causes most of the layout shift.

## 9. Check before and after merging

Before the PR:
- All tests pass (section 4). Preview risky layout by injecting the new CSS and HTML into the live page from the
  browser console, at desktop width and inside a 390 px iframe of the same page.

After Matt merges (the deploy takes a few minutes; poll the page until the new markup shows):
1. Old address answers 301 to the new one; `#today` still lands on Today.
2. New page: canonical, `og:url` and the CollectionPage `@id` are the new address; no `noindex`; title and description as in section 7.
3. The guide's links to the weekend page point at the new address; the guide's title has no "weekend".
4. Every section shows real data: booking cards (photos all the same size), videos, borough split, trains (tags such
   as "Runs today" use the real today), day plans, where to stay, share buttons.
5. Phone check at 390 px: cards swipe or stack, buttons are at least 44 px, nothing overflows; the weather block is
   about 530 px.
6. Booking: tap a card, a time button and a search result for a partner experience; each opens the sheet on the page,
   a time opens straight on that slot's form, and "Back to ..." returns to the page. On a phone, go as far as payment.
7. HTML size: fetch the page in the console and check `new Blob([html]).size` stays well under 1.5 MB, and that a
   `/rtt/live-thumb/<id>.webp` answers `image/webp` (header `x-rtt-thumb: made` or `r2`).
8. AI answers: the FAQPage has the kids, date night, free for kids and rain questions, each with day, time, area and price.
9. Uniqueness: in the browser console, compare 8-word passages of the two pages' main text. The weekend page should
   share well under 30%, mostly event names, times and prices. Against other cities, CI's 80% test covers it.
10. Speed: the response header shows the page came from the shared copy (`shared`) in under half a second; a cold
   rebuild took 3.4 s before `warmWeekend`.
11. Google: three days later, Search Console by day (section 7a) should show the new weekend address (section 0, step 12).

## 10. Lessons (things that bit us on NYC and Chicago)

- **The page's list rows are `display:grid!important`** (`.rtt-post .rtt-wk .rtt-wk__list li`). Any rule that hides rows
  (area filter, collapse) needs `!important` and a more specific selector.
- **Class name collision**: `.rtt-wk__plan` is the "Add to my plan" button style. New classes must use fresh names
  (`rtt-wk__dp*` for day plans).
- **Image sizes**: the site's styles set `img{height:auto}`, so photo boxes need a fixed shape (padding-bottom ratio,
  image absolutely positioned, `height:100%!important`) or a tall photo stretches its card.
- **Rows already have a "Watch live" badge** (livelink.js). Don't add a second video link to rows.
- **Train rows**: pass the real today to `trRow`, not Saturday, or every ride says "Runs today".
- **Day plans** repeat a stop the next day only when the rest of that day is new; small cities may get one plan or none.
- **Merge conflicts**: other chats edit `index.js` and `trains.js` all day. Before telling Matt a PR is ready:
  `git fetch origin main && git merge-tree --write-tree origin/main HEAD` and the PR's `mergeable_state` is `clean`.
- **CI flake**: "served city page matches runHealer" can fail on a minute rollover; rerun the failed job
  (`gh run rerun <id> --failed -R stridematt/sitemaps`).
- **The Supermetrics trial** may expire; Search Console is also in the GSC UI.
- **Squarespace gets every address with a file extension** unless the route is placed before that rule in the fetch
  handler (`/rtt/live-thumb/*.webp` 404'd at first).
- **Template literals**: client scripts live in backtick strings in index.js. A `\'` inside them becomes a plain `'` and
  breaks the script; avoid apostrophes in single-quoted client strings, or use curly quotes.
- **The shell can't fetch rallytakesthetrain.com** (403); check the live site from Chrome with `fetch()` in the console.
- **Scope**: Matt wants weekend-page changes on the moved page only. Guard new behavior with `WP` (the wkPlus result) or
  `wkNewBase(base)` so other cities' today pages and the guides don't change.
- **Browser cache**: a thumbnail that 404'd before its route existed stays 404 in that browser until the cache clears;
  check with `fetch(url, { cache: "no-store" })` before calling it broken.
- **Content heuristics**: `mdOutdoor` alone calls "Carol Sing in Times Square" indoor (carol); the rain answer also
  rejects names with square, park, plaza, pier, street, rink or lights.
- **Sideways scrolling on phones** (Dec 7, all cities): the share row's visually hidden labels were absolutely positioned
  inside a scroller with no `position`. Give the scroller `position:relative`.
- **Phone CSS loses on specificity** with an `html body` prefix. `WK_MOBILE_CSS` repeats classes instead
  (`.rtt-post.rtt-post.rtt-post .rtt-wk.rtt-wk`) and comes after `WK_SHARE_CSS` in the same style tag.
- **Wordings picked by hash collide**: two cities got the same line. `wkVariant` picks by the city's position instead.
  Leaving the nav out of the uniqueness measure lowered the score (it holds city names), so only the share row, the
  Christmas Live banner and the commission notes are left out.
- **Landmark patterns**: `main` alone matched another tree (NYC's `/tree/` hit the Staten Island tree). A landmark
  counts only when `re` matches first.
- **One-word names in descriptions**: a hook cut down to "Holiday" or "Lights" reads as no name. `mdHookName` only cuts
  when two or more real words remain; the description skips plain names.
- **Google rewrites titles from H1s** that disagree with them: keep the H1 and the title in step (section 5).
- **New addresses are slow to appear** in Google even with the 301 and the sitemap (Matt requests indexing himself; section 7).
- **Don't change the user agent** to get past the site's 403: the permission check refuses it. Use Firecrawl, the
  browser, or the Squarespace host from the admin tab.
- **FareHarbor start times need the offset**: a `startDate` without it is read as UTC (`hm()` with `L.off`).
- **Importing index.js twice** in a script (once with a query string) makes two module copies; the second has no moves
  loaded. Import the same specifier the tests use.
- **PRs merge fast**: Matt often merges before a follow-up commit lands. Check `merged` before pushing more to a branch,
  and open a new PR when it has merged.

- **Batches of 10** (Dec 7, batch 1: Phoenix to Nashville; batch 2: OKC to Baltimore): pull every guide's live HTML once with Firecrawl
  (`rawHtml`, 1 credit each), count its JSON-LD Events by ZIP for the areas, run one Supermetrics query for all ten
  cities' Search Console terms, then write the ten settings files, tests (events taken from the live guides) and
  records in one PR. Copy the guides to `/home/claude/dyn/wk-guide_<city>.html` and `wkcity.test.mjs` checks the
  cross-city uniqueness locally too. A landmark `tip` of the city's own adds unique words when a pair is near 80%.
- **A landmark whose card is one word** ("Wildlights") was dropped from both descriptions by the two-word rule; the
  description code now names it as `landmark.name` does (Dec 7).

- **Thin guides are held** (Dec 7, El Paso: 10 Events, 4 on the weekend): a small guide's weekend page is mostly the
  shared template and fails the 80% cross-city check. Hold it until the guide has more events.
- **The uniqueness check runs on a fixed day** (Dec 8, `freezeClock` in wkcity.test.mjs). It flipped day to day as each
  weekend list shrank. Thin pages (under about 12 weekend events) still sit near 80%: give them local detail in
  `around` (where things are, how they connect) until every pair clears about 80.5%. Each new batch can push older
  thin cities down, so list all pairs under 81% before every PR, not only the first failure.
- **Moved pages and a new Worker copy** (Dec 8 QA): `loadMoves` must not hand out an empty map while its first load is
  in flight, or the weekend pages answer Squarespace's 404 (NYC, San Jose and Winston-Salem did). test/moves-race.test.mjs.
- **QA the live pages after every merge**: scrape each `<guide>/this-weekend` (rawHtml) and check one title, one
  description, canonical and og:url equal to the address, one H1, FAQPage and BreadcrumbList once, no em dashes. Firecrawl
  inlines iframes (Stay22) as extra documents: strip those before counting meta tags.
- **Vary the intros' stock lines.** "Bringing the whole family, grandparents and all? Our day plans below..." in every
  city pulled pairs under 80%; batch 1 and 2 cities each word the grandparents line for their own city.

- **Write each intro from scratch, long, without stock sentences** (Dec 7, batch 3): at 40 cities, pairs of small
  pages sit near 80%. "This page lists every Christmas event we track in and around X for Saturday and Sunday, with
  times, prices and the weather" and "is where we would start" in every intro cost about a point each; the batch 1 to 3
  cities now word them differently. Aim for intros near 600 characters and an `around` note near 400. Check the pair
  report before the PR: temporarily log pairs under 81% in `wkcity.test.mjs` (`/tmp/shared.mjs` style diff shows which
  phrases two pages share).

## 11. NYC history (for reference)

PRs: #640 (move, 301, borough sections), #643 (families' picks, offers, videos, day plans, plan counter), #645 (filter
fix), #646 (booking cards, video cards, trains, day plans redesign, collapse), #650 (image sizes), #651 (Matt and
Kelsey's voice), #654 (Runs today), #656 (where to stay, Stay22), #659 (hotel card redesign, sharing), #661 (guide vs
weekend SEO, uniqueness), #663 (this playbook), #664 (links in from event pages, the state guide and the hub; weather
swipes on phones; lighter booking photos; lazy video thumbnails), #667 (externalized scripts and styles, slimmer list
schema, thumbnails in R2, parents-first intro, kids and date night answers), #673 (thumbnail route ahead of the
file-extension rule; date night includes evening runs), #675 (AI search: facts first, how we keep it current, facts in
every answer, free for kids, Rockefeller, rain; train pages booking sheet on phones), #677 (weekend booking sheet),
#680 (time slots, spots left, family price, placement tags, family hotel searches), #682 (site search booking sheet),
#684 and this update (the playbook, `wkcity.test.mjs`, `tools/wk-live-check.js`, landmark and area word from `WK_CITY`).

Dec 7, the other 10 cities and the work on all 11: #698 (one file per city, Stay22 in the Worker), #703 to #706
(Houston: page, Galveston reach and no thin train page, FareHarbor scan, guide microdata), #707 to #709 (LA, San
Antonio, Austin), #710 (descriptions lead with the headline event), #711 (flagship inventory), #712 to #715 and #717
(Seattle, Denver, Atlanta, Dallas, Salt Lake City), #716 (no one-word names), #719 (sideways scrolling), #720 (tap
targets and text size), #721 then #722 (structured data, slimmer then complete), #724 (shared page and the 10-minute
warm), #726 (cities read differently, the 80% test), #728 (titles and descriptions from Search Console), #729 (H1s
follow the titles).

## 12. City records

One file per city in `docs/weekend-cities/`: [new-york-ny.md](weekend-cities/new-york-ny.md),
[chicago-il.md](weekend-cities/chicago-il.md), [houston-tx.md](weekend-cities/houston-tx.md),
[los-angeles-ca.md](weekend-cities/los-angeles-ca.md), [san-antonio-tx.md](weekend-cities/san-antonio-tx.md),
[austin-tx.md](weekend-cities/austin-tx.md), [seattle-wa.md](weekend-cities/seattle-wa.md),
[denver-co.md](weekend-cities/denver-co.md), [atlanta-ga.md](weekend-cities/atlanta-ga.md),
[dallas-tx.md](weekend-cities/dallas-tx.md), [salt-lake-city-ut.md](weekend-cities/salt-lake-city-ut.md).
Chicago's is the worked example of section 0; Houston's adds the database-first FareHarbor check and the Squarespace
SEO fields.


## Serving: the last good copy first (Dec 14 2026)

Matt: "/florida-events/best-christmas-activities/this-weekend took 23 seconds to load. fix it". A state weekend page is
built from every guide in the state (Florida 20), its copy lasts 10 minutes, and a deploy starts it over (the key carries
`BUILD`). `serveWeekend` now serves the last good copy of the day (`wk-last`, kept 6 hours, only pages built with their
weather) at once (`x-rtt-wk: stale`) and builds the new one in the background (`buildWeekend`, one build per page at a
time per copy of the Worker, `WK_BUILD`). Only a weekend page not yet built today is built while the visitor waits.
Test: `test/wkstale.test.mjs`.

## Building faster: overlapped waits, pool cards for the day, a shared last copy (Dec 14 2026)

Matt flagged `GET /alabama-events/mobile-gulf-coast/best-christmas-activities/this-weekend` in Workers Logs (4 to 11 s of
wall time with 1.7 to 3.7 s of CPU: most of the time was spent waiting, not working). Measured in Node with the real
guides from Squarespace, the real FareHarbor, MET Norway and Christmas Live answers, and Squarespace slowed to 0.8 s:

| Weekend page | Before | After |
|---|---|---|
| Mobile and the Gulf Coast (region), first build of a deploy | 3.2 s | 1.7 s |
| Mobile and the Gulf Coast, nothing cached at all | 4.4 s | 3.8 s |
| Chicago (city), nothing cached | 4.1 s | 3.4 s to 4.2 s (the guide's own heal is most of it) |
| Florida (state, 20 pool guides), first build of a deploy | 31.9 s | 1.5 s |
| Florida, first build of the day (no cards anywhere) | 26.3 s | 26.7 s (unchanged: every pool guide must be healed once) |

Where the seconds went (Mobile, first build after a deploy, before): the guide 1.4 s (Squarespace 0.8 s, healing 0.3 s),
then one after another the forecast 0.6 s, the weekend data 1.1 s (D1, Christmas Live, trains, and FareHarbor's times
then prices, up to 2.5 s plus 2.5 s per experience), the hreflang index and the Christmas Live globe 0.25 s. The page
itself (`mdWeekendPage`, links, `livePage`, `spriteIcons`, `externalize`) is 0.2 to 0.4 s. Florida: 20 pool guides
healed again whenever their ten minute card copies had run out, 1 s of Squarespace and 0.6 s of healing each.

What changed (all in `buildWeekend`, `serveWeekend`, `fhSlots`, `wkPoolOthers`):
- `buildWeekend` starts the services, hreflang index and globe loaders and `wkData` together with the guide, and
  fetches the forecast while the weekend data is still coming in. `wkData` needs the guide's local day: it is guessed
  from the page's last build here (`WK_TZ`) or the city's longitude (`wkDayGuess`) and asked for again if the guide says
  otherwise. Same answers, same page: old and new builds compared byte for byte on Mobile, Chicago and Florida (cold, warm
  and after a deploy, with every outside answer recorded and replayed and the clock frozen).
- `fhSlots` asks FareHarbor for the price and the times at once (the price never needed the times).
- `wkPoolOthers(..., { stale: true })` (weekend builds only; the state guides' counts do not ask for it): a pool guide
  whose ten minute cards are gone gives today's last cards (`pool-cards-last`, a day, kept across deploys) at once, and
  is healed again after the page has gone out, one guide at a time so a heal slot stays free (`WK_POOL_BG`, once per
  guide per copy of the Worker). Only a guide with no cards today is healed while the visitor waits.
- `serveWeekend`: a data center with no `wk-last` copy of its own takes today's from KV (`wk-last:<day>:<path>`, 6
  hours, written by `buildWeekend` with the edge copy, at most every ten minutes per page per copy of the Worker), so
  only a page built nowhere today makes its visitor wait. The sharedPage KV copy carries `BUILD`, so every deploy
  emptied it; this one does not.

Still open: the first build of a deploy still heals the guide itself (Squarespace about 0.8 to 1.4 s, healing 0.3 to
2 s in Node, more in the Worker), because `healed()` keys its cache by `BUILD`. A last good healed copy that outlives a
deploy would take that away too, but `healed()` is shared with every city page, so it is left for its own change.
Test: `test/wkbuild.test.mjs`. How to measure a build step by step: `docs/memory-profiling.md` and the harness described
in the PR (instrumented copy of `buildWeekend`, mocked caches, KV and D1, real or replayed outside answers).
