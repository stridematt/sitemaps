# Salt Lake City this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/salt-lake-city-ut.js`. Test: `worker/test/wk-city-salt-lake-city-ut.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in parallel with Seattle, Atlanta, Denver and Dallas; touches no shared code.

**1. Prerequisites, checked live** (Firecrawl, live fetch; Chrome was not connected):
- Guide `/utah-events/salt-lake-city/best-christmas-activities` answered 200; D1 `pages` maps `/christmas-events/salt-lake-city-ut`
  to it, so the 301 from the old weekend address works once this merges.
- Old weekend page `/christmas-events/salt-lake-city-ut/this-weekend` answered 200 (10 events today, 21 this weekend on Dec 7).
- State guide `/christmas-events/utah` (the guide's breadcrumb).
- Christmas Live hub `salt-lake-city-ut` (the guide's `data-rtt-live-hub`); `/api/live?hub=salt-lake-city-ut` had 9 posts
  (Art Haus Christmas Market, Ballet West's Nutcracker).
- Trains: `rtt_trains` has one ride within 100 miles, the North Pole Express at Heber Valley Railroad. No metro train page
  (under `TR_METRO_MIN`, and we don't create thin train pages); the weekend page's "Christmas trains near Salt Lake City
  this weekend" lists it. `metro: "salt-lake-city"` only satisfies the settings test.

**2. Areas from the guide's own data.** The guide's JSON-LD had 42 Events, 38 with ZIPs. From the counts:
- Downtown (84101, 84102, 84111, 84150, 84180; no ZIP with locality Salt Lake City): 9.
- East Side and Sugar House (84103, 84105, 84106, 84108, 84109, 84112, 84113, 84117, 84124, 84152; Millcreek, Holladay): 9.
- West Side (84104, 84116, 84118, 84119, 84120, 84123, 84128, 84044; Kearns, Taylorsville): 4.
- South Valley (Sandy, Draper, the Jordans, Herriman, Riverton, Murray, Midvale, Bluffdale ZIPs and towns): 14.
- Utah County (846xx, American Fork, Lehi, Pleasant Grove): 3. Ogden and Davis County (844xx, Centerville, Bountiful): 3.
- Around Salt Lake City: everything else. Not "Beyond Salt Lake City": in the local render, cards with no matching Event
  node (Hogle Holidays at the zoo, the Capitol Theatre Nutcracker, Ogden Christmas Village, Provo's Pioneer Christmas)
  reach `areas()` with no ZIP or town, so a "Beyond" label would say they are outside the city. See 6.
- `hood()`: Downtown splits into "Temple Square and the Gateway" (84101, 84150) and "Downtown" for day plans and hotels.

**3. The rest of the settings:**
- `short` "Salt Lake": with "Salt Lake City" the weekend title ("21 Salt Lake City Christmas Events This Weekend (Dec 12
  and 13)") is 63 characters and loses its count under the 60-character rule. The H1, intro, answers and guide copy keep
  "Salt Lake City". `city` "Salt Lake City", `unit` "area", `lat`/`lng` 40.7608, -111.891, `state` "/christmas-events/utah".
- `r` 0.6, set from rally-offers (see 5): reaches the Heber alpacas, the Morgan sleigh rides and the American Fork wreath class.
- Stay22: Temple Square (40.7700, -111.8910), "Downtown Salt Lake City", `salt-lake-city-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice: the season spread from downtown to the South Valley, Lehi and Ogden,
  mostly outdoors in the cold; one warm stop and one cold one (Breakfast with Santa or a Nutcracker matinee, then ZooLights
  or the downtown lights by TRAX); grandparents and the day plans; date night with a sitter. **Needs Matt's approval.**
- `landmark`: ZooLights at Hogle Zoo (`re: /zoolights|hogle holidays/i`, `main: /hogle holidays/i`), tip "go right when the
  lights come on and dress for the cold". Temple Square has no event card on the guide, so it can't be the landmark.
  **Matt to confirm.**
- `around`: TRAX into downtown, the Free Fare Zone around Temple Square (from the guide's own copy), Lehi and Ogden about
  30 to 40 minutes by car, UTA (https://www.rideuta.com/, checked), hats and gloves.

**4. Tests:** `wkcity.test.mjs` passes for all seven cities; `wk-city-salt-lake-city-ut.test.mjs` uses seven events across
Downtown, the East Side (Hogle ZooLights, the landmark), the West Side, the South Valley, Lehi and Ogden, and checks the
area and hood splits, the UTA note and that nothing from another city appears.

**5. FareHarbor** (database first, then the Marketplace):
- rally-offers near Salt Lake City (all `live`): Bonsai Baime holiday wreath classes in Salt Lake City and American Fork
  (Dec 12 this weekend), Wasatch Back Alpacas "Christmas with Alpacas and Santa" in Heber City (Dec 12 only), Morgan
  Sleigh and Wagon Rides (Dec 12), Wolf Creek group sleigh rides in Eden (from Dec 16). **3 partners this weekend.**
- Marketplace scan, Dec 7 (built-in browser, hello@; box ne 41.40,-111.30 to sw 40.15,-112.30): 420 listings, 48 with
  holiday or winter words. Nothing new: the Ogden Nature Center ornament workshop has no open dates through Jan 6, and the
  rest are snowmobile, ski, snowshoe and avalanche listings. Recorded in `tools/offers/cities/salt-lake-city.json`; no
  offers to load into D1.

**6. Still open:**
- Shared code: in `wkPlus`, a card whose Event node isn't found (`find(c, day, st)`) gets no address, so `areas()` sees no
  ZIP or town. On Salt Lake City that is 6 of 21 weekend events. Reading the ZIP and town from the card's own `data-cal`
  location ("..., Salt Lake City, UT 84108") when the node is missing would fix it for every city.
- Matt's intro and landmark approval, the live check after deploy
  (`await wkCheck("/christmas-events/salt-lake-city-ut", "/utah-events/salt-lake-city/best-christmas-activities")`),
  the phone booking test, and the Search Console check a week after launch.
