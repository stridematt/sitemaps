# The new train museum hub (Dec 29 2026)

Matt: "completely redo the train museum hub", "search to work like our site search and be powered by a database", then
"do it" on the preview. Family promise: type a town, a name or a wish ("dog friendly train rides near Philadelphia") and
get the right museums, with a button to book where a railroad sells seats on FareHarbor.

## Where it is

- Page: `/train-museums`. The Worker adds the new hub above the old one (`museumHub` in `worker/src/museum-hub.js`,
  called from `museumRides` in `hometrains.js`).
- Launched Dec 29 2026: everyone gets it. `/train-museums?hub=old` still shows the old hub. Before launch it only showed at `?hub=new`. The browser decides, so the cached page is the same for everyone
  and Google keeps seeing the old hub.
- Data: `/rtt/search.json?hub=1` (`museumHubData`). Every museum and feature from D1 `rally-events` (`mu_*` tables,
  built by `tools/museum-db`), plus rides that can be booked today from D1 `rally-offers`. Kept one hour; a database error
  serves the last good copy. This request is free and does not count toward the search limit.
- Browser code: `worker/src/museum-hub.client.js`. It reads words with the site search's own reader (`readQuery` in
  `museum-search.js`). After changing either file run `node tools/museum-db/client.mjs`, which writes
  `museum-hub.gen.js`. The test fails if you forget.
- The state grid, the towns, the FAQ and the link to every museum are read from the old hub's markup in the Squarespace
  page, so they are not kept twice.

## Featured rides

- A FareHarbor listing is featured when it is live, sold per person, has a photo, a date from today on and belongs to a
  museum in the database (no price limit since Dec 29, Matt: "show experiences more than 150"; `HUB_PRICE_CAP` sets one): within 5 miles and sharing a name word, or at
  the same spot (0.4 miles) with a railroad name.
- One ride per museum: train rides beat admissions and tours.
- Never featured: groups, school and scout visits, charters, packages. A "program" or "workshop" under $25 is a school
  visit; a dear one is an experience and shows ("Run One Program", drive a locomotive, $424). One listing is named in `HUB_SKIP`.
- Booking opens `/__rtt/book/<id>?from=museum_hub` in a new tab (counted, with our affiliate tag) and sends the GA4 event
  `fareharbor_paid_click` with `from: museum_hub`.
- Photos are FareHarbor's own, by handle, through their image host.

## Ads (Mediavine)

Seven places, all the site's own empty slot (`aside.rtt-ad.rtt-ad--mv`), which `mediavine.js` tags and Mediavine fills.
Kids mode and Ad Free switch them off the usual way. They are in the page from the start and never move or reload:

- after the 4th, 12th and 24th result. The list is four runs of cards with a slot between, so typing a search rebuilds
  the cards and leaves the ads alone. A slot shows only when there are results on both sides of it (the first always).
- beside the results on a computer, under the filters. It follows the reader down the list. The filter groups fold so
  the column stays shorter than the list.
- before the state lists, before the book and Whistle Stop cards, and after the FAQ.

None sits above the search or between the search and the first results.

## The blank stretch (Dec 29)

Squarespace sized this block's grid for the old hub, about 46,000 pixels. With the old hub hidden that left a long blank
space under the new one. The hub's script sets the block's grid to plain block layout and trims the padding above the
title. When the old hub is removed from the page (launch step 3) keep this.

## Phones and accessibility (Dec 29, Matt: "mobile optimize the page and make it ada compliant")

Checked with axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA, plus best practice) in four states at phone and computer
widths: opening view, a search with Quick look open, the filter sheet open, typing with suggestions. No violations.
An automated check finds only part of what WCAG asks, so these were done by hand as well:

- Contrast: every text pair is 4.5 to 1 or better (the empty map tiles were 3.2 and are now 4.9); field and pill
  borders are 3 to 1 or better.
- Keyboard: a skip link to the list; focus is always visible; after a search, a removed tag or the last "Show more"
  focus lands on the result count or the next new card; the sticky search bar never hides the focused item.
- Screen readers: the count and notes are announced; suggestions say how many there are; map tiles read "Ohio, 24
  museums" and a plain State list does the same job; "Check dates" says which museum and that it opens a new tab;
  each ad place has its own name.
- The phone filter sheet is a dialog: named, focus held inside, Escape closes, focus returns to its button.
- Nothing changes by itself: the rotating search hint is gone. Motion is off for people who ask for less.
- Phones: no sideways scroll down to 320 px (hidden labels inside the ride row used to stretch the page to 4,000 px),
  44 px touch targets, 16 px inputs so iOS does not zoom, photos sized and lazy, lower sections drawn only when near.

Not covered here: a full check with VoiceOver and TalkBack on real phones, and the parts of the page the hub does not
own (header, footer, pop-ups, ads).

## Launch

1. Matt reviews `/train-museums?hub=new` on a phone and a computer.
2. Set `MUSEUM_HUB_LIVE = true` in `museum-hub.js`. Everyone then gets the new hub; `?hub=old` shows the old one.
3. Follow up, same week: take the old hub's markup and scripts out of the page on the way out (keep the
   `rtt-mh-data` towns), move the page title and schema to the new wording, and check ads still have their places.
   Until then the old hub is still in the page, hidden.

## Test

`node --no-warnings worker/test/museumhub.test.mjs`: the real museum database, the ride rules, the page, and the hub
running in a browser (searches, filters, the map, booking link and event, Quick look, the database away).
