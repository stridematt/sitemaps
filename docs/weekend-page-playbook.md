# This-weekend page playbook (NYC built Dec 7 2026; use it for every flagship city)

The NYC "this weekend" page is the reference:
`https://www.rallytakesthetrain.com/new-york-events/new-york-city/best-christmas-activities/this-weekend`

This doc tells an agent how to give another flagship city the same page: new address, 301 from the old one, its own
sections, revenue blocks (FareHarbor booked on the page, family hotel searches), sharing, AI search answers, a light
page (under 500 KB of HTML), and SEO that doesn't compete with the city guide. Read it all before you start.
FareHarbor and hotels are the money makers: every change should make booking easier, never harder.
Related docs: `docs/today-pages.md` (the old today pages), `docs/city-flagship-playbook.md` (the city guides),
`docs/train-pages.md`.

## 0. Replicate it for the next city (the exact order)

Everything on the NYC page is driven by two settings: the old city base in `WK_MOVED` and its `WK_CITY` entry. The
code reads only those for city-specific things (names, areas, hotels, intro, landmark question, inbound links, the guide's
season SEO, the 301, the sitemap entry, the page weight work, booking on the page). So a new city is a settings change,
two tests and a live check. Do it in this order, one city per PR:

1. **Prerequisites** (section 3), all checked from Chrome on the live site (the shell can't fetch it), as for Chicago in
   section 12: the old city address redirects to the moved guide, the old weekend page answers 200, the state guide's
   path, the Christmas Live hub id (`/api/globe` on rally-social, then `/api/live?hub=<id>` has posts), the trains metro
   slug in `TR_METROS`, and the old weekend path in `tools/sitemap/fix.json` (it is for every city with a today page;
   `rewriteMoves` then lists the new address in `/sitemap-new-pages.xml`).
2. **FareHarbor inventory before code** (the money maker). Check what the booking cards will show:
   `/__rtt/offers?lat=<lat>&lng=<lng>&r=60&from=<Sat>&to=<Sun>` in the console. Under 4 partners with weekend dates is
   thin (NYC shows 6). Then scan the Marketplace for more (section 12, step 8): `tools/offers/scan_city.js` in a
   partner.fareharbor.com tab signed in as hello@, then dates and prices from a fareharbor.com tab, then
   `tools/offers/cities/<city>.json` and `node tools/offers/build_city.mjs <city>`; Matt runs the SQL. Chicago went
   from 2 partners on the page to 4 more found (river sleigh rides with Santa, drive-through lights, fireworks cruise,
   yule log class).
3. **Ask Matt** for two things: approval of the two intro paragraphs (draft them in his voice, section 6; he can also
   approve them in the PR) and the landmark parents ask about (NYC: Rockefeller Center; Chicago: the Christkindlmarket;
   skip it if the city has none). Stay22 (section 3, item 6) can be done by you in his Squarespace admin tab once he asks.
4. **Settings** (section 4): add the old base to `WK_MOVED`; copy NYC's `WK_CITY` entry and change every field. Areas and
   hoods come from ZIP prefixes or localities; check them against the city guide's events (every event should land in a
   named area, few in the fallback).
