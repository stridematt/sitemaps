# An ad between videos in the Christmas Live player (Dec 16 2026)

Matt: "on christmas live can we add an ad between every swipe like how we are already showing the one that go to gift
guides? dont break it", with an AdSense in-feed unit: client `ca-pub-9969492367151468`, slot `8923300643`, layout key
`-hh+z+68-1u-8p`.

- **Code:** `worker/src/liveads.js` (`liveAds`, called from `livelink.js` on
  https://www.rallytakesthetrain.com/christmas-live-around-the-world only), `worker/test/liveads.test.mjs`.
- **The player is not ours to edit here.** The full screen videos belong to the rally-social Worker's `embed.js`. This
  file changes nothing in it and calls nothing in it. It watches from outside: the player gives its window (`.rgm`) a
  new `aria-label` for each video, and that is the signal.
- **What the visitor sees:** the first video plays as before. Each time they move to another video, a card covers the
  stage: "Advertisement", Google's unit, and a gold "Next video" button. The video underneath is paused and silent.
  "Next video", a swipe up on the card (outside the ad), or an arrow key puts the card away and the video plays from
  the start. The top bar (close, sound, share) stays usable throughout.
- **It cannot be what stops the videos:** no ad from Google within 5 seconds, an ad blocker, or Google's script missing,
  and the card goes away by itself. If the player's markup ever changes, nothing runs.
- **Who:** never pass holders or the kids view.
- **How often:** `LA_GAPS = [2, 3]` (Dec 18 2026): two videos, ad, three videos, ad, repeating, on phones and computers. `LA_ON = false` turns
  it off.
- **GA4:** `live_ad_view` (`ad_number`), `live_ad_continue` (`method`: button, swipe, key, no_fill; `seconds`).
- **One thing that bit:** `adsbygoogle.push({})` fills the first empty unit in the page, and this page has units
  further up still waiting to be scrolled to, so the first version's request went to one of those and the card stayed
  white. The other waiting units are stepped aside for the one call, as the site's own `rttAdPush` does.
- **Checked** in Chrome on the live page with the real player and this script added by hand: no ad on the first video;
  on the next, the card with a filled ad, the video paused at 0.1 s and muted; "Next video" plays it; the following
  video gets its own filled ad; the arrow key continues; closing the player works and the page scrolls again.
  Not checked: a real phone (the swipe on the card), and many swipes in a row.

## Things to keep in mind

- **Google's rules.** Google does not allow its ads on top of video or in places where taps are likely to be
  accidental. This card is not over a playing video and its button is apart from the ad, but an ad in a full screen
  card between every swipe is an aggressive placement, and whether it is acceptable is Google's call, not ours. If the
  AdSense account gets a policy notice about this page, set `LA_ON = false` first.
- **Mediavine.** When Mediavine goes live and AdSense comes off the site, turn this off with the rest.
- **Viewers.** An ad before every video is a lot. Watch `live_video_view` per session and `live_player_close` in GA4
  for a few days; if people watch fewer videos, raise the numbers in `LA_GAPS`.

## Phones (Dec 16 2026, 10:30 PM Pacific; Matt: "mobile optimize it")

On screens up to 640px wide, or any touch screen, the card is laid out for a thumb:
- the ad sits in the middle with room to be as tall as Google makes it (up to the screen less 210px);
- "Next video" is the last thing on the card: full width, 58px tall, clear of the home bar;
- the line above it says "Swipe up to keep watching", and a swipe up anywhere outside the ad continues (60px of
  travel, or a quick 28px flick). A swipe that starts on the ad does nothing, and so does a swipe down;
- nothing scrolls inside the card; the player's close, sound and share buttons stay on top and usable;
- a phone on its side (under 520px tall) drops the "Advertisement" line and shrinks the button to 48px so it all fits.
Checked in a phone-sized test browser on the live page with the real player at 390x780 and 360x640 (a stand-in box
where the ad goes, since the test browser gets no ad): button at the bottom, no scrolling, a real swipe up puts the
card away and the same video stays up. Not checked on a real phone.

**A way out of the ads (10:35 PM Pacific).** Matt: "add remove ads with christmas lifetime pass button to it ... below
next video". Under "Next video" the card has an outlined button, "Remove ads with the Christmas Lifetime Pass", to
https://www.rallytakesthetrain.com/ad-free. It opens in a new tab (as the player's gift guide link does), so the videos
are still there when the visitor comes back. GA4: `live_ad_pass_click` (`ad_number`). 46px tall on computers, 48px on
phones; "Next video" stays the bigger, brighter button.

**The pass button, better and faster (10:55 PM Pacific).** Matt: "make the remove ads button better when they click it
make it faster to get to that page. make it more mobile optimized".
- The button is a green pill with Rally in the wreath, "Remove ads for life" and "Christmas Lifetime Pass · $29.99
  once" (the price from pass-promo.js), and a gold arrow. 56px tall on computers, 60px on phones, full width; the wreath
  is the file the side banners already downloaded.
- It opens in the same tab now (a new tab is slower to appear on a phone). Back returns to Christmas Live.
- The pass page itself draws sooner: see "Faster first paint" in docs/pass-popup.md.

## Computers: arrows, wheel and trackpad (Dec 16, late)

Matt, on a computer: "the arrows removed and i cant swipe past the first ad fix it".

- What was wrong: while the card was up the player's side arrows were hidden, and the mouse wheel and a two finger
  trackpad swipe did nothing. Only "Next video" or an arrow key got past the ad. Checked on the live page: wheel on the
  card, card stayed.
- Now: the side arrows stay on screen. While the card is up, a click on either arrow, a wheel scroll, a trackpad swipe,
  an arrow key, or "Next video" puts the card away and plays the video. None of them skip the video underneath.
- Trackpads keep sending wheel events for about a second after the fingers lift. So only a new gesture counts (200ms
  since the last wheel event and the card up for half a second), and the rest of the gesture that put the card away is
  swallowed so it does not also skip the video. A scroll over the ad itself does not dismiss.
- The line under the ad on computers now reads "Scroll, press an arrow or click Next video to keep watching". Phones
  keep their swipe hint.
- GA4: `live_ad_continue` has two more `method` values, `arrow` and `wheel`.
- Checked in Chrome on the live page with the real player and filled ads: arrow on the first ad played the video;
  wheel on the video moved to the next one and its ad; wheel on that ad played the video without skipping it; the next
  wheel moved on; the previous arrow on the third ad played that video. Not checked on a real trackpad.

## The first ad loads while the first video plays (Dec 18 2026)

Matt: "can we make it faster so ads load faster?" then "run it on page load while video 1 is playing". The first card
of a visit waited about 2.2 seconds for Mediavine (later cards were instant because the slot is kept). Now the card is
built as soon as the player opens, out of sight (`.rla--warm`: opacity .01, no touches, hidden from screen readers),
Mediavine fills it, and it is put away the moment the ad is in. Measured in a phone-sized browser on the live page:
every card, the first included, had its ad at 0 ms. Mediavine does not fill a slot at opacity 0, which is why it is .01.
An ad loaded before it is seen can be counted before it is seen; Matt chose this. `LA_WARM = false` turns it off.

## Search events in the player; the Christmas plan no longer loads on Christmas Live (Dec 18 2026)

Matt: "we need to speed this up. So it loads daster on mobile. can we remove my christmas plan integration from
crhsitmas live and put a search events button that open sitewide search?" The plan loader (`src/plan.js`) used to force
the plan on for every visitor to this page: a 239 KB script, the plan bar, "My plan" and "Add to plan" in the player and
one small request per video. It now stops first thing on this page. `src/livesearch.js` adds one button, Search events,
to each video's action row; it closes the player and opens the site-wide search (`[data-rtt-ss-open]`). The dates line
the plan added under each video is gone with it. Tests: `test/livesearch.test.mjs`, `test/plannav.test.mjs`.

## The ad card's third button: Search Christmas Events (Dec 18 2026)

Matt: "can we integrate the site wide search bar in the ad spot on christmas live so we can driev people to search. add
a thrid button that says Search Christmas Events". The card between videos now ends with a white search bar under Next
video and the pass. It closes the player and opens the site-wide search (the hidden `#rls-open` link from
`src/livesearch.js`; the events hub if that is missing). GA4: `live_ad_search_click`. On screens up to 900px tall the
card makes room by sitting 36px into the empty part of Mediavine's frame and dropping the "keep watching" line.

## The card carries on by itself after two seconds (Dec 18 2026)

Matt: "on the ad screen when it stops. if they do not do anything auto scroll to the next video after 2 seconds".
`LA_AUTO_MS = 2000`. The count starts when the ad is really in the card and runs along the bottom of Next video. A
touch, click, key, wheel, the mouse over the ad, or a click into the ad stops it, and the card then waits as before. It
does not count while the tab is in the background. GA4: `live_ad_continue` with `method: "auto"`.

## Get the app in the player (Dec 18 2026)

Matt: "how can we incldeu the download app butotn into the player". `src/liveapp.js` adds Get the app to each video's
action row, after the event link. It presses the globe's own install button (`.rally-globe .keep .ki`): where the
browser has an install window it opens over the video; elsewhere (iPhone) the player closes and the page goes to the
globe's instructions. Hidden wherever the globe's button is hidden. GA4: `live_player_app_click` (`method`:
`install_prompt` or `steps`). Tests: `test/liveapp.test.mjs`.

## The page goes quiet behind the player; the first ad waits for the video (Dec 18 2026)

Matt: "make speed improvements to video player and mobile experience".
- `src/livequiet.js`: while the player is open the globe is not drawn on phones (`html.rtt-pv-on`, 520px and narrower)
  and its playing preview videos are paused. Busy time in the 9.5 s after a tap went from about 7 s to about 5 s (4x
  slowed processor, six runs each). Time until the first video plays did not change reliably: that is the video file
  coming from Instagram's servers through the globe's own code.
- `src/liveads.js`: the hidden ad card is built once a video is playing (or after 5 s), not 400 ms after the player opens.
Tests: `test/livequiet.test.mjs`, `test/liveads.test.mjs`.

## One row of buttons under a video on phones (Dec 18 2026)

Matt: "some of the video is cut off with all the buttons improve layout on mobile of buttons". `src/liveacts.js`
(added by `liveApp`): at 520px and narrower the action row does not wrap. Four buttons, one line, 44px tall, sliding
sideways; the dark block over the video went from 356px to 268px on a 588px screen. A sideways drag on the row is kept
from the player (which would change the video); an up or down swipe from the row still changes it.
Tests: `test/liveacts.test.mjs`.
