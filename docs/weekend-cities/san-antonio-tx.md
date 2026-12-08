# San Antonio this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/san-antonio-tx.js`. Test: `worker/test/wk-city-san-antonio-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in parallel with Austin and Los Angeles (one agent per city); Houston
(`docs/weekend-cities/houston-tx.md`) is the worked example it follows.

**1. Prerequisites, checked live** (Chrome was not connected, so these were read with Firecrawl, live fetch):
- Guide `/texas-events/san-antonio/best-christmas-activities` answered 200 (moved; its title still says "This Weekend"
  until this PR deploys and `guideSeo` gives it season wording).
- Old weekend page `/christmas-events/san-antonio-tx/this-weekend` answered 200 (14 events tomorrow, 32 this weekend on
  Dec 7). It is already in `TR_NOW_CITIES`.
- State guide `/christmas-events/texas` (linked from the guide).
- Christmas Live hub: `san-antonio-tx` (the guide's `data-rtt-live-hub`); `/api/live?hub=san-antonio-tx` had 9 posts
  (Hard Rock Cafe, Alamo Ranch Alpacas, Owl Creek Farm, Children's Ballet of San Antonio).
- Trains metro: **no San Antonio entry in `TR_METROS`, on purpose.** `rtt_trains` (rally-events D1, season 2026) has 2
  rides within 100 miles: Santa's Railroad Wonderland at the Texas Transportation Museum (San Antonio) and the North Pole
  Flyer (Bertram, about 95 miles). That is under `TR_METRO_MIN` (5), and we don't create thin train pages. "Christmas
  trains near San Antonio this weekend" still lists them; `metro: "san-antonio"` only satisfies the settings test.

**2. Areas from the guide's own data.** The guide's JSON-LD had 56 Events; 52 with a ZIP. Counted by postal code:
78205 (18), 78253, 78215, 78130 (3 each), 78212, 78209, 78257, 78256, 78227, 78251, 78207, 78237 (2 each), then one each
in 78242, 78261, 78266, 78247, 78233, 78224, 78201, 78216 and 78023 (Helotes). From that:
- Downtown (78204, 78205, 78207, 78210, 78215, and no ZIP with locality San Antonio): 27. River Walk, Alamo, Tobin,
  Majestic, Hemisfair, Market Square, Pearl. The 4 without a ZIP (SeaWorld, Six Flags New Year's, Pearl night markets,
  downtown New Year's) count here.
- Brackenridge and Alamo Heights (78201, 78209, 78212, 78218): 5. Zoo, Botanical Garden, Witte Museum.
- Northwest (La Cantera and Six Flags ZIPs): 4.
- North and Northeast (airport, Stone Oak, Live Oak, the JW Marriott, Natural Bridge Caverns ZIPs): 5.
- West and South Side (Westover Hills, Alamo Ranch, Wolff Stadium, SeaWorld side, Edgewood, Palo Alto College ZIPs): 11.
  South Side alone had 1 event, so it shares an area with the West Side.
- Beyond San Antonio (every other ZIP: New Braunfels, Helotes): 4.
- `hood()`: Downtown splits into "the River Walk and the Alamo" and "the Pearl and the Museum Reach" for day plans and
  hotels; other areas return themselves.

**3. The rest of the settings:**
- `short` and `city` "San Antonio", `unit` "area", `lat`/`lng` 29.4241, -98.4936, `r` 0.35 (reaches Tejas Rodeo in
  Bulverde, see 5), `state` "/christmas-events/texas".
- Stay22: the River Walk (29.4241, -98.4886), "the River Walk, San Antonio", `san-antonio-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice: the walkable River Walk and Alamo core against the big parks along
  the highways; one part of the day downtown on foot and one big drive; grandparents and the day plans; date night with
  a sitter. **Needs Matt's approval** (in the PR is fine).
- `stay`: River Walk, Pearl District, Downtown, Alamo Heights, La Cantera, Stone Oak, SeaWorld San Antonio, New Braunfels.
- `landmark`: the River Walk lights (`re: /river walk|river of lights/i`, main "Holiday Lights on the River Walk"), tip "go
  right when the lights come on and walk up to the quieter Museum Reach after". **Matt to confirm** or say to drop it.
- `around`: downtown on foot, a drive for the zoo, Six Flags, SeaWorld and the light parks, River Walk garages, VIA
  (https://www.viainfo.net/, checked Dec 7), a layer for the evening.

**4. Tests:** `wkcity.test.mjs` passes for every city; `wk-city-san-antonio-tx.test.mjs` uses eight events across every
area (River Walk lights for the landmark) and checks the area and hood splits, the VIA note and that nothing from New
York, Chicago or Houston appears.

**5. FareHarbor** (database first, then the Marketplace). Every offer in rally-offers between 28.9 and 30.1 N, 97.8 and
99.2 W (all `live`):
- Tejas Rodeo Cowboy Christmas: Visit with Cowboy Santa ($10.60) and Saturday Night Rodeo, Bulverde, both Dec 19 only.
  `r` 0.35 reaches Bulverde.
- 281 Country Club Train Carts: not a Christmas outing.
- **Marketplace scan, Dec 7** (built-in browser, partner.fareharbor.com as hello@; box ne 29.85,-98.05 to sw
  29.15,-98.85; holiday and winter words): 216 listings, 12 hits. Open dates and prices from fareharbor.com. One was
  missing and added: **Santa at the Alamo IceBar** (downtown; $23.85 adults, $15.90 children and young adults, $10.60
  youth, fees included; Dec 11, 18, 19, 22 and 23). Owl Creek Farm's Naughty or Nice is pay at the door with no
  bookable dates; the rest are not Christmas outings. Recorded in `tools/offers/cities/san-antonio.json`.
- **Loaded into rally-offers on Dec 7** (Matt: every offer found goes into the database): the row from
  `tools/offers/san-antonio-2026-12-07.sql` was run directly on D1 and read back as `live`, `reviewed`. Re-running the
  file is safe (upserts).
- **Thin this weekend:** no San Antonio FareHarbor listing has a date on Dec 12 or 13, so the booking cards section
  won't show this weekend (the live check will WARN, not fail). From Dec 18 the IceBar and Tejas Rodeo show.

**6. Two small shared-code fixes this city needed** (both in `worker/src/index.js`, one line each):
- Weekend title: "32 Christmas Events in San Antonio This Weekend (Dec 12 and 13)" is 63 characters, so the title lost its
  count. A middle option puts the city first and keeps it: "32 San Antonio Christmas Events This Weekend (Dec 12 and
  13)" (60). NYC, Chicago and Houston still fit the first option and don't change. `commonChecks` accepts both orders.
- The area sentence turned any area named "Beyond ..." into "outside the five boroughs" (NYC wording). It now reads
  "outside San Antonio"; NYC's "Beyond the five boroughs" still reads "outside the five boroughs".

**7. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/san-antonio-tx", "/texas-events/san-antonio/best-christmas-activities")`), the phone
booking test, and the Search Console check a week after launch.

PRs: this one.
