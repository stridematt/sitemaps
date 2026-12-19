# Invite groups: "I'm in", who is coming, invite someone else (Dec 15 2026)

Matt, Dec 15: "the experience when someone who opens the link that was sent to them needs to be optimized. It just says
I'm in. I would like for this to be truly viral. The next step is to add I'm in and I want to invite someone else so it
opens the share again and also has all the people in the group that agreed to come."

Matt's choices: first names and a count; the server in this Worker; notify the inviter, add to calendar, live updates.

## How it works

1. **Sending.** The "Invite a friend" bar and share sheet (Squarespace footer, "RTT invite bar v7") makes links ending
   `#inv=<first name>`. On event pages and guides this Worker adds `/rtt/group.<hash>.js` (`groupInject`), which adds
   `&g=<group id>` to every link the sheet makes (the phone's share sheet, Copy link, links it opens, the message box)
   and tells the server the group exists (`POST /rtt/group/claim`). A link opened by an app the browser could not catch
   has no id; the server then finds the group by page and sender's first name (last 30 days).
2. **Opening.** A link with `#inv=` (or `#grp=` from an alert) hides the old "Matt invited you" card from the first paint
   and opens the group card: who invited them, the event and its dates (from the page's Event schema), everyone who is in
   (avatars, a sentence and name chips), a first name box and **I'm in**. The list refreshes every 8 seconds while the card
   is open (15 minutes at most, paused when the tab is hidden), and a new name pops in and is read out to screen readers.
3. **After I'm in.** "You're in, Sarah", a short burst of confetti (none with reduced motion), then:
   - **Invite someone else**: the phone's share sheet with the group in the message ("Matt, Jess and I are going to
     Jungle Bells at the San Diego Zoo (Dec 19 to Jan 3). Want to come with us? Tap I'm in here:") and the same group id
     in the link (`utm_campaign=invite_group`). On a computer it opens the site's share sheet with their name filled in.
   - **Tell Matt**: the old reply, by text or the share sheet.
   - **Add to calendar**: Google, or an .ics file for Apple Calendar and Outlook (event pages only; guides have no single date).
4. **Alerts.** Everyone in a group (the sender and everyone who joined) gets "Sarah is in for Jungle Bells" on their next
   visit to an event page or guide: in the bell on phones (the mobile hub listens for the `rhub-note` event) and as a
   small note at the bottom of the screen on computers. It links to `#grp=<id>`, which opens the group.

Phone notifications while the site is closed need the `rally-push` service worker to show a message from the push
itself (today it always builds the daily Christmas Live text). That is a change in the Cloudflare dashboard, not here.

## Server

`worker/src/group/index.js`, tables in `worker/offers/invite_groups.sql` (D1 `rally-offers`, binding `OFFERS_DB`).
Load once after merging:

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/invite_groups.sql --yes
```

Until the tables exist the API answers 503 and the page shows the old card, unchanged.

| Path | What |
|---|---|
| `GET /rtt/group/g?path&from&g&dev` | the group as the card shows it; makes it if the link is new |
| `POST /rtt/group/claim {g,path,name,title,dev}` | the sender's browser when they share |
| `POST /rtt/group/join {g,path,from,name,title,dev}` | I'm in (same phone again: renames, no second row) |
| `GET /rtt/group/mine?dev&since` | who joined my groups since I last looked |

Only the site's own pages may call it (Origin or Referer). Kept: a first name (one word, letters, 20 characters, a short
block list), the page, the event name, times, and a random device id made in the browser. No email, phone, IP or place;
the join limit uses a salted hash of the network address. Device ids never leave the server. Limits: 60 people a group,
20 joins an hour from one network. The card says first names are shown to people who have the link.

## GA4

`invite_land` (has_group, view), `invite_join` (group_size, has_name), `invite_reshare` (group_size), `invite_tell`,
`invite_calendar` (type), `invite_details`, `invite_alert`, `invite_land_fallback`. The share sheet's own `share` event
(a key event since Dec 14) still fires for every reshare made through it. `invite_join` is the one to make a key event;
the property is at its 30 key event limit, so one has to come off first.

## Tests

`node test/group.test.mjs`: pages, names, the API on Node's SQLite (claim, join, rename, names not ids, alerts, the
fallback by name, limits), the card in jsdom (landing, I'm in, invite someone else with the group in the message,
calendar link, Escape), the fallback to the old card, and the share helper adding the id in plain, encoded and
double-encoded links.

## Page kinds and "How this works" (Dec 15 2026, second PR)

Matt: "i want users to understand how this feature works ... mobile friendly, most importantly" and "customize it for the
gift guides so it says send this gift guide to a friend. and for experiences send experience to friend and for train send
train to friend."

| Kind | Pages | Bar and sheet | Landing card |
|---|---|---|---|
| `event` | `/christmas-events/<slug>` | unchanged ("Invite a friend to join you this Christmas") | group, with dates and calendar |
| `guide` | `/<place>-events/.../best-christmas-activities` | unchanged | group |
| `train` | `/christmas-train-rides/<state>/<ride>` | "Send this train to a friend", button "Send" | group: "Matt invited you to ride the <Event schema name>", dates, calendar; reshare "Matt and I are riding the ..." |
| `exp` | `/experiences` | "Send this experience to a friend" | group: "Matt wants to book a Christmas experience with you", then pick one from the list |
| `gift` | `/gift-guides/<slug>` | "Send this gift guide to a friend" | no group and no server calls: "Matt sent you a gift guide", Open the gift guide, Send to a friend, Start a gift list (clicks `#rgs-bar`) |

`kindOf(path)` in `worker/src/group/index.js` decides; the loader carries the kind (`data-kind`) and, for train, exp and
gift, relabels the Squarespace bar (`.rib__t`, `.rib__go`), its sheet (`.ris__h`, `.ris__p`) and the phone's in-page card
(`.rhub-inv`) as soon as they appear (a MutationObserver that also puts the words back if the bar's own script rewrites
them). Words live in `KIND_WORDS`.

**How this works**: a "? How this works" button under the share sheet's heading (added whenever the sheet is built) and on
every landing card opens a bottom sheet on phones (a dialog on computers): a live looking example of what the friend sees,
three numbered steps, a privacy line and "Got it". Swipe down, the X, the backdrop or Escape close it; Escape and taps do
not reach the share sheet under it, and focus goes back to the button. Gift guides get their own steps (send, they see it
is from you, shop together). GA4: `invite_help_open` (from sheet or card, kind), plus `invite_gift_send`,
`invite_gift_list`, and `kind` on `invite_land`. `window.rttInviteHelp()` opens it from anywhere.

**On the bar itself** (Dec 15 2026, Matt: "i want them to be able click see how this works on mobile"): the loader adds a
small "? How it works" tab on the top edge of the sticky bar on every page that has it (`.rgh-tab`, absolutely placed on
`.rib`, so the bar does not change size; its tap area is 42px tall). A tap before the script has loaded loads it and opens
the sheet (`__rghWant`). It hides with the bar (closed, typing, the bell card open). GA4: `invite_help_open` with `from: bar`.

**Walkthrough** (Dec 15 2026, Matt: "make this 10x better on mobile"): the How it works sheet is three swipeable steps, each
a picture of what really happens on a navy card (the text your friend gets with the link preview and this page's title;
the I'm in card with a tap pulse; the group with the "Sarah is in" bell note sliding in), one heading and one line each.
Native scroll snapping for the swipe, dots (44px tap targets), Next, arrow keys, a drag down to close, and it fits a
360 x 640 phone without scrolling. The last step's button turns the lesson into a share: "Invite a friend now" (or "Send
it now" on gift guides) closes the sheet and opens the share sheet when opened from the bar; "Back to sending" from the
share sheet; "Got it" from a landing card. GA4: `invite_help_open`, `invite_help_done` (reached the last step),
`invite_help_cta`.

**Inside the bar** (Dec 15 2026, Matt: "i want the how it works to be in the actual sticky tab so they can click or tap
there too"): the "? How it works" line now sits inside the bar, under its words (the words and the line share a column,
`.rgh-col`, in the words' place between the picture and the button). The words still open the share sheet; the line opens
the walkthrough. The bar grows by one short line (about 65px tall on a 390px phone); the mobile hub measures it, so the
lift for the gift list button still clears it.
Made easier to tap the same day (Matt: "make it better for tapping"): a filled 28px pill with a ? circle and an arrow,
13px words, a tap area about 46px tall and 26px wider than the pill, a pressed look, and no text selection on a long press.

**Walkthrough redesign** (Dec 15 2026, Matt: "improve the design of the tutorial. it looks like ai slop"): the progress
dots are now a train line with three named stops (Send, I'm in, Who's coming; gift guides: Send, It opens, Shop) and a
red engine that rolls to the stop you are on (`.rgh-dots[data-at]`, `.rgh-train`); stops are still buttons. The picture
is the site's flat night sky ending in a snow hill that runs into the sheet, with the message, card and bell note set
slightly askew like pasted scraps. Gone: the caps label, the gold step number, the gradient with dots, the boxed lock
line and the pulse. Step headings are in Fraunces. Next is full width under the line.

**Phone QA** (Dec 15 2026): checked at 320 x 568, 360 x 640, 375 x 667, 390 x 844, 430 x 932 and on its side at 667 x 375
and 844 x 390, both the event and gift versions, all three steps, with a 90 character page title: no scrolling inside the
sheet, nothing off screen, the engine on the current stop, labels not touching, buttons 44px or more. Fixed: short
phones (under 600px tall) get a shorter picture; a phone on its side puts the picture beside the words; the screen
reader line no longer adds 9px of scroll; the step strip matches the sheet's padding on phones. Finger swipes both ways,
drag down to close and reduced motion checked with real touch events in Chromium.

**Rally on the engine** (Dec 15 2026, Matt: "make the train rally on the train from christmas eve express so the design
matches"): the engine on the walkthrough's track is the same drawing as the night scene at the top of the pages: Rally in
his Santa hat at the window of the red engine. `rallyEngineSvg()` in `worker/src/group/index.js` cuts the first car out of
`TR_NIGHT_SCENE` (`trains-night.js`), drops its smoke, lamp beam and glow, and puts it into the script in place of the
simple engine, which stays as the fallback if the scene changes shape. The script is about 84 KB (28 KB of it the
drawing); it loads after the page, or on a tap.

**Phone UX** (Dec 15 2026, Matt: "improve mobile ux"): tap the picture to go on (its left third goes back), like a
story; the phone's back button closes the walkthrough instead of leaving the page (`history.pushState`, not on
/experiences, whose own page listens for history changes); the first time on a phone the steps nudge sideways once to
show they swipe (`rgh-seen` in localStorage); a short buzz on each step where the phone has one; the page behind cannot
scroll or zoom on a double tap. GA4: `invite_help_tap` (dir).

## Analytics: the whole share loop (Dec 15 2026)

Matt: "improve google analytics for share. i want to know exactly what is going on with this feature."

**On every event** (register these as event-scoped custom dimensions in GA4 to use them in reports):

| Parameter | Values | Meaning |
|---|---|---|
| `inv_kind` | event, guide, train, exp, gift | the kind of page |
| `inv_role` | sender, friend | friend = arrived by an invite link |
| `inv_depth` | 0, 1, 2 ... 9 | 0 a sender; 1 their friend; 2 a friend of that friend. Links carry `&d=` from the second share on |
| `inv_size` | number | people in the group, when known |
| `inv_joined` | 0, 1 | this visitor has said I'm in |

**The loop, in order**

| Step | Event | Extra parameters |
|---|---|---|
| Saw the bar | `invite_bar_view` | |
| Opened the share sheet | `invite_bar_click` | `target` button, words, inpage |
| Closed the bar | `invite_bar_close` | |
| Picked a channel | `invite_share_click` | `method` (share, text, whatsapp, facebook, email, instagram, copy_link ...), `with_name`, `big` |
| Phone share sheet | `invite_share_start`, `invite_share_done`, `invite_share_cancel` | `method` native, `reason` |
| (footer script, unchanged) | `share` (key event), `invite_open` | method, placement |
| Friend arrived | `invite_land` | `view` link or alert, `method` (the utm_source of the link), `has_group`, `returning` |
| Card shown | `invite_card_view` | `view` join, joined, gift |
| Old card shown instead | `invite_land_fallback` | |
| Said I'm in | `invite_join` | `secs` (from arriving), `has_name` |
| Could not join | `invite_join_error` | `error` name, name_typed, full, slow, network |
| Left without joining | `invite_dismiss` | `inv_how` x, outside, escape; `secs` |
| Read the page instead | `invite_details` | `secs` |
| Passed it on | `invite_reshare` | `method` native, sheet, copy |
| Told the sender | `invite_tell` | `method` |
| Calendar | `invite_calendar` | `type` google, ics |
| A name appeared live | `invite_live_update` | `added` |
| Alert shown to the group | `invite_alert` | `where` bell, toast |
| Gift guide card | `invite_gift_send`, `invite_gift_list` | |
| How it works | `invite_help_open`, `invite_help_step`, `invite_help_tap`, `invite_help_done`, `invite_help_cta`, `invite_help_close` | `inv_from` bar, sheet, card; `inv_step` 1 to 3; `inv_how` x, outside, escape, drag, back, cta; `secs` |

**Questions it answers**
- How many people who see the bar share: `invite_bar_view` → `invite_bar_click` → `invite_share_click`, by `inv_kind`.
- Which channel brings friends back: `invite_land` by `method`, then `invite_join`.
- Is it viral: `invite_join` and `invite_reshare` by `inv_depth`. Joins at depth 2 and up are friends of friends.
- Where friends drop: `invite_card_view` → `invite_join` or `invite_dismiss` (with `secs`) or `invite_join_error`.
- Does How it works help: `invite_help_step` by `inv_step`, `invite_help_close` by `inv_how`, `invite_help_cta`.

**The server's own count** (GA misses ad blockers; D1 does not). Matt runs:

```
cd /Users/matt/sitemaps && npx wrangler d1 execute rally-offers --remote --command "SELECT substr(g.created,1,10) day, COUNT(DISTINCT g.g) groups, COUNT(m.dev) joins, ROUND(1.0*COUNT(m.dev)/COUNT(DISTINCT g.g),2) joins_per_group FROM invite_groups g LEFT JOIN invite_members m ON m.g=g.g GROUP BY day ORDER BY day DESC LIMIT 14"
```

The script also loads as soon as the bar is on screen (it used to wait 1.2 s after the page), so the first tap is counted.

## Reward for sharing (Dec 16 2026)

Matt: "i want to add a reward if they share. next to how it works say get the premium version of this site when you share
and after they share give them promo code RALLYFREE4LIFE and have link: https://www.rallytakesthetrain.com/ad-free. make
it epic and make them want to click on the sticky cta."

- **On the bar**: a gold pill with a gift and a slow shine beside How it works: "Share, get Premium free" ("Premium free"
  under 375px). On phones How it works becomes its round "?" so both fit on one line and the bar stays 77px tall; on
  computers both keep their words. The pill opens the share sheet.
- **In the share sheet**: a gold note under the heading, "Share and get Premium free. Every ad gone, for life. Your code
  appears as soon as you share."
- **After a share**: "You unlocked Premium" on the night sky, confetti, and a golden ticket with Rally's engine on the
  stub and the code `RALLYFREE4LIFE`; "Copy code and go ad free" (copies, opens `/ad-free` in a new tab) and "Copy code".
  Premium is the Lifetime Christmas Event Pass.
- **What counts as a share**: the phone's share sheet finishing; or a tap on a channel in the site's sheet (the reward
  shows when they come back to the page, or after 4.5 s if the page never left; Copy link after about a second). The
  site cannot see whether a WhatsApp or text was really sent.
- **Kept on the device** (`rgr-won` in localStorage): the pill then reads "Your Premium code" and reopens the ticket.
- The code is in the page's script (`CODE` in `worker/src/group/client.js`), so anyone who looks can read it, and anyone
  can pass it on. To change or end it, change `CODE` there and the coupon in the store.
- GA4: `invite_reward_click` (pill before sharing), `invite_reward_unlock` (`method`), `invite_reward_view`,
  `invite_reward_copy`, `invite_reward_go`.

## Social networks on the share sheet (Dec 16 2026)

Matt: "put next door first and the other social media networks on invite so we get social sharing."

The footer script builds the sheet with most networks behind "More". `sheetSocial()` in the client adds **Nextdoor**
(first) and brings the networks onto the sheet itself. Order (`NET_ORDER`): Nextdoor, Facebook, Instagram, TikTok, then
Share, WhatsApp, Text, Email, then Pinterest, X, Threads, Reddit, LinkedIn, Bluesky, Copy link, Copy message, More
(Telegram, LINE, KakaoTalk stay under More). Moved buttons keep the footer script's own behaviour.
Nextdoor opens its share page (`nextdoor.com/sharekit/?source=rallytakesthetrain&body=`) with the message and a link
tagged `utm_source=nextdoor`; it sends the `share` key event (method nextdoor) and `invite_share_click`, and counts for the
reward. Its icon is a plain house, not Nextdoor's logo. Only on pages with the invite script.

**Renamed (Dec 16 2026, Matt: "changed name to christmas event lifetime pass. share and get christmas event lifetime pass
for free").** The reward is no longer called Premium anywhere. Bar pill: "Share, get the Christmas Event Lifetime Pass
free" on computers, "Lifetime Pass free" on phones (the full sentence is its label for screen readers); after a share,
"Your pass code". Share sheet note: "Share and get the Christmas Event Lifetime Pass for free. Every ad gone, for life.
Your code appears as soon as you share." Reward: "You unlocked the Christmas Event Lifetime Pass".

**20% off, not free (Dec 16 2026, Matt: "change it to 20% off lifetime pass when you share not free").** Bar pill:
"Share, get 20% off the Christmas Event Lifetime Pass" on computers, "Share, get 20% off" on phones; after a share, "Your
pass code". Share sheet note: "Share and get 20% off the Christmas Event Lifetime Pass. Every ad gone, for life. Your code
appears as soon as you share." Reward: "You unlocked 20% off", ticket line "20% off the Christmas Event Lifetime Pass.",
button "Copy code and get the pass". The code is still `RALLYFREE4LIFE` (`CODE`); what it takes off is set in the store,
not here.
The code is `SHARE20` since Dec 16 2026 (Matt: "make the promo code share20"); `RALLYFREE4LIFE` is no longer shown.

## Christmas Live (Dec 17 2026)

Matt: "we need to add the share to /christmas-live-around-the-world and have it be the same share and get 20% off and
how it works but share christmas live with family."

The footer script does not put its bar on Christmas Live, so the invite script builds it there (`liveBar()`,
`liveSheet()`, `liveShare()` in `client.js`; page kind `live`, `LIVE_PATH` in `index.js`). It uses the footer bar's
class names, so the rest follows by itself: the loader adds "? How it works" and the gold "Share, get 20% off" pill, the
sheet gets the reward note, "How this works" and Nextdoor first, and a share unlocks SHARE20.

- **Bar**: "Share Christmas Live with family", a Share button, a close X (hidden for the rest of the visit).
- **Share**: the phone's own share sheet on phones; on a computer a sheet with Nextdoor, Facebook, WhatsApp, Text,
  Email, X and Copy link. Message: "Watch Christmas live around the world with us. New videos every day until
  Christmas:". Links carry `utm_campaign=invite_bar&utm_content=live`.
- **How it works**: "Watch Christmas together": Share Christmas Live, They watch with you, New videos every day.
- No group and no landing card: the link opens Christmas Live itself.
- On a computer the bar stays just above the "My Christmas plan" bar while that is showing.
- GA4: the same events, with `inv_kind` live; `share` with `content_type` live.

**Christmas Live, second pass (Dec 17 2026, Matt: "make it better").**
- The message carries the page's own numbers, read from `.stats b[data-k]`: "Watch Christmas live from 742 cities
  around the world with us. 4,167 videos, and new ones every day until Christmas:" (the plain line if they are missing).
- The sender's first name rides on the link (`#inv=Name`; typed in the computer sheet, or the name the other pages'
  sheet remembered). Family who open it see "Matt shared Christmas Live with you. Pass it on to your family" on the bar
  (`invite_land`, `inv_role` friend). Still no pop-up over the page.
- The page's own Share button (`.ksh`) opens this same share, so it earns the same reward.
- The computer sheet also has Pinterest, Threads, Reddit, LinkedIn, Bluesky and Telegram.

## The bar and Mediavine's bottom ad on computers (Dec 18 2026)

Matt, with Mediavine live: "this is broken can you fix it so it sits right above this ad." The footer script lifted the
bar by the height of `#fixed_container_bottom`, Mediavine's 400px see-through box around a 90px ad, so the bar floated
mid-page (`bottom: 410px`). `BAR_PLACE` in `worker/src/group/index.js` is a small inline script that `groupInject` now
adds to **every** page: from 760px wide it measures what is really showing at the bottom (`.adhesion_wrapper`, Google's
anchor, the "My Christmas plan" bar) every 0.8 s and sets `--rgd-b` so the bar sits 10px above it (ad, then the plan
bar, then the invite bar). A stylesheet rule with `!important` wins over the footer script's inline style. Phones are
left to the mobile hub.
