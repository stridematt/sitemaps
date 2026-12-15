# Gift search on the Christmas gift guide (Dec 4 2026)

A search box on https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids that turns the gift guide into a
gift finder: type who you are shopping for ("7 year old who loves dinosaurs") or pick an age, a budget and an
interest, and get gift ideas that link to Amazon with the Associates tag `rallytakesthe-20`.

Kelsey's hand-picked gifts always come first. Everything else is labelled "More ideas".

New to this? Start with the handoff: [docs/agents/gifts-handoff.md](agents/gifts-handoff.md) (what ships how, the file
map, recipes, tests and open work).

## What visitors see

- **Shipping strip** (hub and age guide pages, shown from 45 days out until Christmas): a live "N days until
  Christmas" line, a reminder that Amazon shows an "Arrives before Christmas" date on every product, and a
  "Need it fast?" button. It opens ideas that do not wait for a truck: Amazon eGift Card, kids Kindle books, the
  Rally Takes the Train Kindle edition, Christmas train rides, Christmas events, and a local-pickup tip. The strip
  deliberately does not state Amazon cutoff dates, because Amazon does not publish fixed ones; it points to the
  date Amazon shows on each product.
- **Three-tap gift finder** on the hub: age (1 to 10+), budget (under $15, $30, $50, $100, any), then "what are
  they into", with tiles that change with the age. It ends in "Our top picks": three cards, Kelsey's picks first,
  and a "Show N more ideas" button for the rest. "Change answers" and "Start over" reset it.
- **One finder, two exits** (Dec 4 2026). The old "Find the perfect gift in 10 seconds" age and category form
  (`section#finder` / `#rgh-finder`) is gone: the widget hides it at once and removes it when the page is ready.
  This tool does both jobs. Results are buyable (Check price on Amazon). Once an age is chosen, a "Or read the full
  guide for N year olds" row links to the matching guide pages (all gifts, stocking stuffers, games, books, STEM,
  art, outdoor, train gifts: 8 kinds x ages 1 to 10, all of which exist), and the kind that matches what they typed
  floats to the front. The old `?age=5&cat=books` links still work (they run a search for that kind). `#finder` still
  scrolls to the tool. GA4: `gift_guide_click` (`kind`, `age`).
- **How it works** (Dec 4 2026, hub only). Under the heading: three numbered steps (tell us who it is for, get Kelsey's
  picks first, save/share/buy) and a "Good to know" drawer covering prices (live on Amazon), what the Kelsey's pick
  badge means (all 108 curated rows have her written note), what "More ideas" are, the full guide links, the saved
  list, and the Associate disclosure. GA4: `gift_howto_open`.
- **My gift list as a cart** (Dec 4 2026). Saving a gift (heart) shows a "Saved · N on your list" toast and bumps the
  list bar. On phones the bar is full width at the bottom (safe-area aware, lifts above the Christmas plan bar). The
  drawer has a grab handle (swipe down to close), a count, and a primary **Add all N gifts to my Amazon cart** button
  that opens `amazon.com/gp/aws/cart/add.html?AssociateTag=rallytakesthe-20&ASIN.n=...` with every item that has an
  ASIN (name-based picks have no ASIN and keep the Check price link). A Prime free trial nudge shows in the last
  30 days. Shared lists get the same cart button. GA4: `gift_cart_click` (`count`, `asins`, `surface`); the Prime
  nudge reuses `gift_fast_click` with `item: prime`, `surface: list`. Cart adds skip `/go/`, so they are not in
  `gift_clicks`; use GA and Associates reports.
- **Typed search** stays under the finder ("Or just type it"), with age-tailored prompts. `?q=` and `&age=` in the
  URL pre-fill it.
- **Age and category guide pages** (`/gift-guides/best-christmas-<kind>-for-<N>-year-olds`): a compact search under
  the list with budget pills and prompts that match the guide. Gifts already on that page are left out.
- **Cards** (photos and live prices: see "Creators API" below): a coloured accent bar and an emoji tile by kind of gift,
  category, a "Kelsey's pick" or "Good fit" badge, price, ages and brand chips, "Best for", Kelsey's note with her
  initial, "Worth knowing", and a "Check price on Amazon" button. Lower-ranked ideas are compact rows with a
  "Check price" button. When `image` is present in the API result it is shown in place of the emoji.
