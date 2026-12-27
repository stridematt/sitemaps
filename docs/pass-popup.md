# The pass pop-up (Dec 16 2026)

Matt: "create a site wide pop up that says love this platform and want unlimited access and to remove all ads and have
benefits and button that links." Then: "do not show on any christmas trains pages".

## What a visitor sees

- "Love this Christmas guide?" then **Take every ad off, for life.**
- One line on what the pass does, then four benefits (the same four the pass page leads with).
- The price from `PROMO` in `worker/src/pass-price.js` (today: $19.99 struck through, $9.99, code DEC16).
- **Remove the ads · $9.99**, which opens `/ad-free?buy=site_popup`, and "Not now".
- A bottom sheet on phones, a centered card on computers. English everywhere.

It does not say "unlimited access": everything on the site is free and unlimited for everyone, so that would not be true.

## Who never sees it

- Anyone on a **Christmas train page**: `/christmas-train-rides` and everything under it (rides, states, metros, weekend
  pages), `/blog/christmas-train-ride-*`, the Europe and UK train hubs, and the train pages in other languages. It uses the
  gift pop-up's own rule (`GIFTPOP_TRAINS`), in the Worker and again in the script.
- Pass holders and the museum kids view.
- Cart, checkout, account, shop, `/ad-free`, the organizer page and the legal pages.

## When

- Once a visit at most, after 35 seconds on a page and a third of the way down it (`PASSPOP_CFG`).
- Never while another dialog is open (the gift pop-up, an email gate, a cart), within 20 seconds of one closing, or while
  the visitor is typing. The gift pop-up waits for this one in the same way, so they are never on screen together.
- "Not now", the X, Escape or a tap outside: gone for 3 days, the second time for 14. A click on the button: 30 days.

## Where things are

| Part | Where |
|---|---|
| Code | `worker/src/passpop.js` (card, styles, script, `passpopInject`), wired in `siteDiet` in `index.js` |
| Off switch | `PASSPOP_ON = false` |
| Analytics | see Version 4 below for every event and field |
| Browser storage | `rpp-shown` (this visit), `rpp-until`, `rpp-closes` (this browser) |
| Tests | `worker/test/passpop.test.mjs` (in CI) |

Checked on a live guide at 1366, 390 and 320px: the card opens above the invite bar, the bell and the cookie banner, the
button is in view, Escape closes it and focus returns.

## Version 2 (Dec 16 2026, Matt: "make it better")

- The card opens with the pass itself: the ticket from the pass page (Rally's wreath, "Lifetime Christmas Event Pass",
  the price on the coral stub) and a "50% off" tag.
- A line from the two of us in place of the generic paragraph: "We are Matt and Kelsey, two parents who build this guide
  for families like ours. The pass is how we keep it free for everyone."
- The code is a tap-to-copy chip, and pressing the button copies it too, so it is on the clipboard at checkout
  (GA4 `passpop_copy`).
- "One payment. No subscription. Nothing renews." under the button.
- **Fixed:** version 1 treated the Christmas Live bell (always on the page, class `rtb open`) as an open dialog, so on
  most pages it would never have opened. The test is now the gift pop-up's own: only the bell's full card counts, and
  hidden sheets do not.
- Short screens drop the paragraph, then the small print, so the button stays in view (checked at 667 and 600px tall).

## Version 3: share an event page, get the pass free (Dec 16 2026)

Matt: "add to this pop up, share an event page and get the lifetime christmas event pass for free. (already have that
part integrating)".

- Under the main button: "or get it free", "Share an event page and get the Lifetime Christmas Event Pass for free."
  and **Share an event page**.
- On an event page or guide the button opens the Invite a friend share sheet already on the page (`.rib__go`). Anywhere
  else it goes to `/christmas-events-for-kids` to pick an event.
- It does not count as a "no" (the card is hidden for 3 days, the close count does not go up). GA4 `passpop_share`
  with `where` sheet or hub.
- **The reward is not in this file.** How a sharer is given the pass is built separately. `PASSPOP_SHARE` switches this
  offer off; it must only be on while that part is live, or the card promises something the site does not do.

**Lined up with the reward (Dec 16 2026).** The reward is live: after a share the page shows the code RALLYFREE4LIFE,
which makes the pass free at `/ad-free` (`docs/invite-groups.md`, "Reward for sharing"). The pop-up's line now ends "Your
code appears as soon as you share." The share sheet is opened only on pages that carry the invite script (`#rtt-grp0`),
because the reward runs there; on a page that has the bar without it (the homepage) the button goes to the events hub.

## Version 4: less on the card, phones, accessibility, analytics (Dec 16 2026)

Matt: "improve analytics and pop up. make people want to click it. make it more mobile friendly and ada compliant. seems
like a lot". Versions 2 and 3 had grown to a ticket, a paragraph, four benefits, a code chip, small print, a second
paragraph and three buttons. Version 4 is one offer, under 80 words with the ticket.

**The card**
- The ticket (the price), **Love this guide? Lose the ads for life.**, three benefits, **Remove the ads · $9.99**, one
  line ("50% off with code DEC16. We copy it for you. No subscription."), a text link "Or share an event page and get it
  free", and "Not now".
- Gone: the paragraph from the two of us, the fourth benefit, the tap-to-copy chip (the button copies the code; GA4
  `passpop_copy` is no longer sent), the "or get it free" block with its own button.

**Phones**
- A bottom sheet about 60% of the screen (was close to full height), with a grab handle. Pull it down to put it away
  (`passpop_close` with `method: "swipe"`). The page behind does not scroll. The sheet clears the home bar.
