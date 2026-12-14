# Popup email path (Dec 13 2026)

Matt: "there are people just shopping so this could be huge to email them links to buy". The checking popup
(`trCheckPop` in `worker/src/trains.js`) keeps its booking button exactly as it was and adds a second, quieter path for
people who are not ready to book.

## What the visitor sees

- Under the booking button: "Not ready yet? Email me this link". Tapping it opens an email field and an unticked box,
  "Also tell me when 2027 Christmas trains open".
- The first time someone closes the popup (X, tap outside, Escape) once the seats are showing, it asks instead:
  "Not ready to book? We'll email you the booking link for <ride>." Closing again closes it.
- After sending: "Sent. Check your inbox for the booking link to <ride>." The booking button stays.
- A hidden bot trap field: if it is filled, nothing is sent.

## The test (ended Dec 13 2026)

Matt ended the split the same night: every ad visitor gets the email path (`popup_test` is `email`); `?rtt_ab=control` still shows the plain popup for checks. The notes below describe how it ran.


Each ad session is put in one arm and keeps it for the session (`sessionStorage rtt-cp-ab`):
`email` (sees the email path) or `control` (the popup as before). Every popup event carries `popup_test`. Compare the
two arms on `fareharbor_paid_click` per ad session before keeping the email path for everyone. Force an arm for checks
with `?rtt_check=1&rtt_ab=email` or `rtt_ab=control`.

## GA4 events

The popup never sends `generate_lead`: the site footer's "lose the ads" offer (Squarespace, "Post-signup ad-free
prompt v2") opens on that event, and Matt does not want it after a train popup email. Mark `check_pop_email_submit`
as the key event instead.

| Event | When | Parameters |
|---|---|---|
| `check_pop_email_open` | the email field opens | `trigger`: link or close |
| `check_pop_close_ask` | a close was turned into the email ask | `method` |
| `check_pop_email_error` | an email that does not look valid | |
| `check_pop_email_submit` | an email sent | `trigger`, `optin_next_season` yes or no |
| `email_link_click` | someone opens the booking link from the email | `ride`, `src` |

All popup events also carry `ride`, `popup_variant`, `popup_test`, `phase`, `seconds_open`.

## Where the email goes

The browser posts to the site's Zapier hook (the same one as the ride gates), with:

`email`, `list` (christmas-train-alerts when the 2027 box is ticked, otherwise christmas-train-link), `subscribe`,
`source` ride popup email link, `gate_version` cp-email-1, `alert` booking_link, `wants_next_season` yes or no,
`season` 2027, `ride_id`, `ride`, `railroad`, `town`, `state`, `book_link`, `ride_page`, `ad_campaign`,
`traffic_type`, `trigger`, `page`, `page_url`, `page_type`, plus the location fields from `__keGeo` when present.

**Live setup (Dec 13 2026, Zapier "Global Email Sales" v20):** Catch Hook, Google Sheets log, then a Filter
(`gate_version` exactly `cp-email-1`) and Gmail Send Email from hello@rallytakesthetrain.com (From Name "Matt at
Rally Takes the Train", reply to hello@, subject "Your booking link for {ride}", HTML body with the red "See current
price and availability" button on `book_link`, the ride page link and the coloring pages link). Other signups stop at
the filter (filters use no tasks). Note: that zap had no Sender step; the full routing version is the paused draft
"Backup - Global Email Sales". Later, for Sender: route `list = christmas-train-link` to the English Christmas group (it is new), and map
`book_link`, `ride`, `ride_page` and `wants_next_season` to Sender custom fields so the emails can use them.

## The booking link in the email

`https://www.rallytakesthetrain.com/christmas-train-rides/go/<ride id>?src=email` (`trGoPage`). It sends
`email_link_click` to GA4 and goes on to the ride's FareHarbor referral link, the same one the popup button uses, so
the commission tracks. If the ride has sold out, ended or lost its referral link, it goes to the ride's own page
instead; an unknown ride goes to the hub. Noindex, no cache.

## The emails (Sender)

Sent as Matt from hello@rallytakesthetrain.com (that address has to be a verified sender in Sender). Drafts:
[popup-email-drafts.md](popup-email-drafts.md).

1. Right away: the booking link for their train (Sender automation on the new subscriber).
2. About a day later: a reminder with the link. Sender cannot see seats, so it sends to everyone in the flow; the link
   itself protects them, because `/go/<ride>` sends a sold out or finished ride to its page instead of FareHarbor.
3. When seats run low: needs the site to tell Sender (a later build: the Worker already knows `fh_open` and seat
   status, and could post a "low seats" tag for that ride's subscribers through Zapier). Not live yet.

All of them should stop after December 25. Subscribers who ticked the 2027 box stay on the 2027 alerts list after
Christmas; the others get nothing more.

## Rally on the train (Dec 13 2026)

The checking animation draws Rally's own Christmas train (`RallyTrain.draw` from rally-social's `rally-train.js`,
the same art as the ride page boarding pass and Christmas Live) on a canvas in the track. The script loads as soon as
an ad visitor's popup is due; until it is ready the small SVG train runs, and `has-rally` on `#rtt-cp` swaps them.
Reduced motion: Rally waits at the end of the track.

## The box on the ride page (Dec 13 2026)

`trEmailBox` puts the same offer on the ride page, under the tickets box and date picker, for every visitor, on every
ride that books through Rally's FareHarbor link while seats are open (the rides the ads run for). Same fields and
hook, `gate_version` cp-email-1 (so the zap's Gmail step sends the booking link), `source` "ride page email box",
`trigger` page_box. GA4: `ride_email_box_view`, `ride_email_box_start`, `ride_email_error`, `ride_email_submit`
(`optin_next_season`), all with `from` page_box. No `generate_lead`.

## Share this train (Dec 13 2026)

`trShareBox` puts "Booking with someone else?" under the railroad history card (`trHistGo`) on the same rides as the
box above (Rally's FareHarbor link, seats open, not sold or ended). Buttons: Text, Email, WhatsApp, Facebook, Messenger
(phones only), X, Threads, Pinterest, Reddit, LinkedIn, Telegram, Copy link, and More (the phone share sheet, where the
browser has one). Shared links are the ride page with `utm_source=share&utm_medium=<network>&utm_campaign=ride_share`.

The friend email form posts their email and the sharer's first name (cleaned, 30 letters, "A friend" if empty) from
the page straight to its own Zapier hook (`TR_SHARE_HOOK`, catch 4rxgqhk), `gate_version` cp-share-1, `source` "ride page
share email", `book_link` `/christmas-train-rides/go/<ride>?src=share_email`. The zap is **"Train share email"**
(id 389376333, live v1, a copy of Global Email Sales): Catch Hook, Google Sheets, Filter (cp-share-1), Gmail from
hello@ with subject "{From Name} sent you a Christmas train: {Ride}" and the same card design and book section as v22.
Limits: 5 sends per page load and a bot trap field. The hook is public like the popup hook, so someone could post to it
directly; each email is one Zapier task. GA4: `ride_share_view`, `ride_share` (`method`: the network or
friend_email), `ride_share_email_error`. No `generate_lead`.

On phones the network buttons sit in one row that scrolls sideways, and Messenger shows by CSS (touch screens), so the
box keeps one height while the page loads. Its CSS comes before its markup (`TR_SHB_CSS`), its script after (`TR_SHB_JS`).

Around Dec 20 to 22, change "Order today, get it before Christmas" in both zaps (Amazon can no longer deliver in time).
