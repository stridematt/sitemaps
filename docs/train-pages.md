# Christmas train pages

> Dec 7, 2026: the Springdale ride page is the model for booking, design and SEO. See
> [train-ride-conversion-playbook.md](train-ride-conversion-playbook.md).

> Research and uniqueness standard for every ride page, and the record of the December 2, 2026 work: [train-ride-pages-playbook.md](train-ride-pages-playbook.md).

Every Christmas train ride on the site, from one dataset, in the New York city-page format. Built Dec 1 2026.

The Search Console data that shaped this (last 30 days on Dec 1 2026):

- **"Near me" searches land on the state guides**, not the hub: "christmas train rides near me" (6,373 impressions,
  position 6.6), "christmas train" (8,532, 7.4) and "polar express near me" (3,353, 6.8) are answered with the guide for
  the searcher's state. `/christmas-train-rides` sat at position 12.5 and `/christmas-events-for-kids` at 15.
  89% of these searches are on phones.
- **Searches for a ride by name are the biggest pool**, and the pages that rank for them get very few clicks: "polar
  express sacramento" 5,684 impressions and 22 clicks, "polar express okc" 3,764 and 1, "dollywood express" 35,410 and 1.
- **The rides' event pages already rank** (`/christmas-events/the-polar-express-train-ride-sacramento-ca`, 14,270
  impressions), so a ride with an event page keeps that address.

## The structure

| Level | Address | Built by |
|---|---|---|
| Hub ("near me") | `/christmas-train-rides` | Squarespace + the train layer (live counts, trains near you, running this weekend) |
| State guide | `/blog/christmas-train-ride-<state>` | Squarespace post + the train layer (the city-page format). Moves to `/christmas-train-rides/<state>` in January, with 301s. |
| State today page | `/christmas-train-rides/<state>/this-weekend` | the Worker |
| Ride with an event page | `/christmas-events/<event>` | Squarespace + the train layer |
| Ride without one | `/christmas-train-rides/<state>/<ride>-<town>` | the Worker |
| Railroad | `/museums/<railroad>` | Squarespace; the rides' structured data names it as the organizer |

Also, on `/christmas-events-for-kids`, one block before the world map with three parts:

- **Happening today near you.** The HTML has links to the biggest cities' today pages (what Google crawls). The
  browser then asks `/christmas-events-for-kids/now.json`, which uses Cloudflare's location for the request (no
  permission prompt, nothing stored) and D1 (`editions` on today joined to `pages`, `events_v3`, `places`, within
  60 miles; one-day events first), cached per half-degree area for 10 minutes. On a database error it answers
  `{"n":0}` and the city links stay.
- **Christmas trains this weekend** (closest first, from `/christmas-train-rides/near.json`).
- **Watch Christmas live:** the six newest videos from the globe's feed (`rally-social` Worker, `/api/live`), with
  the globe's own thumbnail address (`/t/<id>`), each linking to its event page. "New" marks posts under 3 hours old.

Then a
"Christmas trains near <city>" block on every U.S. city page with a ride within 120 miles, and
`/sitemap-train-pages.xml` (the pages the Worker builds), listed in the sitemap index.

## Authority flow (Dec 1 2026, from Search Console and GA4)

Google Analytics (last 28 days): `/christmas-train-rides` is the most viewed page on the site (2,535 views), the kids'
events page second (2,351), the homepage the top landing page (1,380 sessions, 39% engagement). The state guides hold
readers (72% engaged) but send them on rarely (1.3 pages per visit). `/blog/christmas-train-rides-by-state` ranks
better than the hub (position 6.6 against 12.5) and the state guides link both. Ad revenue is not linked to GA4, so
pageviews stand in for earnings. What the Worker does with that:

- **State cards** (`li.rtt-rc`) on the hub and the by-state page: count, Polar Express line and "See all N rides" from
  the data, every ride linked to its page (261 links from the two strongest train pages), and a "this weekend" link
  to each state's today page. The hub's cards were stale on 20 of 50 states (Pennsylvania said 16, the guide has 27).
- **By-state page:** trains near you at the top, breadcrumb Home › Christmas Train Rides › By state, and a link up to
  the hub, so the two pages point at each other rather than compete.
- **Homepage:** under its Christmas section, happening today, trains this weekend, and links to the hub, the kids'
  events page and the live globe.
- **State guides:** "Just over the state line": the guides of neighbouring states with a ride within 75 miles.

## The data (`tools/trains/`)

- `build_trains.py` reads the 50 state guides' ride cards (`section.rtt-pe-ride`: operator, boarding point, season,
  ride length, what's included, price, tickets, best ages, booking link), matches each ride to its event page and its
  railroad page, adds coordinates (the event page's, else the town's or the railroad's ZIP code's U.S. Census centroid),
  and writes `trains.json` and `seed.sql`. It runs every 3 hours in the upkeep job (`hreflang.yml`) and refuses to
  write a file with under 90% of the last run's rides.