- Every target is at least 44px tall, the button 52px.
- Screens under 620px tall (small phones, a phone on its side, a computer at 200% zoom) drop the ticket; under 430px
  the list too. Nothing scrolls inside the card at 1366x850, 390x780, 375x667, 320x568, 844x390 or 683x425.

**Accessibility (WCAG 2.2 AA)**
- A dialog with a name (the headline) and a description (the code line). The page behind is `inert` while it is open
  and restored on close; anything already inert is left alone.
- Focus moves to the card, stays inside it (Tab and Shift+Tab wrap), and returns to where it was. Escape closes.
- The ticket is decoration (`aria-hidden`), so the code line says "Regular price $19.99, now $9.99" for screen readers.
- Text contrast is AA throughout; visible focus rings; no motion with "reduce motion"; borders in forced colors mode.
- axe-core 4 (WCAG 2 A and AA, 2.1, 2.2, best practice) reports no violations at all six sizes above. Not tested with a
  real screen reader (VoiceOver, TalkBack).

**Analytics.** Every event carries the same four fields, so any report can be cut by them:

| Field | Values |
|---|---|
| `popup_variant` | `v4` (change `PASSPOP_VARIANT` with any change to the card, to compare versions) |
| `page_type` | home, guide, event, weekend, hub, services, live, museum, tracker, blog, other |
| `device` | phone, computer |
| `promo` | the code on the card (DEC16), or none |

| Event | When | Extra fields |
|---|---|---|
| `passpop_view` | the card opens | `time_on_page_s`, `scroll_pct` |
| `passpop_click` | the main button | `link_url`, `time_open_s` |
| `passpop_share` | the share link | `where` (sheet, hub), `time_open_s` |
| `passpop_close` | any way out without a click | `method` (not_now, x, outside, escape, swipe), `time_open_s` |
| `view_promotion`, `select_promotion` | with the view and the click | GA4's own promotion events: `promotion_id` pass_popup, `creative_name` the variant, `creative_slot` the page type |
| `nav_remove_ads_click` | the main button, as before | `where: "popup"` |

Each one is also pushed to the dataLayer as `rpp_<event>`.

**To do once in GA4** (property 557888753; nothing here needs code):
1. Admin, Custom definitions, Create custom dimension, event scope, one each for `popup_variant`, `page_type`,
   `device`, `method`, `where`; custom metric `time_open_s` (seconds). Without these the fields are collected but
   cannot be picked in reports.
2. Admin, Events: mark `passpop_click` as a key event.
3. Explore, Funnel exploration: `passpop_view`, then `passpop_click`, then `page_view` where page path is `/ad-free`
   (the pass page; its own buttons send `nav_remove_ads_click`). Break down by `page_type` or `device`. Click rate is
   step 2 over step 1. Squarespace's checkout is not tracked by this file; sales are counted in Squarespace (code DEC16).

## Dec 16 2026: pass page views but no sales (Matt: "no transactions yet check it")

What GA4 showed for Dec 15 and 16 (property 557888753, Events report):

| Event | Count | What it is |
|---|---|---|
| `nav_remove_ads_click` | 52 | the Remove Ads link in the header |
| `adfree_sales_view` | 52 | the pass page shown |
| `adfree_cta_click` | 53 | **any link to the pass page anywhere**, the header link included; it is not "pressed buy" |
| `adfree_signup_form_view` | 1 | the sign-up window opened (this is the real "pressed buy") |
| `adfree_signup_submit` | 0 | account created |

In Squarespace, DEC16 had 0 uses. Checkout itself works: Mediavine went through it with MVTEST7K2X that morning.

Three faults found on the way from the page to the payment, fixed in `worker/src/pass-price.js`:
- The old weekly email pop-up (off everywhere else since Dec 13) still opened on the pass page, full screen on phones,
  about half way down, over the buy button. The pass page answers 401, so it never got the file that tells the old
  pop-up to stand down. `passQuiet` does it on the paywall page.
- The sign-up window said "one secure $19.99 payment" after a $9.99 button, and never said the code must be typed at
  checkout. It now says "Next, enter code DEC16 at checkout and pay $9.99 (regular $19.99)."
- Other doors to the pass page (the prompt after an email sign-up, the label on ad boxes) said $19.99.

Still true and not fixed here: the buyer has to type DEC16 at Squarespace's checkout. Forget it and the total is $19.99.

## Dec 16 2026: opens after 15 seconds

Matt: "show it after 15 seconds". `PASSPOP_CFG` is now `afterSeconds: 15, scroll: 0, quietSeconds: 8` (was 35 seconds,
a third of the way down the page, 20 quiet seconds). Everything else is unchanged: once a visit, never on train pages,
never for pass holders or the kids view, the 3 and 14 day snoozes. The book gift pop-up opens at 10 seconds; if it is
on screen at 15, this one waits until 8 seconds after it closes, so a visitor can still get both in one visit.

## Dec 16 2026, evening: the card is the gift guide now

Matt: "i want to switch it up since this isn't converting. Let's do a pop up saying, still need a gift?" The pass
offer is off the pop-up (52 pass page views, 1 sign-up window opened, 0 sales on Dec 15 and 16). The pass keeps its
header link and its page.

- **Card:** "Still need a gift?", then "Find the best gifts for kids 1 to 10, picked by mom and author of Rally Takes
  the Train, Kelsey Cecil. Most can still arrive before Christmas."
- **Button:** See the gifts for kids, to https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids
- **Second link:** Browse our Christmas decoration picks, to
  https://www.rallytakesthetrain.com/gift-guides/best-christmas-decorations
- **Not shown** on the gift guides themselves (`PASSPOP_OWN`: `/best-christmas-gifts-for-kids`, `/gift-guides/...`).
  Still never on Christmas train pages, for pass holders or in the kids view.
