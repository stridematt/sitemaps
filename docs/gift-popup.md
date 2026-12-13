# The Christmas gift pop-up (Dec 13 2026)

Matt: "let's build a sitewide pop up that shows after 10 seconds that say gift the book Rally Takes The Train for
Christmas. Make it beautiful and link to amazon. Also have kindle link and see the book for free on Kindle plus
https://www.amazon.com/gp/kindle/ku/gift_landing and link to our amazon affiliate on all."

It replaces the email pop-up (v10), turned off the same day ([popup.md](popup.md)).

## What a visitor sees (English pages)

Ten seconds after the page is read, a card opens over a dimmed page: a bottom sheet on phones, a centered card on
computers.

- The book's cover, tilted, on a dark green panel with snow and a gold ticket edge, and a red "Christmas gift" ribbon.
- "From our family to yours", then the headline **Gift Rally Takes the Train this Christmas**.
- Two lines: the corgi picture book Kelsey wrote in memory of her mom; hand painted in watercolor, for little ones up
  to age 5 and their grandparents.
- **Gift the book on Amazon** (red, the paperback, `amazon.com/dp/B0BLJG8VKL`).
- **Get it on Kindle**, "See inside for free" (`amazon.com/dp/B0HN8Z34LP`; the free part is Amazon's free sample).
- **Gift Kindle Unlimited** (`amazon.com/gp/kindle/ku/gift_landing`).
- "Not now", and Amazon's required line: "As an Amazon Associate we earn from qualifying purchases."

Every link carries `tag=rallytakesthe-20`, opens in a new tab, and is `rel="sponsored noopener"`. Each also has
`utm_source=rallytakesthetrain&utm_medium=popup&utm_campaign=christmas_gift_<paperback|kindle|kindle_unlimited_gift>`.

## When it shows, and when it does not

- 10 seconds after the page is ready (`delaySeconds`). A timer only: nothing opens because of scrolling.
- It waits (checking every 4 seconds) while something else is open: an outbound email gate, the ad-free offer, a
  Squarespace pop-up or cart, any other dialog. It also waits while the tab is in the background.
- Once a visit. Closing it (X, "Not now", Escape, a click outside the card) snoozes it 3 days, the second time 10
  days, the third time for good. A click through to Amazon stops it for that browser.
- Never on cart, checkout, account, shop or ad-free pages, in kids mode, or on pages in other languages (the links are
  the English edition).
- It retires itself on Dec 26 2026 (`showEnds`), because the words say Christmas.

## Where things are

| Part | Where |
|---|---|
| Script | `worker/src/giftpop/giftpop.js`, built into `giftpop-assets.js` by `node worker/scripts/build_giftpop.mjs`, served at `/rtt/giftpop.<hash>.js` (a year of cache, about 4 KB compressed), added to `<head>` of every page by `giftpopInject` (siteDiet and trainDiet in `index.js`) |
| Links, tag, delay, end date, snooze | `CFG` at the top of `giftpop.js` |
| Cover | the 1200px cover already on Squarespace, through Cloudinary at 520px |
| Analytics | GA4 `G-XZGK9M350Q` and the dataLayer (`rgp_<name>`): `giftpop_view`, `giftpop_click` (`destination`, `link_url`, `store`), `giftpop_dismiss` (`method`, `close_count`). No Meta, TikTok or Google Ads pixels. Purchases show in Amazon Associates under the tag |
| Browser storage | `rgp-seen` (this visit), `rgp-closes`, `rgp-snooze`, `rgp-clicked` |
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
