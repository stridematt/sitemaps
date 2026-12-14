# Christmas gifts: handoff (state on December 7, 2026)

Read this, then the two reference docs it points to, and you can change or rebuild any part of the gift experience.
The long reference for search, data and the hub is [docs/gift-search.md](../gift-search.md). The planner side is in
[docs/create-your-christmas.md](../create-your-christmas.md) ("Gifts in the plan"). SEO changes and how to roll them
back are in [docs/gift-seo-changes.md](../gift-seo-changes.md). This file is the map, the recipes and the mistakes
already made once.

The goal Matt set: turn the gift guides into a gift search engine that converts. Kelsey writes the picks. Every
Amazon link carries the Associates tag `rallytakesthe-20`.

## 1. What exists

```
/best-christmas-gifts-for-kids                      the hub (Squarespace page, one code block)
  gift finder (3 taps or type it)                   widget, mounted by the footer loader
  instant picks, welcome back, results, gift list   widget
/gift-guides/best-christmas-<kind>-for-<N>-year-olds   80 age guides (Squarespace blog collection "Gift Guides")
  <kind> = gifts, stocking-stuffers, games, outdoor-toys, art-gifts, stem-toys, books, train-gifts; N = 1 to 10
  equal-size cards, Save on every card, list banner, cart block, Product/Book schema     widget
/gift-guides/<decorations, trees, lights, ...>      26 other guides (no widget cards)
/api/gifts/search, /api/gifts/box, /go/<ASIN>, /go/pick/<id>     Worker rally-gift-hub
My Christmas plan (every page with the planner)     Gifts card, gift day, wish list in the share link   Worker rtt-hreflang
/christmas-live-around-the-world                    gift card in place of the top ad                   Worker rtt-hreflang
Home, Christmas pages, Christmas blog posts         small gift finder card (teaser)                    footer loader
```

What a visitor can do: find a gift by age, budget and interest; tap Save on any gift; open "My gift list"; tick
gifts as bought; add everything left to an Amazon cart in one tap; share the list by text with the name of the child
on it; and reach all of that from the planner and from Christmas Live.

## 2. The five things that ship, and how each one ships

This is the part that trips people up. A change is not live because a PR merged. Know which of these you touched.

| Piece | Source | How it goes live | Who does it |
|---|---|---|---|
| Gift widget | `gifts/public/inject.js` | Upload to R2 as `events/gift-hub-widget.js` (command below) | Matt, after merging |
| Teaser card | `gifts/public/teaser.js` | Upload to R2 as `events/gift-hub-teaser.js` | Matt, after merging |
| Gift API and `/go` redirect | `gifts/worker/src/index.js` (Worker `rally-gift-hub`) | `npx wrangler deploy` from Matt's machine. Not built by Workers Builds | Matt |
| Planner gifts, Christmas Live card | `worker/src/plan-core.js`, `worker/src/livelink.js` (Worker `rtt-hreflang`) | Deploys by itself a few minutes after merge | automatic |
| Hub page, age guides, SEO fields, redirects | Squarespace | Edited in the Squarespace admin through a signed-in browser | the agent, with Matt's browser session |

