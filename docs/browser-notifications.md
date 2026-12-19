# Browser notifications (Christmas Live)

Status on Dec 8 2026 (the bell, below). Visitors can turn on browser notifications for **Christmas Live around the world**
(`/christmas-live-around-the-world`). Once a day, December 1 to 25, they get "Christmas Live: new videos today" with
the cities that have new videos.

## Where the code lives

The bell that asks visitors is in this repo (`worker/src/bell/`, since Dec 8 2026). Everything else is in two Cloudflare
Workers that are edited in the Cloudflare dashboard (no git connection), so this page is the record of how they work
and what changed.

| Piece | Where | What it does |
|---|---|---|
| The bell and its card, on every page | This repo: `worker/src/bell/bell.js` (the script), `worker/src/bell/index.js` (the loader the Worker adds to every page, and the script's address `/rtt/bell.<hash>.js`) | A bell in the bottom left corner. Pressing it opens the card; "Turn on notifications" asks for permission, registers the service worker, subscribes, and sends the subscription to `rally-push`. See "The bell" below. |
| The Christmas Live page's own buttons | `rally-social` Worker, `https://rally-social.billowing-wave-c5de.workers.dev/embed.js`, loaded by the "RTT Christmas Live loader" block in the Squarespace header code injection | The "Remind me every day" / "Notifications on" button on the globe page (same subscribe steps as the bell). `embed.js` also still holds the old invite card; the bell's loader switches it off (below). |
| Service worker | `rally-push` Worker, served at `https://www.rallytakesthetrain.com/rtl-sw.js` (Workers route `www.rallytakesthetrain.com/rtl-sw.js` → `rally-push`) | Shows the notification when a push arrives and opens the page on click. Its source is the `SW` template string near the top of the `rally-push` worker. |
| Push sender | `rally-push` Worker, `https://rally-push.billowing-wave-c5de.workers.dev` | `GET /key` (public VAPID key), `POST /sub`, `POST /unsub`, `POST /test`, `GET /stats`. Sends one push per subscriber at 6 pm in the subscriber's own time zone. |
| Storage | D1 `rally-events`, bound as `DB` in `rally-push` | Tables `push_subs` (subscriptions) and `push_meta` (the VAPID key pair, made on first use). |

How a notification is built: pushes carry no payload. When one arrives, the service worker fetches
`https://rally-social.billowing-wave-c5de.workers.dev/api/globe`, takes the cities with videos from the last 24 hours,
skips cities it already announced (cache `rtl-notify`, key `/rtl-last`), names up to 3, and links to Christmas Live with
`utm_source=push&utm_medium=notification&utm_campaign=christmas-live` plus `&city=` for the first city.

## The bell never opens by itself (Dec 18 2026)

Matt: "update the bell to not auto open on the site. on desktop just have it shake same on mobile".

- **No card opens by itself, anywhere.** The first-visit card (Dec 9) and the follow-up cards on the hubs (trains,
  events, gifts, countdown) used to open on their own. Now, at the same moment, the bell only rings and shows its label
  for 5 seconds. The card opens only when the visitor presses the bell.
- **Follow-ups wait in the bell.** When the bell rings for a follow-up ("Christmas trains sell out fast" and so on), the
  next press on the bell opens that follow-up card, in full (no slim phone version). The one-per-visit and twice-per-card
  limits now count rings.
- **Desktop shakes like phones.** The shake every few seconds and the pulsing gold ring, until the bell is pressed once
  on the page, are no longer phone-only. The pill bell in the header shakes without the round ring. Sizes are unchanged.
- **Still opens on its own in one case:** a visitor who pressed "Turn on notifications", changed the browser setting and
  reloaded (Chrome asks for that) gets the card back to finish turning notifications on. That is their own action, not
  an automatic invite.
- GA4: `live_bell_shake` (first visit) and `live_bell_<step>_shake` replace `live_push_invite_view` for the automatic
  moment; the card views (`live_bell_<step>_view`) now only fire after a press.

## The bell (Dec 8 2026)

Problem (Matt: "the notification feature on the site is not working. it is just popping up and disappearing"): the
invite card in `embed.js` asked the browser for permission as it appeared on Chrome and Edge, with no click, and closed
itself as soon as the browser answered anything but Allow (and after 14 seconds in any case). Chrome hides or dismisses
permission questions that do not follow a click, so the card flashed and went, and each flash used one of the two
times a visitor was ever asked. On Dec 8 `rally-push` `/stats` showed 83 subscribers.

Fix (Matt: "add a bell with a tool tip that gets the same function for all users", then "make it lighter"):

- **A bell on every page**, bottom left, with the tooltip "Get Christmas Live notifications" (on hover and keyboard
  focus; shown by itself for a few seconds on the first page of a visit, for phones). It lifts itself above anything
  pinned to the bottom of the screen (a sticky ad, the plan bar) and hides behind the Christmas Live pop-up and the
  open phone menu.
- **The card opens from the bell and stays until it is closed.** The browser's own question comes only after a press
  on "Turn on notifications". If the browser does not say yes, the card stays and says what to do next.
- **The card is about notifications in the visitor's own browser in every state** (Matt, Dec 8, on seeing the blocked
  card lead with calendar buttons: "i want this to be for notifications in their browsers, not just google calendar").
  - Blocked in the browser: the card says how to allow notifications in that browser (Chrome and Edge, Chrome on
    Android, Firefox, Safari and the iPhone app each get their own steps) and keeps the "Turn on notifications" button.
    The card watches the permission while it is open: the moment the visitor allows notifications, it subscribes them
    without another press. A browser cannot be asked again once it is blocking, so the steps are the only way.
  - iPhone and iPad in Safari: the Home Screen steps, which is how browser notifications work there.
  - A browser with no notifications at all (an in-app browser): open the page in Chrome, Edge, Firefox or Safari.
  - The daily calendar reminder (Google Calendar, or an .ics file for Apple Calendar and Outlook; the same reminder
    the globe page offers) is one press away in those three states, behind "Calendar reminder instead". It is never
    the first thing on the card.