- **Dates:** a season with listed days ("December 5, 12 and 19", or a range with its weekdays) becomes exact running
  days, and each departure becomes a dated `subEvent`. A bare span ("November 13 to December 30") stays a span: the
  pages never claim a departure the railroad has not listed. "Late November through..." has no start date.
- **D1** (`rally-events`): `schema.sql` creates `rtt_trains`, `rtt_train_runs` and `rtt_train_counts`. The Worker reads
  `rtt_trains` every 10 minutes: a ride set to `status='hidden'` disappears from every page and count, and `sold_out`,
  `few_left`, `ticket_url` and prices set there override the guide. `rtt_train_counts` records what each train page
  stated (like `rtt_page_counts`). Until the tables exist, the Worker runs on `trains.json` alone (header
  `x-rtt-trains`).
- **Counts:** every number on a train page is counted from the rides, the same way the city pages count their cards.
  Rides whose season has ended still count (like events), so the totals never drop during December.
- **Images:** `images.py` renders the four-size event-card set (social, 16x9, 4x3, 1x1, with IPTC/XMP) for the hub,
  each state guide, each state today page and each ride page the Worker builds (rides with an event page already
  have theirs), and writes `images.sql` (rows in `rtt_event_images`, slugs `trains/hub`, `trains/<state>`,
  `trains/<state>/this-weekend`, `trains/ride/<id>`). The Worker sets og:image, twitter:image and the structured-data
  images from those rows, so a page picks up its image as soon as its files are in R2 and its row is in D1.

## Structured data

- **Ride pages:** one `Event` for the season with every remaining departure as a dated `subEvent`
  (`startDate`/`endDate` with the UTC offset, end from the ride length); `location` is the boarding station
  (`Place` + `TrainStation`, `PostalAddress`, `GeoCoordinates`, `containedInPlace` the state, `amenityFeature` from
  the guide's text); `organizer` is the railroad (`Organization` with a stable `@id`, `sameAs` its own site and its
  `/museums/` page); `offers` an `AggregateOffer` (low and high price, `availability` InStock, LimitedAvailability or
  SoldOut, the railroad's ticket page); `audience` kids (with the guide's age range), families, and couples for
  evening, lights and dinner rides; `duration`; a `TouristTrip` (`touristType`, `provider`, `itinerary`); `FAQPage`
  word for word as shown; `BreadcrumbList`; `WebPage` with `lastReviewed`, `speakable` and `relatedLink`.
- **Event pages:** the page's own `Event` keeps its `@id` and gains the railroad, departures, audience, ride length and
  keywords; a `TouristTrip` and a train breadcrumb sit beside it.
- **State guides:** the guide's `ItemList` pointed at 15 `#event-<ride>` nodes that were never defined. They are now
  full `Event` nodes (with station and railroad), each with `url` and `sameAs` its ride page; plus a `CollectionPage`
  for the state, `hasPart` the today page, and a breadcrumb Home › Christmas Train Rides › State.
- **State today pages:** `CollectionPage`, `ItemList #today` and `#weekend` with one dated `Event` per row shown, the
  three quick answers as `FAQPage`, `BreadcrumbList`. A state with nothing running and nothing in season is `noindex`
  until trains run again.
- **Hub:** `ItemList` of the 50 state guides with their counts, `ItemList` of the rides running this weekend.

`worker/test/trains.test.mjs` enforces all of this (titles of 65 characters or fewer, descriptions of 160 or fewer,
one H1, every `@id` reference resolves, counts match the rows shown, dated subEvents only from today on).

## Titles

- Guide with a licensed ride: `<State> Christmas Train Rides 2026: Polar Express & <N> More`; without:
  `<State> Christmas Train Rides 2026: <N> for Kids, Families & Couples` (shorter forms when that runs past 65).
  H1: `Christmas Train Rides in <State> for Kids, Families and Couples (2026)`.
- Ride: `<Ride> <Town> 2026: Dates, Tickets & Prices`. "THE POLAR EXPRESS™" is written "The Polar Express" in titles
  and lists, as the event pages already do; only licensed rides carry the name.
- Hub: `Christmas Train Rides Near Me 2026: <N> in <S> States`.

## Not done here (on purpose)

- **Moving the A to Z city list off `/christmas-events-for-kids`.** The counts job (`tools/truth/build_truth.py`) and
  the llms.txt build find city guides through that list. Moving it needs those two changed first.
- **Weather on ride pages.** `mdWxSection` is built around a city's agenda; a ride-day forecast is a follow-up.

## Launch steps

1. Merge the PR (Workers Builds deploys).
2. D1: `npx wrangler d1 execute rally-events --remote --file tools/trains/schema.sql`, then `--file tools/trains/seed.sql`.
3. Images: upload the 1,272 files from the `r2-upload-trains` branch to R2 (`rally-event-images`, folder `events/`,
   batches of 80), then `--file tools/trains/images.sql`.
