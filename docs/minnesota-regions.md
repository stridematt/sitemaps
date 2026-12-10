# Minnesota: guides, towns and status

Minnesota, built under [state-autopilot.md](state-autopilot.md) in one pass (Dec 10 2026; Matt asked at 12:17 pm PT to finish
the United States today): the split below was decided from data (D1 town pages and the event pages' own dates, Search Console
for the last 28 days), not sent for approval. One PR, one SQL file (`tools/regions/mn/mn-all.sql`). Nothing is published until
Matt has merged and run the SQL; the coordinator publishes.

Minneapolis and Saint Paul were already city guides (their own town pages moved to them earlier). "-mn" has no foreign
look-alike pages in D1 (every `/christmas-events/%-mn` city page carries a `US-MN/` place except `deerwood-mn`, which has none
and is listed by path), so `rfLiveCities` needed no change. `/christmas-events/minnesota` (143 impressions in 28 days) goes to
the state guide. Minnesota is on Central Time: `tz` `America/Chicago`, `-06:00`.

## The split (Dec 10 2026)

53 live town pages with 118 live event pages, plus four live event pages with no town page at all (`city_path` NULL:
Bentleyville in Duluth, the Festival of Trees in White Bear Lake, the Holiday Train in Loretto and Spirit of Winter in Waconia);
60 of the 122 were already over by their own dates or end on December 10. Austin, Big Lake, Champlin, Deerwood, Edina and West
Saint Paul have town pages with no live events; each still lands in one guide.

| Guide | Address | Town pages it takes in | Cards | Why |
|---|---|---|---|---|
| Saint Paul (city guide) | `/minnesota-events/saint-paul/best-christmas-activities` | Roseville, Shoreview, White Bear Lake, Woodbury, Oakdale, Stillwater, Blaine, Lino Lakes, New Brighton | +15 (22 to 37, 0.72 MB) | the northern and eastern suburbs, all within about 30 minutes; its weekend page gets two new areas (Roseville, Shoreview and Blaine; Woodbury, Oakdale and Stillwater) |
| Minnetonka, Chaska and the West Metro | `/minnesota-events/west-metro/best-christmas-activities` | Minnetonka, Chanhassen, Chaska, Eden Prairie, Golden Valley, St. Louis Park, Plymouth, Delano, Maple Grove, Rogers, New Hope, Crystal, Brooklyn Park, Elk River, Ramsey, Anoka, Andover, Coon Rapids, Champlin, Big Lake | 20 | Chaska (258 impressions), Delano (222), Minnetonka (157), Maple Grove (129), Elk River's weekend page (114) |
| Eagan, Bloomington and the South Metro | `/minnesota-events/south-metro/best-christmas-activities` | Bloomington, Eagan, Burnsville, Apple Valley, Lakeville, Farmington, Rosemount, Inver Grove Heights, South St. Paul, West St. Paul, Hastings, Cottage Grove, Shakopee, Savage, Prior Lake, Edina | 17 | Lakeville (203), Cottage Grove (141), Eagan (140), Bloomington (124); 17 after the recheck, above the 15 floor, and all 17 still run on December 12 or later |
| Minnesota (state guide) | `/minnesota-events/best-christmas-activities` | Duluth, Rochester, Saint Cloud, Faribault, Northfield, Austin, Deerwood, Taylors Falls | 10 own + 7 reused | Saint Cloud (508 impressions, 37 clicks), Rochester (307), Austin (279), Duluth (266): Duluth has 4 upcoming events and Rochester 4, far under the floor, so neither gets a region guide; Bentleyville leads the state guide |

Minneapolis keeps its guide unchanged: the first-ring western suburbs (St. Louis Park, Golden Valley, New Hope, Crystal,
Brooklyn Park) went to the West Metro with their neighbors, so no Minneapolis block has to be saved. Region keys are not
town slugs, and the SQL runs the merge before the guide rows.

The state guide's post title must be **"Christmas Events in Minnesota for Kids, Families and Couples (2026): Duluth, Rochester,
Saint Cloud and Every Region"** (Missouri lesson: the Worker reads the place from "Christmas Events in <place>").

## Events and checks

- Event pages: post bodies from `?format=json` on the Squarespace site domain, one request every 7 seconds (`/tmp/mn-pages`,
  122 pages). `tools/regions/ev_import_state.py` (today = December 11, so events ending December 10 are left out) built 62
  cards (`events_import.json`); `events_left.json` lists the 60 left out (59 over, 1 with no host link).
- The four pages with `city_path` NULL were found by slug (`%-mn`, live, not ended); the SQL points them at their guides and
  lists Bentleyville on the state guide and the Festival of Trees on Saint Paul. A fifth such page, North Pole Express at Union
  Depot, is a second page for the Saint Paul guide's North Pole Express card and is left alone.
