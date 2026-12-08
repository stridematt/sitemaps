# Wichita this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/wichita-ks.js`. Test: `worker/test/wk-city-wichita-ks.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 2 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/kansas-events/wichita/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/wichita-ks`.
- State guide `/christmas-events/kansas`. Christmas Live hub `wichita-ks` (no hub on the globe yet; the Christmas Live section stays hidden).
- Trains (`rtt_trains`, season 2026): 3 rides within 100 miles, under TR_METRO_MIN: no metro page.

**2. Areas from the guide's own data.** 29 JSON-LD Events on the live guide, counted by ZIP: Downtown and Old Town 9 (5 without a ZIP), nearby towns 5, Hutchinson and Winfield 5, West Wichita 4, Riverside 3, North and South 2, East Wichita 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express wichita ks" (278), "christmas parade wichita ks", "nutcracker wichita ks". Wichita Falls shares the name ("fantasy of lights wichita falls" 184). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` "Wichita, KS" keeps titles apart from Wichita Falls.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Illuminations at Botanica. **Matt to confirm.**
- `around`: the getting-around note with Wichita Transit.

**5. FareHarbor** (database first): 0 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-wichita-ks.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/wichita-ks", "/kansas-events/wichita/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
