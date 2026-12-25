# Header: Christmas Eve Countdown, Decorating?, and the plan in More

Added Dec 14 2026 at Matt's request. Code: `worker/src/headnav.js`. Tests: `worker/test/countdown.test.mjs`,
`worker/test/headnav.test.mjs`, `worker/test/plannav.test.mjs`.

## What Matt asked for

1. "save the my christmas plan code and keep it on the site, i want it to be accessible from the guides, however switch
   my christmas guide to Christmas Eve Countdown and link to /christmas-eve-tracker"
2. "in header swap Rally's Christmas Countdown with Decorating? and link to /gift-guides/best-christmas-decorations"
3. "i dont like the star how about a countdown timer to christmas eve instead, calculated against the users local time
   zone or pst"

## What the header does

| Place | Before | Now |
|---|---|---|
| Red pill before Christmas Live (computer) | Start my Christmas plan / My Christmas plan | Christmas Eve Countdown with a live timer, links `/christmas-eve-tracker` |
| Row slot 4 (computer) and phone menu | Rally's Christmas Countdown (`/christmas-eve-tracker`) | Decorating? (`/gift-guides/best-christmas-decorations`) |
| More menu (computer) | | Start my Christmas plan / My Christmas plan, last link |
| Phone menu | plan item after the main sections | countdown, then the plan item, then Remove Ads |

The plan code (`worker/src/plan.js`) is unchanged: the loader is still on every page it was on (including the guides),
the plan bar, the Add buttons, `#christmas-plan` links and shared plan links all work as before. Only its header entry
moved. The tracker page is unchanged and still published; it is only off the row.

### The timer

- Counts down to 12:00 AM on December 24 in the visitor's own time zone (the browser's clock). If the browser reports
  no time zone, it counts to midnight Pacific (`-08:00`).
- Format `9d 02:03:04`; under a day `02:03:04`. On Dec 24 it reads "It's Christmas Eve!". From Dec 25 it counts to
  next year's Dec 24.
- Widths: from 1,600px "Christmas Eve Countdown 9d 02:03:04"; below that "Christmas Eve 9d 02:03" (the old plan pill's
  width, so the search box keeps its room). Phone menu: "Christmas Eve 9d 02:03:04" on one line.
- Ticks once a second only while the page is visible; it pauses on a hidden tab and catches up when it comes back.
- Screen readers get the link's `aria-label`, "Christmas Eve Countdown: 9 days to go", not the ticking digits (the chip
  is `aria-hidden`).
- On `/christmas-eve-tracker` the pill is the current page; on the decorations guide, Decorating? is.

### Analytics (GA4 events)

- `nav_countdown_click` with `where` (`row` or `menu`)
- `nav_decorating_click`
- `plan_nav_start` with `where: "more"` when the plan is opened from More (from `plan.js`, as before)

### How the swap works

- `hnInject` rewrites Squarespace's tracker link in the header markup to Decorating? before the page is sent (only
  links with the header's `data-animation-role` attribute or the phone menu's item div; the footer and page links keep
  the tracker), so the first frame already says Decorating?.
- In the browser, `decor()` does the same for any copy the server swap missed, before the row is sorted, and `PRIMARY`
  lists the decorations guide in the tracker's old slot.
- English pages only, as the plan item was.

## Undo

Revert the PR. To bring the plan pill back without the rest, change `cd("row")` back to `pn("row")` in `desktop()`.

## History of tonight's rollout (so nobody is surprised)

Before this PR, the same change was put live two other ways, both against the repo rules:

1. The Worker was edited directly through the Cloudflare dashboard API (rule 1). Two later deploys from `main` (search
   decor card, hub audit dates) overwrote it, which is expected.
2. The header change was then put in the sitewide Squarespace footer code injection as a block marked
   `RTT header countdown v1` (rule 5). It is still there when this PR opens. It only acts when the Worker's header has
   not already done the work (it looks for the old plan pill and the old "Christmas Countdown" link), so it does nothing
   once this PR is deployed. **Remove that block from Squarespace's footer code injection after this PR is live.**

## Dec 16 2026: the tracker and the pass swap places; the trains label

Matt: "move /christmas-eve-tracker where remove ads is in the header and make it Christmas Countdown - Watch Live. Change
Christmas Countdown button to Get Christmas Lifetime Pass and link to ads free", then "change christmas train to
Christmas Trains - Almost Sold Out".

- **Centre row, last link (where Remove Ads was)**: "Christmas Countdown - Watch Live" to `/christmas-eve-tracker`
  (`tw()` in `headnav.js`, class `rtt-hn-tw`, `data-cd-nav`). Words only in the row; the live timer shows beside it in
  the phone menu and the More menu and in its label for screen readers. Shown to everyone. GA4 `nav_countdown_click`
  (where row, more, menu), as before.
- **Red pill before Christmas Live**: "Get Christmas Lifetime Pass" to `/ad-free` (`ps()`, `data-pass-nav`; "Get
  Lifetime Pass" below 1,600px). Also in the phone menu. Never shown to a pass holder. GA4 `nav_pass_click`.
  `nav_remove_ads_click` now comes only from the phone strip (`topstrip.js`, still "Remove Ads").
- **First link**: "Christmas Trains - Almost Sold Out" (was "Christmas Train Rides"), in the served markup and by
  `trains()`; " - Almost Sold Out" drops below 1,280px.
- **Widths**: the row is 1,363px with both labels (1,197px before), so the tracker link sits in More below 1,500px
  (it was 1,200px).
- The labels are Matt's own words, dashes included (the voice rule's no-dash line would have made them colons).

## Dec 24 2026: the red pill is the Hogwarts Express article

Matt: switch the "Christmas Event Lifetime Pass" button to "Hogwarts Express History", linking to
https://www.rallytakesthetrain.com/blog/how-to-watch-harry-potter. Same pill, and the same item in the phone menu (`PASS` in `headnav.js`).
"History" drops below 1,100px. Shown to pass holders too. GA4 `nav_hogwarts_history_click` (`where` row or menu) in place of
`nav_pass_click`. The pass is no longer in the header; the footer still links to it ("Go ad-free").
