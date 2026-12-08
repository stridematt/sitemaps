# Miami this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/miami-fl.js`. Test: `worker/test/wk-city-miami-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/miami/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/miami-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `miami-fl` (17 posts on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 38 JSON-LD Events on the live guide, counted by ZIP: Downtown, Brickell and Wynwood 12, Coral Gables and the Grove 5, Little Havana and Westchester 5, South Dade 5, North Miami and Aventura 4, Doral and Hialeah 3, Miami Beach and the Islands 3.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express miami 2026" (393, 17 clicks), "polar express miami" (266), "winter wonderland miami" (19). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: NightGarden at Fairchild. **Matt to confirm.**
- `around`: the getting-around note with Miami-Dade Transit, Metrorail and the Metromover.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-miami-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/miami-fl", "/florida-events/miami/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
