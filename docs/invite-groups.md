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