- Host recheck (Dec 10, `recheck.json`, raw in `recheck_raw.json`): 62 host pages fetched one every 3 seconds, then a browser
  pass in our own tab over the lead events the script could not read: Bentleyville (free, nightly to December 26, Santa to
  December 23), the Explore Minnesota Holiday Train schedule (every Minnesota stop on our cards matches), Santa at the Minnesota
  Zoo (the separate Holiday Breakfast is sold out; the card's tip says so), the Stroia Nutcracker (host link moved to the
  Paramount Center's page), Magic of Lights at Viking Lakes, the Chanhassen Tour of Lights (free) and Santa's Wonderland in Coon
  Rapids.
  - Dropped: none.
  - Dates: Breakfast with Santa in Blaine loses December 19 (the city lists December 12 only); Santa's Wonderland in Coon Rapids
    is closed December 12, 14 and 15 (one row per open day).
  - Carried (the page could not be read by script, or loaded without printing the dates; each keeps its event page's check):
    17, among them both Cabela's Santa's Wonderland pages (age gate), the Oakdale program guide PDF, Facebook pages and the
    Rosemount calendar (502).
  - Free flags: four cards stored as free list no price on their hosts (the Bloomington and Brooklyn Park light tours, Santa's
    Mailboxes in Oakdale, the Stillwater puppet show) and go to NULL; Bentleyville (stored 0) and four Holiday Train stops
    (stored NULL) go to 1. Both `editions` and `page_detail` change (Wisconsin lesson).
- `ev_mn_all.py` fixes: "Magic of Lights" restored (the importer's filter renamed it "Wonder of Lights"; it is in
  `allow_magic`), the Kimball Holiday Train card rewritten from the Explore Minnesota schedule (its body started mid-sentence),
  opening sentences for the Pond House and Inver Grove Heights breakfast cards, "whimsical" and "at the heart of" removed, and
  the Rosemount and Stillwater town names.
- Left out: Santa at the Lighthouse at Split Rock (December 12 and 13): its event page links a visitor bureau listing and the
  Minnesota Historical Society page for it was not found.
- No new event pages this pass. Next free event number unchanged.

## Head terms (one per page; Search Console, 28 days to Dec 10 2026)

| Page | Title names | Guide leads with | Weekend page leads with | Left to their own pages (guideSkip) |
|---|---|---|---|---|
| West Metro | Minnetonka | Northern Lights at the Minnesota Landscape Arboretum | Black Family Light Show (its page: 151 impressions, 16 clicks at 10.3) | Meet Santa and Pet Night at Ridgedale Center (379, 9 clicks at 5.3), the Minneapolis and Saint Paul leads |
| South Metro | Eagan | Trista Lights in Shakopee (its page: 496, 3 clicks at 8.9) | Christmas in the Village at Dakota City | Santa at the Minnesota Zoo (135, 11 clicks at 5.4), the past Farmington parade and Holiday on Main |
| Minnesota | Minnesota | Bentleyville Tour of Lights (its page: 2,331, 10 clicks at 10.8) | The Nutcracker: A Duluth Tale | every region and city lead |
| Minneapolis, Saint Paul (existing) | unchanged | unchanged | unchanged | |

"Bloomington" is also a town in Illinois and Indiana, so the South Metro title leads with "Eagan" (more clicks on its town page).
Statewide queries are mostly Christmas trains ("christmas train mn" 380, "duluth christmas train" 295), which belong to the
Minnesota train guide (8,618 impressions, 169 clicks) and the Duluth ride pages. "roseville tree lighting 2026" (562) is
mostly Roseville, California, and Roseville's own tree lighting is past. The state weekend page pools every Minnesota guide
and leaves Minneapolis's (859 impressions, 41 clicks) and Saint Paul's (586, 34) events to their own weekend pages (`wkLeave`).

## Status

| Step | Status |
|---|---|
| Split, import, recheck, build, gate | done Dec 10; gate 10 of 11 (phone runs on the live pages) |
| PR | (this PR) |
| SQL | waiting for Matt: `tools/regions/mn/mn-all.sql` |
| Publish (coordinator) | after the SQL: the two region guides and the state guide created published (California lesson: drafts do not hold), with a live Minnesota or Arizona guide post as the template; the Saint Paul block saved from `pages/saint-paul-city-guide-gated.html` after a backup and a check that the stored `ke-gated` region is still the one it was built from (Dec 10: sha256 prefix `1a49a1b29e8fe5b3`, 565,488 characters) |
| Live check, phone check | after publishing |

## Files

`tools/regions/mn/`: `split.json`, `rows.json` (D1 rows), `events_import.json`, `events_left.json`, `events_extra.json` (empty),
`recheck_raw.json`, `recheck.json`, `ev_mn_all.py`, `reg_mn_base.py`, `reg_wm.py`, `reg_sm.py`, `reg_mn.py`, `flagship_cards.py`,
`mk_wk.py`, `gate.json`, `mn-all.sql`, `pages/`. Worker: `wk-cities/west-metro-mn.js`, `south-metro-mn.js`, `minnesota-mn.js`,
two new areas in `saint-paul-mn.js`, the `guardMerge("mn", ...)` block in `index.js`, tests `mnredirects`, `wk-city-*-mn`
(`lib/mnfixture.mjs`).
