# What Squarespace sends, and how to make it smaller (Dec 14 2026)

Every guide the Worker builds starts from the page Squarespace sends (the origin, before the `rtt-hreflang` Worker).
That page is 1.3 to 3.0 MB, and the heal then copies it many times. This doc is the inventory of what makes up the
origin, what the Worker now does about it (`originDiet`, PR "Origin slimming"), what it measured, and the ordered list of
changes Matt can make in Squarespace that the Worker cannot.

Fetch an origin page: `curl -s -A "Mozilla/5.0 rtt-worker-tests" https://rally-takes-the-train-site.squarespace.com/<path>`.

## 1. Inventory (Dec 14 2026, nine pages)

Characters, after the Worker's `slimStyles` (data-current-styles indentation, already removed when the page is read).
"Outside Latin-1" counts characters above U+00FF (they make V8 store the whole page at two bytes a character).

| Part of the page | Size on every page | Outside Latin-1 | What it is |
|---|---|---|---|
| Squarespace head | 56 to 58 K | 0 | Squarespace's own context script (34 K), styles, meta |
| Site-wide HEADER code injection | 323 K (346 K on the hub) | 7,958 | 46 blocks; 7,926 of the 7,958 characters are the Thanksgiving translations |
| Collection header (`rtt-xh`, `rtt-notags`) | 12 K on guide and event pages | 0 | night-sky hero styles |
| Template header and menus | 43 to 216 K | 0 | Squarespace nav markup (216 K on pages with the big desktop menu) |
| The post (`main`) | 209 K (event) to 2,045 K (Dublin) | 1,664 to 3,059 | markup 24 K to 1 MB, JSON-LD 6 to 417 K, inline SVG 42 to 292 K, scripts 60 to 187 K, styles 32 to 146 K |
| Template footer | 117 to 130 K | 2,310 | includes the Christmas alerts pop-up v7/v8 (52 K, 2,309 of the 2,310) |
| Site-wide FOOTER code injection | 316 K | 5,035 | 30 blocks; organizer translations (`rtt-org-l10n`, 3,872) and the cookie banner translations (`rtt-cookie-l10n`, 1,141) |

Per page (UTF-8 bytes as sent; characters and outside Latin-1 as the heal sees them):

| Page | Sent | Before (chars, outside Latin-1) | After originDiet | Removed | In memory (two bytes a char) |
|---|---|---|---|---|---|
| /california-events/los-angeles/best-christmas-activities | 2.50 MB | 2.30 M, 17,976 | 2.09 M, 10,021 | 201 K | 4.6 to 4.2 MB |
| /illinois-events/chicago/best-christmas-activities | 2.66 MB | 2.63 M, 17,994 | 2.43 M, 10,039 | 201 K | 5.3 to 4.9 MB |
| /new-york-events/new-york-city/best-christmas-activities | 2.29 MB | 2.09 M, 18,287 | 1.88 M, 10,332 | 201 K | 4.2 to 3.8 MB |
| /texas-events/best-christmas-activities | 2.34 MB | 2.30 M, 18,157 | 2.09 M, 10,202 | 201 K | 4.6 to 4.2 MB |
| /california-events/best-christmas-activities | 1.96 MB | 1.88 M, 18,039 | 1.68 M, 10,084 | 201 K | 3.8 to 3.4 MB |
| /christmas-events/noel-avec-les-enfants-rouen | 1.73 MB | 1.69 M, 18,369 | 1.48 M, 10,414 | 201 K | 3.4 to 3.0 MB |
| /christmas-events/dublin-ie | 3.01 MB | 2.98 M, 18,140 | 2.78 M, 10,185 | 201 K | 6.0 to 5.6 MB |

Where the characters outside Latin-1 are (Los Angeles guide, 17,976): about 15,300 are inside JavaScript strings of
site-wide blocks (translations: Cyrillic, Arabic, Greek and so on): Thanksgiving translations 7,926, organizer
translations 3,872, Christmas alerts pop-up v7/v8 2,309, Christmas Live globe promo v2 (Christmas Events blog post
injection) 1,792, cookie banner translations 1,141, the night-sky hero script 775. Only 69 are in the post's text
(curly quotes, emoji) and 5 in JSON-LD (more on French and NYC pages: 327 and 241 in text, 124 and 157 in JSON-LD).
The most common: о а и т н е в і д р (Cyrillic), ا (Arabic), ’ (U+2019, 179 to 454 a page).

## 2. What the Worker does now (`originDiet`, worker/src/index.js)

