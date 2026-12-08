# Buffalo this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/buffalo-ny.js`. Test: `worker/test/wk-city-buffalo-ny.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/new-york-events/buffalo/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/buffalo-ny`.
- State guide `/christmas-events/new-york`. Christmas Live hub `buffalo-ny` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): metro "buffalo": 6 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR).

**2. Areas from the guide's own data.** 18 JSON-LD Events on the live guide, counted by ZIP: Downtown and the West Side 6, South Buffalo and Lackawanna 4, Lancaster and Cheektowaga 5 (one with no ZIP), the Southtowns 3 with no ZIP.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "polar express buffalo ny" (322, not on the guide yet), "christmas events buffalo ny" (43), "christmas activities buffalo ny" (21). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions); `seo` is Buffalo, NY.

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: Poinsettias After Dark at the Buffalo Botanical Gardens. **Matt to confirm.**
- `around`: the getting-around note with Metro Rail runs along Main Street from downtown through the theater district to.

**5. FareHarbor** (database first): 6 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-buffalo-ny.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/buffalo-ny", "/new-york-events/buffalo/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