4. Check: `curl -sI https://www.rallytakesthetrain.com/blog/christmas-train-ride-new-york | grep x-rtt-trains` says
   `guide`; the ride and weekend pages answer 200; Google's Rich Results Test finds Event, Breadcrumb and FAQ.
5. Search Console: submit `/sitemap-train-pages.xml` (it is also in the sitemap index), request indexing for the
   largest states' guides and today pages, and compare "near me" and train-name queries a week later.

## The hub, rebuilt like the kids' events page (Dec 1, 2026)

`/christmas-train-rides` (`trHubLayer`): hero and search (Squarespace) → **near you, running today, this weekend
(state weekend pages), Watch Christmas trains live** → the map → a sticky jump bar and, in one column of cards:
**Christmas trains by kind** (Polar Express, Santa, evenings, couples, steam, under $30, after Christmas,
sensory-friendly; every ride linked), **by state** and **town by town** (each region collapsible; town links go to
ride pages, not guide anchors), **questions** (built from the data, one FAQPage that matches the page word for word),
**more train trips**. The book and shop panels, "Look inside" and the second article are gone. The search's ride list
(`#xm-data`) gets every ride with its own page and no railroad links; its script opens ride pages.

- **Only ride pages link out to railroads** (`trNoOutbound`): on the hub, every state guide and the by-state guide,
  railroad links become the ride's page ("Dates and tickets") or plain text (operator names, sources). The book's
  stores and Rally's social accounts stay. Ride pages are built from the raw guide and keep their ticket links.
- **Watch Christmas trains live** (`/christmas-train-rides/live.json`, `trTrainLiveJson`): videos from the live globe
  that show a Christmas train or were filmed within 15 miles of a ride's station, each opening that ride's page;
  cached 15 minutes; the section hides itself when there's nothing.
- `near.json` also returns the closest rides running today and the visitor's state, which opens their region.
- **The hero** (`trHubNight`): the kids' page night sky (snow, stars, Rally's little train, Pause the snow) and its
  ticket search card, with a state menu and live counts in the stub. The search keeps its ids (`xm-q`, `xm-go`,
  `xm-loc`, `xm-days`, `data-metro`), and the menu calls a hook added to the search script (`window.rttTrainState`).
  Styles, scene and snow script come from the kids' page: rebuild with
  `python3 tools/trains/build_night.py <saved christmas-events-for-kids.html>` if that page's look changes.

## The hub's ad (Dec 9 2026)

Matt: "put an ad between book christmas train instantly and the main box". `/christmas-train-rides` has one in-feed ad
(AdSense unit 8923300643) between the search ticket and the list of trains. `trHubNight` in `worker/src/trains.js`
places it with `adSpot()` from `worker/src/adspot.js`, which also explains how the spot behaves: its room (120px) and
label are in the page, the ad is asked for after the page has loaded and once the spot is within 600px of the screen,
and pass holders and the kids view never get it. GA4: `trains_top_ad`. Test: `worker/test/adspot.test.mjs`.

## Ride page photo carousel (Dec 14 2026)

`trRideHero` (trains.js). Three or more photos: two at a time (side by side on phones too), moving on one photo every
4.5 seconds, in a scroll-snap row people can also swipe. It follows the WAI-ARIA carousel pattern for ADA: a visible
Pause/Play button first in the controls (WCAG 2.2.2), Previous and Next buttons, 44 px targets, `aria-roledescription`
carousel and slide with "2 of 7" labels, `aria-live` off while moving and polite when paused. It stops on hover, on
keyboard focus anywhere in it, on a swipe and on any control; it never moves with reduced motion on, off screen or in a
hidden tab. Arrow keys move it when a photo has focus. A photo opens the viewer at that photo; "See all N photos" opens
it at the first. One or two photos: no motion and no controls. The first photo is the only high priority image; photos
3 and on load lazily; phones get the 640 or 960 files (`sizes` 50vw). Its CSS is in `TR_SB_CSS` at the top of the page,
so it adds no layout shift. GA4: `ride_photo_carousel` {action: pause, play, next, previous, swipe}. Test: `ridehero`.

## Other rides from the same railroad (Dec 14 2026)

Matt, on the Chattanooga pages: a reader who lands on the wrong ride should see the railroad's other options and book
them from where they are. `trOtherRidesBox` (trains.js) puts a box right under the ticket box on every ride page whose
railroad has two or more ride pages. It lists each other ride still running this season (over, postponed and cancelled
rides are left out): the town, the fare, the seat state, the days it has left, the days with seats, and its own
"Book instantly" button (`trBookBtn`, the FareHarbor referral link) or a link to its page ("See the waitlist" when it
is sold out). Rides with seats come first, then by their next open day. The side by side table further down the page
(`trSisterHtml`) is unchanged.