- **Timing and manners unchanged:** 15 seconds, once a visit, 3 then 14 days after a dismissal, 30 days after a click.
- **Analytics:** same event names. `popup_variant` is `gifts1`, `promo` is `none`. `passpop_click` has `link`
  (`gifts` or `decorations`) and `link_url`. `passpop_share`, `passpop_copy` and the pop-up's `nav_remove_ads_click` are
  no longer sent. Promotion events use `promotion_id` `gift_guide_popup`.
- "Most can still arrive before Christmas" is a dated line: take it off or change it by about Dec 21.
- The version 4 pass card is in git at commit f7dc6854 (`worker/src/passpop.js`).
- The book gift pop-up (`worker/src/giftpop/`, 10 seconds) is separate and unchanged, so a visitor can see both.

Later the same evening (Matt: "make it more christmassy not a pink button maybe red"): the button is Christmas red with white words, a candy cane ribbon runs along the top of the card, the headline is deep red, and the delivery line, the second link and the ring round the wreath are evergreen. Contrast is still AA (axe-core, five sizes).

Phones (Matt: "make it more mobile friendly"): the headline stays on one line beside a smaller picture, the text reads left to right, the main button is 56px tall, the second link is a full width outlined button (52px, a real thumb target, on computers too at 48px), Not now and the X are 48px. Checked at 430, 390, 360 and 320px wide and a phone on its side: nothing scrolls inside the card, the sheet takes 38 to 51 percent of the screen (68 percent on a 320x568 phone), axe-core has no violations.

## Dec 16 2026, later: closing it asks "Want us to email you the gift guide?"

Matt: "if they close it can we put want us to email you the gift guide? and put in zap webhook?"

- **When:** the visitor closes the gift card with Not now, the X, a tap outside or a swipe down. The card turns into
  the question; the page stays behind it. Escape closes at once with no question. Asked once: never again after an
  address is given (`rpp-email`), not again for 30 days after "No thanks" (`rpp-asked`). Off switch: `PASSPOP_ASK_ON`.
- **The card:** "Want us to email you the gift guide?", one email field (labelled, 54px tall, 17px text so iPhones do
  not zoom), "Email it to me", the consent line with a Privacy link, "No thanks". A hidden field catches robots.
- **After sending:** "Check your inbox. The gift guide is on its way to <address>", with "Open the gift guide now".
- **Where it goes:** `PASSPOP_HOOK`, the site's one Zapier hook (`.../29219243/49kh13v/`, the Global Email Sales zap).
  Fields the Zap can route on: `source` = `gift guide pop-up`, `list` = `gift-guide-email`, `subscribe` =
  `gift-guide-email`, `wants` = `gift_guide`, `popup_name` = `gift_guide_popup`. Also `email`, `gift_guide_url`,
  `decorations_url`, `page`, `page_url`, `page_title`, `page_type`, `lang`, `locale`, `device`, `consent`,
  `privacy_policy`, `lead_id`, `submitted_at`, `referrer`, `user_agent`, `time_on_page_s`, UTM and click ids,
  `ga_client_id`.
- **The Zap has to send the guide.** Nothing in this repo sends email. Until the Zap (or a Sender automation on a
  "gift guide" group) sends a message with `gift_guide_url`, these sign-ups are routed like any "general" sign-up.
- **GA4:** `passpop_ask_view` (`from`: how the first card was closed), `passpop_email`, `passpop_email_error`,
  `passpop_ask_close` (`method`). `generate_lead` is deliberately not sent: a sitewide script in Squarespace's header
  (the after-signup route) listens for it and sends the new subscriber to Christmas Live, which took people away from
  the "Check your inbox" card. To count these as leads, mark `passpop_email` as a key event.
- **Checked** at 1366x850, 390x780, 320x568 and 844x390 on a live guide with the hook intercepted (nothing was sent to
  Zapier): no scrolling inside either card, axe-core has no violations, the form posts once with the fields above.

## The pass page on one screen (Dec 16 2026, night)

Matt: "i want to update the ads free sales page so that it is just one screen and it has all the benefits less about
the story and lets call it Christmas Event Lifetime Pass not ads free. use rally with wreath logo." Then: "new benefit
is unlimited search".

- **Code:** `worker/src/pass-one.js` (`passOne`, called at the end of `passPrice`), `worker/src/pass-promo.js` (the
  promo, moved out of pass-price.js so both files can read it), `worker/test/passone.test.mjs`. Off switch:
  `PASS_ONE_ON`.
- **The page:** the wreath logo, "Christmas Event Lifetime Pass", the price ($19.99 struck, $9.99, code DEC16 with tap
  to copy), one red button, "Everything your pass includes" (nine benefits, `PASS_BENEFITS`), and one line of story
  with a link to https://www.rallytakesthetrain.com/our-story. The words "ad-free" are not on it.
- **How:** the long page (Squarespace header script, `#rtt-sell`) is still built but hidden; the new buttons press its
  buttons, so the sign-up window, its retry and its styling are unchanged. If that script gives up and shows
  Squarespace's own paywall, the new page hides too. Only the paywall page is touched, never the member page.
- **Fits one screen** at 1366x850, 1280x720, 390x780 and 360x740. On a 375x667 phone the last line (the story) is 35px
  below the fold; on a 320x568 phone the list scrolls. The button is always on the first screen.
- **GA4:** `pass_page_view`, `pass_cta_click`, `pass_code_copy`, each with `page_variant: "one_screen"`. The old page's
  events (`adfree_sales_view`, `adfree_signup_form_view`, `adfree_signup_submit`) still fire.
- **Not renamed here:** the plan in Squarespace is still "Lifetime Christmas Event Pass" (that is what checkout and
  the receipt say), the sign-up window still says "keeps your ads off", the header link still says Remove Ads, and
  the member page is still titled "You're Ad-Free!".
