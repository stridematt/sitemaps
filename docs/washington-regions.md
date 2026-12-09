# Washington: guides, towns and status

Washington State, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 9 2026): the split below was
decided from data (D1 town pages and the event pages' own dates, Search Console for the last 28 days), not sent for
approval. One PR, one SQL file (`tools/regions/wa/wa-all.sql`).

**Not this state:** Washington, DC has its own page (`/christmas-events/washington-dc`, `-dc` slugs) and is untouched.
`-wa` is also Western Australia (`/christmas-events/perth-wa`, `mandurah-wa`, `bunbury-wa`, place `AU-WA`): the merge
lists Washington towns by name only, the redirect test checks that Perth, Mandurah, Bunbury, Washington PA and DC stay
put, and `rfLiveCities` (region-footer.js) leaves Western Australia's towns out of Washington's Christmas Live chips.
`/christmas-events/washington` is the Washington State page (checked live) and goes to the state guide.

## The split (Dec 9 2026)

53 live town pages (Bellingham has no stored events) and 287 town events; 109 were already over by their own dates, so
about 160 are upcoming. Seattle and Tacoma were already city guides with all 77 of their events as cards.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Seattle (city guide) | `/washington-events/seattle/best-christmas-activities` | Shoreline, Burien, Tukwila, SeaTac | +7 (64 to 71, 1.22 MB) | closest suburbs; the guide stays under 1.5 MB |
| Tacoma (city guide) | `/washington-events/tacoma/best-christmas-activities` | Lakewood, Puyallup, Bonney Lake, Federal Way | +8 (39 to 47) | Pierce County and Federal Way |
| Bellevue and the Eastside | `/washington-events/eastside/best-christmas-activities` | Bellevue, Redmond, Kirkland, Issaquah, Sammamish, Mercer Island, Bothell, Woodinville, Kenmore, Snoqualmie, North Bend | 37 | Snowflake Lane, Garden d'Lights, Redmond Lights; Bellevue, Kirkland and North Bend searches |
| Everett and the North Sound | `/washington-events/north-sound/best-christmas-activities` | Everett, Edmonds, Lynnwood, Mill Creek, Mountlake Terrace, Mukilteo, Snohomish, Monroe, Marysville, Lake Stevens, Arlington, Oak Harbor, Bellingham | 31 | Trail Lights, Edmonds, Marysville and Everett searches |
| Kent and South King County | `/washington-events/south-king-county/best-christmas-activities` | Kent, Auburn, Renton, Covington, Maple Valley, Des Moines | 19 | Auburn, Maple Valley, Renton and Kent searches |
| Leavenworth and Central Washington | `/washington-events/central-washington/best-christmas-activities` | Leavenworth, Yakima, Tri-Cities, Kennewick, Pasco | 26 | Leavenworth, Yakima and Richland searches |
| Washington (state guide) | `/washington-events/best-christmas-activities` | Olympia, Lacey, Vancouver, Camas, Washougal, Battle Ground, Yacolt, Longview, Spokane, Spokane Valley | 28 own + 9 reused | Vancouver (13 upcoming with the Christmas Ships) and Spokane (14) are under the 15-event floor for a region |

Region keys are not town slugs (lesson from California: a guide sharing a place with a still-live town page is skipped by
`pg_one_live_city`), and the SQL runs the merge before the guide rows.

**Vancouver and Oregon:** Vancouver WA and Clark County stay on Washington's state guide (they are `-wa` pages). The Oregon
run's Portland guide may link to it by name; this run edits no Oregon file.

## Events and checks

- `tools/regions/ev_import_state.py` with `tools/regions/evparse.py` (the long-run date reader from the California and
  Texas runs; it recovered 19 long-running Washington events) built the cards from the event pages.
- `tools/regions/wa/ev_extra.py`: the Village of Lights (dropped by the importer's duplicate rule as the same Chamber page
  as Christmastown at the Festhalle), the Christmas Ships Parade and the Des Moines library hour (event pages with no about
  text; written from the hosts), and Snowflake Lane, Garden d'Lights, Redmond Lights and the Bellevue Nutcracker (already
  Seattle cards; reused on the Eastside guide, with Garden d'Lights written from its host because its event page only
  carried the first night).
- Host recheck (Dec 9, `recheck.json`): 166 host pages fetched one at a time, flagged ones read in Chrome. 11 dropped (8
  sold out or full: the Glazed and Amazed workshop, Jingle Bell Breakfast, the Top It gingerbread party, Lacey's Breakfast
  with Santa, Vancouver's Pizza with Santa, the North Pole Limited, the Yuletide Express and the Yacolt Santa train; 3 host
  pages gone: Vancouver Holiday Pops and two Mercer Island city pages), 53 carried (the host page could not be read by
  script; each keeps its event page's check, November 17 to 28), 6 no longer marked free, and the Sozo Christmas Market's
  cancelled December 12 date removed. Noted but kept: a "sold out" for school group matinees only (Olympic Ballet), a
  parking lot "at capacity" (Arlington), weather notes (bonfires, Christmas Ships).
- No new event pages this pass.

## Head terms (one per page; Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Eastside | Bellevue | Snowflake Lane | Woodinville Light Parade | North Pole Limited, Yuletide Express (sold out), Issaquah Reindeer Festival |
| North Sound | Everett | Holiday Hooves (Port of Everett) | Arlington Nativity Festival | Trail Lights at Cedar Springs (3.7, 121 clicks) |
| South King County | Kent, Auburn and Renton | Clam Lights | Battle of the Badges | The Santa House at Kent Station |
| Central Washington | Leavenworth | Christmastown at the Festhalle | Leavenworth Village Voices | Village of Lights (7.3, clicks) |
| Washington | Washington | Christmas Tree Elegance (Spokane) | Ballet Northwest Nutcracker (Olympia) | Christmas Ships, Kendall Yards, Orchard Park, River Park Square Santa, and every region's lead |
| Seattle, Tacoma (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly Christmas trains ("polar express washington state"), which belong to the Washington train guide.

## Status

| Step | Status |
|---|---|
| Split | done Dec 9 |
| Import, extras, host recheck | done Dec 9 |
| Build, weekend settings, tests, gate | done Dec 9; gate 10 of 11 (phone runs on the live pages) |
| PR and SQL | PR open; Matt merges and runs `tools/regions/wa/wa-all.sql` |
| Publish | after the SQL: create the five guide posts (published, not drafts) from the admin tab; save the Seattle and Tacoma blocks (`pages/*-city-guide-gated.html`) after a backup |
| Live and phone check | after publishing |

## Files

`tools/regions/wa/`: `split.json`, `rows_towns.json` (D1 rows), `events_import.json`, `events_extra.json`, `ev_extra.py`,
`recheck.json`, `ev_wa_all.py`, `reg_wa_base.py`, `reg_es.py`, `reg_ns.py`, `reg_sk.py`, `reg_cw.py`, `reg_wa.py`,
`flagship_cards.py`, `mk_wk.py`, `gate.json`, `wa-all.sql`, `pages/`.
