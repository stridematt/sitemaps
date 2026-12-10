# Utah: guides, towns and status

Utah, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today): the split was decided from data (D1 town pages, the event pages' own dates, Search Console for the
last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/ut/ut-all.sql`). Nothing is published until Matt
has merged and run the SQL; the coordinator publishes.

Salt Lake City was already a city guide (`/utah-events/salt-lake-city/best-christmas-activities`, 62 cards, 1.07 MB stored)
and keeps its cards and its weekend page. "-ut" has no foreign look-alike pages in D1 (every `/christmas-events/%-ut` town
page carries a `US-UT/` place, Provo none). `/christmas-events/utah` has no D1 row but 148 impressions and 9 clicks in 28
days; it goes to the state guide.

## The split (Dec 10 2026)

16 live town pages with 41 live event pages (40 by town, plus the Hurricane Valley Christmas Tree Festival with no
`city_path`). 14 were already over by their own dates; 3 are second pages for one event.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Utah (state guide) | `/utah-events/best-christmas-activities` | American Fork, Centerville, Clearfield, Draper, Herriman, Logan, Murray, North Ogden, Ogden, Orem, Pleasant Grove, Provo, Saint George, Springville, Syracuse, Tooele | 24 | No cluster reaches the 15-event floor after the recheck: St. George and Washington County 9 (Saint George's town page 501 impressions), Cache Valley 3 (Logan 458), Utah County 6 (Provo 204), Ogden and Davis County 5. Draper, Murray and Herriman sit by Salt Lake City, but their upcoming events are on the Salt Lake City guide already or are small library hours; sending them to the state guide avoids saving the 1.07 MB city guide block. A St. George and Southern Utah guide is the option for a later pass if its events grow |

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds (`/tmp/west1-pages`).
  `tools/regions/ev_import_state.py` built 19 cards (`events_import.json`); `events_left.json` lists the rest (11 over, 4 already carded under another page).
- The Salt Lake City guide already cards seven town-page events (Ogden Christmas Village, Breakfast with Santa at Union Station,
  the North Pole at Barker Park, the PG Players' Miracle on 34th Street, Pioneer Christmas in Provo, and two now over). They were
  imported again with an empty guides folder (`events_extra.json`, the Washington and Maryland lesson) so the Ogden, North Ogden,
  Pleasant Grove and Provo town pages land on a guide that lists them; the weekend pool keeps each event once.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 24 host pages fetched one every 3 seconds. Nothing dropped,
  nothing sold out, no free card lost its "free". Carried (could not be read by script; each keeps its event page's check): 6,
  Zootah's Zoo Lights, Tuacahn's breakfast, the Davis Conference Center breakfast, the Tooele flyer, Barker Park and the PG Players.
- `ev_ut_all.py` fixes: "wonderians" (the importer's voice filter on "magicians") to "performers", the American West Heritage
  Center's printed price ($15 a guest, $50 for four) and the Tooele flyer's cost line.
- Free flags: the Hurricane Valley Christmas Tree Festival was stored as free (`editions.is_free` 1); the city page prints no
  price, so the SQL sets it to NULL in `editions` and `page_detail`.
- No new event pages. Event numbers RTT-0099500 upward are reserved for this agent's states (none used for Utah).

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Utah | Utah | Red Hills Desert Garden lights, St. George (its page: 661 impressions, 10 clicks at 8.4) | Zoo Lights at Zootah, Logan (101 impressions at 21.6) | Tuacahn's Christmas in the Canyon (225, 8 clicks at 7.1), the Parade of Gingerbread Homes (149, 7 at 5.7), the North Pole at Barker Park (57, 10 at 4.9), Ogden Christmas Village and every Salt Lake City guide event (Hogle ZooLights, Luminaria, the Aquarium Lantern Festival, Tracy Aviary) |
| Salt Lake City (existing) | unchanged | unchanged | unchanged | |

Statewide queries are mostly trains ("christmas train utah", the Utah train guide's 4,410 impressions). "ogden christmas
parade 2026" (436) and the Logan parade queries are for parades already past this year. The state weekend page pools the Salt
Lake City guide and leaves its events to Salt Lake City's own weekend page (1,393 impressions, 23 clicks; `wkLeave`).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/ut/ut-all.sql` |
| Publish (coordinator) | after the SQL: the state guide created published (California lesson: drafts do not hold), with a live state guide post as the template |
| Live check, phone check | after publishing |
