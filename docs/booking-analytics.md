# Booking window analytics (Dec 7 2026)

Every FareHarbor booking window on the site sends the same detailed GA4 events (property `G-XZGK9M350Q`, account
557888753 "Rally Takes The Train"). The code is one small tracker, `worker/src/bktrack.js` (`BK_TRACK`), kept inline on
the page (`data-rtt-inline`, which `externalize` skips), so a script file that fails to load can't switch it off.

| Where | Window | Code |
|---|---|---|
| Weekend pages (every city, region and state), experience cards, time buttons and train cards | a new tab (Dec 9 2026, Matt; was our sheet), with `booking_open`, `select_item` and `booking_new_tab`, `lightframe=new_tab` | `WK_BOOK_JS` in `worker/src/index.js` |
| Site search, partner experiences | none since Dec 9 2026: a new tab, `fareharbor_paid_click` (`from: site_search`) | `bookTab` in `worker/src/sitesearch.js` |
| Train ride pages | FareHarbor's Lightframe on wider screens, our sheet on phones | `TR_LF` in `worker/src/trains.js` |

The city guides and the events hub don't open a booking window: their partner links (`book_ahead_ticket_click`,
`featured_ticket_click`) go straight to FareHarbor and keep their own click events. Since Dec 9 2026 the hub's Featured row also sends
`fareharbor_paid_click` (`from: hub_featured`), so every paid FareHarbor click from search (`site_search` and
`hub_featured`) is in one key event.

## Events

