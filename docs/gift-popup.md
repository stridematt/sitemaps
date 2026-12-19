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
- **The book that inspired this site** (Matt, Dec 13: blend the homepage's line about the book with the opening of
  /our-story): "Kelsey's mom talked about this story for years. She passed away in 2021 before she could write it, so
  Kelsey wrote it for her, in memory of her parents and of Rally, our real corgi. Rally rides the train up the coast to
  his grand-paw-rents and finds his courage in a dark tunnel. A 5-minute rhyming read-aloud, painted in real
  watercolor." Told as "we", not as a quote from Kelsey. **Read our story** opens /our-story in the same tab; the card
  tucks into the corner tab and comes along (GA4 `giftpop_link`, not a click to Amazon and not a "no").
- **Who is on your list?** with six chips so the reader thinks of a person: Grandkids,
  Toddlers and preschoolers, Kids who love trains, Dog and corgi lovers, A new baby, Grandparents (`WHO`).
- **Look inside**: the homepage's book ("Turn a few pages with Rally"), with its page curl (Matt, Dec 13: "i want the
  book preview to flip like a book and look exactly like it does on the home page with the pages peeling and
  everything"). It is the homepage's one-page phone form, because the card is narrow: the title page, pages 1 to 7 and a
  last page, one at a time (the cover is in the card's header, so the book does not repeat it). Turning a page peels its corner from the bottom right up and over to the left, with the
  back of the paper, the light on the curl and the shadow on the page below. The curl code is the homepage's own
  (same maths, same shading, 1.15 seconds a turn), copied into `wire()` in `giftpop.js`.
  - It opens on the **title page** (Rally's portrait under the hand-lettered title, the homepage's own image), rests
    there 2.2 seconds (`titleSeconds`), **turns that page by itself** to page 1, then lifts the corner of page 1 once
    as an invitation: the homepage's sequence (Matt, Dec 13: "for the first page have it be like the homepage and make
    this the first. also make the first page auto turn"). It waits until the book can be seen (on phones, after Look
    inside), stops if they touch the book first, and does nothing for people who ask for reduced motion. GA4 does not
    count it as a page turned.
  - Turn by tapping the page (right two thirds forward, left third back), swiping, the round arrow buttons, or the left
    and right arrow keys. The label under the book reads "Page 2 of 7".
  - The last page: "That is 7 of 25 pages. See who is waiting at the station" and **Order the book** (the paperback,
    or Kindle from Dec 22; `utm_campaign=christmas_gift_preview_end`).
  - Same image files and size as the homepage (Cloudinary `w_1000`, `w_640` for small plain screens). Only the pages
    about to be seen are loaded.
  - People who ask for reduced motion get the pages switching with no curl. Pages out of sight are hidden from screen
    readers and the keyboard.
  - GA4: `giftpop_preview` on the first turn, `giftpop_preview_end` on reaching the last page, `giftpop_click` with
    `destination` `preview_end`.
  - Not carried over from the homepage: the two-page spread and the closed cover that slides open (they need a wide
    screen), and the row of thumbnails. If the homepage pages change, update `CFG.pages` here.
- **Two reviews, side by side to swipe through** (Matt, Dec 13: "instead of stacking let them scroll reviews"; the
  next one peeks in from the right, dots under them, arrow keys work; add more in `REVIEWS` in `giftpop.js`; GA4
  `giftpop_reviews` on the first swipe): Kirkus Reviews, "The view from the train as it approaches the tunnel's end, emerging from darkness, is
  an artistic triumph." (Matt, Dec 13; credited by name, with no link, at his request), then the Reedsy quote the
  homepage uses, Kathryn Bettendorf, Reedsy Discovery. The header keeps Reedsy's five stars and "Must Read".
- **Order today on Amazon** (red, the paperback, `amazon.com/dp/B0BLJG8VKL`), pinned to the bottom of the card on small
  screens so it is always in view.
