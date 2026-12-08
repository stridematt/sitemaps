# Atlanta this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/atlanta-ga.js`. Test: `worker/test/wk-city-atlanta-ga.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0; Houston (`houston-tx.md`) is the worked example this follows.

**1. Prerequisites, checked live** (Firecrawl; Chrome was not connected):
- Guide `/georgia-events/atlanta/best-christmas-activities` answered 200; D1 `pages` maps `/christmas-events/atlanta-ga` to it.
- Old weekend page `/christmas-events/atlanta-ga/this-weekend` answered 200 (39 events this weekend on Dec 7).
- State guide `/christmas-events/georgia` (the guide's breadcrumb).
- Christmas Live hub `atlanta-ga`; `/api/live?hub=atlanta-ga` had 4 posts (Mrs. Claus' Winter Wonderland, the Wayfair store Santa).
- Trains (`rtt_trains`, season 2026, within 100 miles): Holiday Express at Blue Ridge Scenic Railway (about 80 miles,
  Dec 5 to 24) is the only live ride on the weekend; Duluth's Santa arrival was Nov 21; Chattanooga's rides sit just past
  100 miles. Under `TR_METRO_MIN` (5), so no metro train page (Matt: no thin train pages). The weekend page's
  "Christmas trains near Atlanta this weekend" still lists Blue Ridge; `metro: "atlanta"` only satisfies the settings test.

**2. Areas from the guide's own data.** 44 JSON-LD Events, 42 with ZIPs. Counted by postal code:
- Midtown (30308, 30309, 30318, 30363; and no ZIP with locality Atlanta): 12. Botanical Garden, Woodruff Arts Center,
  Symphony Hall, the Center for Puppetry Arts, the Fox, Atlantic Station, plus Virginia-Highland Winterfest (no ZIP).
- Downtown (30303, 30312, 30313, 30314, 30334): 4. Georgia Aquarium and the Children's Museum.
- Intown East (30306, 30307, 30315, 30316, 30317): 3. Piedmont Park, Fernbank, Grant Park.
- Buckhead and Perimeter (30305, 30319, 30324, 30326, 30327, 30328, 30338, 30342, 30346, 30350): 8. Phipps Plaza, LEGO
  Discovery Center, Sandy Springs, Dunwoody, Brookhaven.
- Cobb County (30339 and Cobb ZIPs or town names): 6. The Battery and Cobb Energy Centre, Marietta, Kennesaw, Six Flags.
- North Suburbs (North Fulton and Gwinnett ZIPs or town names): 7. Roswell, Alpharetta (Avalon, no ZIP), Johns Creek,
  Duluth, Lawrenceville, Buford.
- Around Atlanta: everything else, 4 (Stone Mountain, Southwest Atlanta and South Fulton).
- `hood()`: Buckhead and Perimeter splits into "Buckhead" and "Sandy Springs and Dunwoody" for day plans and hotels.

**3. The rest of the settings:** `short` and `city` "Atlanta", `unit` "area", `lat`/`lng` 33.749, -84.388, `r` 0.35,
`state` "/christmas-events/georgia". Stay22 centered on Midtown (33.7838, -84.3830). Intro (**needs Matt's approval**):
picking a side of town, Midtown's theaters and the Botanical Garden out to Stone Mountain, Avalon and The Battery; one
show plus one outside stop (Puppetry Arts or the Aquarium by day, Garden Lights or Stone Mountain after dark);
grandparents and the day plans; date night with a sitter. Landmark (**Matt to confirm**): Garden Lights, Holiday Nights
at the Atlanta Botanical Garden, tip "book the earliest timed entry and eat dinner after". Around: MARTA rail for
Downtown, Midtown and Buckhead, a car for Stone Mountain, Avalon and Cobb, link https://itsmarta.com/ (checked).

**4. Tests:** `wkcity.test.mjs` passes for every city; `wk-city-atlanta-ga.test.mjs` has eight events across Midtown
(Garden Lights, the landmark), Downtown, Intown East, Buckhead and Perimeter, Cobb County, North Suburbs and Around
Atlanta, plus area, hood and MARTA checks.

**5. FareHarbor** (our database first, then the Marketplace):
- Already live in rally-offers with Dec 12 and 13 dates: Prestige Helicopters 20 and 45 minute Holiday Lights Tours,
  Stone Mountain Christmas and the North Pole Experience (three tickets), Bitelines Yappy Holidays Doggie Crawl on the
  Beltline, Petite Violette Murdered to the Dickens, Walnut Creek Alpaca Ranch Christmas on the Farm (Kennesaw). Barnsley
  Resort's holiday listings (Adairsville) are outside the 0.35 box.
- Marketplace scan, Dec 7 (built-in browser as hello@, box ne 34.25,-83.85 to sw 33.40,-84.90): 419 listings, 41 with
  holiday words. Added 5 with open dates: Holiday Skating at Skate City Springs (Sandy Springs, $18 adults, $15 kids,
  on this weekend), Marietta Ghosts of Christmas Past Tour ($20 adults, $10 kids, this weekend), Holiday Southern Cooking
  Class ($45, this weekend), Kids' Early New Year's Eve at Stone Mountain (Dec 31) and the Boar's Head Feast at Petite
  Violette (Dec 21 and 22). Left out, with reasons: `tools/offers/cities/atlanta.json`.
- Loaded into rally-offers on Dec 7 directly (Matt: every offer found goes in our DB) and read back as live, reviewed;
  `tools/offers/atlanta-2026-12-07.sql` is the same upsert, safe to re-run.

**6. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/atlanta-ga", "/georgia-events/atlanta/best-christmas-activities")`), the phone
booking test, and the Search Console check a week after launch.