| Event | When | Parameters |
|---|---|---|
| `booking_open` | the window opens | `surface` (weekend, search, train), `lightframe` (sheet, phone_sheet, overlay), `placement` (wk_card, wk_time, site_search, or the ride page's button), `offer_id`, `item_name`, `partner` (FareHarbor company), `city`, `slot_time` (date and time of a time button), `list_position`, `page_type`, `page_path`, `value` and `currency` when the price is known |
| `select_item` | the same moment | GA4's own e-commerce event with `items[]` (`item_id`, `item_name`, `item_brand` = partner, `item_category` christmas_experience or christmas_train, `item_list_name`, `index`, `price`, `location_id` = city). Shows up in Reports > Monetization without any custom dimension. |
| `booking_progress` | FareHarbor loads another page inside the window | the open parameters plus `fh_pages` (1, 2, ...): the visitor went past the first screen toward checkout |
| `booking_new_tab` | "New tab" | the open parameters |
| `booking_close` | the window closes | the open parameters plus `method` (back_button, outside, escape, browser_back, new_tab, left_page, replaced), `seconds_open`, `fh_pages` |

The older events still fire for the reports built on them: `wk_book` (now with placement, item_name and city),
`wk_book_new_tab`, `site_search_book_sheet` (now with item_name, offer_id and search_term), `site_search_book_new_tab`,
`train_ticket_click`, `train_lightframe_open`.

## Bookings (purchases)

The window's address carries FareHarbor's own GA4 linking, the way FareHarbor's Lightframe does on desktop: `g4=yes`,
`ga4t=G-XZGK9M350Q,<client id>__<session id>;` and `back` (the page). The weekend and search windows go through
`/__rtt/book/<offer>`, and `bookRedirect` (`worker/src/offers.js`, `fhGa4`) passes those three on to FareHarbor, only
when they are well formed. A purchase reaches GA4 only if FareHarbor sends it for that partner.

## Clicks in D1

`offer_clicks` (rally-offers) counts every `/__rtt/book/` request by day, offer and page. Crawlers follow these links
too, so from Dec 7 a request that looks automated (`isBot`: a bot user agent, or Chrome without `Sec-Fetch-Dest`) is
stored under `<page>:bot`. Compare the plain rows with GA4's `booking_open`.

## GA4 setup (Admin > Custom definitions)

Registered (event scope): `lightframe` (Booking window), `placement`, `city`, `method`, `page_type`, and since Dec 7
2026 `surface` (Booking surface), `offer_id` (Booking offer id), `partner` (Booking partner), `slot_time` (Booking slot
time), `item_name` (Booking experience name). Metrics: `seconds_open`, and since Dec 7 `fh_pages` (Booking FareHarbor
pages) and `list_position` (Booking card position). GA4 is signed in as matthewccecil@gmail.com (`authuser=1` in Matt's
Chrome on Dec 7). Still to do once `booking_open` has fired: Admin > Events, star it to make it a key event (GA4 only
lists events it has seen).

## Rate limit (Cloudflare)

The zone's rate limiting rule "Site scrape limit" allows 60 requests a minute per visitor. A weekend page loads about
60 `/rtt/s/` files on a first visit, so on Dec 7 `/rtt/s/` and `/rtt/live-thumb/` were added to the rule's exclusions
(with `/api/`, `/s/`, `/__indexnow/`, `.txt` and `/sitemap.xml`). A new path that a page loads many times needs the same.

## Check it

On a weekend page, in the console: `dataLayer.filter(x => x[0] === "event").map(x => x[1])` after opening a card
shows `wk_book`, `booking_open`, `select_item`; after closing, `booking_close`. In GA4, Reports > Realtime shows the
events within a minute. Tests: `worker/test/wkmove.test.mjs`, `sitesearch.test.mjs`, `lightframe.test.mjs`,
`offers.test.mjs`.

## Viator (second seller, Dec 7 2026)
- Code: `worker/src/viator.js`. Affiliate API key is the Worker secret `VIATOR_API_KEY` (never in the repo or chat). PID P00336553.
- One-time database change: `cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --file worker/offers/viator.sql` (adds `offers.url` and the `viator` provider row).
- **Every city, by Viator destination (Dec 8 2026).** The search runs per Viator destination, not per city page: our ~4,000 city pages collapse to far fewer destinations (Plano and Frisco are Dallas). `tools/offers/build_viator_dests.mjs` gives every live city page (rally-events `pages`, kind `city`; center = the median of its live events' venues, else the place's own point) the nearest Viator destination within 40 km, preferring type CITY, and writes `tools/offers/viator-destinations.json` (destination id, name, center, cc, region, tz, currency, the flagship guide or nearest city page, how many of our cities it covers). Weekend cities first, then by cities covered. It prints how many cities got a destination and how many did not. Rebuild it (reads only):
  `cd ~/sitemaps && VIATOR_API_KEY=<production key> node tools/offers/build_viator_dests.mjs` then commit the JSON (a merge deploys it). Until the file is filled, the queue is exactly the weekend cities, as before. A weekend city added after the last build takes the listed destination within 40 km of it (no rebuild needed); rebuild anyway when many cities are added. Names claim first (Phoenix takes Phoenix before Mesa can); a weekend city whose only nearby destination already belongs to another weekend city shares it and is not searched again (Plano with Dallas, Aurora with Denver, Mesa with Phoenix). Only places count as destinations (CITY, TOWN, VILLAGE, NEIGHBORHOOD): the first build let in 45 regions (North Carolina, Saga Prefecture) and a few parks and islands, which the Worker now skips. A weekend city with no listed destination finds one by name, and that answer must be within 150 km on Viator's own list (Dec 8 2026: a bare name search sent Athens, Georgia to Athens, Greece); KV `viator:dest3:<city>`.
- **Where a tour is stored.** At its destination's center (search's 0.7 degree box shows it in the towns around it), `city_path` = the flagship guide when the destination covers one, else the nearest city page; cc, region, tz and currency from the destination. A product is stored once (`viator:<code lowercase>:<CODE>`): the first destination that finds it keeps it. Tours stored for a weekend city before Dec 8 move to the destination's center on its next search. Viator stays out of the flagship book-ahead block (FareHarbor's).
- **Prices abroad.** Each search asks for the destination's own currency (Viator's `defaultCurrencyCode` when `/search/freetext` accepts it, else the country's, else USD) and the tour keeps it in `offers.currency`; the search's "from" price is stored with it. A schedule's price is in the supplier's currency, so the refresh uses it only when it is the same currency. Site search formats USD, CAD, AUD, NZD, GBP, EUR, JPY, CHF, INR, HKD, SGD, MXN, BRL, ZAR, KRW, ILS, PHP, THB, TWD, PLN, CZK, DKK, SEK, NOK, ISK and HUF (`money()` in `sitesearch.js`); others read "30 XYZ". Titles stay `Accept-Language: en-US`.
- **Pace.** Every cron run (10 minutes) searches a steady number of due destinations, the list length over 120 runs, between 4 and 14 (about a day per cycle), about nine calls each (eight Christmas terms, next 40 days; the Christmas-tag check only for weekend cities). A destination with tours (or a weekend city) is searched again after 20 hours, one with none after a week. The first 429 (or a Viator server error) stops the run and that destination retries in 30 minutes. A run also stops after 25 seconds. When each destination is due is one KV value, `viator:next3`; delete it to search everything again. Only titles that say Christmas or holiday are kept; pub crawls, ghost tours and adults-only tours are left out. Up to 24 tours per weekend city, 12 elsewhere.
- The regular offers refresh then reads each tour's availability schedule (open days), like a FareHarbor item. FareHarbor keeps its full batch of 40 a run; Viator gets its own 40 after it, only while the run is under 15 seconds (`VIATOR_BATCH`, `SECOND_BATCH_MS` in `offers.js`). A tour is checked every 20 hours and shows for 30 hours after a check. If Viator tours pass about 5,000, raise `VIATOR_BATCH` after checking `offer_runs.ms`.
- Pages: FareHarbor first. On a weekend page up to two of the six experience cards go to Viator when FareHarbor fills all six; Viator fills any empty places. Search lists Viator after FareHarbor. A Viator card says "Viator", opens viator.com in a new tab (Viator bookings must finish on viator.com), and carries `rel="sponsored nofollow noopener"`.
- Rules: the link is Viator's productUrl exactly as returned (it carries our pid, mcid and campaign `rally`); `/__rtt/book/` only redirects to `https://www.viator.com/`. We show the title, one photo, the city and the price only. Viator descriptions and reviews are never copied onto our pages or into structured data.
- GA4: the same `booking_open` and `select_item` events with `lightframe=new_tab` and `partner=viator`, followed by `booking_new_tab` and `booking_close` (method `new_tab`). Commission shows in the Viator partner dashboard, not in GA4.
- Destination for a weekend city the list has not placed yet: matched to Viator's destination list by name and by distance from the city's coordinates (a name search alone can land on another San Antonio); kept in KV 30 days (`viator:dest2:<city>`).
- Check: `/__rtt/offers/health` shows `viator`: `summary` (destinations, due now, never searched, with tours, none (weekly), errors), `weekend` (each weekend city's last result: `found` (stored), `seen` (returned by Viator before the title rules), the destination and currency used, and `tag_only`: tours Viator tags as Christmas that the title rules left out, reported only), `errors` (with Viator's own message) and `recent` (the last 40 searched). The full record per destination is KV `viator:status`. Stored tours by place: `SELECT cc, region, COUNT(*) FROM offers WHERE provider='viator' GROUP BY cc, region`.
- Bulk feed later: if Viator grants Full access (catalog ingestion via modified-since), it can replace the searches in `viatorSearch`; the destination list and the title rules (`viatorOk`) stay as they are.