- **The card says what Christmas Live is and links to it** (Matt, Dec 8: "make this notification more descriptive of
  what christmas live is and link to it so it drives them to the page"). Title: "Watch Christmas happen in real time
  on Christmas Live" (linked). Under it: "Videos from Christmas events in more than 700 cities around the world. See
  what an event is like before you go." A "Watch now" button links to the globe page on every card except on the globe
  page itself. Matt's draft said 4,000 cities; that is close to the events hub's city count. Since the redesign the
  card shows the globe's own numbers, read at the time (below). The cities are the ones on the globe, the number the
  Christmas Live page shows as "cities glowing": 760 on Dec 8, in 54 countries, about 3,800 videos. (The list behind
  it has 923 hubs with videos; the ones without a place on the map are not on the globe, and counting them made the
  card say 922 where the page said 760.) The line used when the numbers cannot be had says "more than 700 cities".
- **The card shows Christmas Live itself** (Matt, Dec 8: "you are an expert mobile designer and user engagement
  specialist. make this better"). The earlier card was three paragraphs of text. Now, top to bottom:
  - a red "live" dot and "Live: new videos every day" over the title;
  - the three newest videos, each from a different city, as pictures with the city's name and a play mark. A tap opens
    Christmas Live on that city (`?city=<hub>`);
  - today's numbers ("3,848 videos from 760 cities in 54 countries"), then "See what an event is like before you go.";
  - one line on the notification ("one a day through Dec 25 ... you can turn them off any time");
  - one gold button. It is "Turn on notifications" where the browser can take them, and "Watch now" on an iPhone in
    Safari, where it cannot from the card. After notifications are turned on the card stays a few seconds with a gold
    "Watch Christmas Live now" instead of closing on a dead end.
  On a phone the card is a sheet across the bottom of the screen, just above the plan bar: it takes the bell's place
  while open, the gold button runs the full width (52px tall), and a swipe down closes it. It is never taller than
  the room above whatever is pinned to the bottom of the screen.
  The videos and numbers come from `/rtt/bell-live.json` (the Worker's `bellLive`, from the globe list it already
  keeps; the browser may keep the answer 10 minutes, and the tab keeps it in `sessionStorage` `rtl-bell-live`). It is
  asked for only when the card opens. The pictures are the Worker's own small copies (`/rtt/live-thumb/<id>.webp`,
  240 by 320). If the numbers cannot be had, the card drops the videos row and says "more than 700 cities".
  `live_push_invite_globe_click` carries `link`: `title`, `watch_now` or `video`; `live_push_invite_close` also has
  `method: swipe`.
- **From the bell to Christmas Live, then to the trains** (Matt, Dec 8: "if they navigate to the live from the bell ...
  the bell rings again after 5 seconds on the live page and says Christmas trains sell out fast, there are x trains
  running this weekend ... and send them to /christmas-train-rides"). A press on any of the card's links to Christmas
  Live (the title, a video, "Watch now") leaves a mark for the tab (`sessionStorage` `rtl-bell-go`). On the Christmas
  Live page, five seconds in, the bell rings, its label says "Christmas trains sell out fast" for a moment, and a small
  card opens: "There are 193 Christmas trains running this weekend. See if there is a Christmas train available near
  you.", a gold "Find a train near you" to `/christmas-train-rides` (`utm_medium=bell`,
  `utm_campaign=christmas-trains`) and "Not now".
  - The number is the trains hub's own count of rides with a departure this weekend (`trWeekendN` in `trains.js`),
    sent as `t` in `/rtt/bell-live.json`. Without it the card says "Christmas trains are running this weekend."
  - It waits while a video, a pop-up or a dialog is on screen, and shows once per arrival from the bell.
  - It shows for a subscriber too (the loader makes that one exception); their bell goes away again when the card is
    closed. "Not now" only closes this card. It is not a "No thanks".
  - GA4: `live_bell_trains_view` and `live_bell_trains_click` (`trains`: the number shown), `live_bell_trains_close`
    (`method`: `x`, `not_now`, `esc`, `swipe`, `bell`).
- **In the header on a computer** (Matt, Dec 9: "make it more obvious on desktop. maybe put it in the header").
  At 800px and wider the bell is a labelled button, "Get notifications", in the site header just left of the
  Christmas Live button, with a gold glow and a ringing bell until it has been pressed. The card drops down from it.
  It is laid over the header, not put into it, so nothing in the header moves when it arrives (`inHeader` in
  `bell.js` reads the place of `.rtt-hn-live` from `src/headnav.js`, and follows it as the header shrinks on scroll).
  Where there is no room for the words between the search box and Christmas Live it is the round bell alone, and
  with no room for that, or no header button to sit beside, it is the floating bell as before.
  It is the same size as the Christmas Live button beside it (Matt, Dec 9: "can you make the size of these buttons
  match?"): its height is read from that button (33px), with the same lettering (800 13px Nunito), gold edge and
  navy background. It was 40px tall with 13.5px lettering. The gold glow until it is pressed is what sets it apart.
  **Bigger** (Matt, later on Dec 9: "make the christmas live button and get notification buttons bigger ... more
  prominent so users can see them"): the Christmas Live pill is now 46px tall with 16px lettering (overrides in
  `src/headnav.js`; the pill itself is drawn by the Squarespace header code `rtl-hb-css`), 42px with 14.5px lettering
  from 800 to 1,099px. The bell follows it: `bell.js` reads the pill's height (`--rtb-h`) and letter size (`--rtb-f`)
  and sizes its icon, padding, edge and red badge from them, so the two stay a pair. "Get notifications" is 204px
  wide at that size, so the header's search box gives way on laptops (its column is
  `clamp(400px, 94vw - 850px, 640px)`: full width from about 1,590px of window, 504px at 1,440, 434px at 1,366) and
  the bell keeps its words from about 1,330px up; narrower, it is the round bell (46px). Phones are unchanged: the
  floating bell (58px) on the page, and in the phone menu the Christmas Live card (`src/menu.js`), where the chat
  bubble is now hidden while the menu is open because it sat on the card.
- **A "Get notifications" button in the phone menu** (Matt, Dec 9, asked whether he wanted one under the Christmas Live
  card there: "yes"). `src/menu.js` adds a navy, gold-edged button (46px, 16px lettering, a gold bell) under the card.
  It shows only while the bell is asking: `bell.js` puts `rtb-ask` on `<html>` then, and takes it away for a visitor
  with notifications on, a reminder saved or "No thanks". A press closes the menu and sends the document event
  `rtl-bell-open`; the bell opens its full card once the menu is out of the way, counted as a press on the bell
  (`live_push_bell_click` with `from: "menu"`). GA4 for the button itself: `live_menu_notify_click`. Not on the
  Christmas Live page, where the menu has no card and the page has its own button.
- **Clear of a collapsed Google ad** (Matt, Dec 9, a screenshot from his iPhone: "on mobile bell is hidden when you
  hide google ads move it up"). A collapsed anchor ad leaves a thin bar at the bottom with a tab (the arrow that
  brings the ad back) sticking out above the bar at the left, on top of the bell. The bell already rose above pinned
  things, but it measured the pinned element's own box (the bar), not the tab outside it. `lift()` now takes the
  highest box of everything from the element under the bell up to the pinned one, and where the tab has no box to
  measure it steps up 14px at a time until nothing pinned is under it. It looks again every second for the first
  half minute and every three seconds after that, so it follows the ad as it is collapsed and brought back.
- **Turning notifications on, step by step, with proof** (Matt, Dec 9: "on chrome when i clicked it i dont think it
  actually subscribed my browser ... make sure it connects to their browser"). The steps are: the browser's
  permission, the service worker, the browser's push subscription, saving it with `rally-push`.
  - Chrome can hide the permission question behind an icon in the address bar and never answer. The card watches the
    permission itself, so allowing it from that icon carries on without another press, and an answer of nothing
    within a second and a half is reported as "Your browser hid the question" with where to click.
  - The push subscription and the save each try twice (a subscription left over from another key is cleared first).
  - The end is proof: `rally-push` `/test` sends one notification to that subscription straight away, and the card
    says so, with what to check if it does not show (the device's own notification settings for the browser).
  - Every failure is counted: `live_push_invite_fail` with `step` (`permission`, `worker`, `push`, `save`), `error`
    and `permission`. `live_push_invite_test` carries the push service's answer (`status`).
  - Run for real on the live site on Dec 9 in Matt's Chrome (permission already allowed): `/key` 200, `/sub` 200,
    `/test` 200, and the notification "New Christmas videos from Richmond, Gallatin and Sacramento" was on screen a
    second later. Not run for real: the permission question itself, which a browser only asks once.
- **Watch Christmas Live is the main button** (Matt, Dec 9: "on step 1 i want them to do the notifications but I
  really want them to go to christmas live to make this navigational to drive page views and tell the users what to
  do. make the check out christmas live cta the main one on the first ring"). On the bell's own card the gold button,
  the full width of the card, is "Watch Christmas Live". The line about notifications and an outline button, "Turn on
  notifications", sit under it. This replaces the order described above (gold "Turn on notifications", outline
  "Watch now"). On the Christmas Live page itself there is nowhere to send the visitor, so "Turn on notifications" is
  the gold button there. After notifications are turned on, the gold "Watch Christmas Live" stays and the
  notification buttons go.
- **A browser that blocks notifications** (Matt, Dec 9, a screenshot of his Chrome "Work" profile: the card said
  "Notifications are still blocked ..."). That profile has notifications blocked for the site, so Chrome answers
  "denied" without asking, and no website can change that. The profile Claude tested in had them allowed, which is
  why the test worked and his did not. What the card does now:
  - It opens like any other card. A press on "Turn on notifications" shows the way back in place of that button:
    "Chrome is blocking notifications from this site, so it cannot ask you. Two steps fix that:", then two numbered
    steps in that browser's own words (Chrome and Edge on a computer, Firefox, Safari, Android, an iPhone app), with
    a drawing of the icon to click on Chrome and Edge.
  - On Chrome and Edge on a computer an arrow appears under the address bar ("Click the icon up here, at the left
    of the address bar"). Only where it lands under the icon: the page as wide as the window (no side panel, not
    zoomed) and a toolbar showing.
  - "Waiting for you to allow them. This card carries on by itself." It does: the moment the browser allows, the
    card subscribes with no further press. There is no button left that cannot work.
  - Chrome asks for a page reload after the setting is changed. The tab keeps a mark (`sessionStorage`
    `rtl-bell-ub`), and on the reloaded page the card opens and finishes by itself.
  - GA4: `live_push_invite_click` with `answer: blocked` (a press in a blocked browser), `live_push_invite_unblock`
    with `how`: `live` (allowed while the card was open) or `reload`.
  - Not run in a real blocked browser: the tests set the permission by hand.
- **From the trains hub to the events** (Matt, Dec 9: "the next step is if they land on christmas trains. 10 seconds
  later have the bell ring again and say Have plans this weekend? We have 30,000+ christmas events for you to pick
  from. Find christmas events near you", to `/christmas-events-for-kids`). A press on the trains card's "Find a train
  near you" leaves the next mark (`rtl-bell-ev`). On `/christmas-train-rides`, ten seconds in, the bell rings, its
  label says "Have plans this weekend?", and the card opens: "We have 30,000+ Christmas events for you to pick
  from.", a gold "Find Christmas events near you" (`utm_medium=bell`, `utm_campaign=christmas-events`) and "Not now".
  - The number is the events hub's own total (`liveTotals` in `index.js`, sent as `e` in `/rtt/bell-live.json`),
    rounded down to the thousand: 30,234 on Dec 9 reads "30,000+". Without it the card says "thousands of".
  - Like the trains card: once per arrival from the card before it, for a subscriber too, after any video or dialog
    has closed. A visitor who comes to the trains hub any other way does not get it.
  - GA4: `live_bell_events_view`, `live_bell_events_click` (`events`: the hub's total), `live_bell_events_close`.
- **From the events hub to the countdown** (Matt, Dec 9: "add another step after christmas events if they get to that
  page that says join us join our christmas countdown, subscribe on youtube, and open your advent calendar door for
  today", to `/christmas-eve-tracker`). A press on the events card's button leaves `rtl-bell-cd`. On
  `/christmas-events-for-kids`, ten seconds in, the bell rings, its label says "Join our Christmas countdown", and
  the card opens: the days left to Christmas over that title, "Join us. Subscribe on YouTube and open your Advent
  calendar door for today.", a gold "Join the countdown" (`utm_campaign=christmas-countdown`) and "Not now". The chain
  ends there. The tracker page has the YouTube subscribe link and the calendar; the page itself calls it "Rally's
  countdown calendar". GA4: `live_bell_countdown_view`, `_click`, `_close`. The follow-ups are one table in
  `bell.js` (`STEPS`: the card, its page, its mark, its title; `AFTER`: which card each one hands on to).
  **Moved** (see the next item): the countdown card now shows on the gifts hub, after the gifts card.
- **Gifts after events** (Matt, later on Dec 9: "make sure that the flow of these goes first page->live->christmas
  train->christmas events, christmas gifts driving the user to those pages"). The chain, each step ten seconds into
  the page (five on Christmas Live), is:

  | The visitor is on | The card | Its button goes to | Mark it leaves |
  | --- | --- | --- | --- |
  | any page | Watch Christmas Live (the main card) | `/christmas-live-around-the-world` | `rtl-bell-go` |
  | Christmas Live | "Christmas trains sell out fast" | `/christmas-train-rides` | `rtl-bell-ev` |
  | the trains hub | "Have plans this weekend?" | `/christmas-events-for-kids` | `rtl-bell-gf` |
  | the events hub | "Still need a Christmas gift?" | `/best-christmas-gifts-for-kids` | `rtl-bell-cd` |
  | the gifts hub | "Join our Christmas countdown" | `/christmas-eve-tracker` | none, the chain ends |

  The gifts card: the days left to Christmas over its title, "See the best Christmas gifts for kids, picked by age
  from 1 to 10. Trains, books, STEM, art and stocking stuffers.", a gold "Find Christmas gifts for kids"
  (`utm_medium=bell`, `utm_campaign=christmas-gifts`) and "Not now". GA4: `live_bell_gifts_view`, `_click`, `_close`.
  The automatic follow-ups (below) use the same order, and the gifts hub is a fourth hub for them: Christmas Live
  offers trains, events, gifts, countdown; the trains hub events, gifts, countdown; the events hub gifts, countdown,
  trains; the gifts hub countdown, trains, events. The gifts hub and every `/gift-guides` page count as the gifts
  section seen (`g` in `rtl-bell-v`).
- **Santa's sleigh flies to the bell** (Matt, Dec 9: "on first visit when the bell rings i want there to be an animation
  that goes across the screen like santas sleigh flying across the screen (on any page to the bell in its direction)
  on desktop only to point the users eyes to it ... not make it super heavy"). Once per visitor (`localStorage`
  `rtl-bell-fly`), on a computer with a mouse (800px and wider), just after the bell arrives: the sleigh comes in from
  the far side of the screen, dips and climbs, shrinks into the bell, and the bell rings as it lands. About three
  seconds.
  - Weight: the drawing is about 1.2 KB of SVG inside the bell's script, so there is no picture or library to
    download. It is one element moved by the browser's own animation (`Element.animate`, transform and opacity only),
    removed when it lands. It cannot be clicked and nothing on the page moves for it.
  - Not for a visitor whose device asks for reduced motion, not while a video or dialog is open (it waits for the
    next page), not on phones or tablets, not on the follow-up pages.
  - GA4: `live_push_bell_sleigh`.
- **The site-wide Christmas Live pop-up is retired** (Matt, Dec 9: "can you remove the site wide christmas live pop
  up?"). The pop-up was `RallyPromo` in `embed.js`, started on every page by the "Christmas Live loader" block in
  the Squarespace footer for a visitor who had not seen it. The bell's loader, which runs first (in `<head>`), now
  sets the pop-up's own "already shown" marks (`window.__rtlp`, `localStorage` `rtl-promo-live`), so the footer block
  returns at once: no pop-up, and `embed.js` (73 KB compressed) is no longer downloaded on ordinary pages. Nothing
  changed in Squarespace or in `rally-social`. `embed.js` still loads where it is used (the Christmas Live page, the
  event page strips). The bell's own invite no longer treats "has seen the pop-up" as a sign the visitor has settled
  in; it still opens by itself only on a third page of a visit, on the Christmas Live page, or for a subscriber of
  the email list. To bring the pop-up back, remove the two marks from the loader in `worker/src/bell/index.js`.
- **The card never closes by itself, and "No thanks" keeps it open** (Matt, Dec 9: "when the user says no thanks to
  notifications do not close the tool tip, keep it open and just drop the notification part so we can keep them
  navigating from it ... add an x to close it if they want, never auto close it").
  - "No thanks" still means no more asking (`rtl-bell-off`: the card never opens by itself again, and the bell is not
    loaded on later pages). On this page the card stays open without the notification line and its buttons: the
    title, the three videos, the numbers and the gold "Watch Christmas Live" (`data-state="nav"`). The bell stays on
    this page too and opens that same card.
  - After notifications are turned on, and after a calendar reminder is saved, the card used to close itself (after 12
    and 6 seconds). It now stays until the visitor closes it.
  - The x in the card's corner closes it (it was always there), as do Escape, a press on the bell, and a swipe down on
    a phone. Nothing else does.
  - "When the bell goes away" below still holds, with one change: after "No thanks" it goes on the next page, not at
    once.
- **For everyone, local, with a reason to come back** (Matt, Dec 9, on "what can make it even better": "do this",
  all four). This replaces three things written above: the bell going away, the follow-ups only through the chain,
  and the global numbers.
  - **The bell stays for everyone.** A visitor with notifications on, a calendar reminder saved or "No thanks" used
    to lose the bell. They now keep it on every page as a way to Christmas Live: its words are "What's new" (not "Get
    notifications"), it does not glow or shake, and its card has no notification part (`data-state="nav"`). The loader
    loads the script for every visitor.
  - **A follow-up for everyone, once per visit.** On the three hubs a visitor who did not come through the bell also
    gets one follow-up card, ten seconds in, for the first section in that hub's order they have not seen yet
    (`localStorage` `rtl-bell-v`: `l` Christmas Live, `t` trains, `e` events, `g` gifts, `c` countdown). The orders
    are in "Gifts after events" above (they were: Christmas Live trains, events, countdown; trains hub events,
    countdown; events hub countdown, trains). One automatic card per visit
    (`sessionStorage` `rtl-bell-au`, shared with the notification invite), each card by itself twice at most
    (`rtl-bell-c`), never while the visitor is typing or a video or dialog is open, and only on the hubs themselves
    (not on a ride's page or a city's page). On the Christmas Live page the notification invite goes first while it
    can still be shown. A press on a card's button still starts the chain as before. The cards' view events carry
    `via`: `auto` or `chain`.
  - **Local.** `/rtt/bell-live.json` is now per visitor (`private`): the Worker reads roughly where the visitor is
    from Cloudflare (`request.cf`, nothing stored) and adds their city (`where`), one video from each of the three
    closest cities with videos within 120 miles (first in `latest`), the videos near them (`nv`), the Christmas trains
    running this weekend within 100 miles (`tn`), and the events near them this weekend (`ew` within `er` miles, from
    the hub's own "near me" answer, U.S. only). The cards say "214 Christmas events within 25 miles of San Diego this
    weekend", "7 Christmas trains run within 100 miles of San Diego this weekend" and "48 of them near San Diego".
    Where a number is missing (another country, nothing near, a slow source) the card says what it said before.
    The work is in `bellLiveJson` (`worker/src/bell/index.js`), with everything it reads handed in, so it is tested.
  - **A badge.** A visitor who has been here before (first seen more than six hours ago, `rtl-bell-f`) and has not
    opened the card in the last six hours (`rtl-bell-s`) sees a red count on the bell: the cities with a new video in
    the last 24 hours (`nw`). The card's first line says the same ("Live: new videos from 12 cities today"). Opening
    the card clears it. This is the one case where the numbers are asked for before a card opens; a first visit still
    asks for nothing.
  - Script size: about 36 KB, 11.4 KB compressed.
  - Measured on Dec 9 before this change: the bell had been live since 11 pm on Dec 8, so Google Analytics held only
    the old pop-up's numbers (Dec 7: shown 319 times, notifications turned on 6 times; Dec 8: 349 and 12). The new
    events were seen leaving the browser for Google Analytics; the first full day of the new funnel is Dec 9.
- **The card opens by itself, and the bell has an unread badge** (Matt, Dec 9: "the new version does not auto open
  the tool tip. make it auto open it so they can see it and they can close it if they want. also add a little icon
  that makes it look like they have an unread message like a red 1").
  - The bell's own card opens by itself for every visitor about two seconds after the bell arrives (after the sleigh
    has landed, where it flies), at most once every twelve hours (`rtl-bell-t`; a press on the bell counts as having
    seen it). It waits while a video or dialog is open or the visitor is typing. This replaces the invite described
    below (only for a visitor who could still be asked, twenty seconds into a third page, twice at most).
  - On a phone the card that opened by itself is short (`card.mini`: the title, Watch Christmas Live, Turn on
    notifications and No thanks, about a quarter of the screen), so it does not cover the page a visitor has just
    arrived on. A press inside it, or on the bell, gives the full card.
  - It never asks the browser for permission by itself; that still waits for a press.
  - A page where it opens gets no follow-up card on top of it; the follow-ups come on later pages of the visit.
  - Every visitor who has not pressed the bell in the last six hours sees a red 1 on it. For a visitor who has been
    here before it is the real count of cities with new videos today (above 99: "99+"). A press on the bell or on a
    link in its card clears it; a card that opened by itself and was closed leaves it.
- **A Santa hat on the bell** (Matt, Dec 8). On phones and tablets the bell is a little bigger (58px), shakes every few
  seconds and sits inside a gold ring that keeps pulsing, until it has been pressed once on that page ("it pulses and
  looks like it is shaking on mobile so they want to click it"). On a computer it rings twice as it arrives. Neither
  runs for a visitor whose device asks for reduced motion.
- **The invite is kept, without the permission request.** The card opens by itself at most twice, three days apart,
  20 seconds into a page with nothing else open, and only for a visitor who can be asked (permission still "default")
  and has settled in (on the globe page, has seen the Christmas Live pop-up, or is on a third page of the visit).
- **When the bell goes away:** notifications on (`rg-push`), a calendar reminder saved (`rg-rem`), "No thanks"
  (`rtl-bell-off`; the globe page keeps its own reminder button), after Dec 25 2026 12:00, on the kids view
  (`html.rtt-kids-mode`), and on `/config`, `/cart`, `/checkout`, `/commerce` and `/account`.
- **English only**, like the old card and the notifications themselves.

### Lighter

| | Before | Now |
|---|---|---|
| What loads for the invite | `embed.js`: about 230 KB, 73 KB compressed, kept by the browser for one minute | `/rtt/bell.<hash>.js`: about 36 KB, 11.4 KB compressed, named by its content and kept for a year. When the card is opened: one small JSON answer and three small pictures |
| On which page views | every page, until a visitor had been asked twice (or had answered) | every page, 2.5 seconds after the page has finished loading, until the bell goes away; nothing for a subscriber |
| `embed.js` | as above | only until a visitor has seen the Christmas Live pop-up, and where it is used (the globe page, the strips on event pages) |

How: the Worker adds a small loader (`<script id="rtt-bell0">`, about 600 characters) to `<head>` on every page
(`bellInject` in `siteDiet`, and on 404 pages). Before anything else the loader sets the old card's own "already asked"
marks, `window.__rtlAsk = 1` and `localStorage` `rtl-ask-n = 2`. With those set, `embed.js` never shows the old card,
and the "Christmas Live loader" block in the Squarespace footer (which checks `rtl-ask-n >= 2`) stops loading
`embed.js` once the pop-up has been seen. Nothing in Squarespace or in `rally-social` was changed. If either of those
two checks is ever renamed, the old card comes back next to the bell: `worker/test/bell.test.mjs` pins the loader's
side, and this paragraph is the note for the other side.

`localStorage` keys the bell uses: `rtl-bell-n` and `rtl-bell-t` (how often and when the card opened by itself),
`rtl-bell-off` ("No thanks"), `rtl-bell-m` (the one-time carry-over below), and `sessionStorage` `rtl-bell-pv` (pages
this visit). Carry-over: a visitor whose old count was already 2 outside Chrome (they saw the working card twice, or
said "No thanks") starts with `rtl-bell-n = 2`, so the card never opens by itself for them; they still get the bell.
In Chrome the old count only ever recorded the card that closed by itself, so it is not carried over.

GA4 events (placement `site_bell`; the card opening by itself is `site_invite`): `live_push_bell_click` (`state`:
`ask`, `blocked`, `nopush`), `live_push_invite_view`, `live_push_invite_click`, `live_push_invite_answer` (`answer`,
`source`), `live_push_invite_on` and `live_notifications_on` (`source`: `site_bell` or `site_invite`),
`live_push_invite_close` (`method`: `x`, `esc`, `bell`, `no_thanks`), `live_push_bell_calendar` (`calendar`: `open`
for "Calendar reminder instead", then `google` or `ics`), `live_push_invite_globe_click`. A press on "Turn on
notifications" while the browser is still blocking sends `live_push_invite_click` with `answer: still_blocked`. The globe page's own button still sends `live_keep_click` (`action`:
`push_ask`, `push_granted`, `push_denied`, `push_off`).

Changing it: edit `worker/src/bell/bell.js`, run `cd worker && node scripts/build_bell.mjs`, then
`node test/bell.test.mjs`. The script's address changes with its content, so browsers pick the new one up as pages
refresh. To take the bell off the site, remove `bellInject` from `siteDiet` in `worker/src/index.js`. Browsers that
already ran the loader keep `rtl-ask-n = 2`, so the old card stays off for them; new visitors would get it again. The whole feature can be deleted after Christmas Day 2026.

Seen on the live site, and fixed (Dec 8):

- After PR #852 the bell sat underneath the owner's "Ads off" note, which floats 10px above the bottom edge. The bell
  only looked for things touching the very bottom edge; it now also looks inside its own box, so it rises above
  anything pinned there (PR #856).
- On Matt's phone the bell sat behind the "My Christmas plan" bar. The plan bar is drawn above the bell and can arrive a
  few seconds after it, and the bell only looked for things in its way every 5 seconds. It now looks every second for
  the first half minute, then every 3 seconds. Measured on the live hub at phone width: the bell is clear of the bar
  half a second after the bar appears, and rests 82px up, just above it.
- The card's circle is the bell in its Santa hat, in place of Rally's picture (Matt, Dec 8: "replace the image of rally
  with the bell"), so the card no longer downloads an image.

QA on the live site, Dec 8, in Matt's Chrome (the merged script, then this one loaded from its branch; the bell run with
stand-in storage and permission so his own subscription was not touched):

- The loader is in the page on the hub, the home page, the globe page, an event page, a Christmas train page,
  `/museums`, `/blog`, `/our-story` and a 404. `/rtt/bell.<hash>.js` answers 200, kept a year (`immutable`).
- The old card is off: `window.__rtlAsk` is 1 and `rtl-ask-n` is 2 after one page view.
- Computer: the bell rises above the "Ads off" note; the card opens with the site's own fonts.
- Phone width (the page in a 390px frame): the bell is 58px, shakes and pulses until pressed, rises above the plan
  bar, the blocked card fits the screen with 44px buttons, the bell hides on the kids view and under the open menu.
- The globe page: the bell sits clear of the page's own buttons.

Still not checked: a real phone (iPhone Safari and Android Chrome), where the sticky ad also shows; the owner's Chrome
has ads off. Also not run on the live site: the full allow and subscribe steps, which were tested with stand-in browser
APIs only.

Found while doing this, not changed: `rally-social`'s D1 table `social_assets` holds a staged `embed.next` that is not
live. It is the live `embed.js` plus a "Why we built Christmas Live" link card on the globe page (to
`/blog/the-story-behind-christmas-live-finding-light-on-our-familys-hardest-day`). Promote or drop it knowingly.

## Notifications stay on screen (Dec 4 2026)

Problem: on desktop, when Chrome shows its own notifications (not the operating system's), the notification flashed
for a few seconds and disappeared.

Fix, in `rally-push` version `8aace8cf`, the `showNotification` call in the service worker now has:

```js
tag: "rtl-daily",
requireInteraction: true, // stays until the visitor clicks or closes it
renotify: true,           // the next day's notification alerts again instead of silently replacing the old one
```

Existing subscribers pick it up on their own: the service worker calls `skipWaiting()` and `clients.claim()`, and
browsers check `/rtl-sw.js` for updates on the next site visit or push. Nobody needs to subscribe again.
Checked live: `/rtl-sw.js` contains both settings.

What the site cannot control:
- **macOS native notifications** (Chrome's default on Mac, and Safari): macOS decides. They stay only when the visitor
  sets Chrome's notification style to Persistent / Alerts in System Settings → Notifications. Banners close on their own.
- **Safari** ignores `requireInteraction`.
- **Windows, Linux and ChromeOS Chrome or Edge, and Firefox:** honour it, so the notification stays.

## The 6 pm sender is running (checked Dec 8 2026)

On Dec 4 2026 the `rally-push` Worker's Settings showed no cron triggers, so it was an open question whether the daily
pushes were going out. They are: on Dec 8 `https://rally-push.billowing-wave-c5de.workers.dev/stats` reported 83
subscribers, 253 notifications sent, none failing, and `last_day` 2026-12-08. If daily notifications ever stop, check
`/stats` first, then the Worker's cron trigger.

## Changing the notification itself

1. Cloudflare dashboard → Workers & Pages → `rally-push` → Edit code. The service worker is the `SW` string; there is
   one `showNotification` call.
2. Deploy, then check `https://www.rallytakesthetrain.com/rtl-sw.js` shows the change.
3. Add a line to this page with the date, the new version id and what changed.