- **Unlimited search:** real since the search paywall merged the same night (#1372, `worker/src/sitesearch.js`): two
  free searches, then the pass. That wall calls it the "Christmas Lifetime Pass"; this page says "Christmas Event
  Lifetime Pass" (Matt's words for this page). One name everywhere is still to do.

Later that night (Matt: "make it even better"), `worker/src/pass-one.js`:
- A line that says what you get: "No ads. Unlimited search. Every Christmas, for life." and a green "50% off" tag by the price.
- The three reasons to buy lead the list as tiles with icons (no ads, unlimited search, yours for life for the whole
  family, `PASS_TOP`); the other six follow as the checklist.
- Three steps under the button (Create a login, Pay $9.99 once, Ads off for life) in place of the checkout line.
- Three questions under the page, closed until tapped (`PASS_FAQ`): subscription, family, do I need a pass.
- A candy cane ribbon on the benefits card.
- Still one screen at 1366x850 and 1280x720, questions included. On phones the button, the steps and all nine benefits
  are on the first screen at 390x780 and 360x740; the story line and the questions are just below it.

## $29.99 with a free signed copy, no sale (Dec 16 2026, night)

Matt: "make the price $29.99 and include a free copy of Rally takes the train. remove the 50% off". His choices: the
book ships free, new buyers only (people who bought at $1 to $19.99 keep the signed copy for $10), and DEC16 is turned
off in Squarespace, not just hidden.

- `worker/src/pass-promo.js`: `PROMO = { code: "", was: "$29.99", now: "$29.99", off: "" }`. With no code the struck
  price, the code chip and the sale tag are not drawn, and `passPromo` leaves the page alone.
- `worker/src/pass-price.js`: every $19.99 is $29.99 (the sign-up window, the prompts after an email sign-up).
- `worker/src/pass-one.js`: the third tile is "A free signed copy of the book" (Rally Takes the Train, shipped free in
  the U.S.), replacing the signed copy for $10; the line under the name and the third question ("How do I get my free
  book?") say so too.
- `worker/src/headnav.js`: the "50% off" tags on the Remove Ads links are gone. `worker/src/group/client.js`: the share
  reward code is "Worth $29.99".
- Squarespace: the plan's price is $29.99 and DEC16 is inactive.

**Not built yet: how the buyer claims the book.** Squarespace applies one discount to an order, so one code cannot make
both the book ($16.99) and its shipping ($5.79 an order plus $2.50 an item) free. Two ways that work:
1. A separate "member's free copy" product at $0 with a free shipping code limited to one order per customer.
2. A code for 100% off the signed copy, and the buyer pays $8.29 shipping.
And nothing on the site can tell a $29.99 buyer from an earlier one (the member page is the same for all), so the claim
has to reach new buyers another way, such as the email a new member gets. Until that exists the page says "we email
you how to claim your signed copy", and each new order needs that email sent by hand.

**The free book, as built (Dec 16 2026, 9:35 PM Pacific).** Matt: "just do that with the promo code they pay shipping".
- Squarespace discount **PASSBOOK7Q4K** ("Free signed copy for pass holders"): $16.99 off one "Rally Takes the Train
  (Signed by the Author)", one order per customer email, never expires. The buyer pays shipping ($5.79 an order plus
  $2.50 an item; the shop ships within the United States).
- New buyers get the code in Squarespace's **Welcome** email (Settings, Customer Notifications, Content & Memberships,
  Welcome: "sent when a customer purchases a pricing plan"), with the link
  https://www.rallytakesthetrain.com/shop/p/author-signed-copy-rally-takes-the-train. People who bought before tonight
  were welcomed already, so they never see it; their member page still offers the signed copy for $10 (RALLYFAMILY).
- Anyone who joins with a free pass code (RALLYFREE4LIFE from the share reward, 25 uses) gets the same Welcome email, so
  they get the book code too.
- The page no longer says the shipping is free.

**Christmas train alerts (Dec 16 2026, 9:45 PM Pacific).** Matt: "Add a benefit: Christmas Train Alerts. Christmas Trains
go on sale fast. We monitor when they become available and will notify you when tickets release for 2027 so you don't
miss it." Tenth benefit on the pass page, first in the checklist under the three tiles: "Christmas train alerts. Trains
sell out fast. We watch for 2027 tickets and tell you the day they go on sale". Nothing sends these to pass holders
automatically: the pass buyers' emails are in Squarespace (Content & Memberships), and the 2027 alerts that exist today
are the free per-ride sign-ups on the train pages (docs/popup-email.md). Sending pass holders the alerts is a job to do
when 2027 tickets open.

## Side banners on Christmas Live: the pass, not Viator (Dec 16 2026, 10:10 PM Pacific)

Matt: "swap out these viator banners with a christmas lifetime pass ad banner on both sides. make it look nice with
rally in wreath. not too much text." `worker/src/liverails.js`, `worker/test/liverails.test.mjs`.
- Both rails beside https://www.rallytakesthetrain.com/christmas-live-around-the-world are our own banner now: a dark
  green card with a candy cane ribbon, Rally in the wreath, "Christmas Lifetime Pass", three lines (No ads, Unlimited
  search, Free signed book), the price from pass-promo.js ($29.99, one time) and a red "Get the pass" button. The whole
  card links to https://www.rallytakesthetrain.com/ad-free.
- Same place and rules as before: only on screens at least 1560px wide and 820px tall, never for pass holders or the
  kids view, steps aside for the footer. No "Ad" label or commission note, since it is our own offer.
- Viator's script is no longer loaded on this page. Viator still has its banner on event pages (`viator-banner.js`).
  The Viator rails are in git at commit 4ede54cc if they come back.
