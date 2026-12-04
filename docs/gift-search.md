# Gift search on the Christmas gift guide (Dec 4 2026)

A search box on https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids that turns the gift guide into a
gift finder: type who you are shopping for ("7 year old who loves dinosaurs") or pick an age, a budget and an
interest, and get gift ideas that link to Amazon with the Associates tag `rallytakesthe-20`.

Kelsey's hand-picked gifts always come first. Everything else is labelled "More ideas".

## What visitors see

- **Hub page** (`/best-christmas-gifts-for-kids`): the search sits just above the age section, so the guide comes
  first. It has a text box, age pills (1 to 10+), budget pills (under $15, $30, $50, $100) and quick prompts.
  The prompts change with the age: pick 3 and you get "Popular with 3 year olds" (Bluey, trains, pretend play...),
  pick 8 and you get Lego Technic, strategy games and so on. Typing "6 year old into dinosaurs" or opening a link
  with `?q=` and `&age=` does the same. "Start over" resets everything.
- **Age and category guide pages** (`/gift-guides/best-christmas-<kind>-for-<N>-year-olds`): a compact "Didn't see
  the one? Search more..." box under the list, with prompts that match the guide (stocking stuffers, games,
  outdoor, art, STEM). Gifts already on that page are left out of the results.
- **Results**: Kelsey's picks are cards (emoji placeholder, price tier, brand, best for, her note, "Worth
  knowing"). Everything else is a compact "More ideas" row with category, ages and a "Find on Amazon" link. Links
  use `rel="sponsored nofollow noopener"`. There is a loading state, a "no exact match" message that links to the
  full age guide, and a link to "all the best gifts for N year olds".
- The Black Friday and Cyber Monday banner is removed at runtime from Christmas guide pages.
- Accessibility: labelled search, `aria-pressed` pills, live result summary, 44px tap targets on phones, reduced
  motion respected.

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
2. Kelsey's curated gifts (`gift_items`, 108 rows): scored by interest tags, full-text match on the words we wrote
   (`gift_fts`), age fit and budget fit. A result must match an interest or a word. Age alone never qualifies,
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

## Tables (all prefixed `gift_`)

- `gift_items`, `gift_tags`, `gift_fts`: the curated catalog (ASIN, Kelsey's words, ages, tags).
- `gift_picks`: approved products without ASINs (above).
- `gift_searches`, `gift_clicks`, `gift_curation_queue`: demand and click signals.
- `gift_api_cache`: short-lived Creators API cache (60 minutes, `API_CACHE_MINUTES`). Rows are never served past
  their expiry.
- `gift_demand` (272 products from the toy lists) and `gift_keyword_grid` (about 1,000 queries: product names plus
  interest and age combinations). The grid is the queue for the bulk catalog job below. These were loaded from
  generated SQL and are not in this repo.

## Creators API (not live yet)

Amazon retired the Product Advertising API on May 15 2026. Its replacement is the Creators API (OAuth2 client
credentials), and `gifts/worker/src/creators.js` talks to it. Status on Dec 4 2026:

- Associates Central shows "Have an Approved Associates Account" as not met for `rallytakesthe-20`, so no
  credential can be created yet. A support request is open with Amazon.
- The primary account owner creates the application and credential (Tools, Creators API). Credentials go in as
  Worker secrets: `npx wrangler secret put CREATORS_CLIENT_ID` and `CREATORS_CLIENT_SECRET`. Never in chat, a repo
  or `wrangler.toml`.
- The `searchItems` request and response shapes in `creators.js` are marked `VERIFY`. They have not been run
  against the real API.
- Limits to plan around: 1 request a second and 8,640 a day for the first 30 days.

Plan once it is live: run the `gift_keyword_grid` queue through `searchItems`, store only ASIN, tags and age range
(no stored Amazon prices, titles or images, which Amazon's terms limit), fetch live details when a card is shown,
and badge these as "More ideas". Confirm the current caching rules in the Operating Agreement first.

## Analytics (GA4)

`gift_search` (query, age, budget), `gift_chip` (example chip clicked), `gift_click` (ASIN, search term). Clicks are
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

- `/gift-guides/best-black-friday-gifts-*` still exist and are indexed. Decide between a 301 to the main guide and
  leaving them.
- Site-wide header code still holds Black Friday copy: the top-of-page Prime trial card on event pages (class
  `rtt-ad--book`, ribbon "Black Friday"), and a commented-out Kindle popup. The sitemap and llms files in this repo
  were not changed.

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

- No product photos or live prices until the Creators API is approved.
- Picks link to an Amazon search, not a product page, so they convert worse than ASIN links will.
- Only the 108 curated gifts have Kelsey's notes. Budget filtering ignores picks (they have no price tier).
- The guide page and the box are two separate things: the box is injected from the footer, not part of the page's
  code block, so a rebuild of the page does not remove it.
