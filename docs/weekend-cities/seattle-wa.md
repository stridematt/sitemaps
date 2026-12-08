# Seattle this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/seattle-wa.js`. Test: `worker/test/wk-city-seattle-wa.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0, with Houston (`houston-tx.md`) as the worked example. Built alongside
Atlanta, Salt Lake City, Denver and Dallas by separate agents.

**1. Prerequisites, checked live** (Firecrawl, live fetch):
- Guide `/washington-events/seattle/best-christmas-activities` answered 200; D1 `pages` maps `/christmas-events/seattle-wa`
  to it, so the Worker's 301 from `/christmas-events/seattle-wa/this-weekend` applies once the city is registered.
- Old weekend page `/christmas-events/seattle-wa/this-weekend` answered 200 (22 events today, 36 this weekend on Dec 7).
- State guide `/christmas-events/washington` (the guide's breadcrumb).
- Christmas Live hub `seattle-wa`: `/api/live?hub=seattle-wa` had 9 posts (Seattle Christmas Market, Pike Place Market,
  Christmas Towne at Westlake Center).
- Trains: `TR_METROS` has `seattle`. `rtt_trains` (season 2026) near Seattle: Mt. Rainier Scenic Railroad Holiday Timber
  Train (Elbe), North Pole Limited (North Bend, sold out), Yuletide Express (Snoqualmie, sold out), THE POLAR EXPRESS at
  Chehalis (sold out). The weekend page lists the rides running that weekend; sold out rides drop off.

**2. Areas from the guide's own data.** 50 JSON-LD Events, all but one with a ZIP:
- Downtown (98101, 98104, 98121 and the downtown office ZIPs; no ZIP with locality Seattle): 21. Westlake, Pike Place,
  Pioneer Square, the theaters, the Sheraton gingerbread village.
- Seattle Center (98109, 98119): 6. Winterfest, the Christmas Market, Santa at the Space Needle, Children's Theatre.
- North Seattle (98103, 98105, 98107, 98112, 98115, 98117, 98125, 98133 and neighbors): 12. Green Lake, Swansons,
  Ballard, University Village, Meadowbrook, Volunteer Park.
- South and West Seattle (98116 and the south ZIPs): 1. Hiawatha.
- Eastside (Bellevue, Redmond, Kirkland, Issaquah, Sammamish ZIPs or town names): 5. Snowflake Lane, Garden d'Lights.
- Beyond Seattle: 5 (Tacoma ZooLights and train festival, Tulalip, Stanwood, Pacific).
- `hood()`: Downtown splits into "Westlake and Pike Place" and "Pioneer Square"; the Eastside's Bellevue ZIPs are "Bellevue".

**3. The rest of the settings:**
- `short` and `city` "Seattle", `unit` "area", `lat`/`lng` 47.6062, -122.3321, `r` 0.35, `metro` "seattle",
  `state` "/christmas-events/washington".
- Stay22: Westlake Center (47.6114, -122.3373), "Downtown Seattle", `seattle-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice: rain jackets, most of the season within a few blocks of Westlake
  and Seattle Center, one covered stop and one outdoor one (the carousel and the gingerbread village, then Winterfest or
  the lights), the early dark, grandparents and the day plans, date night with a sitter. **Needs Matt's approval.**
- `stay`: Pike Place Market, Pioneer Square, Downtown, Queen Anne (Seattle Center), University District (North), West
  Seattle, Downtown Bellevue, Bellevue (Eastside), Tacoma (Beyond).
- `landmark`: Winterfest at Seattle Center (`re: /winterfest/i`, `main: /seattle center winterfest/i`), tip: weekend
  afternoons are busiest, go in the morning and be home before the early dark. It also leads the guide's and the weekend
  page's descriptions (#710). **Matt to confirm** (the Gingerbread Village or Snowflake Lane are the alternatives).
- `around`: Link light rail and the Monorail between Westlake Center and Seattle Center, downtown garages, Sound
  Transit's service alerts (https://www.soundtransit.org/ride-with-us/service-alerts, checked), rain layers.

**4. Tests:** `wkcity.test.mjs` passes for every city; `wk-city-seattle-wa.test.mjs` uses seven events across Seattle
Center (Winterfest, the landmark), Downtown, Pioneer Square, North Seattle, West Seattle, Bellevue and Tacoma, and checks
the area and hood splits, the Sound Transit note and that nothing from another city appears.

**5. FareHarbor** (database first, then the Marketplace). rally-offers near Seattle, Dec 7:
- With Dec 12 or 13 dates inside the `r` 0.35 box: Festive Flavors of Pike Place Market (Savor Seattle), Downtown Holiday
  Donut Walking Tour, Leavenworth Village of Lights (Tours of Seattle, Dec 12), Leavenworth Christmas Lights Tour from
  Seattle (Oktay), Sammamish Animal Sanctuary Christmas Holiday Event (Dec 12). 5 partners.
- In the database without weekend dates: Waterways Holiday Sights Cruise (Dec 11, 23) and Christmas Eve Dinner Cruise,
  Red Barn Farm Sugar Cookie Decorating with Santa (Dec 19), Vaughn's Farm (no dates). Tacoma's wreath class sits outside
  the box (Tacoma has its own guide).
- **Marketplace scan** (built-in browser, partner.fareharbor.com as hello@; box ne 47.98,-121.80 to sw 47.25,-122.60):
  541 listings, 42 hits. Added **Holiday Dining Cruise for the Parade of Lights** (Waterways Cruises, $155 adults, $85
  kids, 2 and under free; Dec 11, 12, 19, 22, 23), so it joins this weekend's cards: **6 partners**. Left out: Show Me
  Seattle lights and Santa and the Windworks light flotilla (no open dates), an adults-only ornament night, and glass,
  charter, ski and city tours that only matched winter words. Recorded in `tools/offers/cities/seattle.json`.
- **Loaded into rally-offers on Dec 7** directly on D1 and read back `live`, `reviewed`; the availability job fills its
  dates. `tools/offers/seattle-2026-12-07.sql` re-runs safely (upserts).

**6. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/seattle-wa", "/washington-events/seattle/best-christmas-activities")`), the phone
booking test, and Search Console a week after launch.

PRs: this one.

**7. SEO render** (local, from the live guide HTML, Dec 7):
- Weekend: "36 Christmas Events in Seattle This Weekend (Dec 12 and 13)" / "36 Christmas events in Seattle this weekend, Dec 12 and 13, 15 free, like Seattle Center Winterfest and Holiday. By area, with times, prices and weather."
- Guide: "Seattle Christmas Events 2026: 49 Things to Do with Kids" / "All 49 Christmas events in Seattle for 2026, 23 free: Seattle Center Winterfest and Tulalip Lights & Ice. Dates, prices and day plans for the whole season."
- Weekend page 84.7% unique against the guide (5-word phrases).
- Shared bug, not fixed here: `mdHookName` cuts "Holiday in the Park and Shanta Claus Photos at Volunteer Park Conservatory" to "Holiday", which then shows in the weekend description. Needs a one-line guard in `index.js` (separate PR).
