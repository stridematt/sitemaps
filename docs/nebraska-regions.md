# Nebraska: guides, towns and status

Nebraska, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ne/ne-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes.

Omaha was already a city guide (its town page moved earlier). "-ne" has no foreign look-alike event or town pages in D1 (every
`/christmas-events/%-ne` town page carries a `US-NE/` place). `/christmas-events/nebraska` has no live D1 row but 112 impressions in
28 days; it goes to the state guide. Nebraska is on Central Time (`America/Chicago`, `-06:00`); North Platte cards carry Mountain
Time (`tz`/`off` on the card). The `/nebraska-events` blog collection already exists (the Omaha guide lives in it).

## The split (Dec 10 2026)

9 live town pages with 46 live event pages. 15 were already over by their own dates (`events_left.json`) and 2 were dropped on the
host recheck, leaving 29 cards across three guides. No new event pages.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Omaha (city guide) | `/nebraska-events/omaha/best-christmas-activities` | Bellevue (with Plattsmouth), Papillion (with Gretna), La Vista | +6 (29 to 35 cards, 0.72 to 0.78 MB) | suburbs within 20 minutes; their upcoming events become cards on the guide (`flagship_cards.py`, `pages/omaha-city-guide-gated.html`) |
| Lincoln | `/nebraska-events/lincoln/best-christmas-activities` | Lincoln | 14 | the Lincoln town page is the state's most searched (1,587 impressions, 45 clicks at 7.3 in 28 days). One card under the 15-event floor after the recheck dropped Frozen in Hickman; the runbook allows a smaller guide for a big town page with search demand. Keyed on the Lincoln town page (base `/christmas-events/lincoln-ne`, place `US-NE/lincoln`), the Wisconsin model |
| Nebraska (state guide) | `/nebraska-events/best-christmas-activities` | Fremont, Grand Island, Kearney, Nebraska City, North Platte | 9 own + 6 reused (3 Lincoln, 3 Omaha suburbs) | no cluster near the floor (Grand Island 1, Kearney 2, North Platte 3, Fremont 2, Nebraska City 1). Grand Island's town page (1,045 impressions, 30 clicks) is the searched one |

Every live town page lands in exactly one guide (`gate.py` merge map).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 31 cards (`events_import.json`).
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 31 host pages by script one every 3 seconds, then our own Chrome
  tab over the 16 the script could not fully read (Lincoln.org answers 403 to scripts).
  - Dropped: Christmas Tea at Arbor Lodge in Nebraska City (Arbor Day Farm's page is gone) and Disney's Frozen in Hickman (Lincoln.org
    says the event has passed).
  - Dates: SouthPointe Pavilions Santa runs Friday to Sunday to December 20 on its host listing; the December 21 and 22 rows are off.
  - Carried (ticket widgets, Facebook events, a library calendar): Falconwood Frosty Nights, A Christmas Story at Bellevue Little
    Theatre, Storytime with Santa in Papillion, Breakfast with Santa in Fremont, Winterpalooza in Nebraska City.
  - Free: no stored free flag disagrees with the recheck (every non-free card checked against `editions` and `page_detail`).
- `ev_ne_all.py` fixes: bodies that opened mid-thought (Yanney, the Kearney pageant, the Cornhusker bazaar, Cody Park, the Lincoln
  Nutcracker), Christmas at the Cody's ages (4 to 12, 3 and under free, from Visit North Platte), Cody Park's nightly range, the
  Stuhr card renamed "Christmas Past and Present at Stuhr Museum in Grand Island" (an "&amp;" cut the description lead).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Lincoln | Lincoln | Nebraska Christmas Lights Show (its page 234, 7 clicks at 9.2) | the Lincoln Midwest Ballet Nutcracker | Zoo Lights Powered by LES (1,254 impressions, 7 clicks at 7.8) |
| Nebraska | Nebraska | Christmas Past and Present at Stuhr Museum (455, 10 clicks at 9.2) | Christmas at the Cody's in North Platte | Zoo Lights, the Yanney Holiday Light Festival (358, 7 clicks at 6.7), Omaha's Holiday Lights Festival, the Lincoln guide's leads |
| Omaha (existing) | unchanged | unchanged | unchanged | |

Statewide searches are mostly Christmas trains ("christmas train ride nebraska" guide: 2,482 impressions, 104 clicks), which belong to
the train guide. The state weekend page pools the Omaha and Lincoln guides (`poolTop: 50`); the Omaha weekend page ranks at 13.3, so
no `wkLeave`.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ne/ne-all.sql` (merge first, then the Lincoln and state guide rows and listings) |
| Publish (coordinator) | after the SQL: the Lincoln guide and the state guide created published with a live guide post as the template; the Omaha block saved from `pages/omaha-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one this was built from (sha256 prefix on Dec 10: `e16aa6bb9df20a6d`, 714,965 characters, post `6b1463206ae20d31dbc22c92`) |
| Live check, phone check | after publishing |

## Files

`tools/regions/ne/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `recheck_raw.json`, `recheck.json`,
`ev_ne_all.py`, `flagship_cards.py`, `reg_ne_base.py`, `reg_lincoln.py`, `reg_ne.py`, `mk_wk.py`, `gate.json`, `ne-all.sql`, `pages/`.
Worker: `wk-cities/lincoln-ne.js`, `nebraska-ne.js`, the Omaha file's new "Bellevue, Papillion and La Vista" area, the
`guardMerge("ne", ...)` block in `index.js`, tests `neredirects`, `wk-city-lincoln-ne`, `wk-city-nebraska-ne` (`lib/nefixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../ne python3 -B build_region.py reg_lincoln /tmp/x.html ../ne/pages/lincoln-guide.html`
(and `reg_ne` for `nebraska-guide.html`).