`siteDietOnly` has always removed SITE_DIET blocks at the very end of a build. The ones that belong only to pages of
their own (Thanksgiving, Halloween, `/ad-free`, blog posts, the organizer forms) or to no page at all (the Black Friday
pop-up, plan loader v1, auto ad note v6) now leave the page in `healed0`, the moment it is read from Squarespace:
201 K and 7,955 characters outside Latin-1 on every healed page. The decision is `siteDietOnly`'s own (same signature,
same keep test). Blocks whose keep depends on the section of the site stay until the end, because one read can serve
an old and a new address (`MOVES`). `test/origindiet.test.mjs` checks both.

Served pages, whole request in Node with a frozen clock (harness with stubbed caches, KV and D1), old and new code:
byte for byte the same on the Los Angeles, Chicago, NYC, Texas, California, Dublin and Rouen guides, the hub and the
Nutcracker Sacramento event page. **One difference:** the Los Angeles this-weekend page (and any page that moves
scripts to files before `siteDiet` runs: weekend pages, Worker-built event pages) loses nine `<script src="/rtt/s/...">`
and `<link rel="stylesheet" href="/rtt/s/...">` tags: the Thanksgiving translations and pop-up styles, the ad-free
sales page and sale banner, blog post groups, Halloween widget styles, organizer prefill, plan loader v1 and the Black
Friday pop-up. Each returns at once off its own page (or date), none is on the guide the weekend page is built from,
and none draws anything there: this is what SITE_DIET meant those pages to get.

Build CPU, median of 5 fresh runs each (whole request):

| Page | Before | After |
|---|---|---|
| Los Angeles guide | 1,259 ms | 1,205 ms (−4%) |
| Chicago guide | 1,493 ms | 1,481 ms (−1%) |
| NYC guide | 1,307 ms | 1,202 ms (−8%) |
| Texas state guide (with its recount) | 7,297 ms | 6,567 ms (−10%) |
| California state guide (with its recount) | 8,803 ms | 8,046 ms (−9%) |
| Rouen (French city page) | 1,488 ms | 1,376 ms (−8%) |
| Dublin city page | 2,198 ms | 2,001 ms (−9%) |
| Los Angeles this weekend | 905 ms | 847 ms (−6%) |
| Hub, Nutcracker Sacramento event page | 489, 479 ms | 490, 487 ms (not built by `healed0`) |

Smallest heap for the whole request (Node, to 4 MB): Los Angeles 95 to 92 MB, Chicago 107 to 103, Texas 103 to 103,
Dublin 107 to 107. A small page (/about) needs 47 MB and the Nutcracker event page 92 MB, so memory now depends more on
the data a build loads than on the page itself.

### Why the Worker does not make the page Latin-1

Tried and measured: converting every character outside Latin-1 to a numeric entity before the heal (a) does not keep
the page one byte a character, because the heal itself writes about 240 such characters into the page (’ ✓ → –), and
(b) gave no smaller heap (Los Angeles 95 MB, Dublin 110 MB, both within noise) and about 5% less heal CPU. Inside
scripts the characters cannot become entities, and a reversible escape would break every heal rule that matches text
with ’ or « » in it (French pages above all). Not worth the risk. Fewer characters is what helps: section 3.

## 3. For Matt: what to move or delete in Squarespace (ordered: most saved for least risk first)

Do one block at a time, in the admin's Code Injection box (docs/squarespace-code-injection.md, "How to read and edit it
safely"), and look at one guide, one event page and the page the block was for after each save. Sizes are what each
block adds to every page of the site.

