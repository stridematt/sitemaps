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
- Trains metro: **no Houston entry in `TR_METROS`, on purpose.** `rtt_trains` (rally-events D1, season 2026) has only 2
  rides within 100 miles (The Christmas Train at Victory Camp, Alvin; THE POLAR EXPRESS at Galveston Railroad Museum),
  under `TR_METRO_MIN` (5), and we don't create thin train pages (Matt, Dec 7). "Christmas trains near Houston this
  weekend" still lists both rides; the "Every Christmas train near Houston" link stays off. `metro: "houston"` only
  satisfies the settings test.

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
- `short` and `city` "Houston", `unit` "area", `lat`/`lng` 29.7604, -95.3698, `r` 0.5, `state` "/christmas-events/texas".
  `r` is set from the offers already in rally-offers (see 5): 0.5 is the smallest box (lat plus or minus r, lng plus or
  minus 1.4r) that reaches the Galveston carriage tour.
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

**5. FareHarbor** (Matt, Dec 7: check our own offers database before scanning). Every offer in rally-offers between
28.9 and 30.6 N, 94.5 and 96.3 W (all `live`):
- Showing at `r` 0.4 with weekend dates: Heritage Society Candlelight and Carols Tour (Dec 12 and 13 only), Life of the
  Party Bus "Lost in Houston" Home Alone ride (shared, and private up to 8), Pedal Party River Oaks light tour. 3 partners.
- **Carriagehaus Rentals, Christmas Lights Carriage Tour, Galveston** (reviewed, 22 open days, Sunday Dec 13 this
  weekend): already live but outside the 0.4 box. `r` 0.5 brings it in: **4 partners this weekend**.
- Buffalo Bayou Partnership Holiday Boat Tour (reviewed, Dec 18 to 30): inside the box, shows from next weekend.
- The Woodlands Ice Rink Tuesday Night Carol Karaoke (weekdays only), The Good Vibe Farm Front Porch Sleigh and Christmas
  Dock Set (Tomball) and Goat Yoga Katy ornament painting (Brookshire): in the database, no open dates.
- **Marketplace scan, Dec 7** (built-in browser, partner.fareharbor.com as hello@; box ne 30.25,-94.70 to sw 29.20,-95.95;
  holiday and winter words as for Chicago): 788 listings, 51 hits. Open dates and prices from fareharbor.com's
  bookability and price-preview calls. Two were missing and added: **Tinsel Trek on Buffalo Bayou** (free with
  booking, Wednesdays Dec 9 and 16, 6:30 pm) and **WALKabout Old League City at Christmas** ($15 a person, Saturday
  Dec 12, 10 am, so on this weekend's cards: 5 partners). Everything else either was in the database already, had no
  open dates (Segway River Oaks lights, Moody Mansion, Letters to Santa at the Farm, the Galveston kayak lights tour,
  Cistern After Hours) or isn't a family Christmas outing. Recorded in `tools/offers/cities/houston.json`.
- **Loaded into rally-offers on Dec 7** (Matt asked that every offer found goes into the database): the two rows from
  `tools/offers/houston-2026-12-07.sql` were run directly on D1 and read back as `live`, `reviewed`; the availability
  job fills their open dates. Re-running the file is safe (upserts).

**6. Still open:** Matt's intro and landmark approval, the live check
after deploy (`await wkCheck("/christmas-events/houston-tx", "/texas-events/houston/best-christmas-activities")`), the
phone booking test, and the Search Console check a week after launch.

PRs: this one.

**7. Squarespace post SEO fields** (Dec 7, Matt: same format as Chicago, written for clicks). The guide post
(collection `6b10f8fbec1a5e1ad80012bb`, item `6b10f9975a16f731608f1618`) already used Chicago's pattern with Dec 3
counts. Changed with `GET` then `PUT /api/content/blogs/<collection>/text-posts/<item>` from the admin origin; the old
item is backed up in that browser's localStorage as `rtt-seo-backup-20261207-houston`.

| Field | Old | New |
|---|---|---|
| SEO title | Christmas Events in Houston 2026: 54 Events, 13 Free | Christmas Events in Houston 2026: 41 Events for Kids |
| SEO description | 54 Christmas events in Houston for 2026, fact-checked Dec 3: Zoo Lights, the Hermann Park train and The Polar Express in Galveston. 13 are free. | 41 Christmas events in Houston for 2026, fact-checked Dec 7: Zoo Lights, real snow at the Children’s Museum, Galaxy Lights and The Polar Express train. |

"for Kids" instead of "13 Free": the Worker's live count on Dec 7 was 5 free of 41 upcoming, too few to lead with.
Social image, URL, noindex setting and excerpt unchanged. Note: on the live page `guideSeo` replaces the `<title>` and
meta description with its own season wording ("Houston Christmas Events 2026: 41 Things to Do with Kids"), so these
stored fields show where the Worker doesn't rewrite (Squarespace's own lists and feeds, and the fallback if the Worker
is bypassed).
