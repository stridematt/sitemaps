# Oklahoma City this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/oklahoma-city-ok.js`. Test: `worker/test/wk-city-oklahoma-city-ok.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/oklahoma-events/oklahoma-city/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/oklahoma-city-ok`.
- State guide `/christmas-events/oklahoma`. Christmas Live hub `oklahoma-city-ok` (3 posts on the globe).
- Trains (`rtt_trains`, season 2026): 2 rides within 100 miles, under TR_METRO_MIN (5): no metro page.

**2. Areas from the guide's own data.** 30 JSON-LD Events on the live guide, counted by ZIP: Downtown and Bricktown 8 (1 without a ZIP), Yukon and the West 5, the Zoo and Northeast 4, Edmond 4, South OKC and Moore 3, Beyond 3 (Shawnee, Norman), Midwest City 2, North OKC 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express okc" (4,856 impressions, the biggest city search in this batch), "christmas train okc" (124), "okc christmas train" (89), "christmas events okc 2026" (54, 7 clicks). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `short` is OKC, so titles, descriptions and the guide's title say OKC.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Polar Express train ride (Oklahoma Railway Museum). **Matt to confirm.**
- `around`: the getting-around note with EMBARK and the OKC Streetcar.

**5. FareHarbor** (database first): 5 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-oklahoma-city-ok.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/oklahoma-city-ok", "/oklahoma-events/oklahoma-city/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
