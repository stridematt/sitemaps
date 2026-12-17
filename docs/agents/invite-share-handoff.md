# Invite, share and reward: handoff (Dec 14 to 16 2026)

Everything one working session with Matt built around the sticky "Invite a friend" bar: the phone bell, the page a
friend lands on, How it works, the analytics, the reward for sharing, the social networks, and the header changes
made the same night. Read this first; the details and Matt's words for each piece are in
[../invite-groups.md](../invite-groups.md) and [../header-countdown.md](../header-countdown.md).

## 1. What is live now

**On phones, one floating thing at the bottom** (the "mobile hub", Squarespace footer asset v12): the invite bar stays
as the sticky call to action, the bell sits inside it and holds everything else (Christmas Live notes, the book, the
plan, the hotel bar on /experiences), it rings and shows a count, and it clears anchor ads, open or collapsed.

**The bar** (footer asset "RTT invite bar v7", relabelled by the Worker's loader):

| Page | Bar says |
|---|---|
| Event pages, city and state guides | Invite a friend to join you this Christmas |
| Gift guides | Send this gift guide to a friend |
| Christmas train ride pages | Send this train to a friend |
| /experiences | Send this experience to a friend |
| /christmas-live-around-the-world (bar built by the Worker, Dec 17) | Share Christmas Live with family |

Under its words: **"? How it works"** (a round "?" on phones) and a gold pill, **"Share, get 20% off the Christmas Event
Lifetime Pass"** ("Share, get 20% off" on phones; "Your pass code" once they have shared).

**The share sheet** (built by the footer script, extended by the Worker): a gold note about the reward, "How this
works", and the networks in this order: Nextdoor, Facebook, Instagram, TikTok, then Share, WhatsApp, Text, Email, then
Pinterest, X, Threads, Reddit, LinkedIn, Bluesky, Copy link, Copy message, More.

**After a share**: "You unlocked 20% off", confetti, a golden ticket with Rally's engine and the code **SHARE20**, and
"Copy code and get the pass" (copies the code, opens `/ad-free`).

**A friend who opens the link** (events, guides, train rides, /experiences): who invited them, the event and dates,
everyone who is in (first names, live), a first name box and **I'm in**; then Invite someone else, Tell the sender, Add
to calendar. The sender and the group get "Sarah is in" in the bell (a small note on computers). Gift guides have no
group: "Matt sent you a gift guide", Open it, Send to a friend, Start a gift list.

**How it works**: three steps you swipe or tap through on a train line, with Rally on the red engine from the pages'
night scene rolling to each stop. It ends in "Invite a friend now", which opens the share sheet.

**Header** (Dec 16): first link "Christmas Trains - Almost Sold Out"; where Remove Ads was, "Christmas Countdown - Watch
Live" to `/christmas-eve-tracker`; the red pill before Christmas Live is "Get Christmas Lifetime Pass" to `/ad-free`.

## 2. Where the code is

| Piece | Where | Notes |
|---|---|---|
| Group server, loader, page kinds, bar words, bar pills | `worker/src/group/index.js` | `groupApi`, `groupInject`, `kindOf`, `KIND_WORDS`, `TAB`, `rallyEngineSvg` |
| Everything the visitor sees and every GA4 event | `worker/src/group/client.js` | one ASCII-only script, about 100 KB, loads when the bar appears or on a landing |
| Tables | `worker/offers/invite_groups.sql` (D1 `rally-offers`) | loaded by Matt on Dec 15 |
| Tests | `worker/test/group.test.mjs` | in `.github/workflows/worker.yml` |
| Header | `worker/src/headnav.js` (`tw`, `ps`, `trains`) | tests `headnav`, `countdown`, `plannav` |
| Mobile hub and invite bar | Squarespace footer code injection (assets `/s/90xggkccu4xvuuu0rny9yhlfvotlq4` and `/s/o0v84vjiyun7qv0a8c7e2pswjspetl`) | record copy in `stridematt/rally-events`, `site/code-injection/` (`MOBILE_HUB.md`) |
| Reward code | `CODE` and `PASS` in `client.js` | the discount itself is in Squarespace |

To change the reward: the words are in `client.js` (search "20% off") and `index.js` (the pill); the code is `CODE`;
what it takes off is the Squarespace discount. To change the network order: `NET_ORDER` in `client.js`.

## 3. Pull requests (all merged)

`stridematt/sitemaps`

| PR | What |
|---|---|
| #1310 | Invite groups: I'm in, who is coming, invite someone else, tell the sender, calendar, live list, alerts |
| #1326 | Send this gift guide, train, experience; How this works; groups on train rides and /experiences; gift landing |
| #1328, #1333, #1336 | How it works on the bar: a tab, then inside the bar, then a bigger pill |
| #1331, #1337, #1339, #1340, #1341 | The walkthrough: swipeable steps, train line design, phone QA, Rally's engine, tap to advance and back button |
| #1342 | Analytics for the whole share loop |
| #1359 | Reward for sharing (first as Premium, free, code RALLYFREE4LIFE) |
| #1361 | Lined up with the pass pop-up's share offer (that pop-up has since been replaced by the gift pop-up) |
| #1362 | Nextdoor first, social networks on the sheet |
| #1375 | Renamed to Christmas Event Lifetime Pass |
| #1379 | 20% off, code SHARE20 |
| #1381 | Header: tracker link, pass pill, trains label; fixed `passprice.test.mjs` |

`stridematt/rally-events` (record of the Squarespace footer code): #17, #18, #19, #20 (mobile hub v1 to v12).

## 4. Changes made outside the repos

**Squarespace**
- Footer code injection: mobile hub v12 (asset above) and the early style that hides the /experiences hotel bar on
  phones.
- Discounts: **SHARE20** created Dec 16 (20% off the pass, the "Lifetime Christmas Event Pass" pricing plan, no limit,
  never expires). **RALLYFREE4LIFE** (100% off, 0 of 25 used) set to expire Dec 16 9:45 PM, which makes it inactive; it
  was not deleted.

**GA4** (property "Rally Takes The Train")
- `share` is a key event; `train_lightframe_open` no longer is (Matt's choice, to stay within 30).
- Custom dimension "Invite page kind" (`inv_kind`) registered. The property is at 50 of 50 custom dimensions, so
  `inv_role` and `inv_depth` are sent but cannot be used in reports until two old dimensions are archived.

**Cloudflare**: nothing by hand. The tables were loaded by Matt with the command in `invite_groups.sql`.

## 5. Analytics in one place

- **Someone invited**: `share` (key event), with `invite_share_click` (channel in `method`) and, for the phone's own
  share sheet, `invite_share_done` or `invite_share_cancel`.
- **The invite worked**: `invite_land` (the friend opened the link; `method` is the channel it came through), then
  `invite_card_view`, `invite_join`.
- **Viral**: `inv_depth` on every event (0 sender, 1 friend, 2 friend of a friend).
- **Reward**: `invite_reward_click`, `invite_reward_unlock`, `invite_reward_view`, `invite_reward_copy`,
  `invite_reward_go`.
- **Header**: `nav_countdown_click`, `nav_pass_click`.
- The full table and a D1 query for the server's own counts: [../invite-groups.md](../invite-groups.md), "Analytics".

## 6. Not checked, and open

- **On a real phone**: all phone work was checked in a phone-sized Chromium on mock pages and, for some pieces, on the
  live site on a computer. Nobody has walked the bar, the share sheet, the reward and the walkthrough on a phone.
- **SHARE20 at checkout**: created and active; no test order was placed.
- **Nextdoor**: the link follows Nextdoor's share format; no real post was made.
- **GA4 realtime**: the new events were seen firing in the browser, not confirmed in GA4 after the merges.
- **Header live**: #1381 was not looked at on the live site after it merged. Below 1,500px wide the tracker link sits in
  More; below 1,280px the trains link reads "Christmas Trains".
- **Computer overlap**: with events saved to the plan, the "My Christmas plan" bar sits on top of the invite bar on
  computers (seen Dec 16). Not fixed.
- **"Almost Sold Out"** is on every page's header; ride availability was not checked.
- **A share is counted on the tap** for WhatsApp, Text, Email and Copy link; the site cannot see whether it was sent.
  SHARE20 is in the page's script, so it can be read and passed on.
- **Phone notifications while the site is closed** ("Sarah is in"): need a change to the `rally-push` service worker
  (Cloudflare dashboard).
- **`invite_join` as a key event**: the property is at 30 key events.
- **The phone strip** at the top still says "Remove Ads" (`topstrip.js`).
- **`pass-price.js`** still looks for "Lifetime Christmas Event Pass" on `/ad-free`; if the page's own text was renamed,
  its price swap needs a look.
- **Repo rule 5** (no sitewide Squarespace code injection): the invite bar and the mobile hub live in the footer
  injection. Moving them into the Worker is still an offer, not done.
- **CI**: two tests fail on `main` for reasons outside this work (a Christmas Eve services page comparison and a
  date-based check in `test.mjs`); every PR above showed "unstable" because of them. The post-merge live check on Dec 15
  also reported that the event counts had not been published for 77 hours.
- **One accident**: opening the invite bar's `/s/` asset in Chrome on Dec 15 downloaded a copy to Matt's Mac. Safe to
  delete.
