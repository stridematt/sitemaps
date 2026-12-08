# Houston this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/houston-tx.js`. Test: `worker/test/wk-city-houston-tx.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built with the one-file-per-city layout (#698), so it touches no shared code.

**1. Prerequisites, checked live** (Chrome was not connected this session, so these were read with Firecrawl, live fetch):
- Guide `/texas-events/houston/best-christmas-activities` answered 200 (moved; its title still says "This Weekend" until
  this PR deploys and `guideSeo` gives it season wording).
- Old weekend page `/christmas-events/houston-tx/this-weekend` answered 200 (15 events today, 32 this weekend on Dec 7).
  It is already in `tools/sitemap/fix.json` and in `TR_NOW_CITIES`.
- State guide `/christmas-events/texas` (linked from the guide's breadcrumb).
- Christmas Live hub: `houston-tx` (the guide's `data-rtt-live-hub`); `/api/live?hub=houston-tx` had 3 posts (Alley
  Theatre, Memorial Park). Thin: the Watch live section will be short until more Houston posts come in.
- Trains metro: **there is no Houston entry in `TR_METROS`** (trains.js). `metro: "houston"` is set so the link appears
  as soon as one is added; until then "Christmas trains near Houston this weekend" still shows the rides, without the
  "Every Christmas train near Houston" link. Adding the metro is a trains.js change, so a separate PR.

**2. Areas from the guide's own data.** The guide's JSON-LD had 41 Events, all with ZIPs. Counted by postal code:
77002 (8), 77034 (5), 77030 (4), 77004, 77009, 77010 (2 each), then one each in 77007, 77017, 77024, 77029, 77035, 77056,
77057, 77058, 77062, 77079, 77083, 77088, 77201, 77345 (Kingwood), 77380 (The Woodlands), 77550 and 77554 (Galveston),
77565 (Kemah). From that:
- Downtown (77002, 77003, 77010, 77201): 11. Theaters, Discovery Green, the Aquarium, POST Houston, Daikin Park.
- Museum District (77004, 77005, 77006, 77021, 77025, 77030, 77054): 6. Hermann Park, HMNS, the Zoo, Children's Museum.
- Inner Loop (77007, 77008, 77009, 77011, 77012, 77018, 77019, 77022, 77023, 77098): 3. The Heights, Bayou Bend.
- West Houston (Memorial, Uptown, Galleria, Westchase, Alief, Meyerland ZIPs): 6.
- Bay Area and Galveston (77034, 77058, 77059, 77062, 77089, Clear Lake and Kemah ZIPs, 7755x/7756x Galveston, or a bay
  town name): 10. Lone Star Flight Museum (Ellington), Space Center Houston, Kemah, Moody Gardens, the railroad museum.
- Around Houston: every other ZIP, suburbs included: 5 (Acres Homes, Botanic Garden, Jacinto City, Kingwood, The Woodlands).
- No ZIP with locality Houston counts as Downtown; a bay town name without a ZIP counts as Bay Area and Galveston.
- `hood()`: Bay Area and Galveston splits into "Clear Lake and Kemah" and "Galveston" (about 50 miles apart, so never one
  day plan). Other areas return themselves.

**3. The rest of the settings:**
- `short` and `city` "Houston", `unit` "area", `lat`/`lng` 29.7604, -95.3698, `r` 0.4 (wider than NYC's 0.35 because
  Houston sprawls), `state` "/christmas-events/texas".
- Stay22: Discovery Green (29.7533, -95.3597), "Downtown Houston", `houston-this-weekend-map`.
- Intro: two paragraphs in Matt and Kelsey's voice about the drive (the season spread from Downtown to Clear Lake,
  Galveston and The Woodlands), one part of town per day (Hermann Park and Zoo Lights, or Space Center Houston and
  Kemah), grandparents and the day plans, wet weather and the rain answer, date night with a sitter. **Needs Matt's
  approval** (in the PR is fine).
- `stay`: Downtown, Museum District, Houston Heights (Inner Loop), Galleria (West Houston), Clear Lake, Galveston, The
  Woodlands (Around Houston).
- `landmark`: Zoo Lights at the Houston Zoo (`re: /zoo lights/i`), tip "book the earliest entry time and eat dinner
  after". Houston has no single landmark like Rockefeller Center; Zoo Lights is the event parents most often weigh up.
  **Matt to confirm** or say to drop it.
- `around`: Houston is a driving city, the METRORail Red Line links Downtown with the Museum District and Hermann Park,
  Galveston about an hour south, METRO (https://www.ridemetro.org/), a rain layer.

**4. Tests:** `wkcity.test.mjs` passes for all three cities; `wk-city-houston-tx.test.mjs` uses eight events across
Downtown, Museum District (Zoo Lights, the landmark), Inner Loop, West Houston, Clear Lake, Galveston and The Woodlands,
and checks the area and hood splits, the METRO note and that nothing from New York or Chicago appears.

**5. FareHarbor** (Dec 7, `/__rtt/offers?lat=29.7604&lng=-95.3698&r=60&from=2026-12-12&to=2026-12-13`): 4 offers from 3
partners with weekend dates: Heritage Society Candlelight and Carols Tour ($20 adults, $10 kids), Life of the Party Bus
"Lost in Houston" Home Alone ride (shared and private), Pedal Party River Oaks light tour. Under 4 partners is thin.
**Still to do:** the Marketplace scan (`tools/offers/scan_city.js` in a partner.fareharbor.com tab signed in as hello@)
needs Chrome; then `tools/offers/cities/houston.json` and `node tools/offers/build_city.mjs houston`.

**6. Still open:** Matt's intro and landmark approval, the FareHarbor scan, a Houston `TR_METROS` entry, the live check
after deploy (`await wkCheck("/christmas-events/houston-tx", "/texas-events/houston/best-christmas-activities")`), the
phone booking test, and the Search Console check a week after launch.

PRs: this one.
