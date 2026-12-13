# The Christmas gift pop-up (Dec 13 2026)

Matt: "let's build a sitewide pop up that shows after 10 seconds that say gift the book Rally Takes The Train for
Christmas. Make it beautiful and link to amazon. Also have kindle link and see the book for free on Kindle plus
https://www.amazon.com/gp/kindle/ku/gift_landing and link to our amazon affiliate on all."

It replaces the email pop-up (v10), turned off the same day ([popup.md](popup.md)).

## What a visitor sees (English pages), version 3

Matt, after version 2: "make it better. and convert more mobile optimize it. when they click it have it just hide in
the bottom right of the screen like it did on the last pop up ... find the perfect time to show it the first time and
then show it a second time once they are engaged on the site."

**The card** (a bottom sheet on phones, a centered card on computers; the order button stays pinned in view while the rest scrolls):

- **The urgency bar** on top (red, pulsing dot): "12 days until Christmas. Order today, get it before Christmas". The
  number counts down by itself. The X is in this bar.
- **The cover beside the headline** on the green panel: five stars, Reedsy Discovery "Must Read", then **Order Rally
  Takes the Train today, get it before Christmas**.
- Two lines about the book, then **Who is on your list?** with six chips so the reader thinks of a person: Grandkids,
  Toddlers and preschoolers, Kids who love trains, Dog and corgi lovers, A new baby, Grandparents (`WHO`).
- **Look inside: read the first 7 pages** (Matt: "add the preview of the book from the home page where they can scroll
  through it in the pop up"). The same seven pages as the homepage's "Turn a few pages with Rally", side by side: swipe
  on a phone, arrows on a computer, each page large enough to read, numbered "1 of 25". The last slide says "That is 7
  of 25 pages. See who is waiting at the station" with an **Order the book** button (the paperback, or Kindle from Dec
  22; `utm_campaign=christmas_gift_preview_end`). On phones the pages come first, right under the headline, at
  84% of the screen; a tap on a page turns it, dots show where they are, and the pages give one small nudge when the
  card opens so it is plain they turn. The images are the homepage's own files at the homepage's own size (Cloudinary
  `w_1000`, so already in the browser's cache from there), with a `w_640` copy for small, plain screens. Pages after the second load only when reached. The page list is
  `CFG.pages` in `giftpop.js`; if the homepage pages change, change them there. GA4: `giftpop_preview` the first time
  someone turns a page, `giftpop_preview_end` when they reach the last slide, and `giftpop_click` with `destination` `preview_end`.
- **The Reedsy review** quote (the one the homepage uses), Kathryn Bettendorf, Reedsy Discovery.
- **Order today on Amazon** (red, the paperback, `amazon.com/dp/B0BLJG8VKL`), pinned to the bottom of the card on small
  screens so it is always in view.
- **Get it on Kindle**, "See inside for free" (`amazon.com/dp/B0HN8Z34LP`; Amazon's free sample) and **Gift Kindle
  Unlimited** (`amazon.com/gp/kindle/ku/gift_landing`).
- "Not now", "Amazon shows your delivery date at checkout", and Amazon's required Associates line.

**The corner tab.** Closing the card (X, "Not now", Escape, a tap outside, or a pull down on phones) is not a "no": the
card tucks into a small tab in the bottom right corner: the cover, "Gift the book", "12 days until Christmas". Tapping
the tab opens the card again, as often as they like. The tab follows the visitor from page to page and sits above
anything else pinned to that corner. Only the tab's own X sends it away (3 days, then 10, then for good).

**From Dec 22 (`orderBy`)** a paperback may not arrive in time, so the card stops promising it: the bar says "The
Kindle edition arrives today", the headline becomes "Still need a gift? Send Rally Takes the Train today", and the red
button is the Kindle edition. Move `orderBy` if Amazon's delivery dates say otherwise.

Every link carries `tag=rallytakesthe-20`, opens in a new tab, and is `rel="sponsored noopener"`. Each also has
`utm_source=rallytakesthetrain&utm_medium=popup&utm_campaign=christmas_gift_<paperback|kindle|kindle_unlimited_gift>`.

## When it opens by itself: twice a visit at most

| | When | Why |
|---|---|---|
| First | 8 seconds on the page and scrolled 15% of it, or 15 seconds whatever happens (`firstSeconds`, `firstScroll`, `firstMax`) | Early enough to reach most visitors, late enough that they have started reading; the scroll shows they are staying |
| Second | on a later page of the visit, after 10 seconds there; or on the same page 45 seconds after tucking it away and half way down it; or, on computers, when the mouse heads for the browser tabs (`againPageSeconds`, `againSeconds`, `againScroll`) | These are the moments a visitor has shown they like the site. The headline changes to "Still thinking of someone?" |

- These are starting values, not measured ones. `giftpop_view` carries `popup_trigger` (first, again, exit_intent,
  tab), `show_number`, `scroll_pct` and `time_on_page_s`, so GA4 can show which showing earns the clicks; tune from that.
- It waits while something else is open (an email gate, the ad-free offer, a Squarespace pop-up or cart, any dialog),
  while the visitor is typing in a field, and while the browser tab is in the background.
- Never a third time by itself; the corner tab is there instead. A click through to Amazon ends it for that browser.
- Never on cart, checkout, account, shop or ad-free pages, in kids mode, or on pages in other languages.
- It retires itself on Dec 26 2026 (`showEnds`).

## Where things are

| Part | Where |
|---|---|
| Script | `worker/src/giftpop/giftpop.js`, built into `giftpop-assets.js` by `node worker/scripts/build_giftpop.mjs`, served at `/rtt/giftpop.<hash>.js` (a year of cache, about 4 KB compressed), added to `<head>` of every page by `giftpopInject` (siteDiet and trainDiet in `index.js`) |
| Links, tag, delay, end date, snooze | `CFG` at the top of `giftpop.js` |
| Cover | the 1200px cover already on Squarespace, through Cloudinary at 520px |
| Analytics | GA4 `G-XZGK9M350Q` and the dataLayer (`rgp_<name>`): `giftpop_view` (`popup_trigger`, `show_number`), `giftpop_click` (`destination`, `link_url`, `store`), `giftpop_minimize` (`method`), `giftpop_tab_open`, `giftpop_dismiss` (`close_count`). No Meta, TikTok or Google Ads pixels. Purchases show in Amazon Associates under the tag |
| Browser storage | this visit (sessionStorage): `rgp-shows`, `rgp-tab`, `rgp-tab-at`, `rgp-p1`, `rgp-pages`; this browser (localStorage): `rgp-closes`, `rgp-snooze`, `rgp-clicked` |
| Tests | `worker/test/giftpop.test.mjs` (in CI) |

## Changing it, turning it off

- Words, links, timing: edit `giftpop.js`, run `node worker/scripts/build_giftpop.mjs`, then
  `node worker/test/giftpop.test.mjs`.
- Off: `GIFTPOP_ON = false` in `worker/src/giftpop/index.js`. Pages stop loading the script, and pages cached with it
  get an empty file.

## Open questions for Matt

- "See the book for free on Kindle" is worded as "See inside for free" (the free sample every Kindle page has). If the
  book is enrolled in Kindle Unlimited, the line can say "Read it free with Kindle Unlimited" instead.
- Merge the pop-up off PR (#1188) first or together with this one, so the email bar and this card never show on the
  same page.