- **Read it free on Kindle**, "Included with Kindle Unlimited" (`amazon.com/dp/B0HN8Z34LP`; Matt, Dec 13: the book is
  in Kindle Unlimited, so members read it free) and **Gift Kindle Unlimited** for people who are not members
  (`amazon.com/gp/kindle/ku/gift_landing`, the link Matt gave; the affiliate tag is on it).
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
| First | counted from when the page started loading: 7 seconds if they have scrolled a little (300 pixels, or 15% of a short page), or 10 seconds whatever happens; never in the first 3 seconds after the script arrives (`firstSeconds`, `firstScrollPx`, `firstScroll`, `firstMax`, `firstMin`) | Early enough to reach most visitors, late enough that they have started reading; the scroll shows they are staying |
| Second | on a later page of the visit, after 10 seconds there; or on the same page 45 seconds after tucking it away and half way down it; or, on computers, when the mouse heads for the browser tabs (`againPageSeconds`, `againSeconds`, `againScroll`) | These are the moments a visitor has shown they like the site. The headline changes to "Still thinking of someone?" |

- These are starting values, not measured ones. `giftpop_view` carries `popup_trigger` (first, again, exit_intent,
  tab), `show_number`, `scroll_pct` and `time_on_page_s`, so GA4 can show which showing earns the clicks; tune from that.
- It waits while something else is open (an email gate, the ad-free offer, a Squarespace pop-up or cart, any dialog),
  while the visitor is typing in a field, and while the browser tab is in the background.
