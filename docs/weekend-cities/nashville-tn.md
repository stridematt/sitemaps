# Nashville this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/nashville-tn.js`. Test: `worker/test/wk-city-nashville-tn.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 1 of the remaining flagship cities (Phoenix, Philadelphia,
San Diego, Columbus, Jacksonville, San Jose, Charlotte, San Francisco, Indianapolis, Nashville), one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/tennessee-events/nashville/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/nashville-tn`.
- State guide `/christmas-events/tennessee`. Christmas Live hub `nashville-tn` (4 posts on the globe, Dec 7).
- Trains (`rtt_trains`, season 2026): 1 ride within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 29 JSON-LD Events on the live guide, counted by ZIP: Downtown and the Gulch 13 (1 without a ZIP), Beyond 6 (Clarksville, Lebanon, Murfreesboro, Ashland City, Eagleville), Opryland and Donelson 4, South Nashville and the Zoo 3, Franklin 2, West Nashville 1.
`hood()`: Germantown apart from downtown. Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "christmas train nashville" (176), "nashville christmas train" (150), "santa express nashville" (91), "christmas village nashville", "nashville holiday market". These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions) and, where noted, `seo`.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: ice! at Gaylord Opryland (the card drops the "!" in descriptions, so the pattern allows both). **Matt to confirm.**
- `around`: the getting-around note with WeGo.

**5. FareHarbor** (database first): 9 live FareHarbor offers with open dates in the city's box on Dec 7. Viator tours
fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-nashville-tn.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/nashville-tn", "/tennessee-events/nashville/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check a
week after launch.
