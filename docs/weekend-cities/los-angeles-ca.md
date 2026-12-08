# Los Angeles this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/los-angeles-ca.js`. Test: `worker/test/wk-city-los-angeles-ca.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0, built the same way as Houston (`docs/weekend-cities/houston-tx.md`), in
parallel with San Antonio and Austin.

**1. Prerequisites, checked live** (Chrome was not connected, so these were read with Firecrawl, live fetch):
- Guide `/california-events/los-angeles/best-christmas-activities` answered 200 (moved; its title still says "This
  Weekend" until this PR deploys and `guideSeo` gives it season wording).
- Old weekend page `/christmas-events/los-angeles-ca/this-weekend` answered 200 (27 events today, 43 this weekend, 14 of
  them free, on Dec 7).
- State guide `/christmas-events/california` (the guide's breadcrumb).
- Christmas Live hub: `los-angeles-ca` (the guide's `data-rtt-live-hub`); `/api/live?hub=los-angeles-ca` had posts,
  mostly from The Grove and The Americana.
- Trains metro: **no LA entry in `TR_METROS`, on purpose.** `rtt_trains` (rally-events D1, season 2026) has 4 live rides
  within 100 miles: Holiday Lights Train Ride at Griffith Park & Southern Railroad, North Pole Railway at Travel Town,
  Christmas Train at Irvine Park Railroad and THE POLAR EXPRESS at the Southern California Railway Museum in Perris.
  That is under `TR_METRO_MIN` (5), and we don't create thin train pages (Matt, Dec 7). "Christmas trains near LA this
  weekend" still lists them. `metro: "los-angeles"` only satisfies the settings test.

**2. Areas from the guide's own data.** The guide's JSON-LD had 59 Events, all with ZIPs. From that:
- Downtown (90007, 90012 to 90017, 90021, 90071): 7. Music Center, Olvera Street, Pershing Square, L.A. LIVE, the
  Natural History Museum.
- Hollywood and Mid-City (Hollywood, Los Feliz, Silver Lake, West Hollywood ZIPs and 90005, 90010, 90019, 90020, 90035,
  90036, 90048, 90069): 10. Griffith Park, the Zoo, Travel Town, The Grove, the Farmers Market, the Dolby.
- Westside (Santa Monica 904xx, Venice, Marina del Rey, Culver City, Brentwood, Malibu, Topanga): 6.
- San Fernando Valley (913xx to 916xx, Sunland 91040 and 91042, Santa Clarita): 10. Universal Studios, Westfield
  Topanga, Northridge, Magic Mountain.
- Pasadena and the Foothills (910xx, 911xx, Glendale 912xx, Eagle Rock and Highland Park): 11. Kidspace, Descanso,
  Enchant at Santa Anita, The Americana.
- South Bay and Long Beach (beach cities, Torrance 905xx, Palos Verdes, San Pedro, Long Beach 908xx): 8.
- Around LA: every other ZIP (South LA, the Gateway Cities, Orange County): 7, including Disneyland and Knott's.
- No ZIP: a Westside, Foothills or South Bay town name goes there; "Los Angeles" counts as Downtown.
- `hood()`: Hollywood and Mid-City splits into "Hollywood and Griffith Park" and "Mid-City and The Grove"; the Valley
  splits off "Santa Clarita"; South Bay and Long Beach splits into "the South Bay" and "Long Beach".

**3. The rest of the settings:**
- `short` "LA" (what people search), `city` "Los Angeles", `unit` "area", `lat`/`lng` 34.0522, -118.2437, `state`
  "/christmas-events/california". `r` 0.42, set from the offers already in rally-offers (see 5): the box reaches Terranea
  and Long Beach in the south and Westlake Village in the west, and leaves Newport Beach to Orange County.
- Stay22: Hollywood (34.1016, -118.3387), "Hollywood, Los Angeles", `los-angeles-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice about the drive (the season spread from Downtown and Hollywood to
  Pasadena, the Valley, the beach cities and Long Beach), one area per day (The Grove, Griffith Park and Zoo Lights, a
  beach city boat parade), grandparents and the day plans, date night with a sitter. **Needs Matt's approval.**
- `stay`: Downtown, Hollywood, West Hollywood (Mid-City), Santa Monica (Westside), Universal City (Valley), Valencia,
  Pasadena, Redondo Beach, Long Beach, Anaheim (Around LA).
- `landmark`: The Grove (`re: /the grove/i`, `main` the Nightly Snowfall), tip "arrive in the late afternoon, see Santa
  first and stay for the evening snowfall". The Grove has the guide's two biggest Mid-City events and most of the LA
  Christmas Live posts. **Matt to confirm** or pick another (L.A. Zoo Lights is the alternative).
- `around`: plan one area a day, Metro's B Line (Union Station, Hollywood, Universal City), A Line (Pasadena), E Line
  (Santa Monica Pier), Metro (https://www.metro.net/), a layer for the evening.

**4. Tests:** `wkcity.test.mjs` passes for every city; `wk-city-los-angeles-ca.test.mjs` uses eight events across all
seven areas (The Grove, Zoo Lights, Pershing Square, Santa Monica Pier, Kidspace, Northridge, Redondo Beach, Disneyland),
checks the area and hood splits, the Metro note, and that nothing from New York, Chicago or Houston appears.

**5. FareHarbor** (database first, then the Marketplace).
- Already in rally-offers and inside the 0.42 box with weekend dates (Dec 12 and 13): Terranea Gingerbread House
  Workshop (Sat), Anthelion Helicopters Downtown Lights Tour, Underground Donut Tour holiday tours (Santa Monica and the
  Farmers Market), PCH Electric Boats Christmas Duffy rental (Huntington Harbour), Griffith Park Train Rides Holiday
  Light Festival, Glass Arts Collective Christmas Ornaments class (Westlake Village, Sat). 6 partners before the scan.
- **Marketplace scan, Dec 7** (built-in browser, partner.fareharbor.com as hello@; box ne 34.45,-117.85 to sw
  33.70,-118.85): 973 listings, 152 hits, most only because of "Santa Monica". Open dates and prices from fareharbor.com
  bookability and price-preview. Added 6: **Holiday Ice Rink Pershing Square** ($23.32), **Frost on 5th** skating in
  Santa Monica ($24.05), **Holiday Ice Skating at The Lakes**, Thousand Oaks ($21.20; outside the weekend box, kept for
  search and the guide), **Gondola Getaway** holiday lights gondola in Naples ($267.50 for 2 to 4) and its Naples Boat
  Parade cruise (Sat Dec 12), and the **Ugly Sweater Paddle Parade** at King Harbor (Sat Dec 12, $10.60). Prices
  include fees. This weekend's cards: **10 partners**.
- Left out, with reasons, in `tools/offers/cities/los-angeles.json`: no open dates (Boat and Bottle, Gondola Getaway's
  December Lights, SoCal Whale Watching Naples lights, the Home Alone gingerbread house, Woodland Hills On Ice, the
  Griffith Park PRIORITY ticket) or not a Christmas outing.
- **Loaded into rally-offers on Dec 7** (Matt: every offer found goes in the database): the six rows from
  `tools/offers/los-angeles-2026-12-07.sql` were run directly on D1 and read back as `live`, `reviewed`; the availability
  job fills their open dates. Re-running the file is safe (upserts).

**6. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/los-angeles-ca", "/california-events/los-angeles/best-christmas-activities")`), the
phone booking test, and the Search Console check a week after launch.

PRs: this one.