| # | Where | Block (its comment starts with) | Size | Outside Latin-1 | Do | What replaces it | Risk |
|---|---|---|---|---|---|---|---|
| 1 | HEADER | `RTT Thanksgiving 2026 translations` | 52 K | 7,926 | Delete | Nothing: the season is over (its comment says safe after Nov 29); the Worker already strips it from every page but Thanksgiving posts | Thanksgiving grief posts lose the translated bar, which only shows in the Thanksgiving season |
| 2 | HEADER | `RTT Thanksgiving pop-up removed Nov 27` (styles) | 25 K | 0 | Delete | Nothing (the script went Nov 27) | None |
| 3 | FOOTER | `RALLY BLACK FRIDAY KINDLE POPUP` | 27 K | 0 | Delete | Nothing (returns unless the date is Nov 28; comment says safe to delete) | None |
| 4 | FOOTER | `RTT auto ad note v6` | 24 K | 0 | Delete | Nothing: the Worker removes it from every page since Dec 9 (`noAdTips`) | None |
| 5 | HEADER | `RTT Ad-Free sales page v2` | 33 K | 10 | Move to the `/ad-free` page's own Page Header Code Injection | The same block, one page only | Test `/ad-free` signed out and as a pass holder |
| 6 | HEADER | `Ad-free pass Christmas sale` | 3 K | 0 | Delete | Nothing (sale ended Dec 10) | None |
| 7 | FOOTER | `Rally Halloween train ticket alert, inline widgets` | 26 K | 0 | Move to the Halloween train posts, or delete until next autumn | The same block on those posts | Halloween pages only |
| 8 | FOOTER | `Rally Takes the Train: Christmas plan` (`rtt-plan-loader`, v1) | 7 K | 19 | Delete | The Worker's Create Your Christmas loader (`planInject`, src/plan.js) on every page | None (the Worker removes it already) |
| 9 | HEADER | `Stay22: loads only on the moved this-weekend pages` | 2 K | 0 | Delete | The Worker's `wkStay22` (Dec 7) | Check the NYC and Chicago weekend maps |
| 10 | HEADER | `RTT mobile tap fix v1` to `/RTT mobile tap fix` | 3 K | 0 | Delete once the `ux/mobile-tap-fixes` PR is live | The same fixes in the Worker | Low |
| 11 | FOOTER | `rtt-org-l10n` inside `RTT city page numbers` (organizer pages in every language) | 53 K | 3,872 | Move to the Christmas Events collection footer and the four organizer pages | The same block where it runs | Test a country page's organizer links and `/verify-your-christmas-event` |
| 12 | Template footer | `RTT Christmas alerts pop-up (v7 ...)` (v8 code) | 52 K | 2,309 | Ask the Worker to drop it on English pages (they get v10 and this block stands down there), or move its 32 languages to a file | Pop-up v10 (src/popup) on English pages | Other languages: test one French and one German page |
| 13 | Blog post injection (Christmas Events and Gift Guides blogs) | `RTT live globe promo v2` | 22 K | 1,792 | Decide if it is still wanted; if yes, move the translations to a file | The live globe link in the header and the phone strip | Low |
| 14 | HEADER | `Language and country signals for international pages` | 39 K | 0 | Move into the Worker (it already strips it off every page outside christmas- and the foreign train pages) | The Worker's hreflang work | Medium: hreflang tags; check `/christmas-events/noel-avec-les-enfants-rouen` and a German train page |
| 15 | HEADER | `RTT grief article candle CTA v1` | 12 K | 0 | Move to the grief articles' post injection | The same block on those posts | Grief articles only |
| 16 | FOOTER | `YouTube unlock option on the events filter gate and map gate` | 15 K | 0 | Delete if the filter gate stays off (Dec 3: "gone 100%", `noFilterGate`) | Nothing | Check one guide's filter and map |
| 17 | HEADER | `RTT Black Friday top card, early render` | 18 K | 3 | Check whether the Kindle+ and Prime trial cards are still wanted; it pairs with footer `RTT book ads` (43 K) | The Google top banner (as its comment says) | Revenue: Matt's call |
| 18 | FOOTER | `rtt-cookie-l10n` (cookie banner in the visitor's language) | 16 K | 1,141 | Keep; or move its texts to a file loaded only for non-English visitors | | Consent banner: test in a European time zone |

Rows 1 to 10 take about 205 K off every page with almost no risk (rows 1, 3, 4 and 8 the Worker strips already, so
visitors see nothing change). Rows 1 to 13 take about 335 K and 15,900 of the 18,000 characters outside Latin-1.

**Done Dec 14 2026:** rows 1, 2, 3, 4, 6, 7, 8, 9 and 10 were removed from the boxes (about 167 K off every page from
Squarespace). Row 2 kept its 12 seasonal bar feed rules and `@keyframes rhfeed` as "RTT seasonal bar feed styles". Row 5
stays: the block also restyles the sign-up window (`#accountFrame`), which would not get the /ad-free page's own code
injection. The boxes before and after, and each removed block, are in `backups/code-injection/2026-12-14/`.

In the posts themselves (the guides' code blocks), the large parts are JSON-LD (146 to 417 K: the Worker already caps
and rewrites it, `ldcap`), inline SVG icons (42 to 292 K: repeated icons could be one sprite in the post, as
`spriteIcons` does at the end) and per-post styles (32 to 146 K: the same guide styles in every post could be one
shared stylesheet in the collection header). Those are worth doing when a guide is next rebuilt, not by hand.

## 4. How to measure again

Inventory by part and kind: `python3 tools/origin/inv.py page.html`; the code injection blocks one by one:
`python3 tools/origin/blocks.py page.html`. Served pages, old code against new: the whole-request harness described in
docs/memory-profiling.md ("Measure the whole request"), with `FREEZE` (frozen clock) so both builds see the same
minute; `cmp` the two pages. Run each page twice with old code first: the first build in a new copy of the Worker can
differ in one guarded link (the guard sweep), the second is stable.
