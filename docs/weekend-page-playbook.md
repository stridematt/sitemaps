# This-weekend page playbook (NYC built Dec 7 2026; use it for every flagship city)

The NYC "this weekend" page is the reference:
`https://www.rallytakesthetrain.com/new-york-events/new-york-city/best-christmas-activities/this-weekend`

This doc tells an agent how to give another flagship city the same page: new address, 301 from the old one, its own
sections, revenue blocks, sharing, and SEO that doesn't compete with the city guide. Read it all before you start.
Related docs: `docs/today-pages.md` (the old today pages), `docs/city-flagship-playbook.md` (the city guides),
`docs/train-pages.md`.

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
| `WK_MOVED` | The set of old city bases whose weekend page has moved. Adding a city here turns everything on. |
| `wkNewBase(base)` | Old base to new guide path (from `MOVES`, the `pages` table in D1). |
| `rewriteMoves` | Points every link to `/christmas-events/<city>/this-weekend` at the new address, in HTML, JSON-LD, sitemaps and llms.txt. |
| 301 block (search `a moved today-and-this-weekend page`) | Old weekend address answers 301 to the new one. |
| `handle()` (search `the moved today-and-this-weekend pages`) | Serves the new address with `serveWeekend(oldBase, path)`. |
| `WK_CITY[oldBase]` | The city's own settings and copy (section 4). |
| `wkData(base, env, day, ctx)` | Async data for the sections: plan counts, search opens, FareHarbor offers and trains, Christmas Live posts, Christmas trains near the city. Each source capped at 900 ms; a slow source only drops its section. |
| `wkPlus(o)` | Builds the city's own sections and extra quick answers. |
| `mdWeekendPage0` | The page itself: title, description, H1, intro, share rows, summary, lists, schema. Look for `WP` (the wkPlus result). |
| `wkGuideMoved(html)` + `guideSeo` | Makes the city guide target the season once its weekend page has moved. |
| `wkShareHtml`, `WK_SHARE_CSS`, `WK_SHARE_JS` | Share row and share block. |
| `WK_GOLD_CSS`, `WK_AREA_CSS`, `wkAreaCss`, `WK_AREA_JS` | Styles and the area filter, collapse and click tracking. |
| `trWeekendNearHtml` (`worker/src/trains.js`) | "Christmas trains near <city> this weekend", with drive times and the metro trains page. |
| `planCount` (`worker/src/sitesearch.js`) | `/rtt/plan-count`: Create Your Christmas sends one beacon per add (event slug only). |
| Tests | `worker/test/wkmove.test.mjs` (in CI). |

## 3. Before you start a city (checklist)

1. **The city guide has moved** to the per-state collection and the D1 `pages` table maps the old path to the new one
   (`MOVES.to` has it). If not, that's the city flagship job first (`docs/city-flagship-playbook.md`).
2. **The old weekend page exists** (`mdHasWk(oldBase)` is true; the city is in `MD_PAGES` with 4+ events).
3. **FareHarbor offers are loaded** near the city (`offers` and `offer_avail` in rally-offers D1), Christmas ones and
   trains. Without them the booking sections simply don't show.
4. **Christmas Live has a hub** for the city (`/api/live?hub=<hub>` on rally-social returns posts). Find the hub id on
   `/api/globe`.
5. **A trains metro page exists** if you want the "Every Christmas train near <city>" link (`TR_METROS` in trains.js).
6. **Stay22:** Matt adds the Stay22 script per page in Squarespace (footer code injection with a path check). Ask him to
   add the new weekend path to that check, or the hotel links earn nothing.

## 4. Add the city (code)

1. Add the old base to `WK_MOVED`.
2. Add `WK_CITY[oldBase]`, copying NYC. Fields:
   - `short`: the name people search ("NYC", "LA", "Chicago"). Used in titles and answers.
   - `city`, `hub` (Christmas Live hub id), `lat`, `lng`, `r` (offer search radius in degrees, NYC 0.35), `metro` (TR_METROS slug).
   - `areas(postalCode, locality)`: returns the area name for an event. NYC uses boroughs from ZIP prefixes. For other
     cities use neighborhoods or nearby towns, from ZIP or locality. Return a "Beyond <city>" name for the rest.
   - `order`: area order for the filter. `unit`: the area word ("borough", "neighborhood", "area").
   - `hood(zip, area)`: finer neighborhoods for day plans and hotels (NYC splits Manhattan by ZIP). Return `area` if you
     have nothing finer.
   - `stay`: `{ area name: "Booking.com search string" }` for each area that has hotels; `stayCity` for the whole-city button.
   - `intro`: two paragraphs in Matt and Kelsey's voice (section 6). Different from the city guide's intro.
   - `around`: one getting-around note for the city (transit, parking), factual, no visit claims.
3. Add tests in `worker/test/wkmove.test.mjs` for the new city (copy the NYC fixture: a few events with ZIP codes,
   breadcrumb JSON-LD and a canonical on the new path).
