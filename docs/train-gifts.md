# Train gifts: /best-train-gifts-for-kids (Dec 29 2026)

Matt, Dec 29 2026: the site's focus moves from Christmas to trains, so the gift page becomes a train gift page with every
category of train gift, its own Cloudflare tables and the Amazon Creators API, "just as we do" on
`/best-christmas-gifts-for-kids`. The Christmas page stays published, unchanged, for next season.

**Dec 30 2026, the short list.** Matt cut the page from 172 gifts to about 40 (41 in the catalog, in 8 categories): keep a
gift only if we can say who it is for, why it beats the alternative and what is annoying about it. Those three answers are
printed on every card and live in `train_gift_picks`. The gifts taken out are switched off, not deleted, and are in the
git history of `catalog.psv`. Every photo has alt text, and `fullName()` stops doubled brands ("Lionel Lionel Thomas").

## How it fits together

| Piece | Where | Notes |
|---|---|---|
| Page | `worker/src/train-gifts.js` (Worker `rtt-hreflang`) | Built at the edge from the tables. There is no Squarespace page. Rebuilt every 10 minutes. Plain text copy at `.md` |
| Tables | `train_gift_cats`, `train_gifts`, `train_gift_picks` in D1 `rally-events` | Built from `gifts/trains/cats.psv` and `catalog.psv` by `gifts/trains/build_sql.py`. No prices |
| Amazon data | `gift_api_cache` | The `rally-gift-hub` Worker already refreshes every ASIN in `gift_watch` each hour; the SQL adds these with source `train`. No deploy of that Worker is needed |
| Clicks | `/go/<ASIN>?src=hub` | Adds the tag, logs in `gift_clicks` |
| Gift list | `rgs_list_v1` in the browser | The same list as the Christmas gift pages. "My list" is in the sticky filter bar, never at the bottom of the screen: the Mediavine sticky ad covers that. Share links are `?list=ASIN.ASIN&for=Name` |
| Frame | `/our-story` | Its header and footer. Its chat widget (that page's own Squarespace header code) is taken out |
| Footer and menu | `FOOT_GIFTS` and `TR_MORE` in `worker/src/headnav.js` | "Train Gifts For Kids" in the footer's Trains and museums column (English pages). The header bar has three links (`trainbar.js`) and does not show it; the older menu, when it is on, lists it in place of Christmas gifts |

A gift Amazon reports out of stock is left off the page and returns by itself. If the cache has nothing for a gift, it
shows without a photo or price. Under 20 gifts in stock (`MIN_GIFTS`), the page is not served at all.

## Change the gifts

1. Edit `gifts/trains/catalog.psv` (one line per gift; the order is the order on the page). `top_age` marks the first
   pick for an age: one gift per age. The last three fields (who it is for, why this one, the catch) are required: the
   build stops without them.
2. `python3 gifts/trains/build_sql.py`, commit both files, open the PR.
3. After the merge Matt runs:
   `cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file gifts/trains/train-gifts.sql --yes`

To find new gifts, insert searches into `gift_research` (tag `train:<category>`); they run within minutes. The Dec 29 set
came from 80 searches, rated above 4 stars and in stock, and was compared with CPSC recall titles for trains and toys.
Magnetic travel games from unknown sellers were left out: that kind of toy has been recalled again and again.

## Rules

- Descriptions come from the maker's or Amazon's listing, and the three answers from comparing listings. Never claim we
  own or tested an item unless Matt or Kelsey says so.
- "Kelsey says" is only for notes she already approved (`KELSEY` in `build_sql.py`, copied from `gift_items`).
- Our own book never shows a price. Live prices never go in the structured data.

## Going into Google

`TG_INDEXABLE` in `worker/src/train-gifts.js` is false until Matt has reviewed the page. Set it to true to index it and
list it in the sitemap, and add the page to `tools/llms/template.md` in the same PR.

## GA4

`affiliate_click` (`page_type: train_gift_hub`, `section`, `asin`, `item_name`, `price`), `gift_list_add`,
`gift_list_remove`, `gift_list_open`, `gift_list_bought`, `gift_list_share` (`method`), `gift_list_add_shared`, `gift_cart_click`, `train_gift_filter` (`by`, `age`, `budget`, `search_term`), `train_gift_show_all`.

Tests: `node worker/test/traingifts.test.mjs`.