- Never a third time by itself; the corner tab is there instead. A click through to Amazon ends it for that browser.
- **Every language** (Matt, Dec 13: "i also want it shown on all pages and all languages (you dont need to translate it)
  outside of christmas trains"). The card is in English everywhere and marked `lang="en"`. Pages in other languages
  still have the older email pop-up (v8, Squarespace footer): the gift card waits while that is open, and if it opens
  while the gift card is up, the gift card steps aside into the corner tab.
- Never on cart, checkout, account, shop or ad-free pages (buying and account pages), or in kids mode. Pages
  Squarespace serves without the Worker (its own 404 page) do not get it either.
- Never on the Christmas train pages (Matt, Dec 13: "dont show pop up on christmas trains pages"): `/christmas-train-rides`
  and everything under it (rides, states, metros, weekend pages), `/blog/christmas-train-ride-*`,
  `/christmas-trains-europe` and `/santa-trains-uk` and their pages, and the train pages in other languages
  (`/weihnachtszuege`, `/adventzuege`, `/trains-de-noel`, `/treni-di-natale`). No card and no corner tab there; the tab returns on
  the next page that is not a train page. `GIFTPOP_TRAINS` in `worker/src/giftpop/index.js` (the same test is in
  `giftpop.js`). Train museum guides keep it.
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

## QA, Dec 13 2026 (accessibility and phones)

Checked on the build with the page preview, at 390, 320 and 1280 pixels wide and a phone on its side (844 by 390).

| Check | Result |
|---|---|
| axe-core, WCAG 2.0, 2.1 and 2.2 A and AA rules plus best practices, card open and tucked into the corner tab | 0 violations at every size |
| Keyboard | Tab walks close, pages, arrows, the three Amazon links, Not now, and stays inside the card; every stop has a visible focus ring; Escape tucks it away and puts focus on the corner tab; Enter on the tab reopens it |
| Screen readers | a labelled dialog; the page behind is inert; every book page has alt text with the words on the page; links say they open Amazon in a new tab; stars are "5 out of 5 stars" |
| Colour contrast | all text passes AA (white on the red and green, red and grey on the cream) |
| Reflow | nothing runs off the side at 320 pixels |
| Motion | the nudge and transitions are off for people who ask for reduced motion |

Fixed in this pass:
- tap targets under 44 pixels ("Not now", the page arrows, the corner tab's X) are now 44;
- the pulsing dot in the countdown bar pulsed forever; it stops after three pulses (WCAG 2.2.2: nothing moves by
  itself for more than five seconds);
- small print and button captions raised from 11 and 11.5 to 12 pixels;
- the pinned order button clears the iPhone home bar, and the card scrolls so the button never covers the item the
  keyboard is on (WCAG 2.4.11);
- card height follows the phone's real visible height (`dvh`), so the browser's address bar never hides the button;
- buttons give a small press response, and double-tap zoom is off on them.

Not checked: a real phone with VoiceOver or TalkBack, and the pull-down gesture.

Open design question: on phones the first showing covers most of the screen 8 to 15 seconds after landing. Google's
guidance treats pop-ups that cover the main content on a phone as intrusive for visitors arriving from search. If that
matters more than the extra sales, show only the corner tab first on phones and keep the full card for a tap and for
the second showing.

## With the Christmas Live bell on phones (QA, Dec 13 2026)

Tested with the real bell script (`worker/src/bell/`) and this pop-up on one page, at 390 and 320 pixels wide.

What the bell does on a phone: it sits bottom left; on a first visit (once every 12 hours) it opens a slim strip
across the bottom about 2 seconds in ("Live: new videos every day", Watch), which stays until closed; a press on the
bell opens its full card.

| Moment | Before | Now |
|---|---|---|
| The bell's strip is open when the gift card is due | the gift card waited for it, and the strip never closes by itself, so on most first visits the gift card never showed | the gift card opens over the strip at its usual time (8 to 15 seconds) |
| The bell's full card is open | the gift card could open on top of it | the gift card waits, then gives the visitor 8 seconds after it is closed (`afterOtherSeconds`; the same pause after an email gate or typing) |
| The gift card is open, or was just tucked away | the bell could ring and open a follow-up card the moment ours closed | the bell holds its own cards while ours is open and for 30 seconds after (`bellHoldSeconds`, through the bell's own `data-rtl-hold` check) |
| Corner tab and the bell's strip | the tab sat behind or on the strip | the tab rests just above the strip, and drops back to the corner when the strip is closed |
| Corner tab and the bell, same row | on a 320 pixel phone the tab touched the bell | the tab always leaves the bell its corner (at least 10 pixels apart), with smaller text on the narrowest phones so nothing is cut off |
| Corner tab and the bell's full card or label | the tab floated on top of the bell's card | the bell's card and label are on top (the tab's layer is just under the bell's) |

Not checked: the live site on a real phone, where an anchor ad or the plan bar can share the bottom edge too (the tab
and the bell each move above those by themselves).

## "It didn't show for me" (Dec 13 2026)

Checked live: the loader is on every page tried (home, our story, events hub, trains, gifts, coloring pages, blog and
more) and the card opened in a fresh visit, but 16 to 19 seconds after the page started loading. Two reasons: the clock
started when the script arrived (a few seconds in), and "scrolled 15%" is thousands of pixels on the long guides, so it
always fell through to the 15 second limit. Now the clock starts with the page, 300 pixels counts as scrolled, and the
limit is 10 seconds.

To check it yourself at any time, add `?rgp=show` to any English page address: it clears what this browser has stored
for the pop-up and opens the card at once.

Why it can still stay away for one person:
- they pressed the X on the corner tab (3 days, then 10, then for good) or clicked through to Amazon (for good);
- it already opened twice in this visit (then only the corner tab shows);
- the page is inside another page (the Squarespace editor's preview), not English, or one of the skipped pages;
- something else is open: an email gate, the ad-free offer, the bell's full card, or they are typing.

## Google Analytics (checked Dec 13 2026)

- Events reach GA4 property 557888753 (`G-XZGK9M350Q`): Realtime showed `giftpop_view` 100 times in 30 minutes.
- **`giftpop_click` is a key event** (created Dec 13 2026 in Admin, Events; counted once per event, no default value).
  It fires on every click to Amazon from the card: the paperback, Kindle, Kindle Unlimited gift and the last slide of
  the page preview.
- To split clicks in reports without new setup, the event carries the property's existing custom dimensions:
  `placement` (`giftpop_paperback`, `giftpop_kindle`, `giftpop_kindle_unlimited_gift`, `giftpop_preview_end`), `store`
  (`amazon`), `engagement_type` (first, again, exit_intent, tab, forced), `show_number`, `lead_source` (`christmas gift
  pop-up`). `destination` and `popup_trigger` are sent too but are not registered dimensions.
- A browser with `rtt_notrack` set (Matt's own) sends nothing, so the owner's testing is not counted.
- Not key events, by design: `giftpop_view`, `giftpop_minimize`, `giftpop_tab_open`, `giftpop_dismiss`,
  `giftpop_preview`, `giftpop_preview_end`, `giftpop_link` (Read our story).
- Sales themselves are in Amazon Associates (tag `rallytakesthe-20`), not GA4.

## How many pages they flip through (GA4, Dec 13 2026)

Matt: "i want to see how many pages they flip through in google analytics."

| Event | When | Parameters |
|---|---|---|
| `giftpop_page_turn` | each page of the preview the first time it comes up in that page view (going back and forward again does not count twice) | `method`: `page_2` ... `page_7`, then `last_page`; `page_number` and `value`: 2 to 8 |
| `giftpop_preview_done` | once when the card closes (or they leave, or click to Amazon) if they turned at least one page | `method`: `read_2_pages` ... `read_7_pages`, `read_all_7` (reached the last page); `pages_read` and `value`: 2 to 7 |

`method` is a custom dimension the property already has, so no GA4 setup is needed.

Reading it in GA4 (Explore, free form; rows: the `method` dimension; values: Event count):
- filter Event name = `giftpop_page_turn`: how many people reached page 2, page 3 ... the last page (the drop-off page by page);
- filter Event name = `giftpop_preview_done`: how far each reader got (how many stopped at 2 pages, 3 pages ... read all 7);
- compare with `giftpop_view` for how many saw the card and never turned a page. Page 1 is showing when the card
  opens, so it has no event of its own.

## Layout by screen (Dec 13 2026, evening)

Matt: "the desktop version just looks long. make it more rectangle and square. make it smaller on mobile so it is
expandable if they are interested so it is less intrusive. optimize for tablet too."

| Screen | What opens |
|---|---|
| Phones (up to 719 pixels wide, or any screen up to 520 pixels tall, so a phone on its side too) | **A small sheet** across the bottom, about a fifth of the screen: the countdown bar, the cover, "Gift Rally Takes the Train this Christmas", Reedsy's five stars, **Order on Amazon** and **Look inside**. Nothing is dimmed or locked: the page behind scrolls and works as before. **Look inside** (or pulling the sheet up) opens the whole card; the X (or pushing it down) tucks it into the corner tab. A tap on the corner tab opens the whole card at once. |
| Tablets upright (720 to 919 pixels) | the whole card, one column, 600 pixels wide, book 400 |
| Tablets on their side and computers (920 pixels and wider) | **a wide card, 960 by 600**: the book on the left on its own panel, and on the right the headline, the story, who it is for, the reviews and the order buttons (that column scrolls a little; the order button stays pinned). The small cover is left out there because the book is beside it. |

- The small sheet is a plain region, not a dialog: it takes no focus and traps nothing. Opening it makes it the dialog.
- GA4: every event carries `popup_state` (`small` or `full`); `giftpop_expand` when the small sheet is opened. A click
  on the small sheet's order button is a `giftpop_click` like any other.
- This also answers the open question in the QA section above: on phones the first showing no longer covers the page.
- Checked at 1440x900, 1280x720, 1024x768, 768x1024, 390x844, 320x568 and 844x390: the order button is in view on every
  one without scrolling, and axe-core finds no violations in the small sheet, the opened card or the corner tab.

## Wording, Dec 13 2026 late

Matt: "instead of 12 days to christmas. 12 days until christmas. also add more urgency so that it says order now so that
it arrives before christmas." Where earlier sections of this page quote the older words, these are the current ones:
- countdown bar: "12 days until Christmas. **Order now so it arrives before Christmas**"
- headline: "Order Rally Takes the Train **now so it arrives before Christmas**" (second showing: "Still thinking of
  someone? Order Rally Takes the Train now so it arrives before Christmas")
- order button: "**Order now on Amazon**. So it arrives before Christmas"; on the phone's small sheet: "**Order now**"
- corner tab: "Gift the book. **12 days until Christmas**" (was "12 days to Christmas"; the type is a touch smaller on
  320 pixel phones so it still fits beside the bell)
- unchanged: from Dec 22 (`orderBy`) none of the delivery wording shows, and "Amazon shows your delivery date at
  checkout" stays under the buttons.

## Phone and accessibility pass, Dec 13 2026 late

Matt: "mobile optimize it and make sure it is ada compliant." Checked on the build with the small sheet, the page-flip
book and the new wording, at 390x844, 320x568 and 844x390 (a phone on its side), in three states each: the small
sheet, the opened card, the corner tab.

| Check | Result |
|---|---|
| axe-core, WCAG 2.0, 2.1 and 2.2 A and AA plus best practices | 0 violations in all nine |
| Tap targets | all 44 pixels or more |
| Text size | nothing under 12 pixels |
| Sideways overflow at 320 pixels | none |
| Keyboard (opened card) | close, book, arrows, Read our story, reviews, the three Amazon links, Not now; focus stays inside; every stop has a visible ring; Escape tucks it away and lands on the tab |
| Small sheet | takes no focus, traps nothing, the page behind stays usable |

Fixed in this pass:
- **The order button was not pinned on small phones and phones on their side** after the card was opened: it could
  only pin inside the lower part of the card, which is off screen while the header and book fill a short screen. Now
  it pins to the bottom of the card from the first moment at every size.
- **Phones loaded the book's pictures before anyone asked for them.** The book is now built when "Look inside" is
  tapped: the small sheet loads one picture (the cover) instead of three.
- **An anchor ad would sit on top of the order button** (ads take the top layer). On phones the sheet and the opened
  card now rest above anything pinned across the bottom of the screen (measured before the page goes inert, `sit()`).
- Two labels were 11.5 pixels (now 12), and the corner tab on 320 pixel phones was 40 pixels tall (now 44).

Not checked: a real phone with VoiceOver or TalkBack. An automated scan and keyboard walk-through find most problems
but are not a full accessibility audit, and nothing here is a legal statement of ADA compliance.

## Softer timing, Dec 14 2026

Matt: "the pop up is happening too fast. i just closed it myself. make it a little softer." These replace the timings
in "When it opens by itself" above.

| | Was | Now |
|---|---|---|
| First showing, if they have scrolled | 7 seconds, 300 pixels down | **20 seconds**, 600 pixels down (or 30% of a short page) |
| First showing, regardless | 10 seconds | **30 seconds** |
| Earliest after the script arrives | 3 seconds | 5 seconds |
| Second showing, a later page | 10 seconds in | **20 seconds** in |
| Second showing, same page | 45 seconds after closing, half way down | **90 seconds** after closing, half way down |
| Second showing, mouse heading for the tabs (computers) | 5 seconds after closing | **20 seconds** after closing |
| Arrival | card slides in over 0.35 to 0.45 seconds, page dimmed 55% | card eases in over 0.6 to 0.7 seconds, page dimmed 42% |

All in `CFG` at the top of `giftpop.js` (`firstSeconds`, `firstScrollPx`, `firstScroll`, `firstMax`, `firstMin`,
`againPageSeconds`, `againSeconds`, `exitSeconds`). Clocks count from when the page started loading. `?rgp=show` still
opens it at once for checking. `giftpop_view` carries `time_on_page_s` and `popup_trigger`, so GA4 shows how the later
timing changes views against clicks.

## "Get the book" in the corner, and the book in the bell (Dec 14 2026)

Matt: "can the get the book be in the bottom right hand corner for them to see and open it. also, can we add an ad for
it as a notification permanently in the bell?"

**The corner tab is there from the start.** Three seconds after a page is ready (`tabSeconds`) the tab comes up in the
bottom right corner: the cover, "Get the book", "11 days until Christmas". It no longer waits for the card to have
been opened and closed. A tap opens the whole card (also on phones). The card still opens by itself later, on the
softer timing above; the tab steps aside while it is open and returns when it is closed. Same rules as before: its X
sends it away (3 days, then 10, then for good), a click through to Amazon ends it, and it is not on the Christmas
train pages, cart, checkout, account, shop, ad-free or in kids mode.

**The book in the bell.** Every card the Christmas Live bell opens has a standing row under its heading: the cover,
"11 days until Christmas", "Gift Rally Takes the Train", "Order now so it arrives before Christmas" and an Order
button (`bookAd()` in `worker/src/bell/bell.js`).
- It goes to Amazon with the Associates tag (`utm_medium=bell`, `utm_campaign=christmas_gift_bell`), in a new tab,
  `rel="sponsored"`. From Dec 22 it is the Kindle edition ("Read it today on Kindle").
- GA4 counts it with the pop-up's clicks: `giftpop_click` (the key event) with `placement` `bell_book`.
- Not in the short card the bell opens by itself on phones (that one is only a title and a button); it is there once
  that card is tapped open or the bell is pressed.
- The bell is on the Christmas train pages too, so the book's row is seen there inside the bell. The pop-up and the
  corner tab still stay off those pages.
- Someone who answered "No thanks" to the bell does not get the bell on later pages, so they do not see the row.
- The row sits under the heading, not at the foot, because the bell's own code and tests expect its buttons last.

## Closed until they open it (Dec 14 2026, afternoon)

Matt: "for the pop up lets keep it closed and just let them tap or click it to open since we have so much going on
with the page."

- **The card never opens by itself now.** No timed first showing, no second showing, no exit intent, on any screen.
- **The corner tab is the way in**: "Get the book" with the countdown, bottom right, three seconds after a page is
  ready. A tap or click opens the whole card (on phones too; the small sheet was only for the card arriving by
  itself, so it is not seen now). Closing the card returns it to the tab. The tab's X sends it away (3 days, then 10,
  then for good), and a click through to Amazon ends it.
- The book's row in the Christmas Live bell is unchanged.
- One switch: `auto: false` in `CFG` (`giftpop.js`). `true` brings back the showings exactly as they were; everything
  above about timing, the small sheet and waiting for other pop-ups describes that mode, and the tests still run it
  (`window.__rgpAuto = 1`, set before the script, turns it on for one page view).
- `?rgp=show` still opens the card at once for checking.
- GA4: `giftpop_view` now always has `popup_trigger` `tab`, so views are people who chose to open it.

## Off for now (Dec 19 2026)

Matt, the day after Mediavine went live: "for now can we turn off the get the book pop up and keep it in the bell only?
It is interfering with the media vine ads."

`GIFTPOP_ON = false` in `worker/src/giftpop/index.js`. No page loads the pop-up's script, so there is no card and no
"Get the book" tab in the bottom right corner, which sat where Mediavine's video player and bottom banner go. Pages
already cached with the loader get an empty script file. The book stays in the Christmas Live bell (`src/bell/`), which
has its own Amazon link and is counted as `giftpop_click` with placement `bell_book`. To bring the pop-up back:
`GIFTPOP_ON = true`. It retires itself on Dec 26 either way.

In the same change, the phone strip at the top of every page ("Remove Ads", `worker/src/topstrip.js`) is off:
`STRIP_ON = false`. Matt: "on mobile can we remove the "remove ads" banner at the top. It is loading in slow on scroll."
The header script now decides "no strip" before anything is painted, so nothing is drawn and the 40px it held at the
top of the page is given back. The pass link in the header and the phone menu are unchanged.

Checked on the live page with both changes applied, at phone and computer sizes: no strip, no space held for it, the
header sits at the top, no book card or corner tab, the bell is still there, no page errors.