- GA4: `pass_banner_view` and `pass_banner_click`, `placement` `live_rail_left` or `live_rail_right`
  (`viator_banner_view` and `viator_banner_click` stop for these two placements).

**Phones (Matt, 10:10 PM: "add a mobile version where it is right above live").** On screens up to 767px the same offer
is one flat card right above the live block (the train of videos and the globe): the wreath, "Christmas Lifetime Pass",
"No ads · Unlimited search · Free signed book", and a red button "Get the pass · $29.99" (48px tall). Same rules as the
rails; `placement` is `live_mobile_top`. It is put just before the small gift script that precedes the live block, not
after it: the phone layout hides the ads that follow that script, and a card placed after it pushed one of them out of
that rule's reach and opened a 600px gap. Checked at 390x780 and 320x568 (14px above the live block, no sidescroll,
axe-core clean) and 768x1024 (not shown).

## Faster first paint for the pass page (Dec 16 2026, 10:55 PM Pacific)

Matt: "when they click it make it faster to get to that page". The one screen page was built by script after the whole
750 KB document had been read (the long page had to exist first), about 1.5 seconds after the first byte. Now
`passOne` writes the page into the HTML where Squarespace's paywall sits, with its CSS, the fonts and the wreath asked
for in `<head>`, so it is drawn as the document arrives.
- Measured in a phone-sized test browser, two runs each: the page on screen 1,441 and 1,594 ms after the first byte
  before, 499 and 540 ms after. Layout shift on the page fell from 1.07 to 0.07 (the long page no longer flashes in and
  out of the layout).