4. Run every test: `for t in worker/test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
   (`heal` and `sqsp` fail on main too; anything else failing is yours).

## 5. The page, top to bottom (what each part is for)

1. Breadcrumb from the guide's own trail: hub > state > city > This weekend (page and schema).
2. H1 `Christmas Events in <City> This Weekend and Today`.
3. **Intro** in Matt and Kelsey's voice, with the byline "Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train".
4. **Compact share row**: "Planning with someone? Send them this weekend's list".
5. **Summary**: "The weekend at a glance: ..." (its own sentence, never the guide's agenda line).
6. Search row, weather, Christmas Live banner, nav chips (Book, Watch live, Today, Saturday, Sunday, Open all weekend, Trains, Day plans, Where to stay, Free only).
7. **The best Christmas experiences to book this weekend**: FareHarbor partner photo cards with open days from the
   availability mask, one per seller, photos first, nearest first. Revenue (15%).
8. **Watch Christmas in <City> live**: Christmas Live video cards (same design as the events hub), "This weekend" badge
   on videos of events on the page.
9. **This weekend by <area>**: one real sentence with the split, and buttons that filter every list on the page.
10. Today and the weekend lists, 8 per day with "Show all N" (everything stays in the HTML).
11. **Christmas trains you can book this weekend** (FareHarbor trains), then **Christmas trains near <City> this weekend**
    (every running ride within 100 miles, licensed Polar Express first, drive time each).
12. **Ready-made day plans**: per weekend day, morning, afternoon and evening stops in one neighborhood, from the events'
    own times; "Text this plan", "Email it", "Stay in <area> the night before".
13. **Make it a weekend: where to stay**: area cards, busiest first, Booking.com searches for Saturday night and Fri to
    Sun; the Stay22 script turns them into affiliate links.
14. Last chance this weekend, After dark this weekend, getting-around note (side by side on desktop).
15. **What <City> families are picking**: plan saves (counted double) and search opens in the last 7 days; the searches
    that led there, as chips (plain words, 2+ searches, nothing personal). Hidden until there's enough data.
16. **Going with family or friends?** share block, then quick answers (FAQPage), then the guide link and more links.

## 6. Voice and content rules (Matt's)

- First person from Matt and Kelsey, husband and wife who research Christmas events for their kids, extended family
  outings and date nights. Plain, concrete, warm.
- Never claim a visit ("we went", "we visited"). Never name or age the kids. Opinions are fine ("we'd start here").
- No dashes (en or em), no exclamation marks, no emoji. Never: magical, unforgettable, nestled, boasts, "in the heart of".
- Every fact comes from the event data or a source page. "No price listed" is not "free".
- The weekend intro must read differently from the city guide's intro (the guide: who we are and how we research; the
  weekend page: Thursday-night planning, weather, one part of town, book before Friday).

## 7. SEO rules

- **No cannibalization.** Once a city is in `WK_MOVED`, `guideSeo` gives the guide season wording:
  title `<short> Christmas Events <year>: <n> Things to Do with Kids`, description "All <n> Christmas events in <City>
  for <year>, <f> of them free, researched by Matt and Kelsey: <top picks>. Dates, prices and day plans for the whole
  season.", and the H1 loses "Today and This Weekend". The guide never says today or weekend in title, description or
  H1. The weekend page keeps "This Weekend" in all three.
- Weekend title `<n> Christmas Events in <short> This Weekend (<Mon d> and <d>)`, at most 60 characters; description with
  count, free count and top picks, at most 160.
- **Uniqueness**: the weekend page must not repeat the guide's text. Its rows drop the event descriptions; its summary,
  intro and every section are its own. Check it (section 9). Shared event names, times and prices are expected.
- Schema: CollectionPage, BreadcrumbList, ItemList #today and #weekend with dated Events, FAQPage. Don't remove schema.
- Check Search Console through Supermetrics (`GW`, account `sc-domain:rallytakesthetrain.com`, report `STANDARD`, fields
  `page,query,impressions,clicks,position`, filter on both paths) for queries where both pages show.
- Never request indexing in Search Console; Google finds the page through the 301 and the sitemap.

## 8. Revenue and tracking

- FareHarbor booking links go through `/__rtt/book/<id>` (rel sponsored). Commission note under each block.
- Stay22: Booking.com search links, converted by the Stay22 script on the page. Check it works: inject a Booking.com
  link in the browser console and confirm its href becomes `www.stay22.com/allez/...` within a few seconds.
- GA events: `wk_book` (bookings and trains), `wk_hotel` (by area), `wk_area` (filter), `share` (method),
  `live` CTAs `wk_watch`, `wk_watch_all`. Shared links carry `utm_source=<network>&utm_medium=share&utm_campaign=wk_share`
  (`wk_plan` for day plans).
- D1 table `plan_counts` (rally-offers) must exist: `cd ~/sitemaps && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/search.sql`.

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
5. Phone check at 390 px: cards swipe or stack, buttons are at least 44 px, nothing overflows.
6. Uniqueness: in the browser console, compare 8-word passages of the two pages' main text. The weekend page should
   share well under 30%, mostly event names, times and prices.

## 10. Lessons (things that bit us on NYC)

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

## 11. NYC history (for reference)

PRs: #640 (move, 301, borough sections), #643 (families' picks, offers, videos, day plans, plan counter), #645 (filter
fix), #646 (booking cards, video cards, trains, day plans redesign, collapse), #650 (image sizes), #651 (Matt and
Kelsey's voice), #654 (Runs today), #656 (where to stay, Stay22), #659 (hotel card redesign, sharing), #661 (guide vs
weekend SEO, uniqueness).
