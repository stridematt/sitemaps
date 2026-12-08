# Austin this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/austin-tx.js`. Test: `worker/test/wk-city-austin-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0; built the same way as Houston (`docs/weekend-cities/houston-tx.md`), in
parallel with San Antonio and Los Angeles.

**1. Prerequisites, checked live** (Chrome was not connected, so with Firecrawl, live fetch):
- Guide `/texas-events/austin/best-christmas-activities` answered 200 (moved; its title still says "This Weekend" until
  this PR deploys and `guideSeo` gives it season wording).
- Old weekend page `/christmas-events/austin-tx/this-weekend` answered 200 (18 events today, 43 this weekend on Dec 7).
- State guide `/christmas-events/texas`.
- Christmas Live hub: `austin-tx` (the guide's `data-rtt-live-hub`); `/api/live?hub=austin-tx` had 9 recent posts
  (Armadillo Christmas Bazaar, Domain NORTHSIDE tree light show, Jingle Bell Jamboree, Peppermint in the Park).
- Trains metro: **no Austin entry in `TR_METROS`, on purpose.** `rtt_trains` (rally-events D1, season 2026) has only 2
  rides within 100 miles (North Pole Flyer, Bertram; Santa's Railroad Wonderland, San Antonio), under `TR_METRO_MIN`
  (5), and we don't create thin train pages. Both still show in "Christmas trains near Austin this weekend".
  `metro: "austin"` only satisfies the settings test.

**2. Areas from the guide's own data.** The guide's JSON-LD had 60 Events, all with ZIPs:
- Downtown (78701, 78705, 78712): 7. The Capitol, the Four Seasons rink, UT's Longhorn Lights, Bass Concert Hall.
- South Austin (78704, 78735, 78739, 78745, 78747 to 78749, Sunset Valley): 16. Zilker Park and the Trail of Lights,
  the Long Center, ZACH, Palmer Events Center, the Wildflower Center.
- North Austin (78717, 78726 to 78729, 78750 to 78753, 78756 to 78759): 11. The Domain, Chaparral Ice, libraries.
- West Austin (78703, 78730 to 78734, 78738, 78746, Bee Cave, West Lake Hills, Lakeway): 8. Lake Austin, Mozart's,
  Barton Creek Square, Hill Country Galleria.
- East Austin (78617, 78702, 78721 to 78725, 78741, 78742, 78744, 78754): 7. Thinkery, Mueller, Pioneer Farms, COTALAND.
- Around Austin: every other ZIP: 11 (Bastrop, Bertram, Buda, Dripping Springs, Liberty Hill, Round Rock, San Marcos,
  Wimberley).
- No ZIP with locality Austin counts as Downtown.
- `hood()`: "Zilker and South Congress" (78704) and "the Domain" (78758) get their own day plans and hotel searches.

**3. The rest of the settings:**
- `short` and `city` "Austin", `unit` "area", `lat`/`lng` 30.2672, -97.7431, `r` 0.35 (reaches every Austin offer in
  rally-offers, Lakeway and Pflugerville included), `state` "/christmas-events/texas".
- Stay22: downtown (30.2672, -97.7431), "Downtown Austin", `austin-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice: Austin's outdoor Christmas (Zilker, the Lake Austin lights, Hill
  Country main streets), one side of town per day (the Long Center, ZACH and the Trail of Lights, or the Domain),
  grandparents and the day plans, date night with a sitter (lake cruises and shows). **Needs Matt's approval.**
- `stay`: Downtown, South Congress, South Austin, The Domain, North Austin, West Lake Hills, East Austin, Round Rock.
- `landmark`: the Austin Trail of Lights (`re: /austin trail of lights/i`, so EmilyAnn's Trail of Lights in Wimberley
  doesn't count), tip "go at the first entry time and eat dinner after". **Matt to confirm.**
- `around`: easiest by car, one side of town per day, book parking for the Trail of Lights and downtown shows, CapMetro
  buses and the MetroRail Red Line (https://www.capmetro.org/, checked), a warm layer by the lake.

**4. Tests:** `wkcity.test.mjs` passes for all cities; `wk-city-austin-tx.test.mjs` uses seven events across Downtown,
South Austin (the Trail of Lights, the landmark), North Austin, West Austin, East Austin and Bastrop, and checks the
area and hood splits, the CapMetro note and that nothing from another city appears.

**5. FareHarbor** (check our own offers database first, then scan):
- Already live in rally-offers, all reached at `r` 0.35 with Dec 12 and 13 open: Lake Austin Lights Holiday Boat Cruise
  (shared and private), Austin Boat Adventures Christmas Lights Lake Tour (shared and private), Float On's Quince Holiday
  Bubbles and Bites cruises (auto tier). 3 partners.
- **Marketplace scan, Dec 7** (built-in browser, partner.fareharbor.com as hello@; box ne 30.75,-97.35 to sw
  29.85,-98.20): 683 listings, 61 with holiday or winter words. Open dates and prices from fareharbor.com. Six added:
  - Austin Heli Tours, Trail of Lights Helicopter Tour ($295 a passenger, Dec 10 to 23, both weekend days)
  - Lake Austin Lights, Private Duffy Cruise from Quince ($350 for up to 10, both weekend days)
  - Lake Austin Pontoon Rentals, Christmas Lights Pontoon Cruise (up to 12, both weekend days; the price preview showed
    $0, so it says "Price on the booking page", never free)
  - TexARTS, Lakeway: Winter Wonderettes (from $41.20, both weekend days), Tinsel and Tunes Holiday Cabaret (from
    $46.35, Sunday Dec 13), Deck the Stage Holiday Cabaret ($20.60, Dec 16)
  - With them, **6 partners this weekend**.
- Left out, with reasons, in `tools/offers/cities/austin.json` (no open dates: Tribe Bus Tarrytown lights, COTA
  helicopter, Lake Travis boat parade, Lone Star Heli lights, Holiday at the Hut; or not a family Christmas outing).
- **Loaded into rally-offers on Dec 7**: the six rows from `tools/offers/austin-2026-12-07.sql` were run directly on D1
  and read back as `live`, `reviewed`; the availability job fills their open dates. Re-running the file is safe.

**6. Still open:** Matt's intro and landmark approval, the live check after deploy
(`await wkCheck("/christmas-events/austin-tx", "/texas-events/austin/best-christmas-activities")`), the phone booking
test, and the Search Console check a week after launch. `docs/flagship-inventory.md` is regenerated by the main session.

PRs: this one.
