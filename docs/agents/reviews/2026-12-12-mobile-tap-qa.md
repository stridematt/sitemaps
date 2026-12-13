# Review: tapping on phones, events hub, Christmas train rides and Christmas Live (Dec 12 2026)

Matt watched a visitor use https://www.rallytakesthetrain.com/christmas-events-for-kids on a phone and saw them
struggle to tap buttons, then asked for the same check on https://www.rallytakesthetrain.com/christmas-train-rides
and https://www.rallytakesthetrain.com/christmas-live-around-the-world.

**How it was checked:** each page loaded in a 390 x 844 frame (iPhone width) in Chrome. Every button, link, input and
`summary` was checked with `elementFromPoint` at its center (and both ends for buttons) at every 500px of the page, for
anything on top of it. Layout shifts were recorded with a `PerformanceObserver` on `layout-shift` while chips, filters,
video tiles, globe controls and the ride were tapped. Fixes were tried in the frame first, then made live, then checked
again on the public page.

## What was wrong and what changed

| Page | What moved or hid under a thumb | Cause | Fix |
|---|---|---|---|
| Events hub | After a tap on any chip (Today, Santa, Near me), the cards below the first group of results jumped down about 80px half a second later, then again when Google filled the ad (up to about 300px) | `HUB_ADS_JS` in `hubads.js` put the in-feed ad after the first `ul.xn-list` 600ms after each render | The ad goes at the end of the results (`root.appendChild(box)`), below every card. Same unit, same 25 second reuse, same limit of 4 per visit |
| Events hub | The search box and chips moved down when the top ad loaded | `HUB_TOP_AD` kept 130px only from 760px up | 170px on phones (the fluid unit fills at about 123px plus its label); computers keep 130px |
| Train rides | Turning a filter chip on made it 19px wider, so every chip to its right slid sideways | `.xm-chip[aria-pressed="true"]::before` adds a checkmark with a 6px margin | `TR_TAP_CSS` in `trains.js`: the checkmark sits in the chip's own padding (22px left, 6px right when on), so the width never changes |
| Train rides | Cards, the sort box and the first chip sat on the screen edges (an iPhone reads a tap at the left edge as a back swipe) | The hub block's `.fluid-engine:has(#rtt-christmas-train-rides){display:block}` turns the grid off, which drops Squarespace's side gutters | 12px each side below 768px, like the events hub |
| Christmas Live | About 2 seconds after load the page jumped up about 200px | The page's script clamps the intro to 2 lines and adds Read more after load | `LIVE_TAP_CSS` in `livelink.js`: the intro starts at 2 lines with Read more's space kept (59px, 65px from 768px) until the script adds `.rtl-intro` |
| Christmas Live | "Scroll down for the live globe" could not be seen or tapped | `a.rg-sc` (bottom 18px) slid in exactly behind the Christmas plan bar | It sits 84px up (plus any anchor ad) while the plan bar shows |
| Christmas Live | During Rally's ride, the city fact card covered Zoom out and its 28px close button sat against Zoom in | `.fact` and `.zm` are both `z-index:2` in `.gbox` | The zoom buttons hide while a card is open (back when it closes); the close button gets a 44px tap area |
| Christmas Live | The four highlights under the intro ran to the screen edges | `ul.rlg-hi` has no side padding | 12px each side below 768px |

## Checked and fine

- Nothing covers any button on the three pages (the fixed header lets taps through; the plan bar's overlay is
  `pointer-events:none`).
- Train rides: every chip toggles; the "This weekend", "Pick your state" and "Pick a train" panels settle within 250ms;
  ads on that page already keep their space (`min-height` 120 and 330px).
- Christmas Live: the full-screen video player (every control reachable), carousel arrows, Remind me, Sound, Pause motion,
  Hop on Rally's train and the city stops. Vertical swipes over the globe scroll the page (`svg.g{touch-action:pan-y}`).

## Not changed (for whoever picks it up)

- Every page: the seasonal strip (`.rh-bar`, from the HEADER code injection) appears while the page parses and pushes the
  page down about 20px (layout shift 0.055). It is during load, so less likely to catch a tap.
- Events hub on phones: the whole "Next stop" bar (`.rhj__next`) is one button, so a thumb near the top of the screen can
  jump the reader to another section.
- Events hub: "Happening today" rows (`a.xn-row`) are 29px tall; 44px is the usual minimum for a thumb.
- With an ad blocker, Google's recovery message covers the page; that is Google Funding Choices (HEADER block at 90k).

## Code injection stopgap

The same fixes were first added at the end of the HEADER code injection ("RTT mobile tap fix" v1 to v3, see
`docs/squarespace-code-injection.md`). Delete that block once this PR is live.
