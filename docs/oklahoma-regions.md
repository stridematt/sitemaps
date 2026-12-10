# Oklahoma: guides, towns and status

Oklahoma, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ok/ok-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Oklahoma City was already a city guide (its town page moved earlier). "-ok" has no foreign look-alike pages in D1 (every
`/christmas-events/%-ok` town page carries a `US-OK/` place; Lawton's is `US-OK/duncan`, a stored quirk the merge does not touch),
so `rfLiveCities` needed no change. `/christmas-events/oklahoma` has no D1 row but 68 impressions in 28 days; it goes to the state
guide. Oklahoma is on Central Time: `tz` `America/Chicago`, `-06:00`. The `/oklahoma-events` blog collection already exists (the
Oklahoma City guide lives in it).

## The split (Dec 10 2026)

17 live town pages with 64 live event pages. Once the events already over (by their own dates), the copies of Oklahoma City cards, one stale host and one series duplicate are left out, 28 become cards, plus the two new event pages: 30 cards across the Tulsa and state guides.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Oklahoma City (city guide) | `/oklahoma-events/oklahoma-city/best-christmas-activities` | Edmond, Yukon, Midwest City, Norman, El Reno, Shawnee | +0 (35 cards, 0.78 MB) | the guide already carries every upcoming event of these six towns (Edmond's carriage rides and Luminance, Yukon's Christmas in the Park and rink, the Midwest City lights, Fort Reno and the El Reno parade, both Shawnee events); the three other town event pages are copies of OKC cards under other slugs, and Norman's Winterfest at the Depot is over. No block has to be saved |
| Tulsa and Green Country | `/oklahoma-events/tulsa/best-christmas-activities` | Tulsa, Broken Arrow, Owasso, Sapulpa, Bartlesville | 19 (one new) | the Tulsa town page (432 impressions, 12 clicks) and the Sapulpa events' own pages (Christmas Chute 1,190, parade 852); Woolaroc (662). Keyed on the Tulsa town page (base `/christmas-events/tulsa-ok`, place `US-OK/tulsa`), the Wisconsin model |
| Oklahoma (state guide) | `/oklahoma-events/best-christmas-activities` | Ardmore, Enid, Lawton, Muskogee, Ponca City, Stillwater | 11 own (one new) + 5 reused from Tulsa | no other cluster near the 15-event floor (Enid 4, Lawton 2, one each elsewhere). Ardmore's lights (1,004), Muskogee's Garden of Lights (717) and Lawton's Holiday in the Park (647) are the searched names |

The Tulsa guide is above the floor with 19 cards. Every live town page lands in exactly one guide (`gate.py` merge map).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`/tmp/ok-pages`, 32
  pages; the Oklahoma City guide's own events and the suburbs' copies were not needed). `tools/regions/ev_import_state.py` built 28
  cards (`events_import.json`); `ev_extra.py` restores the Sapulpa Christmas Parade of Lights and Sweets with Santa at the Tulsa Zoo,
  whose pages had a host link and dates but no about text the importer could read (bodies written from the event page, checked on the host).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 30 host pages fetched one every 3 seconds, then our own Chrome tab over
  the five the script could not fully read.
  - Dropped: Kiddieland Express Holiday Experience in Duncan (Visit Duncan's page still shows only its 2022 dates).
  - Host links changed: Enid's Christmas in the Park (the city page is a 404; Visit Enid's Holidays in Enid page lists it for December 12)
    and Festive Skies in Stillwater (Visit Stillwater moved the page).
  - Verified in the browser: The Best Christmas Pageant Ever (all six OvationTix performances), Festive Skies (December 12, 6:30 pm,
    drones at 7), the Lawton Nutcracker (calendar: Dec 18-20).
  - No longer free (the host page does not say free): eight, whose `editions.is_free` and `page_detail.is_free` go to NULL in the SQL:
    six Tulsa City-County Library programs ("No fee listed by the library"), Enid's Christmas in the Park and Festive Skies. Their
    bodies keep no sentence that calls them free (`ev_ok_all.py`).
  - Free is read in context: TravelOK's "Pricing: Free admission" counts (Ardmore, Lawton, Ponca City, Owasso, the Christmas Chute,
    the Sapulpa parade); a site's "free visitors guide" does not.
- `ev_ok_all.py` fixes: the Botanic Garden of Lights card had one row a week (now a row per open night, closed December 14, 15, 24
  and 25), the Movies in the Cove series card is left off (its December 12 and 19 films are their own cards), the Lawton Nutcracker,
  Ardmore and Leonardo's bodies are rewritten from the hosts' pages (Leonardo's Adventure Quest is outdoors, not "indoor").
- New event pages (2, `ev_new.py`, `RTT-0099400` and `RTT-0099401`, a block of our own above the D1 maximum RTT-0099301; next free
  RTT-0099402): **Rhema Christmas Lights** in Broken Arrow (rhemalights.org: nightly November 25 to January 1, 5:30 to 11:30 pm,
  free, the Rhema Express train $5 and $10) on the Tulsa guide, and the **Chickasha Festival of Light** (chickashafestivaloflight.org:
  nightly November 20 to December 31, free with donations) on the state guide. The Chickasha Santa Shuttle is left out (its dates
  on the host are 2025's).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Tulsa and Green Country | Tulsa | Rhema Christmas Lights (new page) | Tulsa Botanic Garden of Lights | the Route 66 Christmas Chute (1,190 impressions, 19 clicks at 7.8), the Sapulpa Christmas Parade of Lights (852, 15 clicks at 6.5) |
| Oklahoma | Oklahoma | Chickasha Festival of Light (new page) | Holiday in the Park in Lawton | the Chute and the Sapulpa parade, the OKC Polar Express, Safari Lights, Lights on Broadway, the Ardmore parade (past) |
| Oklahoma City (existing) | unchanged | unchanged | unchanged | |

Statewide searches are mostly Christmas trains ("christmas train oklahoma" 600 impressions, 29 clicks; "polar express tulsa" 216),
which belong to the Oklahoma train guide and the OKC ride page. Parade searches (Sapulpa, Ardmore, Lawton, Muskogee, Owasso,
Stillwater) are past or owned by the Sapulpa parade's own page, so no guide is in `GUIDE_PARADE`. The state weekend page pools the
Oklahoma City and Tulsa guides (`poolTop: 50`) and leaves Oklahoma City's events to its own weekend page (724 impressions, 14 clicks
at 7.4; `wkLeave`).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ok/ok-all.sql` (merge first, then the Tulsa and state guide rows, the two new event pages, the free flags) |
| Publish (coordinator) | after the SQL: the Tulsa guide and the state guide created published with a live Oklahoma guide post as the template, the two new event pages (`pages/<slug>.html` with `.meta.json`). No city guide block changes |
| Live check, phone check | after publishing |

## Files

`tools/regions/ok/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json`, `ev_extra.py`,
`recheck_raw.json`, `recheck.json`, `ev_new.py`, `ev_ok_all.py`, `reg_ok_base.py`, `reg_tulsa.py`, `reg_ok.py`, `mk_wk.py`, `gate.json`,
`ok-all.sql`, `events/`, `pages/`. Worker: `wk-cities/tulsa-ok.js`, `oklahoma-ok.js`, the `guardMerge("ok", ...)` block in `index.js`,
tests `okredirects`, `wk-city-tulsa-ok`, `wk-city-oklahoma-ok` (`lib/okfixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../ok python3 -B build_region.py reg_tulsa /tmp/x.html ../ok/pages/tulsa-guide.html`
(and `reg_ok` for `oklahoma-guide.html`).
