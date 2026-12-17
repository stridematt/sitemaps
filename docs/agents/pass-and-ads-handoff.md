# Pass, pop-up and ads handoff (session of Dec 13 to 16, 2026)

One long working session with Matt covered site speed, the Mediavine launch review, the Christmas Event Lifetime Pass
(price, page, pop-ups, free book), the gift guide pop-up, and ads inside the Christmas Live player. This file is the
map: what Matt asked for, what shipped, what was changed in Squarespace by hand, what was never verified, and what is
still open. Times are Pacific.

The first part of the session (Dec 13 to 15) is written from the session summary and the pull requests, not from full
notes. For detail on that part read the pull requests and the docs they added:
[docs/mediavine.md](../mediavine.md), [docs/origin-slimming.md](../origin-slimming.md),
[docs/memory-profiling.md](../memory-profiling.md), [docs/squarespace-code-injection.md](../squarespace-code-injection.md).

## Read these for detail

| Topic | File |
|---|---|
| Pop-up (pass versions 1 to 4, then the gift guide pop-up and its email ask), the pass page, price, free book, the banners on Christmas Live, the way back button | [docs/pass-popup.md](../pass-popup.md) |
| How the site knows a visitor holds a pass, and the fix for Mediavine | [docs/pass-check.md](../pass-check.md) |
| The ad card between videos in the Christmas Live player | [docs/live-player-ads.md](../live-player-ads.md) |
| The Squarespace header before and after the pass check edit | [backups/code-injection/2026-12-16/](../../backups/code-injection/2026-12-16/) |

## Every pull request from the session, in merge order

All merged by Matt.

