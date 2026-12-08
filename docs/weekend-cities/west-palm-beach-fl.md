# West Palm Beach this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/west-palm-beach-fl.js`. Test: `worker/test/wk-city-west-palm-beach-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/west-palm-beach/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/west-palm-beach-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `west-palm-beach-fl` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 31 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Waterfront 14 (5 without a ZIP), South of Downtown and Lake Worth 10, the Western Communities 3, North County and Jupiter 2, Palm Beach 1, Boynton and Delray 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express west palm beach" (75), "west palm beach christmas events" (17). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `short` is West Palm (14 characters at most) and `seo` the full name.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Flagler Museum's holiday evenings at Whitehall. **Matt to confirm.**
- `around`: the getting-around note with Palm Tran and the downtown trolley.

**5. FareHarbor** (database first): 8 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-west-palm-beach-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/west-palm-beach-fl", "/florida-events/west-palm-beach/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
