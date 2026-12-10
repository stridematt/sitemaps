# Texas: guides, towns and status

Built under [state-autopilot.md](state-autopilot.md). Texas is too big for one PR (127 live town pages, eight city
guides already live), so it runs in passes, each with its own branch, PR and SQL file:

1. **The Dallas and Fort Worth suburbs** (this file's first table, Dec 9 2026, branch `tx/pass1-dfw`).
2. **The Houston suburbs**: Katy, Sugar Land, The Woodlands, Spring, Pearland, League City, Galveston, Baytown and the rest
   around the Houston city guide.
3. **Austin, San Antonio and the Hill Country**: Round Rock, Georgetown, Cedar Park, New Braunfels, Boerne, Seguin, San
   Marcos and the rest around the Austin and San Antonio city guides.
4. **The rest and the state guide** (`/texas-events/best-christmas-activities`, a state pool weekend page with whole-state
   counts, a region finder), `/christmas-events/texas`, and every town no region takes (Waco, Temple and Killeen, the
   Valley, West Texas, East Texas, Denison and Sherman, the Panhandle). Until then the region guides link to
   `/christmas-events/texas` as the state page.

**Dec 10 2026: passes 2 to 4 ran as one PR, "the finish"** (section below): every remaining Texas town page is on a guide.

Existing city guides (they keep their address): Dallas, Fort Worth, Plano, Houston, Austin, San Antonio, Corpus Christi,
El Paso.

## Pass 1: the Dallas and Fort Worth suburbs (Dec 9 2026)

48 live town pages (42 with stored events, 6 with none). 209 live event pages on them; 81 were already over by their own
dates (the early December parades and tree lightings). Every upcoming event is a card: `tools/regions/tx/ev_import_state.py`
(the California importer, with the Texas date fixes in `evparse.py`), then a recheck of every host page on Dec 9
(`tools/regions/tx/recheck.json`: 6 dropped, 33 carried with their event page's check date, 10 changed to "No price listed
by the host"). Ten big events that already have a card on the Dallas, Fort Worth or Plano guide (Gaylord Texan, Prairie
Lights, the North Pole Express, the Christkindl Market, The Light Park, Universal Kids Resort, Skate the Square, the Heard,
Santa on the Square in McKinney, Vitruvian Lights, The Colony Christmas Spectacular) are also cards on their region guide
(`reuse.py`), as the state guides carry their regions' lead events.

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| Grapevine, Arlington and the Mid-Cities | `/texas-events/mid-cities/best-christmas-activities` | Grapevine, Arlington, Grand Prairie, Irving, Coppell, Keller, Mansfield, Burleson, Bedford, Haltom City | 27 |
| Frisco, McKinney and Allen | `/texas-events/frisco-mckinney/best-christmas-activities` | Frisco, McKinney, Allen, Celina, Prosper, Anna, Princeton, Melissa | 29 |
| Denton, Lewisville and Addison | `/texas-events/denton-lewisville/best-christmas-activities` | Denton, Lewisville, Flower Mound, Highland Village, Little Elm, The Colony, Carrollton, Farmers Branch, Addison | 15 |
| Rockwall, Garland and Richardson | `/texas-events/rockwall-garland/best-christmas-activities` | Rockwall, Garland, Mesquite, Rowlett, Sachse, Forney, Terrell, Wylie, Murphy, Richardson | 16 |
| Waxahachie, Cedar Hill and Ellis County | `/texas-events/waxahachie-cedar-hill/best-christmas-activities` | Waxahachie, Midlothian, Ennis, Cedar Hill, DeSoto, Lancaster, Duncanville | 23 |
| Dallas (city guide, existing) | `/texas-events/dallas/best-christmas-activities` | University Park (no upcoming events: redirect only) | unchanged |
| Fort Worth (city guide, existing) | `/texas-events/fort-worth/best-christmas-activities` | Cleburne, Haslet, White Settlement (no upcoming events: redirect only) | unchanged |

Why this split:
- No city guide card edits in this pass. Dallas (1.02 MB, 57 cards) and Plano (0.90 MB, 45) are already big, and every
  suburb with upcoming events had enough of them to make a region of its own. The six towns with no upcoming events
  redirect to the nearest city guide.
- The region keys are slugs that were never town pages (`denton-lewisville`, not `denton`): a region's placeholder base
  is `/christmas-events/<key>-tx`, and `/christmas-events/denton-tx` is a real town page.
- Denton, Lewisville and Addison has 15 cards, the minimum. Denton Valley Farms' Christmas at the Farm sits on the Denton
  town page but is in Clyde, near Abilene (its own event page says so): it is left for the state guide pass
  (`LATER` in `ev_tx_all.py`). Its D1 venue and town are wrong; worth a fix when the state guide takes it.
- Denison (8 events, an hour north, Texoma) waits for the state guide pass.

## Head terms (Search Console, 28 days to Dec 9 2026)

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| Grapevine, Arlington and the Mid-Cities | Grapevine | Gaylord Texan Christmas | Prairie Lights |
| Frisco, McKinney and Allen | Frisco | The Light Park at Riders Field | Holidays at the Heard |
| Denton, Lewisville and Addison | Denton | Vitruvian Lights | Christmas at the Cabin at LLELA |
| Rockwall, Garland and Richardson | Rockwall | Sachse Trail of Lights | Royse City Parade of Lights |
| Waxahachie, Cedar Hill and Ellis County | Waxahachie | Christmas Tour of Homes | Christmas on the Farm at Penn Farm |

Names our event pages already win stay out of the guides' descriptions (`guideSkip`): Santa's North Pole Express
(12,427 impressions, position 8, 44 clicks), the Cowboys Christmas Extravaganza (position 6.7, 33 clicks), Santa on the
Square in McKinney (position 6.7, 32 clicks), Christmas in the Square in Frisco, Bethlehem Revisited, the Terrell parade,
and the past parades and drone show.

## Status

| Step | Status |
|---|---|
| Split, import, recheck | done Dec 9 |
| Guides, weekend settings, tests, SQL, gate | done Dec 9; gate 10 of 11 (phone check on the live pages) |
| PR, SQL | #967 merged and `tx-pass1.sql` run Dec 9 (five guide rows live, no pass 1 town page left live) |
| Publish | Dec 9: five guides created published from 140ecd4 (`created.json`), then saved again from the follow-up PR's build (start times kept, `evparse.py`) after checking each stored block matched the merged file (backups in the admin origin's IndexedDB `rtt-tx-backups`) |
| Live check | Dec 9: every guide 200 with its title and cards, every weekend page 200 twice, 13 redirects land on their guides, event breadcrumbs name the region guides |
| Phone check | Dec 9 (`phone.json`, `phone-notes.md`): nine pages clean apart from a site-wide 11px third-party badge; the Waxahachie guide shifts while scrolling (CLS 0.25 to 1.24), so it is held (`RTT_NOINDEX`, `FLAGSHIP_HOLD`) until fixed |
| Passes 2 to 4 | done together as the finish, Dec 10 (below) |

