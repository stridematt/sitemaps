# Idaho: guides, towns and status

Idaho, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the last
28 days), not sent for approval. One PR, one SQL file (`tools/regions/id/id-all.sql`). Nothing is published until Matt has
merged and run the SQL; the coordinator publishes. **There is no `/idaho-events` blog collection on Squarespace yet: the
coordinator creates it before publishing the guide.**

Idaho had no guide. "-id" is also Indonesia: D1 has no Indonesian town pages under `/christmas-events/%-id`, but
`rfLiveCities` now leaves Indonesian Christmas Live hubs out of "-id" (`ID_IDN`). `/christmas-events/idaho` has no D1 row
(172 impressions, 7 clicks); it goes to the state guide.

## The split (Dec 10 2026)

8 live town pages with 52 live event pages; 15 were over by their own dates and 3 were second pages for one event.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Idaho (state guide) | `/idaho-events/best-christmas-activities` | Boise, Caldwell, Coeur d'Alene, Idaho Falls, Kuna, Meridian, Nampa, Pocatello | 34 | The brief for small states: one state guide. Boise and the Treasure Valley hold 20 of the 34 cards and the Boise town page is the state's most searched (1,418 impressions, 47 clicks), so **a Boise and Treasure Valley guide is the clear option for pass 2** (the state guide would keep Coeur d'Alene 6, the Pocatello area 7 and Idaho Falls 1) |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 33 cards; `ev_extra.py` restores Photos with Santa at The Village at Meridian (527 impressions on its page; the importer
  found no about text) from the event page's own about text. Left out: a second page for Ballet Idaho's Nutcracker.
- Winter Garden aGlow: its event page's date list stops at December 16; the rows are rebuilt from its schedule line (every
  open night to December 30) in `ev_id_all.py`.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 34 host pages, one every 3 seconds. Nothing dropped. The
  Coeur d'Alene Resort page's "SOLD OUT" belongs to the Premier Viewing Area for the past lighting ceremony, not the Breakfast
  with Santa below it.
  - No longer free: six library, church and plaza programs whose host pages no longer say free (Nampa's Christmas at the
    Library, Literature in the Garden and the Nutcracker music hour, the Heritage Bible Church day camp, Caldwell's Reindeer
    Games, the Coeur d'Alene library sing-along). Their cards say "No price listed by the host" and the SQL sets
    `editions.is_free` and `page_detail.is_free` to NULL.
  - Carried: 4 (Meridian's city page and the Village answer 403, Zoo Idaho 406, A Night in Bethlehem's Eventbrite page).
- Coeur d'Alene and Post Falls are on Pacific time: their cards carry `tz`/`off` for Los Angeles.
- No new event pages. Event numbers RTT-0099500 upward are reserved for this agent's states (none used).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Idaho | Idaho | Winter Garden aGlow, Boise (its page: 279 impressions, 5 clicks at 8.7; "winter garden aglow" and variants about 110) | Journey to the North Pole cruise, Coeur d'Alene (431 impressions at 10.5) | Santa at The Village at Meridian (527, 8 clicks at 7.1), the Village rink (291, 5 at 7.7), the past Festivals of Trees and parades |

The Idaho train guide (3,114 impressions, 257 clicks) owns the train searches. Boise's Festival of Trees (4,338 impressions on
its page) and the Pocatello and Coeur d'Alene parades are past for 2026.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/id/id-all.sql` |
| Publish (coordinator) | create the `/idaho-events` blog collection, then the state guide (published), with a live state guide post as the template |
| Live check, phone check | after publishing |
| Pass 2 | a Boise and Treasure Valley guide (20 cards today), with `RTT_GUARD_FALLBACK` so its towns keep going to the state guide until it is live (Ohio lesson) |