5. **Tests**:
   - `node worker/test/wkcity.test.mjs` checks every `WK_CITY` entry: required fields and types, `areas()` always returns
     a name from `order`, `hood()` returns a name, hotel search strings, two intro paragraphs of 200 to 700 characters
     opening with Matt and Kelsey, and the voice rules (no dashes, exclamation marks, emoji, banned words, visit claims
     or kids' ages). It names the field that's wrong.
   - Add the city to `worker/test/wkmove.test.mjs` (copy the NYC fixture: a few events with ZIP codes, breadcrumb
     JSON-LD and a canonical on the new path) and run it.
   - Then every test: `cd ~/sitemaps/worker && for t in test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
     (`heal` and `sqsp` fail on main too).
6. **PR**: confirm it merges cleanly (`git fetch origin main && git merge-tree --write-tree origin/main HEAD`, then the
   PR's `mergeable_state` is `clean`; rerun the "served city page matches runHealer" flake if it fails). Matt merges.
7. **Live check** after the deploy (a few minutes): open any rallytakesthetrain.com page in Chrome, paste
   `tools/wk-live-check.js` into the console (or fetch it from raw.githubusercontent.com and `eval` it), then run
   `await wkCheck("<old base>", "<guide's new path>")`. It checks 34 things: the 301, canonical, indexable, title and
   description lengths, HTML under 1.5 MB, facts first, the intro's voice, the four schema types, slim list Events, the
   AI answers (kids, free for kids, rain, date night) with facts in brackets, every section, booking links tagged by
   placement, the booking sheet, time buttons, family hotel searches, a small WebP thumbnail, WebP booking photos, and
   the guide's season title and link. PASS everything; a WARN only means a section has no data right now. NYC passed
   34 of 34 on Dec 7.
8. **Phone test** (Matt or you): tap a time on a booking card and a partner result in search, go as far as payment.
9. **Search Console** a week later through Supermetrics: the guide and the weekend page should not share queries
   (section 7). Never request indexing. Right after launch, check the old addresses too (section 12 shows how).
10. **Stay22**: add the city to the `CITY` table in Squarespace's HEADER code injection (section 3, item 6) and check
   the hotel links turn into stay22.com links and the map shows.
11. **Write it down**: add the city, its settings and its PRs to section 12.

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
6. **Stay22:** the script lives in Squarespace, Website > Pages > Website Tools > Code Injection, **HEADER** box, in the
   block that starts `<!-- Stay22: loads only on the moved this-weekend pages listed in CITY below`. Add the city to its
   `CITY` table: the new weekend path, the map center (`lat`, `lng` of the busiest area), the area name for the map title
   (`v`) and a map campaign (`c`, for example `chicago-this-weekend-map`). Without it the hotel links earn nothing.
   The editor is CodeMirror: in the admin tab, `document.querySelectorAll('.CodeMirror')[0].CodeMirror` holds the HEADER
   (about 320 KB); replace only that block's text (`replaceRange`), check the script parses (`new Function(js)`), then
   Save. The pages pick it up within about 10 minutes (the Worker's page cache). Check: the "Where to stay" links turn
   into `www.stay22.com` links and the Stay22 map shows under the hotel cards. Chicago added Dec 7.
7. **Event pages and the state guide** link to the guide in a way `wkInbound` can find (the event page's `p.rvx-micro`
   line and its "more" list; the state guide's `div.blog-item-title`). Check one of each before relying on it.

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
   - `landmark` (optional): `{ name: "Rockefeller Center", re: /rockefeller/i, main: /tree/i, tip: "..." }` (`tip`
     optional: the crowd advice sentence, default "Weekend evenings are the busiest time there, so with kids we would go
     in the morning"). Turns on "Is it worth
     going to <name> with kids this weekend?" when one of its events is on the weekend list; `main` picks the event to
     lead with. Leave it out if the city has no single landmark parents ask about.
3. Inbound links need nothing extra: `wkInbound` loops over `WK_MOVED`, so every event page that links to the city's guide
   gets "More on this weekend in <short>", the guide at `WK_CITY[...].state` gets the same callout, and `wkHubLinks`
   adds the city to the hub's "City by city" line.
4. Add tests in `worker/test/wkmove.test.mjs` for the new city (copy the NYC fixture: a few events with ZIP codes,
   breadcrumb JSON-LD and a canonical on the new path).
5. Run every test: `for t in worker/test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
   (`heal` and `sqsp` fail on main too; anything else failing is yours).

## 5. The page, top to bottom (what each part is for)

1. Breadcrumb from the guide's own trail: hub > state > city > This weekend (page and schema).
2. H1 `Christmas Events in <City> This Weekend and Today`.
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
- **Schema** stays complete for AI and Google: every list Event keeps name, alternateName, dates, place, offers,
  organizer, performer, status, every image, audience, typicalAgeRange and sameAs. `wkSlim` removes only the repeated
  BlogPosting copy on each item and cuts descriptions to about 300 characters (the full text lives on the guide and the
  event page). JSON-LD always stays inline in the HTML; only scripts and styles move to files.
- Still to do (Matt agreed in principle): a plain-text copy at `<weekend path>.md` (the page's `rel=alternate` markdown
  link still points at the old `/christmas-events/new-york-ny.md`), and a short llms.txt (it is 3.5 MB today) with the
  full list in llms-full.txt.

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
   share well under 30%, mostly event names, times and prices.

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

## 12. Chicago, the second city: how it was built (Dec 7 2026)

Built from section 0 in one afternoon, after the code was made city-neutral (#686). Use it as the worked example.

**1. Prerequisites, checked live from Chrome** (`fetch()` in the console on rallytakesthetrain.com):
- `/christmas-events/chicago-il` redirects to `/illinois-events/chicago/best-christmas-activities` (guide moved, D1 `pages`).
- `/christmas-events/chicago-il/this-weekend` answered 200 (the old weekend page existed).
- State guide `/christmas-events/illinois` answered 200.
- Christmas Live hub: `chicago-il` from `https://rally-social.billowing-wave-c5de.workers.dev/api/globe`; `/api/live?hub=chicago-il` had 25 posts.
- Trains metro: `{ slug: "chicago", ... }` in `TR_METROS` (worker/src/trains.js).

**2. Areas from the guide's own data.** The guide's JSON-LD Events were read in the console and counted by postal code:
83 entries with a Chicago ZIP (606xx), 8 suburban (Glencoe, Glenview, St. Charles, Wheaton, Lisle), 23 without a ZIP.
From that:
- `areas()`: Downtown (60601 to 60607, 60610, 60611, 60654, 60661), North Side, West Side, South Side by ZIP, anything
  outside 606xx is Suburbs, and no ZIP with locality "Chicago" counts as Downtown.
- Area names have no article ("North Side", not "The North Side") because they're used in sentences ("are in North
  Side" reads better than "are in The North Side") and on buttons.
- `hood()`: Downtown splits into "the Loop" and "River North and the Magnificent Mile" for day plans and hotels.
- First live split (Dec 12 and 13): Downtown 26, North Side 12, Suburbs 6, West Side 5, South Side 2.

**3. The rest of `WK_CITY`:**
- `short` and `city` "Chicago", `unit` "area", `lat`/`lng` 41.8781, -87.6298, `r` 0.35, `state` "/christmas-events/illinois".
- Intro: two paragraphs in Matt and Kelsey's voice about Chicago's cold, outdoor season and spread from downtown to the
  suburbs; one outdoor stop and one warm one; family days with grandparents; date night with a sitter.
- `stay`: the Loop, Magnificent Mile, Downtown, Lincoln Park (North Side), West Loop, Hyde Park (South Side), Schaumburg (Suburbs).
- `landmark`: `{ name: "the Christkindlmarket", re: /christkindl/i, main: /christkindlmarket chicago|daley/i, tip: "...go
  when it opens and leave before dark" }`. `landmark.tip` was added for this (the default "go in the morning" doesn't fit
  a market that opens at 11).
- `around`: the L and Metra, downtown garages near the Christkindlmarket and the Magnificent Mile, the CTA's service
  alerts page (https://www.transitchicago.com/alerts/, checked), dressing for the wind off the lake.

**4. Tests:**
- `wkcity.test.mjs` passed for both cities.
- `wkmove.test.mjs` got a Chicago test: its own fixture (six events across Downtown, North Side, West Side and the
  suburbs), and it checks the address, the title, "By area" in the description, Chicago's own intro, the area buttons,
  the Christkindlmarket question, and that nothing from New York appears (no Rockefeller, borough, NYC or Manhattan).
- Two NYC tests used Chicago as the example of a city that hadn't moved; they now use Boston. Do the same when the next
  city is one of those examples.
- Test mocks: the D1 mock in `wkmove.test.mjs` returns the Chicago move too.

**5. Merge and live check:**
- PR #688; Matt merged; `await wkCheck("/christmas-events/chicago-il", "/illinois-events/chicago/best-christmas-activities")`
  passed 34 of 34.
- Live page: title "51 Christmas Events in Chicago This Weekend (Dec 12 and 13)", 12 quick answers including the
  Christkindlmarket one, 7 Christmas Live videos, day plans, hotels, 555 KB of HTML.

**6. Stay22** (Matt asked; done in his admin tab):
- The Stay22 block in Squarespace's HEADER code injection was NYC-only. It became a `CITY` table keyed by path; Chicago's
  entry: lat 41.8827, lng -87.6233, `v` "the Loop, Chicago", `c` "chicago-this-weekend-map".
- Edited with the CodeMirror API (replace only that block, parse-check, Save). About 5 minutes later (Worker page cache)
  the Chicago hotel links were stay22.com links and the map showed; NYC was unchanged. Docs: #692.

**7. Search Console check** (Supermetrics, Dec 7, last 28 days):
- Pages checked: both guide addresses, both weekend addresses, the Illinois guide and `/christmas-train-rides/near/chicago`.
- Query: `ds GW`, account `sc-domain:rallytakesthetrain.com`, report `STANDARD`, fields `page,query,impressions,clicks,position`,
  filter `page =@ chicago/best-christmas-activities OR page =@ christmas-events/chicago-il OR page =@ christmas-train-rides/near/chicago OR page =@ christmas-events/illinois`.
  A plain `page =@ chicago` filter returns over 1,000 event-page rows; filter to these pages.
- Result: no cannibalization. The old weekend address only had "christmas events today" (position 1.5); the guide had
  the season queries; the only shared queries were two venue names (7 impressions).
- The new weekend address had no data yet on launch day. The guide ranked weakly for head terms (about 64 for "christmas
  events in chicago") after its own move: that's the bigger opportunity. Recheck in two weeks.

**8. FareHarbor inventory** (Matt: "there has to be more FareHarbor opportunities in Chicago"):
- The weekend page showed only 2 partners. `/__rtt/offers?lat=41.8781&lng=-87.6298&r=60` returned 9 offers in all.
- Marketplace scan (partner.fareharbor.com, hello@), box ne 42.20,-87.50 to sw 41.60,-88.10, words christmas, xmas,
  santa, festive, holiday, winter, lights, cocoa, sleigh, nutcracker, gingerbread, elf, grinch, ornament, wreath, carol,
  ugly sweater, north pole, snow: 601 listings, 39 hits.
- Most hits were already live or not Christmas outings (architecture, river, kayak, charter, pizza tours matching
  "winter" or "lights").
- Four were missing and added: Chicago River Sleigh Rides ($29.19 a person; Dec 12 to 20), Drive-Through Holiday Lights at
  Willow Hills, Northbrook ($40 a car; 28 nights to Jan 3), Winter Fireworks Cruise ($46.70 adults, $29.19 kids; Dec 19),
  Yule Log Cake Class at Bettie's ($165; adults). Dates and prices came from the fareharbor.com bookability and
  price-preview calls.
- The sleigh rides had come in with the Dec 6 worldwide sweep as an automatic row but never showed near Chicago;
  `build_city.mjs` makes them reviewed.
- `tools/offers/cities/chicago.json` records the scan, what was left out and why. SQL `tools/offers/chicago-2026-12-07.sql`
  (PR #695); Matt runs it on D1, and the availability job fills the open dates within about 30 minutes.
- The copy check in `build_city.mjs` rejects "magi" anywhere, so "Willow Hills Winter Magic" is listed as "Drive-Through
  Holiday Lights at Willow Hills".

**9. Still open for Chicago:** Matt's approval of the intro wording (he merged it), a phone booking test (same code as
NYC), and the two-week Search Console recheck.

PRs: #686 (city-neutral code, settings test, live check), #688 (Chicago), #690 (search as a GA key event), #692 (Stay22
docs), #695 (Chicago FareHarbor offers), and this record.
