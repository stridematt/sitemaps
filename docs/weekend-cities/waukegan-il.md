# Waukegan this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/waukegan-il.js`. Test: `worker/test/wk-city-waukegan-il.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 5 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/illinois-events/waukegan/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/waukegan-il`.
- State guide `/christmas-events/illinois`. Christmas Live hub `waukegan-il` (no hub on the globe yet, so the section stays hidden).
- Trains (`rtt_trains`, season 2026): 6 rides within 100 miles, on the Chicago TR_METROS page.

**2. Areas from the guide's own data.** 22 JSON-LD Events on the live guide, counted by ZIP: Waukegan 8, Gurnee 6, Libertyville and Grayslake 5, Lake Forest and Glencoe 2, Zion and Kenosha 2.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): few searches yet; names follow the guide's Lake County events. These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Arctic Express in Grayslake. **Matt to confirm.**
- `around`: the getting-around note with Metra.

**5. FareHarbor** (database first): 15 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-waukegan-il.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/waukegan-il", "/illinois-events/waukegan/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