## Files

`tools/regions/tx/`: `split.json` (the map, also in `guardMerge`), `evparse.py` (date-list fixes), `ev_import_state.py`,
`reuse.py`, `events_import.json`, `events_reuse.json`, `recheck.json`, `ev_tx_all.py`, `reg_tx_base.py`,
`reg_<mc|fm|dn|rw|wx>.py`, `mk_wk.py`, `mk_merge_sql.py`, `gate.json`, `tx-pass1.sql` (the one SQL file: region rows and
the merge), `pages/`. Tests: `worker/test/wk-city-<key>-tx.test.mjs`, `worker/test/txredirects.test.mjs`,
`worker/test/lib/txfixture.mjs`.

Build (from `tools/regions/va`): `PYTHONPATH=../tx python3 -B build_region.py reg_mc /tmp/x.html ../tx/pages/mid-cities-guide.html`
(and the other four), then `python3 tools/regions/tx/mk_wk.py` and `python3 tools/regions/gate.py tx` from the repo root.

## The finish: Houston, Austin, the Hill Country, Central Texas and the state guide (Dec 10 2026, branch `tx/finish`)

Matt asked on Dec 10 to finish the United States that day, so passes 2 to 4 ran as one PR. D1 had 83 live Texas town pages left
(plus three pass 1 town pages, Ennis, Sachse and University Park, that the pass 1 SQL had not closed; the merge SQL closes them).
287 of their live event pages had a last date on or after December 11 (`page_detail.end_date`); all were downloaded, imported
(`ev_import_state.py`, output in `tools/regions/tx/fin/`), and every host page rechecked on Dec 10 (`fin/recheck.json`: 7 dropped, 77
carried, 24 changed to "No price listed by the host"; 10 carried pages with an old event-page check were read in Chrome and verified).
`fin/ev_extra.py` restores five real events the importer read as over or as copies (pages with a range but no date list, a second
event on a shared host page, and Denton Valley Farms in Clyde, held back from pass 1). `fin/reuse.py` puts the big events that
already had a card on the Houston, Austin, San Antonio or Corpus Christi guide on the new guides too.