- **Saved list**: a heart on every gift, a floating "My list" button (it moves up if the site's "My Christmas
  plan" bar is showing), and a bottom sheet with "Text this list", "Share" and "Copy link". The list is stored in
  the visitor's browser (`localStorage` key `rgs_list_v1`). The share link is
  `/best-christmas-gifts-for-kids?list=<encoded>`; opening it shows "A gift list for you" with Check price links and
  "Add all to my list". Shared lists are validated: only `/go/<ASIN>` and `/go/pick/<id>` paths are accepted and
  titles are escaped.
- **Need it fast?** panel: Prime free trial (bounty), Audible free trial (bounty), kids Kindle books, Kelsey's own
  Kindle edition, Christmas train rides, Christmas events. The eGift card tile was removed because Amazon Gift Cards
  pay no commission.
- **More ways to give** (hidden until picks are live): "Build a Christmas Eve box" and "Christmas books". The widget
  calls `GET /api/gifts/box?age=N`; if it returns no picks, nothing shows. The box has seven slots (pajamas, a
  Christmas story, cocoa and treats, a quiet activity, movie night, keepsake and magic, one small gift) with up to
  four picks each, and "Add a starter box to my list" saves the first pick of each slot.
- The Black Friday and Cyber Monday banner is removed at runtime from Christmas guide pages.
- Accessibility: labelled search, `aria-pressed` toggles, live result summary, 44px tap targets, sheet closes with
  Escape, reduced motion respected. On phones the pills and prompts scroll sideways.

GA4 events: `gift_search` (`via` is `wizard` or `typed`), `gift_wizard_step`, `gift_wizard_done`, `gift_chip`,
`gift_click`, `gift_show_more`, `gift_fast_open`, `gift_fast_click`, `gift_list_add`, `gift_list_remove`,
`gift_list_share` (`method`), `gift_list_open_shared`, `gift_list_add_shared`. `surface` is `hub`, `age_guide`,
`my_list` or `shared_list`.

## How it fits together

| Piece | Where it lives | What it does |
| --- | --- | --- |
| Search box | `gifts/public/inject.js`, pasted into Squarespace Settings, Code Injection, Footer, as `<script id="rtt-gift-search">` (the block starts with an HTML comment saying how to delete it) | Builds the box, calls the API, draws the cards, sends the GA4 events (`gift_search`, `gift_chip`, `gift_click`, each with a `surface` of `hub` or `age_guide`). Runs on `/best-christmas-gifts-for-kids` and the `/gift-guides/best-christmas-*-for-N-year-olds` pages, never inside an iframe. |
| API and redirect | Worker `rally-gift-hub` (`gifts/worker/src/index.js`) on `www.rallytakesthetrain.com/api/gifts/*` and `/go/*` | `GET /api/gifts/search?q=&age=` returns ranked results. `/go/<asin>` and `/go/pick/<id>` log the click and 302 to Amazon. |
| Data | D1 database `rally-events`, tables prefixed `gift_` (`gifts/schema.sql`) | See "Tables". No existing table is touched. |
| Guide page | Squarespace page "Christmas Gift Guides" (slug `/best-christmas-gifts-for-kids`), one HTML code block | The guide itself. Edited in the page editor. |

The Worker is deployed with Wrangler from the owner's machine (`npx wrangler deploy` in the `rally-gift-hub` folder).
It is a separate Worker from `rtt-hreflang` and is not built by Workers Builds. `gifts/worker/wrangler.toml` has the
database id replaced by a placeholder.

## How a search is answered

`handleSearch` in `gifts/worker/src/index.js`:

1. `parseQuery` pulls out an age ("7 year old", "age 7", "seven year old", toddler, baby), a budget ("under $30",
   "stocking stuffer" means under $25) and interests. Interests come from `vocab.json` (tag to words, matched on
   word boundaries), and any other words are kept as free-text terms.
2. The product table (`gift_items`: 108 curated rows plus 594 imported from our own gift pages, see below): scored by interest tags, full-text match on the words we wrote
   (`gift_fts`), age fit and budget fit. Curated rows that match an interest are ranked ahead of every imported row, and they are the only rows that carry the "Kelsey's pick" badge. A result must match an interest or a word. Age alone never qualifies,
   except when the shopper gave only an age, which browses by age.
3. If fewer than 6 curated results and the Creators API credentials exist, Amazon search results fill in
   (`discover`). **Off until credentials exist.**
4. Approved picks (`gift_picks`, 195 rows) fill the rest, up to 12 results in total. A pick needs an interest or a
   word in its name to match, and its age range must contain the searched age (plus or minus 1). Picks without an
   age range match any age.
5. The search is logged in `gift_searches`, including zero-result searches. `gift_curation_queue` (a view) lists the
   searches nobody could answer well, which is Kelsey's to-do list.

## Approved picks (`gift_picks`)

These are products from editorial toy lists (Good Housekeeping and Days With Grey: age pages, STEM and stocking
stuffers) that Kelsey's review sheet marked Yes. They have no ASIN yet, so they are stored as a name, category,
age range and tags (`gifts/demand/build_picks.py` builds `gifts/demand/picks.sql`).

- The card links to `/go/pick/<id>`, which redirects to
  `https://www.amazon.com/s?k=<name>&tag=rallytakesthe-20`: an Amazon search for the product, not its own page.
- Clicks are logged in `gift_clicks` as `PICK<id>`.
- Once the Creators API works, each pick should be resolved to an ASIN, then promoted into `gift_items` with
  `curated = 0` and shown with a photo and live price.

### Christmas books and Christmas Eve box picks

`gifts/demand/extras.py` holds the candidates (23 books, 31 box items). They are inserted with `active = 0` and
`source = 'candidate'`, so nothing shows until Kelsey approves.

1. `wrangler d1 execute rally-events --remote --file=gifts/demand/extras_candidates.sql`
2. Kelsey marks each row Yes, No or Maybe in her review sheet.
3. Put the names marked Yes in a text file, one per line (the Pick column must match exactly), then run
   `python3 gifts/demand/extras.py approve --file approved.txt > approve.sql` and
   `wrangler d1 execute rally-events --remote --file=approve.sql`.
4. Deploy the Worker (`/api/gifts/box` and the `christmasbooks` / `christmaseve` vocab tags are new).

Categories: `christmas-books` for books, `box-pajamas`, `box-treats`, `box-activity`, `box-movie`, `box-magic`,
`box-gift` for the box. Books also fill the box's story slot.

## Tables (all prefixed `gift_`)

- `gift_items`, `gift_tags`, `gift_fts`: the curated catalog (ASIN, Kelsey's words, ages, tags).
- `gift_picks`: approved products without ASINs (above).
- `gift_searches`, `gift_clicks`, `gift_curation_queue`: demand and click signals.
- `gift_api_cache`: short-lived Creators API cache (60 minutes, `API_CACHE_MINUTES`). Rows are never served past
  their expiry.
- `gift_demand` (272 products from the toy lists) and `gift_keyword_grid` (about 1,000 queries: product names plus
  interest and age combinations). The grid is the queue for the bulk catalog job below. These were loaded from
  generated SQL and are not in this repo.

## Buttons: "Get it before Christmas" and "Add to list" (Dec 14 2026)

With live prices on the cards, "Check price" no longer fit. The buy button now reads **Get it before Christmas** (result
cards, Kelsey's #1 row, and the age guides' own "See it on Amazon" buttons, relabelled by the widget) until Dec 21,
then **Get it on Amazon** (`GETIT` in `inject.js`), so the site never promises a delivery Amazon can't make. Compact
rows and the gift list use a short **Get it**. The heart save button is now **+ Add to list** (a check and **Added**
once saved); the heart stays only on the My gift list button. On phones the two buttons on cards and #1 tiles stack
full width. GA events are unchanged.

## Guides on phones and speed (Dec 14 2026)

PageSpeed mobile (6 year old guide, Dec 14 3:33 PM): lab 88 (FCP 0.8 s, LCP 1.2 s, TBT 190 ms, CLS 0.039); real users
over 28 days (origin): LCP 2.5 s, INP 284 ms, CLS 0.17. Style and layout took 1.8 s of the main thread (2,500 elements);
the largest layout shift was the Gift Matcher (real fonts made it 785px desktop and 750px phone against 480 and 700
reserved, and the guide's own `.gg2 h2` rule gave its heading a 56px top margin and 42px type).
- The Matcher keeps its own heading, button and field sizes (`!important` against the guide's rules); "More ways to
  give" waits for results; on computers the taps column no longer stretches the left column. Reserved 520px / 750px,
  measured with the real fonts (523 / 749).
- Phones: the "Find gifts" button stopped taking the whole row (the field was 40px wide).
- Gift cards: the plain description now comes after the name and today's price (it sat between the photo and the name),
  4 lines on phones until "Read more". Cards went from 915 to 1003px to 728 to 887px tall.
- Speed: gift cards from the third on, the "look inside" band, the FAQ, the live promo, the shop row, the price table
  and the site footer skip layout until they come near the screen (`content-visibility:auto` with measured sizes).

## Rally's Gift Matcher and its sticky bar on the guides (Dec 14 2026)

The finder under the hero is now called **Rally's Gift Matcher** (widget eyebrow and the edge's no-script form).
Once it scrolls off screen, a two-sided bar slides in under the site header (`#rgs-stk`, built by `stickyMatcher` in
`inject.js`): left, Rally's Gift Matcher ("The perfect gift for a 6 year old in 3 taps", or "Back to your matches"
after a search), which scrolls back up to it; right, the gift list ("Start a gift list", then "My gift list" with the
count), which opens the list. It hides again when the Matcher is in view or the gifts are behind you, and while it
shows the corner list button steps aside. Computers: over the main column, clear of the "On this page" sidebar. Phones:
full width with 8px sides, titles only. GA: `gift_sticky_view` (first time it shows), `gift_sticky_click`
(`side`: matcher or list, `list_count`). Checked in `gifts/test/visual/guide_top.py`.

## Search titles and descriptions of the 80 guides (Dec 14 2026)

Matt: urgency of getting it before Christmas, tied to the age and the kind of gift. The Worker sets them as it serves
each guide (`worker/src/giftperf.js` `guideSeo`, test `worker/test/giftperf.test.mjs`), in the title, og/twitter
title and description, and the head itemprops. Built from the page itself: the number of picks (our book counted, as
the page counts it), the price range on the cards (or "all under $25"), and the first quick pick that is not our book.

| Dates (Pacific) | Title | Description starts |
|---|---|---|
| Nov 1 to Dec 21 | `Train Gifts for 5 Year Olds: 11 Picks to Get Before Christmas` (64 characters at most; falls back to `... 2026: Get Them Before Christmas`) | `Get it before Christmas: 11 train gifts for 5 year olds, $15 to $140, picked by a mom and children's author. Top pick: ...` |
| Dec 22 to 24 | `Last-Minute Train Gifts for 5 Year Olds: 11 Picks (2026)` | `Last-minute train gifts for 5 year olds: ... Order today and check the arrive-by date on Amazon.` |
| Dec 25 to Oct 31 | the page's own (hand-written in Squarespace) | the page's own |

Checked against all 80 live pages on Dec 14: every page has a top pick and a price range.

## Google Analytics on the hub and all 80 guides (Dec 14 2026)

**Amazon clicks: one event, `affiliate_click`.** The site's page code sends it for every link straight to amazon.com
(guide cards, cart buttons, book links). The widget's links go through `/go/` (our redirect), which that code counted
as a page link (`guide_nav_click`), so finder results, Kelsey's #1 row and the gift list sent no `affiliate_click`.
The widget now sends it for every `/go/` click, with the page code's parameters (`asin`, `item_name`, `section`,
`link_text`, `page_age`, `guide_type`) plus `link_kind` (product, pick, search), and today's Amazon price as `price`,
`value` and `currency` (USD) when known. Guide cards get today's price too: the widget writes it to the card's
`data-price`, which the page code reads. One Amazon trip, one `affiliate_click`.
Sections: `finder_results`, `finder_beyond`, `finder`, `hub_starter`, `my_list`, `shared_list` (widget), and the page
code's own (`top_picks` and others) for guide cards.

**Every gift event** now carries `page_type` (hub, age_guide), `guide_type`, and on guides `page_age` and
`guide_category`. Events fired before gtag loads wait in `dataLayer` instead of being dropped.

**Wizard funnel:** `gift_finder_view` (half the finder on screen, once) > `gift_wizard_start` (first tap) >
`gift_wizard_step` > `gift_wizard_done` (`age`, `budget`, `interest`, `surface`) > `gift_search` (`via: wizard`,
`results`) > `affiliate_click`. Photo clicks on result cards now count (`gift_click` `link: photo`); before, only
the two buttons did.

**Key events to mark in GA4** (Admin > Events): `affiliate_click` (every trip to Amazon), `gift_cart_click` (the whole
list to the Amazon cart), `gift_wizard_done`, `gift_list_add`. Custom dimensions (event scope) so reports can split by
them: `section`, `page_type`, `page_age`, `guide_category`, `asin`, `item_name`, `link_kind`, `surface`.

Check: `python3 -I gifts/test/visual/guide_top.py` runs a whole visit and asserts the events and the
`affiliate_click` parameters.

## Guides: centered on the hero, gift finder on top, phones (Dec 14 2026)

Matt: center the guides on the header, optimize them for phones so they convert, and put the main gift shopping tool
at the top of every guide under the header. All 80 `/gift-guides/best-christmas-{category}-for-{N}-year-olds` pages.

- **Edge** (`worker/src/giftperf.js` `guideLayout`, test `worker/test/giftperf.test.mjs`): the guide body, its
  sidebar grid and the "look inside" book band now line up with the hero card (1080px, 24px sides on phones; they were
  1140px, 18px, and the band sat at the left). A slot right under the hero (`#rgs-top`) holds a plain search form that
  works with no script (to the hub with the age set) and reserves the finder's height (480px computers, 700px phones),
  so nothing jumps when it builds. Phones fold the intro after a few lines behind "Read more" (checkbox and label, no
  script, every word stays in the HTML).
- **Widget** (`inject.js`): on guides the finder is built in that slot, in a `top` mode: the hub's 3-tap wizard with
  the page's age already set, so it opens on the budget, then what they're into (the category's own ideas on category
  guides), plus "Or just type it" and the shipping note. Computers: heading, search and shipping on the left, the taps
  on the right. Phones: budgets two to a row, search and button on one line, the shipping note cut to its first line.
  Where the finder used to sit, under the gifts, a button jumps back up to it (GA `gift_finder_jump`).
- Check: `python3 -I gifts/test/visual/guide_top.py` (slot height before and after, alignment, sideways scroll).

## All 80 age and category guides (Dec 14 2026 audit)

The widget does the same on every `/gift-guides/best-christmas-{category}-for-{age}-year-olds` page (gifts,
train-gifts, books, stem-toys, art-gifts, outdoor-toys, games, stocking-stuffers; ages 1 to 10): photo and live price on
each card, "Get it before Christmas", "+ Add to list", "Add all N picks", the gift list button and drawer. The Dec 14
audit read all 80 pages: 746 gift cards, 232 products, every card enhanced.

- **Quick picks box** (`.gg2-quick`): each pick that jumps to a gift card gets that card's photo and today's price in
  place of Kelsey's "About $X" (kept when Amazon has no price).
- **Cards that link to an Amazon search** (no single listing; 3 on Dec 14) get "+ Add to list" too. The list stores
  them as `/go/find/<words-with-dashes>`, which the Worker sends to that Amazon search with the tag (logged in
  `gift_clicks` as `FIND`). No photo or price, since there is no single product.
- Fixed: two parts of a page asking for the same products at once (age cards and Quick picks; the hub's #1 row and the
  list) made the second give up before Amazon answered. `liveGet` now waits for answers already on the way.
- Gifts Amazon shows no price for are listed for Kelsey to swap in the Sheet "Gift guide swaps: no Amazon price (Dec 14)".

## Creators API: photos, live prices and stars (Dec 14 2026)

Amazon retired the Product Advertising API on May 15 2026. Its replacement, the Creators API, is wired in
(`gifts/worker/src/creators.js`). Request and response shapes were checked against Amazon's docs on Dec 14 2026 and are
covered by `gifts/test/creators.test.mjs` (no network). Matt has the credential (NA, version 3.x).

What visitors see once the credential is in:

- **Hub search results:** a product photo on every card (tapping it goes to Amazon through `/go/`), today's Amazon
  price, the list price struck through with "Save N%" when Amazon reports 5% or more off, star rating and count when
  Amazon returns them, and "Amazon price as of 9:07 AM". Kelsey's "About $X" text shows only when there is no live
  price. Out of stock reads "Check availability on Amazon". Compact rows get a thumbnail and the live price.
- **Kelsey's #1 pick for every age** (hub): photo, price and stars on each tile.
- **80 age guides:** a photo at the top of each `.gg2-item` card and the live price line under "Best for". When a live
  price loads, Kelsey's "About $90" tier is removed from that card so it never shows two prices. The page's own
  HTML and schema are untouched (live prices are never put in JSON-LD).
- **My gift list:** a thumbnail and today's price per gift, and "About $N on Amazon today for these N gifts, before tax
  and shipping" under the cart button (gifts ticked as bought are left out).
- If Amazon is slow or down, every surface looks exactly as it did before: nothing renders until data arrives.

Not available from Amazon, so not shown: **Prime eligibility** (dropped from OffersV2). Stars depend on the account:
Amazon returns `customerReviews` only to some Associates, and the widget hides stars when they are missing.

How it works:

| Piece | What it does |
|---|---|
| `getItems` (`creators.js`) | 10 ASINs a call, calls spaced 1.1 s apart (Amazon allows 1 a second to start). Token cached until 2 minutes before its hour is up. Resources: `images.primary.large/medium`, `itemInfo.title`, `itemInfo.byLineInfo`, `offersV2.listings.price`, `offersV2.listings.availability`, `customerReviews.count`, `customerReviews.starRating` |
| Per-gift cache | `gift_api_cache`, key `a:<ASIN>`, 75 minutes (`API_CACHE_MINUTES`). Only the fields shown are stored. ASINs Amazon returns nothing for are cached as blank so they are not asked for on every view |
| Hourly refresh | Cron `7 * * * *` (`scheduled` → `refreshAll`) rewrites every active `gift_items` row: 702 gifts = 71 calls, about 1,700 a day (limit 8,640 a day for the first 30 days). Also deletes cache rows a day past expiry |
| Visitor requests | Served from the cache. A request fetches at most 20 missing ASINs itself, so a cold cache cannot flood Amazon |
| `GET /api/gifts/items?asins=A,B` | Up to 40 ASINs, returns `{items:{ASIN:{image,thumb,livePrice,amount,was,savePct,stars,reviews,inStock,asOf}}}`, `Cache-Control: public, max-age=300`. Used by the age guides, the #1 row and the list |
| Search results | `/api/gifts/search` cards carry the same fields |
| Discovery | Amazon search results as "More ideas" (`searchItems`, Toys and Games, prices in cents) stay **off** until `CREATORS_DISCOVER = "1"` |

Rules followed: prices always carry the time they were checked; the results disclosure says prices and availability
can change and the price on Amazon at purchase applies; images are Amazon's own URLs (never copied to R2); every link
carries `rallytakesthe-20`. Amazon requires at least 10 qualifying sales in the past 30 days to keep API access.

Credentials are Worker secrets only, typed by Matt: `npx wrangler secret put CREATORS_CLIENT_ID` and
`CREATORS_CLIENT_SECRET`. Never in chat, the repo or `wrangler.toml`.

Check it after deploy, from any page on the site:
`fetch('/api/gifts/items?asins=B0G2T3YJ43').then(r=>r.json())` returns a `livePrice`; `npx wrangler tail rally-gift-hub`
shows the hourly cron.

Next, once this is live: resolve the 195 `gift_picks` to ASINs with `searchItems`, so they link to product pages and
get photos (they still link to an Amazon search).

## Every product on our pages is in the database

Audit of 162 gift pages (Dec 4 2026) found 703 distinct Amazon products. 108 were in `gift_items`; the other 594 are
now imported as `curated=0` rows (`gifts/demand/page_items*.psv`, built into `page_items.sql` by
`import_page_items.py`; `INSERT OR IGNORE`, so Kelsey's rows are never touched and it is safe to re-run).

- Where they came from: the 8 age-guide and category pages, the stocking stuffer, games, outdoor, art, STEM, books
  and train pages for each age, the hub's book list, the decorations and advent guides, and the Black Friday and
  Cyber Monday deal pages (those now redirect visitors, but the products are still Kelsey's picks).
- No prices are stored. The Black Friday sale prices are stale and Amazon limits how long price data can be kept.
- Home decor (trees, lights, wreaths, ornaments, nutcrackers) is stored with ages 18 to 99, so it only answers a
  search that names it ("ornaments") and never shows up in a kid's age results.
- Run it: `wrangler d1 execute rally-events --remote --file=gifts/demand/page_items.sql` (from `gifts/worker`, use `../demand/page_items.sql`).
- To re-audit later, fetch each page and compare `/dp/<ASIN>` links with `gift_items.asin`.

## Hub page sections and the database (audited Dec 4 2026)

The hub's category headers map to search tags, so the topic a header names finds the products listed under it:

| Hub header | Tag | Guide kind |
|---|---|---|
| Train gifts | `trains` | `train-gifts` |
| Books | `books` | `books` |
| STEM and learning | `science` | `stem-toys` |
| Arts and crafts | `art` | `art-gifts` |
| Outdoor and active | `outdoor` | `outdoor-toys` |
| Family games | `games` | `games` |
| Stocking stuffers | `stocking` | `stocking-stuffers` |

`gifts/demand/align_hub_sections.sql` adds the tag to every product listed under a header (safe to re-run). The
audit found all 45 products on the hub and all 107 distinct gifts on the ten age guides in `gift_items`, and every
pick sits inside its age's range (`age_min` to `age_max`). Counts to keep honest: each age guide lists 11 or 12
gifts plus Rally's own book (117 gift slots, 107 distinct gifts), not a flat twelve, and the decorations guide
holds about 106 distinct products, not 165.

## Age guide cards and gift list (Dec 4 2026)

On the 80 age guides (`/gift-guides/best-christmas-<kind>-for-<N>-year-olds`) the widget (`gifts/public/inject.js`, `enhanceCards()`) restyles the existing `.gg2-item` cards without changing the page's own HTML, so the Squarespace content, Product/Book schema (`enrichSchema()`) and Kelsey's text are untouched.

- **Same-size cards.** Two columns on desktop and tablet, one on phones. Title, "best for" line and Kelsey's take are clamped to fixed heights, the long description and "why kids love it" collapse under a "Why kids love it" toggle, and the button row is pinned to the bottom, so every card in a row is the same height. Buttons are 48px tall; the toggle is 44px.
- **Save on every card.** A Save button sits next to "See it on Amazon". It uses the existing saved list (`rgs_list_v1`), keyed by `/go/<ASIN>`, so a list started on an age page shows up on the hub and in the drawer, and the drawer's one-tap Amazon cart link and Text/Copy link work for it.
- **List is a feature of the page.** A "Make a gift list in one tap" banner above the cards (Save all N picks, then My list), a block under the cards that turns into "Add all N gifts to my Amazon cart" once something is saved, and a "My gift list" box in the desktop sidebar (the sidebar is hidden under 980px).
- **GA4.** `gift_list_add` and `gift_list_remove` now carry `surface: age_card`; new events `gift_list_save_all` (count, surface: age_top or age_bottom), `gift_list_cta` (where: age_top, age_bottom, age_side) and `gift_cart_click` (count, asins, surface: age_bottom). Compare `gift_list_add` and `gift_cart_click` against outbound Amazon clicks on the age pages after the release.

Release: upload the widget to R2 (see `gifts/img/README.md`). Rollback: re-upload the previous `inject.js`; the page falls back to its original cards because nothing in the page markup was edited.

## Gift list made obvious (Dec 4 2026, second release)

The icon-only heart was not clear enough, so the list is now explained and labeled everywhere:

- **Labeled buttons.** Search result cards have a full-width "Save to my list" button under "Check price on Amazon"; result rows, the Christmas Eve box and book rows have a "Save" pill. Saved state reads "Saved" and the heart fills.
- **Banner in results** (`[data-lc]`, `syncCoach()`): before the first save it shows the three steps (Save, open My gift list, add all to Amazon or text it). Once anything is saved it becomes "N gifts on your list" with "Add all N to my Amazon cart" and "View or share my list".
- **First save coach** (`#rgs-coach`): the first save ever (flag `rgs_coach_v1` in localStorage) shows a card above the list button explaining where the list lives and what it does. Later saves show the short toast.
- **List button always visible.** `#rgs-bar` no longer hides at zero: it reads "Start a gift list" (white pill) and opens the drawer, whose empty state shows the three steps and a "Find gifts to save" button.
- **Hub extras** (`enhanceHub()`): Save pills on the "#1 gift for every age" board and a "My list (N)" link in the jump nav.
- **Fix:** prices that already start with "About" no longer render as "about About $50".
- **GA4:** `gift_list_coach` (first save), `gift_list_cta` where: coach, results_banner, jump_nav; `gift_cart_click` surface: results_banner; `gift_list_add` surface: hub_board.

## Hub engagement features (Dec 4 2026, third release)

All in the widget, no page or Worker change:

- **Instant picks** (`paintStarter()`): before any search, a swipeable row "Kelsey's #1 pick for every age" is built from the page's own `.rh-board__row` board, each with Save and Check price. It hides while results are showing. No API call, so nothing is logged in `gift_searches`.
- **Welcome back** (`paintResume()`, key `rgs_last_v1`, 30 days): returning visitors see their last search and saved count with "Show those gifts" and "Open my list".
- **Budget refine** above results (hub) and **"Shopping for another child?"** age buttons under results.
- **The list is a checklist.** Items remember the child's age (`a`) and a bought flag (`b`). The drawer groups by age when there is more than one, shows "N of M bought", and the Amazon cart button only adds what is left. Shared links carry the age.
- **GA4:** `gift_resume`, `gift_refine` (budget), `gift_next_child` (age), `gift_list_bought` (on), `gift_click` surface hub_starter, `gift_list_add` surface hub_starter.

## Sharing a list by name (Dec 4 2026)

The list has one "Share this list with family" button. It opens a share step: an optional "Who is this list for?" field (letters, spaces, `'`, `&`, `-`, `.`; 30 characters; saved as `rgs_for_v1`), a live preview of the note, then Text this list, Share (where the phone supports it) and Copy link. The note is warm and named ("Hi! I put together a little Christmas wish list for Emma ... Thank you for helping make Emma's Christmas so special"). The name rides in the link as `&for=`, so the person who opens it sees "Gift ideas for Emma". Only gifts not yet ticked as bought are shared, so nobody buys a duplicate. GA4: `gift_list_share_open`, and `gift_list_share` now carries `named` (1 or 0).

## Phone layout pass (Dec 4 2026)

Under 600px wide: result cards put "Check price on Amazon" and a "Save" pill side by side; the budget row is one swipeable line; the list banner is two short lines instead of three steps; the list button is a compact pill at the bottom right instead of a full-width bar; and the list sheet shows the gifts first with the Amazon cart button and Share fixed at the bottom, in thumb reach.

## My Christmas plan (Dec 4 2026)

The outing planner shows a Gifts card that sends plan users to the hub, and the gift list shows the visitor's plan. Details and tracking are in `docs/create-your-christmas.md` ("Gifts in the plan"). On the gift side: `#my-list` now opens the list on a hash change as well as on load, and gift events carry `entry: plan` for visits that came from the plan.

## Christmas Live sends people to the gift guides (Dec 4 2026)

On `/christmas-live-around-the-world` the Worker (`liveGifts()` in `worker/src/livelink.js`) hides the top ad slot (the house banner or Google banner under the page header) and puts a gift guide card there instead, in the page's HTML: "Find the perfect gift in one tap", age buttons 1 to 10 (each opens the hub already searched for that age) and "See all the gift guides". Ad-free pass holders do not see it. Clicks send `live_gift_cta` (age) and tag the visit, so the gift events that follow carry `entry: live`. To bring the old banner back, remove the `liveGifts` call in `worker/src/index.js`.

**Dec 9 2026: an ad under the card** (Matt: "put an ad here on christmas live between the gift finder and christmas
live"). `liveGifts()` now also puts one in-feed ad (AdSense unit 8923300643, `LIVE_AD_HTML`) between the gift card and
the globe. The page's own top banner stays hidden; the new ad sits before the gift card's script, because the rule
above hides whatever follows that script. The spot and its styles are in the page (120px kept for it), and the ad is
asked for after the page has loaded, once the spot is within 600px of the screen, through the site's ad gate (never
for pass holders or the kids view). GA4: `live_top_ad`.

## SEO titles and descriptions on the 80 age guides (Dec 4 2026)

Titles and descriptions were rewritten from Search Console data. The full record, with old values and how to roll back, is in `docs/gift-seo-changes.md`.

## Analytics (GA4)

`gift_search` (query, age, budget), `gift_chip` (example chip clicked), `gift_click` (ASIN, search term). Also `gift_fast_open` / `gift_fast_click` (item: prime, audible, kindle, rally, trains, events), `gift_beyond_open` (kind: box or books), `gift_box_add_all`, `gift_guide_click` (kind, age). Clicks are
also logged server side in `gift_clicks` with the search id and position, so revenue in Associates reports can be
joined by date and ASIN.

## Black Friday and Cyber Monday removed (Dec 4 2026)

From the guide page, in the page's code block:

- the "217 Amazon deals" band, the jump-menu link, the ten "Deals" buttons on the age cards, the "More holiday fun"
  tile, and the Black Friday FAQ (replaced with "How can I find Christmas gifts for kids on a budget?", in the page
  and in the FAQPage JSON-LD);
- the expired "Free on Kindle this weekend" line, and the matching free-Kindle `Offer` in the Book JSON-LD (the
  button now says "Get the Kindle edition");
- the Black Friday guide entry in the page's `hasPart` list;
- "plus Black Friday deals" from the Squarespace SEO description (page settings).

"Last updated" shows Dec 4 and `dateModified` is 2026-12-04. All JSON-LD blocks still parse.

Not touched, on purpose:

- Dec 14 2026: all 26 Black Friday and Cyber Week guides now 301 (worker/src/bf-redirects.js, merged into
  RTT_REDIRECTS, so links to them are rewritten too). Age pages go to their Christmas age guide, toddler deals to the
  2 year old guide, the decoration deals to /gift-guides/best-christmas-decorations, brand and toy-kind deals to
  /best-christmas-gifts-for-kids. The sitemap fix job drops them on its next run, since they now redirect.
- Site-wide header code still holds Black Friday copy: the top-of-page Prime trial card on event pages (class
  `rtt-ad--book`, ribbon "Black Friday"), and a commented-out Kindle popup. The sitemap and llms files in this repo
  were not changed.

## Decoration guides (Dec 14 2026)

The 26 decoration guides under /gift-guides/ (wreaths, trees, lights, the room hubs like christmas-decorations-for-the-tree) are gg2 pages with Amazon products but no age, so they get a shopping layer without the Gift Matcher.

- Edge (worker/src/giftperf.js, `DECOR_RE`, `decorPage`): the guide layout without the finder slot (`guideLayout(..., { noSlot: true })`), then `decorClean`, then `decorSeo`. The Black Friday and Cyber Week deals pages are not matched.
- `decorClean` takes the Nov 28 Black Friday copy out: sale and "prices checked" sentences and typed prices in the quick answer, the dx-chk note (now says prices are Amazon's, hourly), the deals section (#gg-cyber or #cyber-monday) retitled "On sale on Amazon today", its nav link "On sale today", Black Friday sentences in any other paragraph, the Black Friday FAQ from the page and FAQPage schema alike, "about" Things in schema, and links to the dead Black Friday and Cyber pages. Products stay.
- `decorSeo`: keyword from the h1, the count from the page's own title, top pick from the quick picks. Through Dec 21 "Best Christmas Wreaths 2026: 9 Picks to Get Before Christmas"; Dec 22 to 24 "Last-Minute ..."; after that the page's own title and a description with no urgency.
- Widget (gifts/public/inject.js): `isDecor` mounts list, card upgrades (photo, live price, stars, Get it before Christmas, + Add to list), quick-pick prices and `enhanceShops` (thumbnail and live price on each `.gg2-shop` tile, "See price on Amazon" when there is none). GA page_type is `decor_guide`, guide_category the slug.
- Live prices: the 166 decoration ASINs are in `gift_watch` (gifts/sql/watch-decor.sql), which the hourly refresh reads next to gift_items.

## Decoration guide rebuild (Dec 14 2026)

All 26 decoration guides were rebuilt: 12 to 15 picks on each single topic guide (299 products in all), new copy that
is at least 90% unique across the 26 pages, budget tables, new FAQs matching the FAQ schema, and room hubs with one
first choice and four tiles per category. Picks come from Creators API searches with Amazon's above 4 star filter and
a good sales rank (the API gives no star numbers). Everything, and how to rerun or undo it, is in tools/decor/README.md.
The widget now enhances every card list on a page, since the hubs have one list per section.

## Decorations hub page (Dec 14 2026)

/gift-guides/best-christmas-decorations is now a gifts-hub style page, not a gg2 guide: hero card with stats, chip
nav, Rally's Decoration Finder, the five rooms, the #1 pick in every category, all 20 guides, tips, the book and a
FAQ, with one JSON-LD graph. The code block comes from tools/decor/build_hub_page.py (+ hub-page.css) and is written
with RTTDecor.runPage. The page embeds its catalog (#rdx-data); the widget's decorHub() turns it into the finder
(room, budget, category chips, live prices, list buttons), adds prices and list buttons to the 20 tiles and shows the
two-sided sticky bar (stickyMatcher takes name, sub, end, res). GA surface: decor_hub. The edge's decorPage leaves
this page alone (no gg2), so its title and description come from the post's SEO fields.

## Changing or testing it

- **New curated gift:** add it to `gift_items` with tags and a row in `gift_fts` (see `seed.sql` in the gift hub folder on the owner's computer, not in this repo,
  for the shape). Kelsey's words go in `kelsey_take` and `worth_knowing`.
- **More approved picks:** add rows to `gift_picks` (`name` is unique) and run
  `npx wrangler d1 execute rally-events --remote --file=<file>.sql`. Re-running `picks.sql` is safe.
- **Retire a pick:** set `active = 0`.
- **Change search behavior:** edit `gifts/worker/src/index.js` and `npx wrangler deploy`. `parseQuery` is exported.
- **Check it is live:** from any page on the site, `fetch('/api/gifts/search?q=barbie')` should return results, and
  picks have hrefs that start with `/go/pick/`.
- **Undo the box:** delete the `rtt-gift-search` block from the Squarespace footer injection.
- Brand colors in the widget (`#b3261e`, `#1d5a34`) are guesses, not taken from the site's palette.

## Known limits

- Picks link to an Amazon search, not a product page, so they convert worse than ASIN links will.
- Only the 108 curated gifts have Kelsey's notes. Budget filtering ignores picks (they have no price tier).
- The guide page and the box are two separate things: the box is injected from the footer, not part of the page's
  code block, so a rebuild of the page does not remove it.
