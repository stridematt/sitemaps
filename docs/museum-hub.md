# The new train museum hub (Dec 29 2026)

Matt: "completely redo the train museum hub", "search to work like our site search and be powered by a database", then
"do it" on the preview. Family promise: type a town, a name or a wish ("dog friendly train rides near Philadelphia") and
get the right museums, with a button to book where a railroad sells seats on FareHarbor.

## Where it is

- Page: `/train-museums`. The Worker adds the new hub above the old one (`museumHub` in `worker/src/museum-hub.js`,
  called from `museumRides` in `hometrains.js`).
- Until launch it only shows at `/train-museums?hub=new`. The browser decides, so the cached page is the same for everyone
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

- A FareHarbor listing is featured when it is live, sold per person, has a photo, a date from today on, costs
  `HUB_PRICE_CAP` ($150) or less and belongs to a museum in the database: within 5 miles and sharing a name word, or at
  the same spot (0.4 miles) with a railroad name.
- One ride per museum: train rides beat admissions and tours.
- Never featured: groups, school and scout programs, charters, packages. One listing is named in `HUB_SKIP`.
- Booking opens `/__rtt/book/<id>?from=museum_hub` in a new tab (counted, with our affiliate tag) and sends the GA4 event
  `fareharbor_paid_click` with `from: museum_hub`.
- Photos are FareHarbor's own, by handle, through their image host.

## Launch

1. Matt reviews `/train-museums?hub=new` on a phone and a computer.
2. Set `MUSEUM_HUB_LIVE = true` in `museum-hub.js`. Everyone then gets the new hub; `?hub=old` shows the old one.
3. Follow up, same week: take the old hub's markup and scripts out of the page on the way out (keep the
   `rtt-mh-data` towns), move the page title and schema to the new wording, and check ads still have their places.
   Until then the old hub is still in the page, hidden.

## Test

`node --no-warnings worker/test/museumhub.test.mjs`: the real museum database, the ride rules, the page, and the hub
running in a browser (searches, filters, the map, booking link and event, Quick look, the database away).
