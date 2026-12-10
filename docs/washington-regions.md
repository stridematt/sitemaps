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
| Split, import, recheck, build, gate | done Dec 9 (PR #974, merged) |
| SQL | Matt ran `tools/regions/wa/wa-all.sql` Dec 9 about 15:42 Pacific; D1 shows the five guide rows live and the town pages gone (Perth, Washington PA untouched) |
| Publish | done Dec 9: five guide posts created published from the Tacoma post (no tags), helper loaded fresh at main 625ac4c; Seattle and Tacoma blocks saved after an IndexedDB backup (`rtt-sqsp-sync`/`backups`, keys `wa-seattle-before-suburb-cards-2026-12-09` and `wa-tacoma-...`), each only after its stored block matched the one built from; the stored blocks now equal the committed files |
| Live check | done Dec 9 (below) |
| Phone check | done Dec 9 (`tools/regions/wa/phone.json`); gate 10 of 11, phone fails on a site-wide shift (below) |

### Live check (www, Dec 9 2026)

- Guides, all 200 and indexable: Eastside "Bellevue Christmas Events 2026: 37 Kids Activities, 15 Free"; North Sound "Everett ... 31 Kids Activities, 16 Free";
  South King County "Kent ... 19 Activities for Kids, 10 Free"; Central "Leavenworth ... 26 Activities, 5 Free"; state "Washington Christmas Events 2026: 208 Activities, 83 Free"
  (the pool counts every Washington guide). Breadcrumbs: Home > Christmas Events for Kids > Washington > region.
- Weekend pages, 200 on the first and second visit: Eastside 28, North Sound 24, South King County 13, Central 14, state 140 events (Dec 12 and 13).
- Seattle 71 cards and Tacoma 47 after the edge cache turned over.
- Redirects: Bellevue, North Bend to the Eastside; Everett, Bellingham to the North Sound; Kent, Auburn to South King County; Leavenworth,
  Tri-Cities to Central; Shoreline to Seattle; Puyallup to Tacoma; Vancouver, Olympia, Spokane and `/christmas-events/washington` to the state
  guide; Kirkland's weekend page to the Eastside weekend page. The state guide's bare address served a cached 404 for about 30 minutes after it
  was created, then 200. Washington DC, Washington PA, Perth and Bunbury unchanged (200, no redirect).
- Open: the state weekend page is 2.2 MB of HTML because the pool merges every guide's cards into it (Massachusetts' is 1.98 MB). Google reads
  the first 2 MB. A Worker change to the pooled weekend page, for every state, not this state's pages.

### Phone check (390px, live)

Weekend pages all CLS 0.01. South King County 0.01, Central 0.07. Eastside 0.75 and North Sound 0.89 (a shift about 4,000 to 5,000px down and one
at the date-night FAQ `rtt-faq-cp`), and the state guide 0.44 (the planner box `rtt-plan rtt-pz`). The released Massachusetts guides measured the
same in the same session (North Shore 0.97, the state guide 0.73), so this is the shared guide template, not Washington's pages. A second run gave Eastside 0.05 and North Sound 0.01 (the region shifts depend on load timing); the state guide's planner box shifted again (0.46), as it does on the Massachusetts state guide (0.59). Labels at 11px:
the site-wide verification badge and `rtt-wkx__k` on the state guide.

## Files

`tools/regions/wa/`: `split.json`, `rows_towns.json` (D1 rows), `events_import.json`, `events_extra.json`, `ev_extra.py`,
`recheck.json`, `ev_wa_all.py`, `reg_wa_base.py`, `reg_es.py`, `reg_ns.py`, `reg_sk.py`, `reg_cw.py`, `reg_wa.py`,
`flagship_cards.py`, `mk_wk.py`, `gate.json`, `wa-all.sql`, `pages/`.
