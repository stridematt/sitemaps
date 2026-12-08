# Booking window analytics (Dec 7 2026)

Every FareHarbor booking window on the site sends the same detailed GA4 events (property `G-XZGK9M350Q`, account
557888753 "Rally Takes The Train"). The code is one small tracker, `worker/src/bktrack.js` (`BK_TRACK`), kept inline on
the page (`data-rtt-inline`, which `externalize` skips), so a script file that fails to load can't switch it off.

| Where | Window | Code |
|---|---|---|
| Weekend pages (11 flagship cities), experience cards, time buttons and train cards | our sheet, every screen size | `WK_BOOK_JS` in `worker/src/index.js` |
| Site search, partner experiences | our sheet over the search | `bookOpen` in `worker/src/sitesearch.js` |
| Train ride pages | FareHarbor's Lightframe on wider screens, our sheet on phones | `TR_LF` in `worker/src/trains.js` |

The city guides and the events hub don't open a booking window: their partner links (`book_ahead_ticket_click`,
`featured_ticket_click`) go straight to FareHarbor and keep their own click events.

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
- Every cron run (10 minutes) searches up to four weekend cities that have not been searched in 20 hours (San Antonio and Salt Lake City first), so all cities are done within half an hour of a deploy and then once a day. Eight Christmas search terms, next 40 days. Only titles that say Christmas or holiday are kept; pub crawls, ghost tours and adults-only tours are left out. Up to 24 tours per city. To make every city search again right away, raise `DONE` in `viator.js` (for example `viator:done5:`).
- The regular offers refresh then reads each tour's availability schedule (open days) and its "from" price, like a FareHarbor item.
- Pages: FareHarbor first. On a weekend page up to two of the six experience cards go to Viator when FareHarbor fills all six; Viator fills any empty places. Search lists Viator after FareHarbor. A Viator card says "Viator", opens viator.com in a new tab (Viator bookings must finish on viator.com), and carries `rel="sponsored nofollow noopener"`.
- Rules: the link is Viator's productUrl exactly as returned (it carries our pid, mcid and campaign `rally`); `/__rtt/book/` only redirects to `https://www.viator.com/`. We show the title, one photo, the city and the price only. Viator descriptions and reviews are never copied onto our pages or into structured data.
- GA4: the same `booking_open` and `select_item` events with `lightframe=new_tab` and `partner=viator`, followed by `booking_new_tab` and `booking_close` (method `new_tab`). Commission shows in the Viator partner dashboard, not in GA4.
- Destination: each city is matched to Viator's destination list by name and by distance from the city's coordinates (a name search alone can land on another San Antonio); kept in KV 30 days (`viator:dest2:<city>`).
- Check: `/__rtt/offers/health` shows `viator`: each city's last result: `found` (stored), `seen` (returned by Viator before the title rules), the destination used, and `tag_only` (tours Viator tags as Christmas that the title rules left out; reported only, not shown on pages), or the error with Viator's own message.
