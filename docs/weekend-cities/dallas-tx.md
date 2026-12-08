# Dallas this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/dallas-tx.js`. Test: `worker/test/wk-city-dallas-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0, with `docs/weekend-cities/houston-tx.md` as the template. Built in parallel
with Seattle, Atlanta, Salt Lake City and Denver; no shared code touched.

**1. Prerequisites, checked live** (Firecrawl, live fetch; Chrome was not connected):
- Guide `/texas-events/dallas/best-christmas-activities` answered 200; D1 `pages` maps `/christmas-events/dallas-tx` to it.
- Old weekend page `/christmas-events/dallas-tx/this-weekend` answered 200 (14 tomorrow, 22 this weekend on Dec 7).
- State guide `/christmas-events/texas`.
- Christmas Live hub `dallas-tx` (the guide's `data-rtt-live-hub`); `/api/live?hub=dallas-tx` had 9 posts (Ballet North
  Texas, SNOWDAY and Santaland at Galleria Dallas, University Park tree lighting, NorthPark).
- Trains (`rtt_trains`, season 2026): Santa's North Pole Express at Grapevine Vintage Railroad (about 25 miles, Dec 3 to
  30); Christmas at the Depot in Denison ran Dec 5 only; the Palestine Polar Express is about 110 miles out. One ride
  running within 100 miles, under `TR_METRO_MIN` (5), so no metro train page and no `TR_METROS` entry (`metro: "dallas"`
  only satisfies the settings test). The weekend page's "Christmas trains near Dallas this weekend" lists Grapevine, and
  "More Christmas in Dallas" links to Christmas trains in Texas.

**2. Areas from the guide's own data.** 33 JSON-LD Events. No Fort Worth events on the guide (Fort Worth has its own
flagship), so no Fort Worth area. Counted by ZIP:
- Downtown and Uptown (75201, 75202, 75204, 75207, 75219, 75226, 75246, 75270): 9. Arts District, Meyerson, Wyly, Perot,
  Klyde Warren Park, the Anatole, the Omni.
- South Dallas and Oak Cliff (75203, 75208, 75210 to 75212, 75215, 75216, 75224, 75232, 75233, 75236, 75237, 75241): 8.
  Dallas Zoo, Dallas Heritage Village, branch libraries.
- North Dallas (75205, 75209, 75220, 75225, 75229, 75230, 75234, 75240, 75244, 75248, 75251, 75252, 75254, 75287): 7.
  NorthPark, Galleria Dallas, Frontiers of Flight.
- East Dallas (75206, 75214, 75218, 75223, 75228, 75231, 75238, 75243): 4. The Arboretum, Baker Theater, libraries.
- Arlington and Grapevine (Arlington, Grand Prairie, Grapevine, Irving ZIPs, or those town names without a ZIP): 4.
  Texas Christkindl Market, Gaylord Texan, Prairie Lights, the Grapevine train.
- Around Dallas: every other ZIP: 1 (Santa's Village, Richardson).
- No ZIP with locality Dallas counts as Downtown and Uptown.
- `hood()`: Downtown and Uptown splits into "the Arts District and Uptown" (75201, 75204, 75219) and "Downtown Dallas";
  Arlington and Grapevine splits into "Grapevine" and "Arlington and Grand Prairie" (about 20 miles apart).

**3. The rest of the settings:**
- `short` and `city` "Dallas", `unit` "area", `lat`/`lng` 32.7767, -96.797, `r` 0.4 (reaches every FareHarbor partner
  with this-weekend dates, see 5), `state` "/christmas-events/texas".
- Stay22: the Arts District (32.7898, -96.7977), "Downtown Dallas", `dallas-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice: the drive (Arts District and Arboretum out to Arlington's Christkindl
  Market and the Gaylord Texan), one side of town per day (the Arboretum and a library craft morning, or the Perot, the
  Meyerson and Klyde Warren Park), grandparents and the day plans, date night with a sitter. **Needs Matt's approval.**
- `stay`: Uptown, Downtown Dallas, North Dallas, Lakewood (East), Bishop Arts District (South and Oak Cliff), Grapevine,
  Arlington, Plano (Around Dallas).
- `landmark`: **Dallas Zoo Lights** (`re: /zoo lights/i`, `main: /dallas zoo lights/i`), tip "book the earliest entry
  time and eat dinner after". The Arboretum's 12 Days of Christmas is the more iconic choice, but the shared
  `mdHookName` shortens "Holiday at the Arboretum: The 12 Days of Christmas" to "Holiday" (it drops " at the [Capital]..."
  first, before the colon rule), which would lead the descriptions with one word. Fix `mdHookName` in a shared PR, then
  the landmark can move to the Arboretum. **Matt to confirm.**
- `around`: Dallas is a driving city; DART light rail to downtown, the Arts District and Fair Park; the Arboretum,
  Arlington and Grapevine by car; DART (https://www.dart.org/, checked).

**4. Tests:** `wkcity.test.mjs` passes for every city; `wk-city-dallas-tx.test.mjs` uses eight events across Downtown,
North, East, South (Zoo Lights, the landmark), Arlington (Christkindl Market), Grapevine (Gaylord) and Grand Prairie
(no ZIP), and checks the area and hood splits, the DART note, that the description leads with Zoo Lights, and that
nothing from another city appears.

**5. FareHarbor** (database first, then the Marketplace):
- Already live in rally-offers with Dec 12 or 13 dates: Best DFW Tours Christmas Lights Tour (Highland Park and
  University Park, private), Starlight Flight Christmas Light Tour (helicopter, Addison), Lone Star Rydables Family
  Holiday Run (Arlington), Christmas Carol Cruise on Lake Lewisville (Sunday). 4 partners.
- In the database, left as is: Guns & Garland (Grapevine shooting range), TrainTopia and the railroad museum walking
  tour in Frisco (marked not Christmas).
- **Marketplace scan, Dec 7** (built-in browser, partner.fareharbor.com as hello@, box ne 33.25,-96.45 to sw
  32.55,-97.20, holiday and winter words): 413 listings, 30 hits. Open dates and prices from fareharbor.com's
  bookability and price-preview calls. One added: **Winter Chalets at the Hilton Anatole Ice Rink** ($375 a chalet for
  up to 8, 90 minutes, 26 open days including Dec 12 and 13). SNOWDAY and Santaland at Galleria Dallas show no bookable
  dates through FareHarbor (the event is on the guide). The rest had no open dates or aren't family Christmas outings;
  see `tools/offers/cities/dallas.json`.
- **Loaded into rally-offers on Dec 7** directly on D1 and read back as `live`, `reviewed`; the availability job fills
  its open dates. `tools/offers/dallas-2026-12-07.sql` is the generated upsert (safe to re-run). This weekend: 5 partners.

**6. Still open:** Matt's intro and landmark approval, the `mdHookName` fix, the live check after deploy
(`await wkCheck("/christmas-events/dallas-tx", "/texas-events/dallas/best-christmas-activities")`), the phone booking
test, and the Search Console check a week after launch.