| Merged | PR | Title |
|---|---|---|
| Dec 13, 9:17 PM | [#1207](https://github.com/stridematt/sitemaps/pull/1207) | Mediavine targeting: homepage script, mv-ad-slot, mv-dual-edge, cookie banner at the top |
| Dec 13, 10:35 PM | [#1216](https://github.com/stridematt/sitemaps/pull/1216) | ads.txt: Mediavine's live file plus our AdSense line |
| Dec 14, 11:28 AM | [#1260](https://github.com/stridematt/sitemaps/pull/1260) | Origin slimming: dead code injection blocks leave the page as it is read |
| Dec 14, 11:41 AM | [#1258](https://github.com/stridematt/sitemaps/pull/1258) | Google's consent library once: ad-blocking recovery tag only when AdSense is blocked |
| Dec 14, 12:09 PM | [#1264](https://github.com/stridematt/sitemaps/pull/1264) | Back up Squarespace code injection (9 dead blocks removed, Dec 14 2026) |
| Dec 14, 2:57 PM | [#1278](https://github.com/stridematt/sitemaps/pull/1278) | Mediavine review: ad slots on organizer and Our Story, cookie banner on top |
| Dec 14, 3:16 PM | [#1279](https://github.com/stridematt/sitemaps/pull/1279) | Cookie banner on one line, phones and computers |
| Dec 15, 1:10 PM | [#1338](https://github.com/stridematt/sitemaps/pull/1338) | Mediavine final pass: organizer slots, small phone scroll, chat bubble, mv-ad-free |
| Dec 15, 1:39 PM | [#1344](https://github.com/stridematt/sitemaps/pull/1344) | QA: one-line cookie banner on weekend pages, fits at 360px |
| Dec 16, 10:44 AM | [#1353](https://github.com/stridematt/sitemaps/pull/1353) | Ad-free pass price: $19.99 everywhere |
| Dec 16, 11:04 AM | [#1354](https://github.com/stridematt/sitemaps/pull/1354) | Pass page: three new ad-free perks; one-line cookie banner on /ad-free and 404s |
| Dec 16, 11:14 AM | [#1355](https://github.com/stridematt/sitemaps/pull/1355) | Pass promo DEC16: 50% off on the pass page and the header |
| Dec 16, 11:27 AM | [#1356](https://github.com/stridematt/sitemaps/pull/1356) | Sales page: fix phone clipping, offer on the first screen, promo price and tap-to-copy code |
| Dec 16, 11:37 AM | [#1357](https://github.com/stridematt/sitemaps/pull/1357) | Pass pop-up: sitewide, never on Christmas train pages |
| Dec 16, 11:49 AM | [#1358](https://github.com/stridematt/sitemaps/pull/1358) | Pass pop-up v2: looks like the pass, copy-ready code; fix the bell holding it back |
| Dec 16, 12:05 PM | [#1360](https://github.com/stridematt/sitemaps/pull/1360) | Pass pop-up: share an event page, get the pass free (merge when the reward is live) |
| Dec 16, 12:34 PM | [#1363](https://github.com/stridematt/sitemaps/pull/1363) | Pass pop-up v4: one clear offer, phone sheet, accessibility, richer analytics |
| Dec 16, 12:58 PM | [#1364](https://github.com/stridematt/sitemaps/pull/1364) | Pass page: old email pop-up off, sign-up window says the sale price and the code |
| Dec 16, 1:24 PM | [#1365](https://github.com/stridematt/sitemaps/pull/1365) | Pass check v2: light answer at /rtt/pass, no ads for a signed-in visitor until the check finishes |
| Dec 16, 2:56 PM | [#1367](https://github.com/stridematt/sitemaps/pull/1367) | Pass pop-up: opens after 15 seconds |
| Dec 16, 8:21 PM | [#1369](https://github.com/stridematt/sitemaps/pull/1369) | Pop-up: still need a gift? (gift guide and decorations, in place of the pass offer) |
| Dec 16, 8:33 PM | [#1370](https://github.com/stridematt/sitemaps/pull/1370) | Gift pop-up: phone layout (one line headline, full width buttons at thumb height) |
| Dec 16, 8:59 PM | [#1371](https://github.com/stridematt/sitemaps/pull/1371) | Gift pop-up: closing it offers the guide by email (Zapier hook) |
| Dec 16, 9:08 PM | [#1373](https://github.com/stridematt/sitemaps/pull/1373) | Pass page on one screen: Christmas Event Lifetime Pass, wreath logo, nine benefits |
| Dec 16, 9:25 PM | [#1374](https://github.com/stridematt/sitemaps/pull/1374) | Pass page: $29.99 with a free signed copy, no sale; benefit tiles, steps, questions |
| Dec 16, 9:30 PM | [#1377](https://github.com/stridematt/sitemaps/pull/1377) | Pass: $29.99 with a free signed copy of the book, no sale |
| Dec 16, 9:33 PM | [#1378](https://github.com/stridematt/sitemaps/pull/1378) | Pass page: the free book comes by code in the welcome email, buyer pays shipping |
| Dec 16, 9:52 PM | [#1380](https://github.com/stridematt/sitemaps/pull/1380) | Pass page: Christmas train alerts, the tenth benefit |
| Dec 16, 10:11 PM | [#1382](https://github.com/stridematt/sitemaps/pull/1382) | Christmas Live: Christmas Lifetime Pass banners (side rails, and a card above the live block on phones) |
| Dec 16, 10:21 PM | [#1383](https://github.com/stridematt/sitemaps/pull/1383) | Christmas Live: the pass banner on phones, right above the live block |
| Dec 16, 10:27 PM | [#1385](https://github.com/stridematt/sitemaps/pull/1385) | Christmas Live player: an AdSense unit between videos |
| Dec 16, 10:34 PM | [#1386](https://github.com/stridematt/sitemaps/pull/1386) | Christmas Live player ad: phone layout (button at the thumb, swipe up to continue) |
| Dec 16, 10:39 PM | [#1387](https://github.com/stridematt/sitemaps/pull/1387) | Christmas Live player ad: Remove ads with the Christmas Lifetime Pass, under Next video |
| Dec 16, 11:05 PM | [#1388](https://github.com/stridematt/sitemaps/pull/1388) | Pass page draws as its HTML arrives; the player's remove-ads button redesigned for phones |
| Dec 16, 11:34 PM | [#1390](https://github.com/stridematt/sitemaps/pull/1390) | Pass page: take me back to Christmas Live button |
| Dec 16, 11:44 PM | [#1389](https://github.com/stridematt/sitemaps/pull/1389) | Christmas Live ads: arrows and scroll work on computers |

## What Matt asked for on Dec 16, and what happened

Quotes are Matt's words.

1. **"I want to upgrade the price to $19.99"**, then perks, then **"create a promo code for 50% off ... DEC16"**, then
   a better sales page. Shipped in #1353 to #1356. All of it was later replaced by the $29.99 offer below.
2. **"create a site wide pop up"** for the pass, **"do not show on any christmas trains pages"**, **"make it
   better"**, the share-an-event line, then **"improve analytics and pop up ... seems like a lot"**. Four versions,
   #1357 to #1363. Version 4 (one clear offer, phone sheet) is in git at commit `f7dc6854`.
3. **"i see you're add free showing up in google analytics but no transactions yet check it"**. Finding: "You're
   Ad-Free!" is the title of the member page. The views were Mediavine's testers (order #00014, Mediavine Inc, $0,
   Dec 16), not customers. DEC16 had 0 uses. `adfree_cta_click` fires on any link to /ad-free including the header, so
   it is not a buy click. The real funnel for Dec 15 to 16 was 52 sales page views, 1 sign-up form view, 0 submits.
   Two real problems found and fixed in #1364: the old weekly email pop-up opened on /ad-free and covered the buy
   button, and the sign-up window showed the wrong price.
4. **Jacob at Mediavine: the pass works "but not consistently"** (ads sometimes load for a signed-in pass holder,
   because the check fetched all of /ad-free with a 3 second limit and kept the answer for 2 minutes). Fixed in #1365
   plus a hand edit of the Squarespace header: a light answer at `/rtt/pass`, no ads for a visitor who looks signed in
   until the check finishes, retries instead of a timeout, and the Mediavine loader defaults to no ads for signed-in
   visitors. A reply to Jacob was drafted for Matt to send.
5. **"show it after 15 seconds"** (#1367).
6. **"i want to switch it up since this isn't converting"**: the pop-up became "Still need a gift?" with a red button
   to https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids and a second link to
   https://www.rallytakesthetrain.com/gift-guides/best-christmas-decorations (#1369, #1370). The file and the GA4
   event names still say "passpop".
7. **"if they close it can we put want us to email you the gift guide? and put in zap webhook?"** (#1371). Posts to
   the Zapier hook with `list` and `subscribe` set to `gift-guide-email`.
8. **"update the ads free sales page so that it is just one screen ... call is Christmas Event Lifetime Pass ... use
   rally with wrath logo"**, **"new benefit is unlimited search"**, **"make it even better"** (#1373, #1374).
9. **"make the price $29.99 and include a free copy of Rally takes the train. remove the 50% off"** (#1377), then
   **"yes just do that iwth the promo code they pay shipping"** (#1378). Squarespace allows one discount per order, so
   the book and the shipping cannot both be free. The buyer gets a code in the welcome email and pays shipping.
10. **"Add a benefit: Christmas Train Alerts"** (#1380). The page promises we tell pass holders the day 2027 tickets
    go on sale. Nothing sends that automatically yet.
11. **"swap out these viator banners with a chrsitmas lifetime pass ad banner on both sides"** and **"add a mobile
    version where it is right above live"** (#1382, #1383). The Viator rails are in git at commit `4ede54cc`.
12. **"on christmas live can we add a add between every swipe ... or on every video"** (#1385), **"mobile optimize
    it"** (#1386), **"add remove adds with christmas lifetime pass button"** (#1387), **"make the remove ads button
    better ... make it faster to get to that page"** (#1388).
13. **"on desktop the arrows removed and i cant swipe past the first ad fix it"** (#1389). The arrows had been hidden
    while the ad was up, and the wheel and trackpad did nothing. Now arrows, wheel, trackpad, arrow keys and "Next
    video" all continue past the ad.
14. **"i need there io be a button on this page that says no thanks take me back to christmas live"** (#1390). Shows
    only to people who came from Christmas Live.

## Where things live

| File | What it does |
|---|---|
| `worker/src/passpop.js` | The sitewide pop-up. Now the gift guide pop-up and its email ask. Opens after 15 seconds. Never on Christmas train pages, the gift pages themselves, for pass holders, or in kids view. |
| `worker/src/pass-promo.js` | `PROMO`: the one place for the pass price and any sale code. No sale now. |
| `worker/src/pass-price.js` | Price swaps on Squarespace's own pass text, and `passQuiet` (old email pop-up off on the pass page). |
| `worker/src/pass-one.js` | The one screen pass page at https://www.rallytakesthetrain.com/ad-free: name, wreath logo, ten benefits, questions, the back to Christmas Live button. Its buttons press the hidden long page's buttons. |
| `worker/src/passcheck.js` | `GET /rtt/pass` answers `{"member":true}`, `false` or `null`. |
| `worker/src/liverails.js` | Christmas Lifetime Pass banners on Christmas Live: side rails on wide screens, a card above the live block on phones. |
| `worker/src/liveads.js` | The ad card between videos in the Christmas Live player. `LA_ON` turns it off, `LA_EVERY` sets how often. |
| `worker/src/livelink.js` | Calls `liveAds(liveRails(out))`. |
| `worker/src/headnav.js`, `worker/src/group/client.js` | Price and sale tag text. |
| `worker/test/` | `passpop`, `passprice`, `passone`, `passcheck`, `liverails`, `liveads`. All in the CI loop in `.github/workflows/worker.yml`. |

The Christmas Live player itself is not in this repo. It is the rally-social Worker's `embed.js`
(https://rally-social.billowing-wave-c5de.workers.dev/embed.js). `liveads.js` and `liverails.js` attach to it from
the outside and do nothing if its markup changes.

## Changed in Squarespace by hand (not in this repo)

- **Header code injection** (saved about 1:19 PM Dec 16): pass check version 2, the Mediavine loader guard for
  signed-in visitors, and the ad preload skipping signed-in visitors. Before and after copies are in
  `backups/code-injection/2026-12-16/`. The three AdSense wrappers `(w.rttAdGate||function(f){f()})` were left as they
  were on purpose: `hubads.js` matches that exact text.
- **Pricing plan "Lifetime Christmas Event Pass"**: $19.99 to $29.99. The plan name was not changed.
- **Discount DEC16**: set to expire Dec 16 2026 9:00 PM, so it is off.
- **New discount PASSBOOK7Q4K**, "Free signed copy for pass holders": $16.99 off one "Rally Takes the Train (Signed by
  the Author)", one order per customer, never expires.
- **Welcome email** (Customer Notifications, Content and Memberships): a paragraph with the link
  https://www.rallytakesthetrain.com/shop/p/author-signed-copy-rally-takes-the-train, the code PASSBOOK7Q4K, and the
  note that the book is free and the buyer pays shipping.
- **Earlier discounts**: MVTEST7K2X (for Mediavine's testers, 1 of 3 used), RALLYFREE4LIFE (free pass, 0 of 25 used),
  RALLYFAMILY ($6.99 off the signed copy).

## GA4 events added (property 557888753)

- Pop-up: `passpop_view`, `passpop_click` (link: gifts or decorations), `passpop_close`, `passpop_ask_view`,
  `passpop_email`, `passpop_email_error`, `passpop_ask_close`, plus `view_promotion` and `select_promotion` with
  promotion_id `gift_guide_popup`. It does not send `generate_lead` on purpose: a sitewide header script redirects to
  https://www.rallytakesthetrain.com/christmas-live-around-the-world?from=signup when it sees that event.
- Pass page: `pass_page_view`, `pass_cta_click`, `pass_code_copy`, `pass_back_view`, `pass_back_click`.
- Banners on Christmas Live: `pass_banner_view`, `pass_banner_click` (placement live_rail_left, live_rail_right,
  live_mobile_top).
- Player ad: `live_ad_view`, `live_ad_continue` (method: button, swipe, key, arrow, wheel, no_fill),
  `live_ad_pass_click`.

Custom dimensions (popup_variant, page_type, device, method, where, placement) and key events are not set up in GA4,
so these parameters do not show in standard reports yet.

## Not verified

- No real purchase of the pass and no real pass holder login was tested by an agent.
- Whether the welcome email arrives with the book paragraph, and whether PASSBOOK7Q4K works at checkout.
- Real phones: the pop-up swipe, the phone banner card, the ad card, the back button. All were checked in a test
  browser at phone sizes only.
- A real trackpad on the ad card (#1389). Wheel and arrows were checked in Chrome on the live page.
- Whether the new GA4 events arrive.
- Whether the Zap has a branch for `list` = `gift-guide-email`. Without one, nobody who asks for the gift guide by
  email gets it.
- Whether Mediavine retested the pass after #1365.

## Open items for Matt

1. **The pass has four names.** The page says "Christmas Event Lifetime Pass". The header pill, the banners and the
   search paywall say "Christmas Lifetime Pass". The Squarespace plan and checkout say "Lifetime Christmas Event Pass".
   The member page says "You're Ad-Free!" and the sign-up window says it "keeps your ads off". Pick one.
2. **Zap branch** for the gift guide email (see above).
3. **Test the welcome email and the book code** with one real or test purchase.
4. **Free pass joiners get the book code too.** Anyone who joins with RALLYFREE4LIFE or MVTEST7K2X receives the same
   welcome email. Matt chose "new buyers only" but Squarespace cannot tell them apart in that email.
5. **Christmas train alerts** are promised on the pass page and nothing sends them yet.
6. **"Most can still arrive before Christmas"** on the gift pop-up should change around Dec 21.
7. **Two pop-ups in one visit**: the book gift pop-up and the gift guide pop-up can both show.
8. **An ad before every video** (`LA_EVERY = 1`) carries AdSense policy risk and makes each move two actions on a
   computer. Every second or third video is a one line change.
9. **The player's pass button** opens the pass page in the same tab. The back button returns to the Christmas Live
   page, not into the video.
10. **A news clip in the feed**: on Dec 16 the video labeled "Natal Land at Iguatemi Bosque" (Fortaleza) was a clip
    of a government minister, not a Christmas video. That is the rally-social feed, outside this repo.
11. **GA4**: add the custom dimensions and mark `passpop_click` and `passpop_email` as key events.
12. **Send Jacob the reply** that the pass check is fixed, if not sent.

## When Mediavine gives the all-clear

Jacob: "Do not remove your existing ads until we give you the all-clear." Until then AdSense stays. After it:

- Set `LA_ON = false` in `worker/src/liveads.js` (the player ad is an AdSense unit).
- Remove the AdSense loader and preload and the ad-block recovery block from the Squarespace header.
- Empty `ADS_OWN` in ads.txt and delete `fcOnce`.
- More Mediavine ad spots can be added once live.

## Lessons for the next agent

- **Matt merges fast**, often before a follow-up commit reaches the same branch. Before every follow-up run
  `gh api repos/stridematt/sitemaps/pulls/<N> --jq .merged`. If it is merged, branch from `origin/main` and open a new
  pull request.
- **Two open pull requests that touch the same long line conflict** (#1389 and #1390 both edited the ad card's one
  line of HTML). Say so in the pull request, or stack the second on the first.
- **Change Squarespace and the Worker together.** The plan was at $29.99 with DEC16 off while the site still said
  $9.99 until #1377 merged.
- **The pass page returns status 401 to non-members** and goes through the Worker's error path. Things that are off
  on normal pages may not be off there.
- **`adsbygoogle.push({})` fills the first unfilled unit on the page**, not the one just added. Step the others aside
  first (`rtt-hold`), as `liveads.js` does.
- **The rule `#rtt-live-gifts-js + :not(.rally-globe){display:none!important}`** hides whatever is placed right after
  the gift script on Christmas Live. Insert before it.
- **Python that edits the JS strings needs raw strings** (`r"""..."""`), and a guard such as `grep -c ... &&` skips
  silently when the count is 0. Assert the match count.
- **The test browser has no ad fill and no video playback.** Check ads and the player in Chrome on the live page, by
  loading the branch's script from GitHub raw.
- **To preview a page change on the live page**, strip the block that is already live before applying the new one, or
  there are two.
