# Northern Virginia this-weekend page: how it was built (Dec 9 2026)

Settings: `worker/src/wk-cities/northern-virginia-va.js`. Test: `worker/test/wk-city-northern-virginia-va.test.mjs`.
Region plan: [../virginia-regions.md](../virginia-regions.md). Built by [../region-guide-playbook.md](../region-guide-playbook.md),
the second region guide after Roanoke and the Blue Ridge.

**1. A region, not a city.** The guide `/virginia-events/northern-virginia/best-christmas-activities` never had an old
`/christmas-events/` page. Its base `/christmas-events/northern-virginia-va` is a placeholder: the region's SQL
(`tools/regions/va/nova-region.sql`) adds a `gone` row there and a `live` `main` row at the guide, both on place
`US-VA/northern-virginia`, so `MOVES` joins them.

**2. Events.** 50 upcoming events in 24 towns, every one read on its host's page Dec 8 and 9 in the Chrome tab (notes:
`tools/regions/va/nova-notes.md`; ledger: `tools/regions/va/nova-ledger.json`; cards: `tools/regions/va/ev_nova.py`).
8 are new (6 Fairfax County library programs, the Purcellville holiday market with the LEGO train club, and the Ferry Farm
gingerbread exhibit), event numbers RTT-0099020 to RTT-0099027, pages from `tools/regions/va/events/`.
Changes from the ledger after the recheck: Harris Pavilion reopened Dec 4 (not Dec 1); Neabsco's Walk of Lights is at
15511 Farm Creek Dr with 16 nights left; South Riding's Selfies with Santa are Dec 11 to 13 and its light stroll now has
2026 dates (Dec 1 to 31); Kingstowne library is at 7130 Silver Lake Blvd; Photos with Santa at Chinn is sold out.
Left off: VRE Santa Train and Chinn Santa (sold out), Occoquan mailboxes, Salamander, Ravel Dance, Old Town Christmas
Market, Maple Tree Farm (no 2026 dates), the Central Library New Year's party (not on the library's calendar).

**3. Free flags.** Only 11 of 50 are free: Fairfax and Prince William library pages do not state a fee, so they say
"No fee listed by the library" and the database flag is NULL (`mk_region_sql.py` and `mk_fix_region.py`). The guide's
Santa FAQ no longer says "most of them free" unless most are.

**4. Areas** by ZIP: Alexandria and Mount Vernon, Arlington, Fairfax, Springfield and McLean, Reston, Herndon and
Centreville, Loudoun, Manassas and Bristow, Woodbridge, Dale City and Triangle, Stafford, Warrenton. `r` 0.6 reaches
Stafford and Purcellville. Christmas Live hub `alexandria-va`; train metro `washington-dc`.

**5. Settings:** `short` "NoVA" (FAQ questions), `seo` and `inName` "Northern Virginia"; `landmark` the Bull Run
Festival of Lights; `around` with Metro and VRE. Search Console (28 days): the area's parades (Manassas, Leesburg,
Alexandria boat parade, Arlington) are past for 2026, so the guide is not in `GUIDE_PARADE`; Bull Run, Mount Vernon,
the Manassas Ballet Nutcracker and the Manassas Santa train are the live searches. **Needs Matt's approval.**

**6. SQL** (Matt runs both, region first):
- `tools/regions/va/nova-region.sql`: place, the two page rows, the 8 new events, listings for all 50.
- `tools/regions/va/nova-fixes.sql`: the 42 stored events brought to the host checks (venues, coordinates, dates,
  prices, free flags); coming dates only, past rows untouched.

**7. Held out of Google** (`RTT_NOINDEX`, `FLAGSHIP_HOLD`): the guide, its weekend page and the 8 new event pages.
At release: the guide and weekend page come out of both lists; event pages stay held while individual event pages are
not being indexed. Then `RTT_REDIRECTS` for member town pages and the `city_path` move.

**Dec 9 2026:** Matt released the guide and its weekend page for indexing (out of `RTT_NOINDEX` and `FLAGSHIP_HOLD`). The 8 event
pages stay held: only guides and weekend pages are indexed for now.
