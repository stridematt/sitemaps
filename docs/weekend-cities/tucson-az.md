# Tucson this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/tucson-az.js`. Test: `worker/test/wk-city-tucson-az.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 4 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/arizona-events/tucson/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/tucson-az`.
- State guide `/christmas-events/arizona`. Christmas Live hub `tucson-az` (5 posts on the globe).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 34 JSON-LD Events on the live guide, counted by ZIP: Downtown and the University 10, Central and Midtown 8, the Foothills and the Northwest 7, the Southside 5, the East Side 3, Sahuarita and Green Valley 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "winterhaven tucson 2026" (1,216), "winter haven tucson 2026" (470), "tucson christmas events 2026" (89). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Winterhaven Festival of Lights. **Matt to confirm.**
- `around`: the getting-around note with Sun Link and Sun Tran.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-tucson-az.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/tucson-az", "/arizona-events/tucson/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
