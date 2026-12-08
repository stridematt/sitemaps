# Richmond this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/richmond-va.js`. Test: `worker/test/wk-city-richmond-va.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 3 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/virginia-events/richmond/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/richmond-va`.
- State guide `/christmas-events/virginia`. Christmas Live hub `richmond-va` (4 posts on the globe).
- Trains (`rtt_trains`, season 2026): 5 rides within 100 miles, enough for a metro page, but there is no TR_METROS entry yet (a trains.js PR).

**2. Areas from the guide's own data.** 31 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Fan 8 (3 without a ZIP), Southside and Chesterfield 8, Henrico and the West End 4, Northside 3, Ashland and Hanover 3, Williamsburg 3, Petersburg 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "richmond christmas parade" (466), "legendary santa richmond va" (334), "christmas train ride richmond va" (54), "soul santa" and "black santa richmond va". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` "Richmond, VA" keeps titles apart from Richmond Hill and the other Richmonds.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: GardenFest of Lights at Lewis Ginter. **Matt to confirm.**
- `around`: the getting-around note with GRTC and the Pulse.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-richmond-va.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/richmond-va", "/virginia-events/richmond/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