Widget release command, exactly as Matt runs it:

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler r2 object put rally-event-images/events/gift-hub-widget.js --file gifts/public/inject.js --content-type "application/javascript; charset=utf-8" --remote
```

The file is cached for 5 minutes with stale-while-revalidate, so the first load after an upload can still be the old
file. Reload once more before deciding an upload failed.

The footer of every page holds only the small loader in `gifts/public/loader.html`. It loads the widget on the hub
and on `/gift-guides/*`, and the teaser on home, Christmas pages and Christmas blog posts. A release never needs a
footer edit.

## 3. File map

### Widget (`gifts/public/inject.js`, one file, no build step)

It runs on the hub and on the 80 age guides, and bails inside iframes. Start at `mount()`.

| Function | What it does |
|---|---|
| `mount()` | Finds the anchor, builds the finder, then `initList()`, `enhanceCards()` on age pages, `enhanceHub()` on the hub |
| `build()` | The finder: wizard (`wiz`), typed search (`run`), result cards (`card`, `row`), budget refine, "Shopping for another child?" |
| `paintStarter()` | "Kelsey's #1 pick for every age" row, built from the hub page's own `.rh-board__row` board. No API call |
| `paintResume()` | Welcome back strip from the last search (`rgs_last_v1`) |
| `initList()` | The list button (`#rgs-bar`), toast, first-save coach (`#rgs-coach`) and the list sheet (`#rgs-dr`) |
| `toggle(title, p, src, age)` | Add or remove a gift. `syncHearts()` then repaints every Save button, the bar, banners and age-page blocks |
| `render()` (inside `initList`) | The list sheet: groups by age, bought ticks, cart button, share step |
| `shareText()`, `shareUrl()`, `enc()`, `dec()` | The text that is sent and the list encoding in the link |
| `enhanceCards()`, `cardsCss()`, `syncCards()` | Age pages: restyles the page's own `li.gg2-item` cards, adds Save, the top banner, the bottom cart block, the sidebar box |
| `enrichSchema()` | Age pages: turns the page's ItemList into Product and Book items |
| `planRow()`, `planNext()` | The "Your Christmas plan" row in the list (reads `rtt-plan-v1`) |

Browser storage (all in the visitor's browser, no account, no backend):

| Key | Holds |
|---|---|
| `rgs_list_v1` (localStorage) | The list: `[{t: title, p: "/go/<ASIN>" or "/go/pick/<id>", a: age 1 to 10, b: 1 when bought}]`, at most 40 |
| `rgs_for_v1` | Who the list is for (letters, spaces, `'`, `&`, `-`, `.`, 30 characters) |
| `rgs_last_v1` | Last search, kept 30 days, for the welcome back strip |
| `rgs_coach_v1` | Set once the first-save coach has been shown |
| `rgs_from` (sessionStorage) | `plan` or `live`: where this visit came from. Every gift event then carries `entry` |
| `rtt-plan-v1` | The planner's own plan. The widget only reads it |

Share link: `/best-christmas-gifts-for-kids?list=<base64url of [[title, id, age]]>&for=<name>#my-list`. Only gifts
not yet bought are shared.

### Planner and Christmas Live (Worker `rtt-hreflang`)

| File | Function | What it does |
|---|---|---|
| `worker/src/plan-core.js` | `giftHtml(where)` | Gifts card in the plan. States: `start`, `train`, `list`, `done` |
| | `giftAges()` | One-tap age buttons from Plan it for me's "who's coming" (`plan.who`) |
| | `giftDeadlineHtml()` | "Order gifts by" row under the December strip (`RTT_PLAN_CONFIG.giftBy`, default `12-17`) |
| | `giftShareQs()`, `shareTxt()`, `giftShareToggle()` | Wish list in the plan's share link (`&gl=`, `&gf=`) with the "Include my gift list" switch |
| | `sharedGiftHtml()` | "Gift ideas for Emma" card for the person who opens a shared plan |
| `worker/src/livelink.js` | `liveGifts(html)`, `LIVE_GIFTS_HTML` | Gift card under the header on Christmas Live; hides the top ad slot there |

`plan-core.js` is one JavaScript string inside a template literal: no backticks and no `${` in anything you add.
The planner is in 15 languages; the gift pieces are English only (`giftOn()`), like the guides.

### Phone speed of the hub (Worker `rtt-hreflang`, Dec 13 2026)

`worker/src/giftperf.js` (`giftPerf`, run in `discover()` right after `siteDiet`), test `worker/test/giftperf.test.mjs`.
It deploys with the Worker on merge, no upload. On the hub only: the hero photo's `fetchpriority="high"` moves to a
preload limited to `(min-width:821px)` (on phones the photo is a screen below the fold); the bands `#ages`,
`#top-picks`, `#categories`, `#how-to-pick`, `#story`, `#faq` and the site footer get `content-visibility:auto` with
placeholder heights measured at 390, 412, 768 and 1280px. On the hub and every `/gift-guides/` page: the cookie
banner's language check runs once (the same rewrite `mdPerfFix` makes on `/christmas-events/`). If you add a band to
the hub, give it an id and a height in `SIZES`, or leave it out. If a band's height changes a lot (new rows), update
its numbers: the reader never sees a jump either way (`auto` keeps the real height once drawn), but a close guess keeps
the scroll bar honest.

### Gift API, data, Squarespace

| What | Where |
|---|---|
| Search, box, redirect | `gifts/worker/src/index.js`: `handleSearch`, `handleBox`, `handleGo`, `parseQuery` |
| Tables | `gifts/schema.sql`, all prefixed `gift_`, in D1 database `rally-events`. See gift-search.md "Tables" |
| Data loads | `gifts/demand/*.sql`, loaded with `wrangler d1 execute` (commands in gift-search.md) |
| Hub page | Squarespace page "Christmas Gift Guides", one HTML code block (classes `rh-*`). Not in this repo; `gifts/hero/` has the hero and live strip |
| Age guides | Squarespace collection "Gift Guides", id `6aea5cd5e1c4d04d8d2f432d`. Card markup is `ol.gg2-list > li.gg2-item` |

## 4. Recipes

### A. Change the widget

1. Branch from `origin/main`. Edit `gifts/public/inject.js`.
2. `node --check gifts/public/inject.js`, then the tests in section 5.
3. Update `docs/gift-search.md` (and `gifts/img/README.md` if the release needs a note). Open the PR.
4. When GitHub says `true` and `clean`, ask Matt to merge and give him the upload command from section 2.
5. After he says it is uploaded, check the live page (section 7).

### B. Put a Save button on a new kind of card

Any button with `data-heart data-p="/go/<ASIN>" data-t="<title>"` works. Add `data-lbl="1"` for the "Save" label
or `data-lbl="long"` for "Save to my list". Call `syncHearts()` after inserting it. Clicks need a handler that calls
`toggle(title, p, surface, age)`: inside `#rgs` and `.gg2-list` one exists already; elsewhere add your class to the
document click handler in `initList()` (see `.rgb-save`).

### C. Change the Gifts card in the planner

Edit `giftHtml()` in `worker/src/plan-core.js`, add assertions to `worker/test/plan.test.mjs`
(`cd worker && npm ci && node test/plan.test.mjs`). No upload: it deploys with the Worker on merge. Matt's rule,
tested: on every page type the card routes to the gift page and the Amazon cart link carries our tag. A book-only
card on city guides was tried and undone the same day (#562, #564).

### D. Change the Christmas Live card

Edit `LIVE_GIFTS_HTML` in `worker/src/livelink.js`; keep it ASCII (use entities such as `&rsquo;`). Test with
`node worker/test/livelink.test.mjs`. The card is hidden for ad-free pass holders and in owner preview
(`html.rtt-adfree`), so check it in a private window.

### E. Edit the hub page text, headings or FAQ

Squarespace admin, Pages, search "best christmas gifts", open "Christmas Gift Guides", Edit, select the code block,
pencil. The editor is CodeMirror 6. Read the text from the editor view, change it with one `dispatch({changes})`,
check that every JSON-LD block still parses, Save. Save the old source first (the last one is in the admin browser's
localStorage as `rtt-hub-src-backup-20261204c`). A FAQ lives twice: as `<details>` in the page and as a `Question`
in the FAQPage JSON-LD. Change both. Anything in Kelsey's voice goes to Matt for her to read.

### F. Change SEO titles and descriptions

- Hub: Page settings, SEO.
- Age guides: `GET` then `PUT /api/content/blogs/6aea5cd5e1c4d04d8d2f432d/text-posts/<item id>` on the admin origin
  with the full item and header `X-CSRF-Token` set to the `crumb` cookie; list items with `/gift-guides?format=json`.
- Record old and new values in `docs/gift-seo-changes.md` in the same PR. Use Search Console data (Supermetrics,
  data source `GW`, account `sc-domain:rallytakesthetrain.com`). Its title and description fields fail with "Exceeded
  max number of URLs": read those from the live page.

### G. Add or approve gifts

See gift-search.md: "Approved picks", "Christmas books and Christmas Eve box picks", "Changing or testing it".
Kelsey approves picks in a review sheet before anything shows.

### H. Redirect a retired guide

Squarespace, Settings, Developer Tools, URL Mappings: `/old -> /new 301`, appended to the list. A mapping only
works when no live page exists at the old address, so the old page must be unpublished first. Ask Matt before
unpublishing anything.

## 5. Check your work before the PR

```
node --check gifts/public/inject.js
cd worker && npm ci && cd ..
node gifts/test/widget-list.test.js        # list, share step, plan row, tracking
node gifts/test/widget-hub.test.js         # hub finder and extras
node worker/test/plan.test.mjs             # planner, including the gifts card
node worker/test/livelink.test.mjs         # Christmas Live card
python3 -I gifts/test/visual/hub_flow.py        # screenshots at 390 and 1280px (Playwright)
python3 -I gifts/test/visual/share_by_name.py
python3 -I gifts/test/visual/plan_row.py
```

The visual scripts use a small stand-in page and a stubbed API, so they never touch the live site. For a faithful
age page, save a real one first: fetch its raw HTML (Firecrawl `rawHtml`), then remove what the live widget already
added (`#rgs`, `#rgs-bar`, `#rgs-toast`, `#rgs-dr`, `#rgs-coach`, the `#rgs` style tags) before injecting your copy,
and hide the site's own pop-ups (`#ke-gate`, `#rxp`), which sit on top of the buttons.

For every change, at 390px and at desktop width: no sideways scroll, every button at least 44px tall, no script
errors, and on age pages the Product schema still comes out (12 items on the age 9 guide).

## 6. Rules that are easy to break

1. **A merged PR is not a release** for the widget. Say so, and give the upload command.
2. **Never search the API to fill a default view.** Every call is logged in `gift_searches`, which is Kelsey's list
   of what shoppers want. Instant picks come from the page's own board for that reason.
3. **Amazon links:** `rel="sponsored nofollow noopener"`, the tag `rallytakesthe-20`, and the Associates line next
   to any cart link. No prices stored. Cart link: `amazon.com/gp/aws/cart/add.html?AssociateTag=...&ASIN.1=...`.
   Picks without an ASIN (`/go/pick/<id>`) cannot go in the cart.
4. **The list is private to the browser.** Anything that sends it somewhere needs a visible choice (the planner's
   "Include my gift list" switch). Bought gifts are left out of shares.
5. **Do not add words in Kelsey's voice without flagging them.** She reads them before they stay.
6. **Class names collide.** The widget's CSS is global under `#rgs`. A new `.st` once restyled the countdown strip.
   Grep for a class before you use it.
7. **`font:` shorthand with `inherit` is invalid** and drops the whole rule. Set weight, size and family apart.
8. **The widget re-renders on every list change.** Never keep state in the DOM of `#rgs-dr`; inputs there update
   on `input` without calling `render()`.
9. **Ads off hides things.** Owner preview and pass holders have `html.rtt-adfree`. The house banner script renames
   the ad slot it fills, so hide by position as well as by class (see `liveGifts`).
10. **English only** for gift pieces in the planner. Do not add language-pack keys for them.
11. **Page changes go through the Worker or the page's own code block**, never a new sitewide code injection.
12. **Voice on pages:** no dashes as punctuation, no exclamation marks, never the word "magical".

## 7. Check the live site

- Hub: reload twice, then in the console `document.querySelectorAll('#rgs .stl li').length` is 11 and
  `document.querySelectorAll('.rgb-save').length` is 11. Search "7 year old who loves science": 12 results, each
  with a Save button, a budget row and the list banner.
- Age guide (`/gift-guides/best-christmas-gifts-for-9-year-olds`): `.gg2-list` has class `rgc`, 12 `.rgc-save`
  buttons, `#rgc-top` and `#rgc-bot` exist, 12 Product items in the JSON-LD.
- List: save two gifts, open the list, tick one, check the cart button counts one, open the share step and type a
  name. Remove what you saved afterwards: the browser is Matt's.
- API: `fetch('/api/gifts/search?q=barbie')` returns results.
- Planner: open the plan on a train ride page; the Gifts card is under the events.
- Christmas Live: in a private window the gift card is under the header and no banner sits between it and the globe.

## 8. Open work (pick one, claim it, PR it)

| Task | Notes |
|---|---|
| Re-pull Search Console for the hub and the 80 age guides, about December 18 | Compare click-through and position with the numbers in gift-seo-changes.md |
| Real phone check of the hub, the list sheet and the share text | Only tested in a desktop browser at phone width |
| "Most saved this week" row on the hub | Needs a new endpoint in `rally-gift-hub` (saves are not logged server side today) and a Worker deploy by Matt |
| Christmas Live card: the "gift guides · N days to go" line wraps to two lines on desktop | Small CSS fix in `LIVE_GIFTS_HTML` |
| Decide whether pass holders should see the Christmas Live card | Hidden for them now; Matt has not decided |
| Black Friday and Cyber Monday guides | 15 mappings were added December 4. Check which old pages are still published before assuming they redirect |
| Creators API | Live once deployed (Dec 14 2026): photos, live prices and stars on results, age guides, the #1 row and the list; hourly cron refresh. Next: resolve the 195 picks to ASINs (gift-search.md "Creators API") |
| Translate the gift pieces in the planner | Only if the gift guides themselves are translated first |

## 9. History, shortest form

December 4, 2026, in order: Product schema and live strip (#535); equal-size age cards, Save on every card, list
CTAs and the SEO record (#541); labeled Save, steps banner, first-save coach, always-on list button (#546); instant
picks, welcome back, budget refine, another child, list as a checklist (#548); polish (#549); share by name and the
phone layout pass (#553); hub SEO record (#556); Gifts card in the planner (#558); wish list in the plan share, gift
day, pre-filled ages (#560); book-only card on city guides (#562), undone (#564); Christmas Live gift card (#566) and
its banner fix (#567).
