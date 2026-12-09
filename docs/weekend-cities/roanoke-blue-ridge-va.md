# Roanoke and the Blue Ridge this-weekend page: how it was built (Dec 8 2026)

Settings: `worker/src/wk-cities/roanoke-blue-ridge-va.js`. Test: `worker/test/wk-city-roanoke-blue-ridge-va.test.mjs`.
Region plan: [../virginia-regions.md](../virginia-regions.md). The first region guide.

**1. A region, not a city.** The guide `/virginia-events/roanoke-blue-ridge/best-christmas-activities` never had an
old `/christmas-events/` page. Its base `/christmas-events/roanoke-blue-ridge-va` is a placeholder: the region's SQL
(`tools/regions/va/blue-ridge-region.sql`) adds a `gone` row at that address and a `live` `main` row at the guide, both
on place `US-VA/roanoke-blue-ridge`, so `MOVES` joins them and the weekend page, folds and links work as for a city.
The placeholder answers 301 to the guide; it was never linked anywhere.

**2. Events.** 55 upcoming events in 15 towns, every one checked on its host's page Dec 8 (three Roanoke Parks and Recreation events added Dec 9) (ledger:
`tools/regions/va/blue-ridge-ledger.json`; cards: `tools/regions/va/ev_br.py`). 19 are new, with event pages built by
`build_listed.py` from `tools/regions/va/events/`.

**3. Areas** by ZIP: Downtown Roanoke (24011, 24016), Roanoke, Salem and Vinton, Botetourt and Franklin County,
Blacksburg and Christiansburg, Lynchburg and Forest, Bedford County, then Beyond Roanoke. `r` 0.75 reaches Lynchburg
and Blacksburg for FareHarbor offers.

**4. Settings:** `seo` "Roanoke Area" keeps the count in a 60-character title; `landmark` the City of Roanoke Christmas Parade (Dickens of a Christmas night 2; the Nashville page has a Franklin, TN event of that name);
`around` with Valley Metro. Intro in Matt and Kelsey's voice. **Needs Matt's approval.**

**5. Held out of Google** (`RTT_NOINDEX`): the guide, its weekend page and the 16 new event pages, until Matt reviews
them. At release: remove them from `RTT_NOINDEX`, add the Roanoke guide and the member towns to `RTT_REDIRECTS`, and
move the events' `city_path`.
**Dec 9 2026:** Matt released the guide and its weekend page for indexing (out of `RTT_NOINDEX` and `FLAGSHIP_HOLD`).
The 16 event pages stay held: individual event pages are not being indexed yet. Redirects and the `city_path` move are
still to do.

**6. Still open:** a FareHarbor Marketplace scan, the live check after deploy
(`await wkCheck("/christmas-events/roanoke-blue-ridge-va", "/virginia-events/roanoke-blue-ridge/best-christmas-activities")`).