- The buttons still press the long page's buttons. A press before the long page exists is remembered and goes through
  when it does (within 12 seconds, or the page steps aside for Squarespace's paywall).
- Not changed: the time to the first byte (about 0.7 to 1.4 seconds, Squarespace building the page; it is `no-store`,
  so it cannot be fetched ahead or kept at the edge).

## Pass page: the way back to Christmas Live (Dec 16, 11:12 PM)

Matt: "if they click on remove ads for life and go tot he page i need there io be a button on this page that says no
thanks take me back to christmas live".

- https://www.rallytakesthetrain.com/ad-free now has an outlined button under the buy button: "No thanks, take me back
  to Christmas Live". It goes to https://www.rallytakesthetrain.com/christmas-live-around-the-world.
- It only shows to people who came from Christmas Live: the player's "Remove ads for life" button now links to
  /ad-free?from=live, and anyone whose last page was Christmas Live (the side banners, the phone card) gets it too.
  Everyone else sees the page as before.
- GA4: `pass_back_view` and `pass_back_click` (page_variant one_screen).
- Checked in the test browser at 1366, 1280, 390, 360 and 320 wide: on the first screen at every size, axe clean, the
  buy button still opens the sign-up window.

## Search, and one name everywhere (Dec 17, 12:00 AM)

Matt: "make sure the page title is Christmas Live Pass and that the seo title and description is optimized for this
and that it is not hidden from search in squarespace". Asked which name he meant, he chose "Christmas Event Lifetime
Pass", and "one name everywhere".

**What search engines saw before.** https://www.rallytakesthetrain.com/ad-free answered 401 with the title "Rally
Takes the Train", an empty description and `<meta name="ROBOTS" content="NOINDEX">`. It could not be in search.

**Squarespace cannot fix this.** The page lives in a member site. In its Page Settings, SEO has no title or
description fields, and "Hide Page from Search Results" is locked on with the note "Pages in Member Sites are hidden
from search engines." So the Worker does it.

**What the Worker does now** (`passSeo` and `passOpen` in `worker/src/pass-one.js`, `passOpenRes` in `index.js`):

- Title: "Christmas Event Lifetime Pass | Rally Takes the Train".
- Description: "Christmas Event Lifetime Pass: no ads, unlimited search, Christmas train alerts and a free signed copy
  of Rally Takes the Train. $29.99, one time." The price comes from `pass-promo.js`.
- Canonical https://www.rallytakesthetrain.com/ad-free, a sharing card with Rally in the wreath, and Product data
  with the $29.99 offer.
- Squarespace's NOINDEX is taken out of the sales page.
- The sales page goes out as a 200 instead of a 401, but only to a signed-out page load or a crawler. A script's
  fetch and any signed-in visitor still get the 401, and the 200 is applied after the shared page cache so it is
  never stored. This keeps the rule in `worker/src/adfree-gate.js`: the header's pass check reads "200 plus the
  marker" as a pass holder, and the marker is in its own source on every page.
- Pass holders are untouched: their member page was already a 200 and still carries Squarespace's NOINDEX.

**One name: Christmas Event Lifetime Pass.** In the Worker: the header button (it reads "Get Christmas Event Lifetime
Pass" from 1,600px wide and "Get Lifetime Pass" below that, as before), the banners on Christmas Live, the player's
remove ads button (its second line is now "Christmas Event Lifetime Pass · $29.99"), and the search paywall. In
Squarespace, changed by hand on Dec 17: the page title of /ad-free (was "You're Ad-Free!"), the pricing plan name and
the member site name (both were "Lifetime Christmas Event Pass"). `pass-price.js` swaps both spellings for a sale.

**Still says something else:** the member page's own text ("Your Lifetime Christmas Event Pass is active", "You're
ad-free for life") and the sign-up window's line about keeping ads off. Those are a Squarespace code block and
Squarespace's own window.

**Not done:** the page is not in the sitemap, and nobody asked Google to index it (repo rule). The header button on
every page links to it, which is enough for it to be found.

**Checked:** in the test browser with the new code over the live page at 1366 and 390 wide: title, description,
canonical and Product data present, no robots tag, accessibility check clean, the buy button still opens the sign-up
window after the Squarespace renames. The header button fits at 1600 and 1728 wide. The 200 answer itself can only be
checked once this is deployed.

## The signed book (Dec 19 2026)

Matt: "i want the sales page for lifetime pass to have a preview of the book like the home page and have the cta at the
end of the book be get the lifetime pass to get a signed copy $16.99 value. Have a section called get a signed copy of
Rally Takes The Train signed by Author Kelsey Lizee Cecil make it look as high quality and flip like the home page.
make it convert"

`worker/src/pass-book.js` adds a second section, `#rp1b`, under the one screen pass page
(https://www.rallytakesthetrain.com/ad-free, for someone without a pass):

- A pill on the line between the two sections, "Look inside your signed book", so people know there is more below.
- The heading "Get a signed copy of Rally Takes the Train", with "Signed by author Kelsey Lizee Cecil" under it and a
  green tag "Included with your pass, a $16.99 value".
- The page-turning book from the home page: cover, title page, the first seven pages, the same page curl, arrows,
  swipe, keys and thumbnails. It opens itself when it scrolls into view. The styles, pages and engine are a copy of the
  home page's Squarespace code block "HOME 03 | Look inside (v3)", taken on Dec 19 2026. That block is not in this
  repo, so a later change to the home page's book does not reach this copy.
- The last page of the book: "That's 7 of 25 pages", "Finish the ride in a signed copy", and one button, "Get the
  lifetime pass" with the price. The home page's last page sells the book (shop and Amazon); this one has neither.
- An offer card: the cover with a "Signed by the author" seal, $16.99 struck through, "Free with your pass", three
  lines (signed by Kelsey Lizee Cecil; 25 watercolor pages for ages 0 to 8; you pay only shipping, within the United
  States) and the button "Get my pass and signed copy" with the price.

Both buttons press the pass page's own button, so there is still one sign-up path. The words promise only what the
pass gives today (`PASS_FAQ` in `worker/src/pass-one.js`): one signed copy, free, the buyer pays shipping, United
States only. $16.99 is the shop price of the signed copy.

Also on the pass page only: the "Watch Christmas happen live" card (`.rtl`, from the RallyPromo script in Squarespace's
footer) is hidden. On a phone it covered half the screen, over the book and the button.

Counted in Google Analytics: `pass_book_peek_click` (the pill), `pass_book_open` (first page turned),
`pass_book_end` (reached the last page), `pass_book_cta_click` with `cta` = `book_end` or `book_offer`. A press also
counts as `pass_cta_click`, as every pass button does.

Off switch: `PASS_BOOK_ON`. Tests: `worker/test/passbook.test.mjs`.

Seen while testing, not changed: Squarespace's sign-up window is still headed "Your Lifetime Christmas Event Pass"
(the old word order).

## Dec 21 2026: Rally's Christmas Eve Express on YouTube (replaces the gift guide card)

Matt: "update the sitewide gift pop up to be promoting Rally's Christmas Express subscribe on youtube and embed
https://youtube.com/shorts/8sVoLDLMmd8 ... put description as all the benefits and educational benefits for kids. add
subscribe button to youtube and link to express page".

- **Card:** the Short, "Ride along on Rally's Christmas Eve Express", what kids learn (languages, geography, time
  zones, culture), **Subscribe on YouTube** (https://www.youtube.com/@rallytakesthetrain?sub_confirmation=1, new tab)
  and "Open the Christmas Eve Express" (https://www.rallytakesthetrain.com/christmas-eve-tracker).
- **The video** is its thumbnail until tapped, then YouTube's player (youtube-nocookie). Closing removes the player.
  On phones it grows to fill the sheet when played.
- **Where:** as before (never on Christmas train pages, for pass holders or in the kids view), but not on the Express
  page itself. The gift guides show it now.
- **When:** 15 seconds, once a visit, 3 then 14 days after a dismissal, 30 days after a click, as before. New storage
  names (`rpp-yt-shown`, `rpp-yt-until`, `rpp-yt-closes`), so closing the gift card does not hide this one.
- **Ends by itself** at midnight Pacific after Christmas Day (`PASSPOP_END`). Nothing replaces it then.
- **The email question is off** (`PASSPOP_ASK_ON`): it offered to email the gift guide.
- **GA4:** `popup_variant` `express1`, `promotion_id` `christmas_express_popup`, `passpop_click` with `link`
  `subscribe` or `express`, and new `passpop_video_play`. GA4 counts clicks to YouTube, not subscriptions.
- The gift card is in git at commit 92c456b (`worker/src/passpop.js`).

**Matt's own event names (Dec 21 2026).** `rally_pop_up_yt` is sent when someone presses Subscribe on YouTube, and
`rally_pop_up_click` when someone presses Open the Christmas Eve Express. Both carry `page_type`, `device`, `link_url`
and `time_open_s`. `passpop_click` is still sent for both, so do not add the three together. Views are `passpop_view`.

## Dec 23 2026: live (Matt: "we're live")

- **Card:** "Live now", the live stream https://youtube.com/live/vcYo67UEvMc, "Track Santa's helper Rally the corgi live
  this Christmas Eve", "On Rally's Christmas Eve Express", and the same two buttons.
- **The stream starts muted when the card opens** (never before, so pages are no heavier). Visitors who ask for reduced
  motion or less data get the picture and tap it. `passpop_video_play` counts those taps only.
- **Ends** at 4 AM Pacific on Christmas Day, when Rally's trip is over (`PASSPOP_END`).
- **Storage:** `rpp-live-*`, so people who closed the Dec 21 card see this one once.
- **GA4:** `popup_variant` is `live1`. `rally_pass_pop` is sent each time the pop-up opens (`passpop_view` is still sent
  with it, so use one or the other).

**Later that night (Matt: "make it better").** `popup_variant` is `live2`. A countdown to takeoff (9:15 UTC on Dec 24, from
the Express page's own data), then "Rally is on his way". A line for the visitor's own time zone: he arrives just after
midnight there, going into Christmas Day. A "Turn on sound" button (GA4 `passpop_sound`). A night sky round the video.

**Dec 23 2026, 10:54 PM.** The main button is "Watch live on YouTube" and opens the stream (`PASSPOP_WATCH`, built from
`PASSPOP_VIDEO`); it was Subscribe. `popup_variant` is `live3`. `rally_pop_up_yt` now counts presses of this button, and
`passpop_click` has `link` `watch`.

## Dec 24 2026: on the Christmas Eve and language pages too, and the live stream after a church link

- The pop-up is on `KEEP` in `src/lang-hub-lean.js`, so the pages served without the site-wide code have it again.
- `src/rally-out.js`: on every Christmas Eve page, a tap on a church's site or directions opens in a new tab and our tab turns into
  Rally's live stream (the page's language where there is a stream). Our tab stays on our site; it is not sent to youtube.com
  by itself. Once a visit. Ends with the pop-up at `PASSPOP_END`. Off switch: `RALLY_OUT_ON`.

## Dec 24 2026: the new Harry Potter series (replaces the live stream card)

Matt: "update the site wide pop up from Rally's Christmas Express to Harry Potter ... Only available on HBO Max", with the
trailer, a button to HBO Max on Prime Video and a button to the history of the Hogwarts Express. Then: "add a countdown timer".

- **Card:** HBO Max's official trailer (https://www.youtube.com/watch?v=5wUzpKCAD6k, starts muted, "Turn on sound" restarts it),
  the title, a countdown in hours, minutes and seconds, **Get HBO Max on Prime Video** (affiliate tag `rallytakesthe-20`,
  `rel="sponsored"`, Amazon Associate line under it, skips the email gate) and "The history of the Hogwarts Express"
  (https://www.rallytakesthetrain.com/blog/how-to-watch-harry-potter).
- **Countdown:** to `PASSPOP_PREMIERE`, midnight Pacific / 3 AM Eastern on Dec 25, one moment worldwide. Then it goes away and the
  words become "is now streaming"; from Jan 3 they say new episodes come every Sunday.
- **Wording:** "Streaming only on HBO Max", because the series also airs on the HBO channel.
- **Where and when:** as before (15 seconds, once a visit, never on Christmas train pages, for pass holders or in the kids view). Not on
  the post it links to, nor on the Christmas Eve tracker.
- **Ends** at midnight Pacific after the last episode, Feb 7 2027 (`PASSPOP_END`).
- **Storage:** `rpp-hp-*`, so people who closed the live card see this one once.
- **GA4:** `popup_variant` `hp1`, `promotion_id` `harry_potter_hbo_popup`. The HBO button sends `passpop_click` (`link` `hbo_max`),
  `hbo_max_click` and `affiliate_click` with `placement` `sitewide_popup`; the second button `passpop_click` with `link`
  `hogwarts_express`. `rally_pop_up_yt` and `rally_pop_up_click` are no longer sent. `rally_pass_pop` still counts openings.
- `src/rally-out.js` (the live stream after a church link) is unchanged and now has its own end, `RALLY_OUT_END`.

**Dec 24 2026, later (Matt: "mobile optimize it to drive engagement").** `popup_variant` is `hp2`.

- **Phones:** the trailer runs edge to edge, the countdown is one line attached under it, the sheet is about 100px shorter, the sound
  button is bigger and yellow, and a light passes over the main button twice (not with "reduce motion").
- **The picture stays up until the trailer plays** (YouTube's own signal), comes back when it ends instead of YouTube's suggestions, and
  covers YouTube's error screen; then a tap opens the trailer on YouTube. If the player sends no signals at all, it is shown after 4 seconds.
- **The card waits for a full-screen ad** (`ins[id*="interstitial"]`) to close. An ad that opens after the card can still cover it.
- **GA4:** new `passpop_video_end` and `passpop_video_error` (`code`); `passpop_video_play` has `method` `tap` or `youtube`.
- **The trailer starts at 17 seconds** (`PASSPOP_START`), when the train is on the screen (Matt). "Turn on sound" goes back to that moment.

**Dec 24 2026 (Matt: "make the button get 7 day hbo max free trial").** `popup_variant` is `hp3`. The button says "Get 7 Day HBO Max Free
Trial", with who it is for and that it renews under it. Amazon starts and stops this offer: when it ends, set `PASSPOP_TRIAL` to `false`
and the button goes back to "Get HBO Max on Prime Video".

## Dec 24 2026: the same card as a box on the Merry Christmas pages

Matt: replace Rally's live video on https://www.rallytakesthetrain.com/merry-christmas-in-different-languages and all 103 language pages with "a
harry potter widget with all of the same features as the pop up". `src/hp-box.js`, placed by `src/lang-live.js`.

- Trailer, countdown, both buttons, terms and dates are imported from `passpop.js`: change them there and both follow.
- The trailer starts muted from 0:17 two seconds after the page has loaded, when half of it is on screen, and pauses when scrolled away.
- Once a visitor has seen the box, the pop-up does not open on that page.
- The hub's "Watch Rally live" button is gone; its link to the Christmas Eve tracker is back as it was.
- GA4: `hp_box_view`, `hp_box_play`, `hp_box_sound`, `hp_box_end`, `hp_box_error`, `hp_box_click`; the HBO button also sends `hbo_max_click` and
  `affiliate_click` with `placement` `language_page_box`. Off switch: `HP_ON`.

**Dec 24 2026, later (Matt: "swap it on every christmas eve page too").** `eveLive` gives the same box on every Christmas Eve page with a banner,
between the same two ad slots, in the page's language (15 languages, `src/hp-words.js`; the book's own title in each). In other languages the
premiere is shown in the visitor's own time. `placement` is `eve_page_box`. The terms say it is a US offer, everywhere. Rally's stream after
a church link (`rally-out.js`) is unchanged. `HP_ON = false` brings the live box back until `LIVE_END`.

**Dec 24 2026 (Matt: "hbo max free trial (eligible prime accounts)").** The button says "HBO Max Free Trial" with "(eligible Prime accounts)" under
it, in the pop-up and every box, in all 15 languages. No length: Amazon changes it. `popup_variant` is `hp4`. `PASSPOP_TRIAL` is still the off switch.

**Dec 26 2026 (Matt: "remove the free trial claim and send to the series page").** `PASSPOP_TRIAL` is `false`: the button is "Get HBO Max on
Prime Video" again, with no trial terms, in the pop-up and every box, in all 15 languages. `PASSPOP_HBO` is the series' own page on Prime Video
(`/gp/video/detail/B0HR372GV7`, tag `rallytakesthe-20`) instead of HBO's general page. `popup_variant` is `hp5`. The article is a Squarespace
post; `src/hp-post.js` makes the same changes to it as it is served, and teaches its click script the new address so `hbo_max_click` still fires.

**Dec 26 2026, later: the article after the premiere** (`src/hp-post.js`). Matt: take out the pre-premiere copy, rewrite the hero, a button in
the desktop hero, the how-to section right after the top box, the countdown on episode 3 and then each Sunday to the February 7 finale.
- `hpWeek` is the only place with the weeks: the hero line and button, the countdown, the bar and the boxes all come from it. The Worker
  writes them in and the same function runs in the browser every 30 seconds, so nothing needs changing by hand on Sundays.
- Order now: top box, steps and prices, episode schedule, trailer, our story, trains, gifts, watch party, movies, FAQ.
- The hero button is in the page itself on phones and computers: `hbo_max_click` with `placement` `hero_mobile` or `hero_desktop`.
- The bar at the bottom shows once the top box's button has scrolled away (it was the trailer's button).

**Dec 26 2026, third pass: answers before the click** (Matt: "do 1-5"). Same file. "No Prime membership needed" (hero, top box, step 1, FAQ), what the
season costs (`hpWeek().cost`: two months until Jan 8, then one), three plan cards (`#hp-plans`), a parents' guide (`#parents-guide`), and one
button text everywhere. Prime Video sells all three plans,
Premium (4K) included: Amazon's plan page, Dec 26 2026. HBO Max's help page leaves Premium out; it is wrong. New `placement`: `plans`, and each plan
card is a link of its own (`plan_basic`, `plan_standard`, `plan_premium`). If prices or plans change, edit `plans` and the swaps under "no Prime needed".

**Dec 26 2026: the pop-up after the premiere** (Matt: "check the pop up on the site to make sure it is optimized"). `popup_variant` is `hp6`. "The new
Harry Potter series is now streaming", the countdown to the next episode, the hero's line and button ("Watch Episodes 1 and 2 Now"), "From $10.99 a
month on Prime Video. No Prime membership needed.", and "Plans, schedule and parents' guide" in place of the Hogwarts Express link (same page).
The weeks come from `src/hp-week.js`, shared with the article. Snooze names are `rpp-hp6-*`, so anyone who closed or clicked the card before sees it
once more. Pages are unchanged. It opens after 5 seconds (Matt: "do 5 seconds"; was 15); the 8 quiet
seconds count only after another pop-up, a full-screen ad or typing. The boxes on the Christmas pages (`hp-box.js`) keep their own words.

**Dec 26 2026, phone pass on the article** (Matt: "see if there is any way to make it better"). Button words stay on one line on phones, the movies come
right after the trailer, gift cards that Amazon has out of stock are hidden (they come back by themselves), a shorter lead-in to the steps, and
the last "before Christmas" lines are gone.

**Dec 26 2026, mobile pass on the article** (Matt: "mobile optimize the page and make it perfect on mobile"). Phone styles are the
`@media (max-width:640px)` block in `src/hp-post.js`. The two family photos were 560 KB and 449 KB: `src/hp-img.js` serves small WebP copies at
`/img/book/hp/<name>-480.webp` and `-800.webp`, made once from the originals in R2. The schedule is one short line an episode, marks what is
out and what is next, and moves on by itself. To add a photo, put its name in `NAMES` in `hp-img.js`.

## Harry Potter article: episode 1 with a five-year-old (Dec 26 2026)
`worker/src/hp-ep1.js`, from Kelsey's notes: what to skip minute by minute, kids' questions, the best parts, the Hogwarts Express answer, one
HBO Max button (`placement: episode_1`). It sits under the parents' guide; the top box, the parents' guide and "On this page" link to it, and
the family story and the FAQ (page and structured data) no longer say Holden has not seen Harry Potter. Test: `hppost.test.mjs`.
Also: a subtitle under the H1 (`.hp-sub`) and a card in the family story (`.hp-read`) link to it; the parents' guide and the family story are
rewritten now that they have watched episode 1; the search description mentions what to skip with kids.
Episode 2 is `worker/src/hp-ep2.js` (`placement: episode_2`), with the "start episode 1 at 50:00" box that sits in the parents' guide. The
subtitle and the top box link to the parents' guide, which links to both episodes.
The order of the article is `worker/src/hp-flow.js`: quick answer, menu, how to watch (steps, plans, schedule, the 8 movies), the family (story,
parents' guide and trailer, episode 1, episode 2, the book), the real train, gifts, watch party, FAQ. All ad slots of the post stay.
