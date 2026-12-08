# Denver this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/denver-co.js`. Test: `worker/test/wk-city-denver-co.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0; Houston (`docs/weekend-cities/houston-tx.md`) is the closest worked example.
Built in parallel with Seattle, Atlanta, Salt Lake City and Dallas (one agent per city, FareHarbor scans taken in turn
under a lock so the shared built-in browser tab was never moved mid-scan).

**1. Prerequisites, checked live** (Firecrawl, live fetch; Chrome was not connected):
- Guide `/colorado-events/denver/best-christmas-activities` answered 200; D1 `pages` maps `/christmas-events/denver-co`
  to it, so the Worker's general rule 301s the old weekend address once this PR is in.
- Old weekend page `/christmas-events/denver-co/this-weekend` answered 200 (28 events this weekend on Dec 7).
- State guide `/christmas-events/colorado` (the guide's breadcrumb).
- Christmas Live hub `denver-co` (the guide's `data-rtt-live-hub`); `/api/live?hub=denver-co` had posts (Avanti,
  celebrateME, the Children's Museum, Little Man Ice Cream, Union Station, the Christkindlmarket).
- Trains: `TR_METROS` has `denver`, so `metro: "denver"` and the "Every Christmas train near Denver" link shows.
  `rtt_trains` (season 2026) near Denver: THE POLAR EXPRESS at the Colorado Railroad Museum (Golden), Santa's Lighted
  Forest and Santa's Rocky Mountain Adventure (Georgetown Loop), the Moffat Road Railroad Museum (Granby), Holiday
  Express (Leadville), Santa Express (Royal Gorge, Cañon City). The weekend page lists the ones running that weekend.

**2. Areas from the guide's own data.** The guide's JSON-LD had 49 Events (11 of them the Golden Polar Express run
dates, with no ZIP). Counted by postal code: 80202 (12), 80204 (9), 80205, 80206, 80209 (2 each), 80246, 80211, 80214,
80226, 80260, 80110, 80120, 80128, 80019, and 80444 Georgetown (2). From that:
- Downtown (80202, 80203, 80204, 80216, 80218): 21. Union Station, McGregor Square, Civic Center, the Christkindlmarket,
  Elitch, the theaters.
- City Park and Cherry Creek (80205, 80206, 80207, 80209, 80210, 80220, 80222, 80224, 80230, 80246): 7. The zoo, the
  museum of nature and science, the botanic gardens.
- West and North Denver (Highland, Edgewater, Lakewood, Wheat Ridge, Arvada, Westminster, Federal Heights ZIPs): 4.
- South Suburbs (Englewood, Littleton, Centennial, Highlands Ranch ZIPs): 3.
- Around Denver: every other ZIP (Aurora, Georgetown, Golden): 3, plus Golden by name when there is no ZIP.
- `hood()`: Downtown splits off "Union Station and LoDo" (80202) for day plans and hotels.
- First render (Dec 7, live guide): area buttons Downtown, City Park and Cherry Creek, West and North Denver, Around Denver.

**3. The rest of the settings:**
- `short` and `city` "Denver", `unit` "area", `lat`/`lng` 39.7392, -104.9903, `r` 0.35 (reaches the Erie railbike
  ride, the farthest offer with weekend dates), `state` "/christmas-events/colorado".
- Stay22: Union Station (39.7527, -104.9997), "Downtown Denver", `denver-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice about a season spent outside after dark and up in the foothills,
  one warm stop plus one evening of lights, grandparents and the day plans, date night, book the timed light walks
  before Friday. **Needs Matt's approval.**
- `stay`: LoDo, Downtown Denver, Cherry Creek, Highland, Littleton, Golden.
- `landmark`: Zoo Lights at the Denver Zoo (`re: /zoo lights/i`, `main: /zoo lights in denver|denver zoo/i`), tip "book
  the earliest entry time and dress for a cold walk". It leads both descriptions (#710). **Matt to confirm** (Blossoms of
  Light or the Christkindlmarket are the alternatives).
- `around`: RTD light rail and buses, the A Line from the airport to Union Station, downtown rail work (RTD's home page
  lists its Downtown Rail Reconstruction), City Park by car or bus, I-70 weather for Georgetown and Golden;
  https://www.rtd-denver.com/ checked.

**4. Tests:** `wkcity.test.mjs` passes for all seven cities; `wk-city-denver-co.test.mjs` uses eight events across every
area (Zoo Lights, the landmark, on the weekend) and checks the area and hood splits, the RTD note and that nothing from
another city appears.

**5. SEO and uniqueness** (rendered locally from the live guide HTML, Dec 7):
- Weekend title: 28 Christmas Events in Denver This Weekend (Dec 12 and 13)
- Weekend description: 28 Christmas events in Denver this weekend, Dec 12 and 13, 8 free, like Zoo Lights and Brunch with
  Father Christmas. By area, with times, prices and weather.
- Guide title (after deploy): Denver Christmas Events 2026: 38 Things to Do with Kids
- Guide description: All 38 Christmas events in Denver for 2026, 8 free: Zoo Lights, A Christmas Carol and Blossoms of
  Light. Dates, prices and day plans for the whole season.
- The weekend page is 85.9% unique against the guide by 5-word phrases (event names and venues are the overlap).

**6. FareHarbor** (database first, then the Marketplace):
- rally-offers already had six partners with Dec 12 or 13 dates: Best Tours of Denver Holiday Lights and History Tour,
  Delicious Denver Holiday Lights, Bites and Drinks Tour, The Furnace Fused Glass Holiday Ornaments, Glass Class Denver
  Holiday Ornament Class, DL Art Glass Holiday Suncatcher and Ornament Workshop, Colorado Railbike Adventures Daytime
  Christmas Ride (Erie). Also in it with no dates this weekend: Coloradoglassworks (Boulder), Little Glass Art, the
  Illuminated Christmas Railbike Ride, and the Colorado Railroad Museum's Polar Express (sold out).
- Marketplace scan (built-in browser, partner.fareharbor.com as hello@; box ne 40.15,-104.60 to sw 39.40,-105.75):
  602 listings, 50 with holiday or winter words. One was missing with open dates and was added: **The Furnace Make Your
  Own Ornament Workshop** (Lakewood, $53 a person, groups of 1 to 4, Dec 11 to 27 including Dec 12 and 13). Same seller
  as one already on the cards, so the partner count stays 6.
- Loaded into rally-offers on Dec 7 directly (Matt: every offer found goes in our database) and read back as `live`,
  `reviewed`. `tools/offers/denver-2026-12-07.sql` is the upsert (safe to re-run). Left out, with reasons, in
  `tools/offers/cities/denver.json`.

**7. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/denver-co", "/colorado-events/denver/best-christmas-activities")`), the phone booking
test, and the Search Console check a week after launch.
