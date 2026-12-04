# Gift guide SEO changes (Dec 4 2026)

Search Console (via Supermetrics) showed the ten "gifts for N year olds" guides ranking but with weak click-through, so the titles and meta descriptions on all 80 age guides were rewritten. This file is the record, with the old values needed to roll back. Nothing in the repo changed for this: the edits were made in Squarespace (Gift Guides collection `6aea5cd5e1c4d04d8d2f432d`, SEO title and SEO description fields).

Re-pull Search Console around Dec 18 for these 80 pages (CTR and average position, before and after) to judge the change. Do not judge it earlier: the edits went live Dec 4 and Google recrawls over days.

## What changed

| Group | Pages | Title | Description |
|---|---|---|---|
| Main age guides (`best-christmas-gifts-for-N-year-olds`) | 10 | all 10 | ages 8, 9, 10 |
| Category guides (stocking stuffers, games, outdoor toys, art gifts, STEM toys, books, train gifts, ages 1 to 10) | 70 | unchanged | all 70 |

Ages 1 to 7 on the main guides kept their descriptions (they already named real products and prices).

### Main guide titles

Old pattern: `Best Christmas Gifts for N Year Olds 2026: K Picks` where K is 13 for ages 1 to 8 and 12 for ages 9 and 10.

New pattern: `Christmas Gifts for N Year Olds 2026: K Picks, All Budgets`. Example: `Christmas Gifts for 9 Year Olds 2026: 12 Picks, All Budgets`. Dropping "Best" put the searched phrase first; "All Budgets" is the hook.

### Main guide descriptions (old and new)

| Age | Old | New |
|---|---|---|
| 8 | The best Christmas gifts for 8 year olds in 2026: a 1,313-piece LEGO train, coding robots, engineering kits and party games, picked for third graders. | Christmas gifts for 8 year olds, boys and girls: 13 picks from a LEGO City train and coding robots to Gravity Maze and geodes, from about $16 to $200. |
| 9 | The best Christmas gifts for 9 year olds: LEGO trains, science kits, book series, strategy games and outdoor gear, picked by a mom for how 9 year olds play. | Christmas gifts for 9 year olds, boys and girls: 12 picks from a LEGO City train and Sphero coding robot to Azul and a pogo stick, from under $25 up. |
| 10 | The best Christmas gifts for 10 year olds: LEGO trains, science kits, book series, strategy games and outdoor gear, picked by a mom for how 10 year olds play. | Christmas gifts for 10 year olds, boys and girls: 12 picks from Splendor and Ticket to Ride to Snap Circuits and a LEGO Spider-Man train, from under $25. |

### Category guide descriptions

New pattern: `N <kind> for A year olds this Christmas, picked by a mom: <two real products from the page> and more, <price range>.` Product names are whole names or whole brands (never clipped), and the range is `all under $25`, `from under $25 to $100`, and so on, taken from the page's own price tiers. Read the live values from Squarespace or from the page's meta description.

Old values followed one template. To roll back, set each category guide's SEO description to:

```
The {N} best {kind} for {A} year olds this Christmas: highly rated, parent-loved picks at every budget, each with a mom's honest take.
```

`kind` is `stocking stuffers`, `games`, `outdoor toys`, `art gifts`, `stem toys` (lowercase, as it was), `books` or `train gifts`. N is the number of picks the old text claimed:

| Kind | Age 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| stocking stuffers | 5 | 7 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 |
| games | 3 | 7 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 |
| outdoor toys | 6 | 10 | 10 | 10 | 10 | 10 | 10 | 9 | 8 | 8 |
| art gifts | 4 | 8 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 9 |
| stem toys | 5 | 7 | 7 | 8 | 9 | 10 | 10 | 10 | 10 | 10 |
| books | 6 | 9 | 11 | 11 | 11 | 11 | 11 | 11 | 10 | 10 |
| train gifts | 5 | 9 | 11 | 11 | 11 | 8 | 9 | 9 | 9 | 9 |

Exceptions (these old descriptions named products instead of using the template):

| Page | Old description |
|---|---|
| stocking stuffers, age 8 | The 10 best stocking stuffers for 8 year olds this Christmas, from Pizza Party Dice Game to Kanoodle. Highly rated picks, each with a mom's honest take. |
| games, age 5 | The 10 best games for 5 year olds this Christmas, from Nex Playground to ThinkFun Zingo. Highly rated picks, each with a mom's honest take. |
| games, age 6 | The 10 best games for 6 year olds this Christmas, from Nex Playground to Outfoxed!. Highly rated picks, each with a mom's honest take. |
| games, age 7 | The 10 best games for 7 year olds this Christmas, from Nex Playground to Super Mario Hover Shell Strike. Highly rated picks, each with a mom's honest take. |
| games, age 8 | The 10 best games for 8 year olds this Christmas, from Nex Playground to Outfoxed!. Highly rated picks, each with a mom's honest take. |
| games, age 9 | The 10 best games for 9 year olds this Christmas, from Nex Playground to Super Mario Hover Shell Strike. Highly rated picks, each with a mom's honest take. |
| games, age 10 | The 10 best games for 10 year olds this Christmas, from Nex Playground to UNO. Highly rated picks, each with a mom's honest take. |

## How the edits were made and how to redo or undo them

Edits go through the logged-in Squarespace admin (config origin `rally-takes-the-train-site.squarespace.com`): `GET` then `PUT /api/content/blogs/<collection id>/text-posts/<item id>` with the full item and a changed `seoData.seoTitle` or `seoData.seoDescription`, header `X-CSRF-Token` set to the `crumb` cookie. List items with `/gift-guides?format=json` (paged through `pagination.nextPageUrl`). Always PUT the full item you just fetched, never a partial body.

The old values were also saved in the admin browser's localStorage on that origin (`rtt-seo-backup-20261204` for the 10 main guides, `rtt-seo-backup-20261204b` for the 70 category guides). That is a convenience copy only; this file is the durable record.

## Found, not changed: stale Black Friday and Cyber Monday guides

25 Black Friday and Cyber Monday guides still say "Final Hours: Cyber Monday ... Up to 62% Off" in their body (dated Nov 30), which is stale as of Dec 4, and several decoration and lights guides advertise "Black Friday and Cyber Monday prices". They were left alone pending a decision: 301 redirect each to the matching age guide (needs a Squarespace URL mapping list) or rewrite them as evergreen. Redirecting is the recommendation because the deal dates are gone and the age guides carry the same intent.