| Guide | Address | Town pages it takes in | Cards |
|---|---|---|---|
| The Woodlands, Katy and Spring | `/texas-events/woodlands-katy/best-christmas-activities` | The Woodlands, Spring, Conroe, Montgomery, Magnolia, Atascocita, Cypress, Katy, Fulshear | 33 |
| Galveston, Pearland and Sugar Land | `/texas-events/galveston-pearland/best-christmas-activities` | Galveston, League City, Pearland, Friendswood, Dickinson, Texas City, La Porte, Deer Park, Baytown, Pasadena, Lake Jackson, Alvin, Sugar Land, Missouri City, Rosenberg | 41 |
| Round Rock, Georgetown and Cedar Park | `/texas-events/round-rock-georgetown/best-christmas-activities` | Round Rock, Georgetown, Cedar Park, Leander, Hutto, Pflugerville, Manor, Lakeway | 34 |
| New Braunfels, San Marcos and Boerne | `/texas-events/new-braunfels-san-marcos/best-christmas-activities` | New Braunfels, San Marcos, Kyle, Buda, Seguin, Schertz, Cibolo, Universal City, Converse, Canyon Lake, Boerne, Helotes | 47 |
| Waco, Temple and Killeen | `/texas-events/waco-killeen/best-christmas-activities` | Waco, Hewitt, Temple, Killeen, Harker Heights, Copperas Cove, Salado, Lampasas, Cameron | 28 |
| Texas (state guide) | `/texas-events/best-christmas-activities` | Abilene, Amarillo, Brownsville, Bryan, College Station, Denison, Harlingen, Huntsville, Kingsville, Laredo, Longview, Lubbock, Marshall, McAllen, Midland, Nacogdoches, Odessa, Port Arthur, Portland, Rockport, San Angelo, Tyler, Victoria, Wichita Falls, Beaumont, Lufkin, and `/christmas-events/texas` | 96 (83 of its own, 13 lead events of other guides) |
| Houston (city guide, existing) | `/texas-events/houston/best-christmas-activities` | Bellaire (no upcoming events: redirect only) | unchanged |

Why this split: every cluster with a region had well over the 15-event floor after the recheck. The Houston suburbs split north and
west (I-45, the 249, the Grand Parkway) from south (Galveston, Clear Lake, Pearland, the ship channel, Fort Bend), each about an hour
across. The Hill Country guide was named "New Braunfels, San Marcos and the Hill Country" first; the Worker reads a guide's place from
its H1 up to 40 characters, so it is "New Braunfels, San Marcos and Boerne". The Coastal Bend towns (Portland, Rockport, Kingsville) go
to the state guide, not the Corpus Christi city guide (its stored post is about 1.2 MB and city guide card edits need a Squarespace
save); the state guide reuses the Corpus Christi guide's Coastal Bend cards. No city flagship cards change. No new event pages.
Left off: Cowboy Kringle in Gruene (its host page sits behind a security check and its last check was Nov 4).

Head terms (Search Console, 28 days to Dec 10 2026; details in each `reg_*.py`):

| Page | Title names | Guide leads with | Weekend page leads with |
|---|---|---|---|
| The Woodlands, Katy and Spring | The Woodlands | Holiday on The Waterway | Tomball German Christmas Market |
| Galveston, Pearland and Sugar Land | Galveston | Moody Gardens Holiday in the Gardens | Clear Lake Christmas Boat Parade |
| Round Rock, Georgetown and Cedar Park | Round Rock | The Light Park at Dell Diamond | Trail of Cheer |
| New Braunfels, San Marcos and Boerne | New Braunfels | Gruene Ice Rink | Boerne Kinder Fest |
| Waco, Temple and Killeen | Waco | Wild Lights at the Cameron Park Zoo | Christmas at the Silos |
| Texas | Texas | Concho Christmas Celebration, San Angelo | Starbright Village, Odessa |

Pages of ours that already win stay out of the descriptions (`guideSkip`): the Polar Express Galveston ride page (2,403 impressions),
the Humble parade, Christmas in the Park in College Station (2,780 impressions, 22 clicks), Nature in Lights at Fort Hood, the Salado
Trail of Lights (48 clicks), Santa's Wonderland at Bass Pro in Round Rock, Buda Holiday Lights, the Tyler Nutcracker, and every past
parade and lighting. The state weekend page pools every Texas city and region guide with a weekend page and leaves San Antonio
(1,140 impressions, 55 clicks) and Houston (798, 20) to their own weekend pages (`wkLeave`).

Worker: `guardMerge("tx", ...)` (second Texas block in `worker/src/index.js`), `wk-cities/<key>-tx.js` from `tools/regions/tx/fin/mk_wk2.py`,
`flagship-pages.js`, tests `worker/test/wk-city-<key>-tx.test.mjs` and `txredirects.test.mjs` (now in `worker.yml`).
SQL: `tools/regions/tx/tx-finish.sql` (merge first, then guide rows and listings, then free flags). Gate: `gate.json` is the finish's
(pass 1's is `gate-pass1.json`, its phone results `phone-pass1.json`); 10 of 11 before the PR, the phone check runs on the live pages.
Build: `cd tools/regions/va && PYTHONPATH=../tx python3 -B build_region.py reg_<wk|gp|rr|nb|wc|tx> /tmp/x.html ../tx/pages/<key>-guide.html`.

| Step | Status |
|---|---|
| Split, import, recheck | done Dec 10 |
| Guides, weekend settings, tests, SQL, gate | done Dec 10; gate 10 of 11 (phone check on the live pages) |
| PR, SQL | #1046 open; Matt runs `tx-finish.sql` |
| Publish, live check, phone check | after the SQL (coordinator) |
