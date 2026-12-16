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
| Analytics | GA4 `passpop_view`, `passpop_click`, `passpop_close` (`method`); the button also sends `nav_remove_ads_click` with `where: "popup"` |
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
