# Wyoming: guide, towns and status

Wyoming, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish the
United States today). One PR, one SQL file (`tools/regions/wy/wy-all.sql`). Nothing is published until Matt has merged and run the
SQL; the coordinator publishes. **The `/wyoming-events` blog collection: no guide lives in it yet; the coordinator's Squarespace tab
showed a "Wyoming Events" page on Dec 10, so it may have just been created. Confirm before publishing.**

No city guide in the state. "-wy" has no foreign look-alike pages in D1. `/christmas-events/wyoming` has no live D1 row (41
impressions in 28 days); it goes to the state guide. Wyoming is on Mountain Time (`America/Denver`, `-07:00`).

## The split (Dec 10 2026)

4 live town pages with 31 live event pages. 5 were over by their own dates (`events_left.json`); the importer also left out two
Cheyenne events that share Visit Cheyenne's page and first date with another card (Kringle Ranch, the Whipple House), restored by
`ev_extra.py`. 26 cards on one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Wyoming (state guide) | `/wyoming-events/best-christmas-activities` | Cheyenne, Casper, Laramie, Rock Springs | 26 | Cheyenne with Burns and Pine Bluffs 14, Casper 8: a Cheyenne guide would be under the floor and mostly library programs |

A plain weekend page (no other Wyoming guide to pool).

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 9 seconds. `ev_import_state.py`
  built 24 cards; `ev_extra.py` 2 more.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 24 hosts by script one every 3 seconds, then our own Chrome tab
  over Visit Cheyenne's Old West Holiday page (403 to scripts).
  - Carried: the two Visit Casper listings (a security check stops our tab; we do not get past it) and Winter Movies and Craft
    (its library page answered 400).
  - Not free: five Laramie County Library programs and Rock Springs' Christmas in the Park load without the word free; the
    Nicolaysen open house asks a donation of warm clothing or canned goods as admission. `wy-all.sql` sets eleven stored free
    flags to NULL (those, plus four library programs and Letters to Santa the importer had already listed with no price).
- `ev_wy_all.py` rewrites cut or thin bodies (the Ford Wyoming Center breakfast, the toddler program, the Pine Bluffs movie),
  gives the Rising Star Nutcracker its two show times, and fills the restored Cheyenne cards' tips.

## Head terms (Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| Wyoming | Wyoming | Once Upon A Skate in Casper | Skate with Santa (Casper and Laramie) | Holiday on the Homestead (16, 5 clicks at 4.2), Christmas in the Park at Bunning Park (50, 3 at 7.3), the Whipple House (16, 3 at 5.3), the Rising Star Nutcracker (23, 1 at 6.7), Kringle Ranch, the letter writing, Santa Saturdays |

The Santa Send-Off and Mannheim Steamroller were tried as the guide's lead but lose their kind's slot in `mdTopPicks` (a Santa
and a show already rank higher), so the guide leads with the only skating party. Statewide searches are Christmas trains (the
Wyoming train guide: 890 impressions, 52 clicks); the most searched event pages (the Cheyenne and Casper parades) are over.

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/wy/wy-all.sql` |
| Publish (coordinator) | confirm or create the `/wyoming-events` collection, then the state guide (published, with a live state guide post as the template) |
| Live check, phone check | after publishing |

## Files

`tools/regions/wy/`: `split.json`, `rows.json`, `events_import.json`, `events_left.json`, `ev_extra.py`, `events_extra.json`,
`recheck_raw.json`, `recheck.json`, `ev_wy_all.py`, `reg_wy_base.py`, `reg_wy.py`, `mk_wk.py`, `gate.json`, `wy-all.sql`, `pages/`.
Worker: `wk-cities/wyoming-wy.js`, the `guardMerge("wy", ...)` block in `index.js`, tests `wyredirects`, `wk-city-wyoming-wy`
(`lib/wyfixture.mjs`).

Build: `cd tools/regions/va && PYTHONPATH=../wy python3 -B build_region.py reg_wy /tmp/x.html ../wy/pages/wyoming-guide.html`.
