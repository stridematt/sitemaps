# Gainesville this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/gainesville-fl.js`. Test: `worker/test/wk-city-gainesville-fl.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/florida-events/gainesville/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/gainesville-fl`.
- State guide `/christmas-events/florida`. Christmas Live hub `gainesville-fl` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Newberry and the West 8, Gainesville 4, High Springs and Alachua 3, Micanopy and Cross Creek 3, Waldo 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few searches yet ("christmas in gainesville fl", "gainesville christmas market"). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Gainesville, FL (Gainesville, Georgia shares the name).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Christmas Train at Kirby Family Farm. **Matt to confirm.**
- `around`: the getting-around note with RTS.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-gainesville-fl.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/gainesville-fl", "/florida-events/gainesville/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
