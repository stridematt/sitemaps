# Port St. Lucie this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/port-saint-lucie-fl.js`. Test: `worker/test/wk-city-port-saint-lucie-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/port-saint-lucie/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/port-saint-lucie-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `port-saint-lucie-fl` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): metro "port-saint-lucie" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN.

**2. Areas from the guide's own data.** 17 JSON-LD Events on the live guide, counted by ZIP: The Port District and the East 5, St. Lucie West and Tradition 3 (one with no ZIP), Fort Pierce 8 with the boat parade's no ZIP, Treasure Coast fairs 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few Port St. Lucie searches reach us yet, so the names follow the guide: PSLinLights at The Port District, the Garden of Lights at Heathcote Botanical Gardens, the Sunrise Theatre's Nutcracker. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: PSLinLights at The Port District. **Matt to confirm.**
- `around`: the getting-around note with Port St. Lucie is a driving city. The Port District and the river walk are on t.

**5. FareHarbor** (database first): 12 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-port-saint-lucie-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/port-saint-lucie-fl", "/florida-events/port-saint-lucie/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
