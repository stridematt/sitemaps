# Naperville this-weekend page: how it was built (Dec 7 2026)

Settings: `worker/src/wk-cities/naperville-il.js`. Test: `worker/test/wk-city-naperville-il.test.mjs`. Runbook:
`docs/weekend-page-playbook.md` section 0. Built in batch 8 of the remaining flagship cities, one PR.

**1. Prerequisites, checked live** (Firecrawl on the live guide, D1):
- Guide `/illinois-events/naperville/best-christmas-activities` answered 200 and is a live `city` row in rally-events `pages`; old base `/christmas-events/naperville-il`.
- State guide `/christmas-events/illinois`. Christmas Live hub `naperville-il` (1 post on the globe).
- Trains (`rtt_trains`, season 2026): r 0.25 reaches Wheaton, Lisle and Brookfield; metro "chicago" is the TR_METROS page for the area.

**2. Areas from the guide's own data.** 16 JSON-LD Events on the live guide, counted by ZIP: Downtown Naperville and Naper Settlement 9, South Naperville 1, Bolingbrook 3, Brookfield 2, Wheaton 1, Lisle 1.
Every other ZIP falls to the last area in `order`.

**3. Search Console** (Supermetrics, `GW`, last 90 days, Dec 7): "naperville christmas" (29), "christmas activities naperville" (11), "naperville christmas activities" (8), "christmas in naperville il" (7), "breakfast with santa naperville" (2, 1 click). These set `demand` (named right after the
landmark in the weekend page's and the guide's descriptions).

**4. The rest of the settings:**
- Intro: two paragraphs in Matt and Kelsey's voice, written for this city. **Needs Matt's approval.**
- `landmark`: the Naperville Trolley Holiday Lights Tour. **Matt to confirm.**
- `around`: the getting-around note with Metra's BNSF line stops at downtown Naperville, a short walk from the Riverwalk.

**5. FareHarbor** (database first): 16 live FareHarbor offers with open dates in the city's box on Dec 7. Viator
tours fill any empty card places (up to 2 of 6) once the Viator pull reaches this city. Marketplace scan: not done yet.

**6. Tests:** `wkcity.test.mjs` (settings and cross-city uniqueness) and `wk-city-naperville-il.test.mjs` (events from the
live guide, the landmark leading the description, the area and hood splits, the local transit note, nothing from
another city).

**7. Still open:** Matt's intro and landmark approval, a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/naperville-il", "/illinois-events/naperville/best-christmas-activities")`), indexing (Matt requests it), and the Search Console check
a week after launch.
