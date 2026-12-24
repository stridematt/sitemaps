# Christmas Eve services: how the whole flow works, and how to add the next city

Written December 4, 2026 after a full audit of one flow, top to bottom:

```
/christmas-eve-services-near-me                      hub
  /christmas-eve-services/united-states              country guide
    /christmas-eve-services/new-york                 state guide
      /christmas-eve-services/new-york-ny            city guide
        /churches/<church>-new-york-ny               church page (14 in New York City on Dec 4; 23 on Dec 7)
```

**State on December 7 and the quickest way in:** [docs/agents/christmas-eve-handoff.md](agents/christmas-eve-handoff.md)
(what is live, the file map, recipes, open work). Since December 7 the state page, the NYC, Brooklyn and Bronx guides and
the church pages are all built by the Worker from the database (lessons 46 to 48).

Read this before touching any of those pages. It is written so that someone (or a smaller model) who has never seen
the repo can add a city, add a church, add videos, and check the result, without guessing. New York City is the
reference: when in doubt, make the new city behave like `new-york-ny`.

Related files: `tools/ce/README.md` (the database tables), `docs/church-pages-playbook.md` (search data and the SEO
plan for church pages), `docs/city-flagship-playbook.md` (the city guide design).

---

## 1. The one rule

**The database is the truth. Pages show what the database says, and counts are read from the pages.**

- A service time is shown as "confirmed" only when `ce_services.verified = 1`, which means a person read it on the
  church's own page or calendar this season, and the source is in `ce_sources`.
- Nothing is inferred. A missing value is `NULL` and the page leaves that part out.
- Numbers on the hub, country and state pages are never typed by hand. They come from `tools/services/live_services.json`,
  which a workflow rebuilds every hour by reading the city pages as the public sees them.

If two pages disagree about a number, one of the layers below is broken. Run the audit (section 7) to find which.

---

## 2. Who builds what

Every page is a Squarespace page that the Cloudflare Worker `rtt-hreflang` changes on the way out. Source is
`worker/src/`. CI rebuilds the bundle `worker/deploy/rtt-hreflang.min.js` after a merge: **never commit the bundle**.

| Level | Squarespace holds | The Worker does | Code |
|---|---|---|---|
| Hub | The layout, the finder, lists of countries, states and cities | Rewrites every count from `live_services.json`; adds the "All of the United States" row | `healServicesHub` in `worker/src/index.js` |
| Country, state | The layout and the table of cities | Rewrites every count and table row from `live_services.json` | `healServicesGuide` in `worker/src/index.js` |
| City | A hand-built guide: highlights, full table of times, church cards, map, JSON-LD | For a city with `guide_sync` on: drops churches and times the database no longer has, adds verified ones, recounts every number, fixes the schema | `worker/src/city-guide-edge.js` |
| Church | A blog post (only its URL and the site frame are used) | Replaces the whole post body with a page built from database rows | `worker/src/church-edge.js` (loads rows, swaps the body) and `worker/src/church-page.js` (HTML, CSS, JS, JSON-LD) |

**Every other US city and church page (Dec 21 2026).** A page with no database design is read from its own Squarespace body
by `worker/src/eve-from-page.js` (cards, times table, notes, JSON-LD) and drawn by the same `renderGuide` / `renderChurch` as
New York. The database layer always runs first. Response headers: `x-rtt-guide: page-edge <confirmed>/<listed>` and
`x-rtt-church: page-edge`. Church pages abroad are read the same way (`ABROAD`), with their own country, zone and
address line. A page the reader does not fully understand is served unchanged, so nothing is guessed.

- See the old design of one page: add `?rtt-old=1`. Turn it all off: `EVE_PAGE_DESIGN = false` in `city-guide-edge.js` (guides).
- To correct a time, edit the Squarespace page as before: the new design reads it from there.
- Not covered yet: country and state pages (New York state has its own), and the other countries' sections (their pages
  print times and dates in local formats).
- The Google hold (`EVE_FOLDERS`) is untouched. These are the same URLs with the same facts, not new pages.

Rules for Worker code on these pages:

- **No site-wide code as a shortcut.** A church-page feature lives in `church-page.js`. It does not reuse or edit
  shared site scripts.
- **Fail safe.** Every layer returns the Squarespace page unchanged if anything is unexpected. Response headers say
  what happened: `x-rtt-church: edge` (built from the database), `x-rtt-church-err` (a database error, last good copy
  served), `x-rtt-banner` (where the banner code came from).
- The night-sky banner on church pages is taken at run time from the New York City guide page and cached for six
  hours (`bannerCode` in `church-edge.js`). Country, state and city pages carry it in their own body.

---

## 3. The database (D1 `rally-events`, tables `ce_*`)

Schema: `tools/ce/schema.sql`. One-off changes to a live database: `tools/ce/migrations/`.

| Table | One row is | Used by |
|---|---|---|
| `ce_cities` | A city guide (`guide_path`, time zone) | city sync, church pages |
| `ce_churches` | A church. `page_path` is its `/churches/...` URL or `NULL` if it has no page. `design = 'edge1'` turns on the database-built page | everything |
| `ce_services` | One service on one date at one time. `verified = 1` only when read on the church's own page | city sync, church pages |
| `ce_sources` | Where a time was read, and when | church pages ("confirmed on ...") |
| `ce_streams` | A church's channel (YouTube id, URL, name) and whether Christmas Eve is confirmed to stream | church pages ("Watch online and subscribe") |
| `ce_videos` | One YouTube video a church page can play in place | church pages (player, `VideoObject` schema) |
| `ce_profiles` | Editorial JSON for one church, or `city:<city_id>` for what a whole city shares | church pages, and `guide_sync` for the city |

Where the rows come from (all in `tools/ce/`):

| What | Edit this | Then run | Produces |
|---|---|---|---|
| Churches and services of a city | `data/overlays/<city>.json` (verified facts) | `python3 tools/ce/build_sql.py --check` | `out/<city>.sql` |
| Church and city profiles | `page/profiles/<church_id>.json`, `page/city_profiles/<city_id>.json` | `python3 tools/ce/profiles_sql.py` | `out/profiles.sql` |
| YouTube channels and videos | `data/videos.json` | `python3 tools/ce/videos_sql.py` | `out/videos.sql` |

Load a file into the live database (always the full command, from a fresh terminal):

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/ce/out/new-york-ny.sql --yes
```

Every `out/*.sql` file can be run again at any time. Re-running a city file keeps `design = 'edge1'` (fixed
December 4: before that, re-running a city file silently switched its church pages back to the old design).

---

## 4. How the numbers travel (hub, country, state)

1. `tools/services/build_services.py` runs hourly (workflow `services-counts`, needs the secret `RTT_BOT_KEY`). For
   each city page it reads the JSON-LD: churches are the `ItemList` entries, churches with times and the number of
   services are the `Event` nodes dated December 2026.
2. A city with `guide_sync` is read through the live site, so the counter sees what the Worker serves, not the older
   Squarespace source.
3. It writes `tools/services/live_services.json`: per city `[churches, churches with times, by tradition, services]`,
   and totals per guide.
4. The Worker reads that file and rewrites every count on the hub and the guides.

So the city page's JSON-LD is what every number above it depends on. Three things must hold on a city page, and the
city sync now enforces all three:

- one `ItemList` entry per church card, no church twice;
- one `Event` per row of the times table;
- every "N churches" and "N service times" phrase in the copy equals those.

To refresh the counts right after a change instead of waiting an hour: GitHub > Actions > `services-counts` > Run workflow.

---

## 5. Add a city (make it work like New York City)

1. **City row and churches.** Add the city to `tools/ce/flagship.json` (id, guide path, IANA time zone). Run
   `python3 tools/ce/extract.py && python3 tools/ce/extract_guides.py`.
2. **Verify times.** For each church, open its own Christmas page or calendar. Record only what it says for 2026 in
   `tools/ce/data/overlays/<city>.json` (copy the shape of `new-york-ny.json`): time, title, family, candlelight,
   language, source URL, the date you checked. A church you could not verify gets no verified rows. Do not copy last
   year's times as verified.
3. **Build and check.** `python3 tools/ce/build_sql.py --check`. It loads everything into SQLite and fails on bad rows.
4. **City profile.** Create `tools/ce/page/city_profiles/<city_id>.json` (copy `new-york-ny.json`): nearby events,
   trains, hub links, `crumb_name`, and `"guide_sync": true`. Run `python3 tools/ce/profiles_sql.py`.
5. **Load.** Run `out/<city>.sql`, then `out/profiles.sql` (command in section 3).
6. **Turn on church pages.** Only churches that have a `/churches/` page and at least one verified service:

   ```
   cd /Users/matt/sitemaps && npx wrangler d1 execute rally-events --remote --yes --command "UPDATE ce_churches SET design='edge1' WHERE city_id='<city_id>' AND status='live' AND page_path IS NOT NULL AND church_id IN (SELECT church_id FROM ce_services WHERE season=2026 AND service_date='2026-12-24' AND verified=1 AND status='live')"
   ```

   To look before it is public, add `?rtt-edge=1` to a church URL (served noindex). To turn one off:
   `UPDATE ce_churches SET design=NULL WHERE church_id='...'`.
7. **Refresh counts** (section 4) and **run the audit** (section 7). Fix every FAIL before calling the city done.

A church with verified times but no `/churches/` page (a new Squarespace post has not been made yet) still appears on
the city guide: its times are listed without a link and its card says "2026 times confirmed" with a link to the
church's own website. To give it a full page, create the Squarespace blog post at `/churches/<church_id>`, set
`page_path` in the overlay, rebuild, reload, then step 6.

---

## 6. Make a church page rich

A church page works with no editorial content at all (services, calendar, directions, checklist, nearby churches and
FAQ all come from rows). Each of these adds a section, and each is optional:

| To add | Put it in | Notes |
|---|---|---|
| Story, family notes, "before you go", extra FAQ, other events at the church | `page/profiles/<church_id>.json` | Only facts from the church's own pages, with the source URL. Sections with no data are not rendered |
| "Watch online and subscribe on YouTube" | `data/videos.json` > `channels` | The channel id starts with `UC`. `christmas_eve_confirmed` is 1 only if the church says it will stream Christmas Eve |
| In-page video and `VideoObject` schema | `data/videos.json` > `videos` | See below |

**Choosing videos.** Up to six per church, `rank` 1 plays first. Order of preference: (1) a full Christmas Eve service
replay from the most recent year available, (2) a Christmas concert or lessons and carols, (3) a short Christmas Eve
sermon. Never a video from another church or a third-party upload. A livestream that has not happened yet is not
added until it is a replay.

**No database load needed:** `worker/src/church-videos.js` holds videos and channels for any church page, including those
with no database rows and the ones under `/churches-ireland`, `-uk`, `-canada`, `-australia` and `-new-zealand`. Add an
entry keyed by the last part of the page address, run `node worker/test/evefrompage.test.mjs`, and open a PR. Check that
YouTube allows the video to be embedded. A video Matt chose from outside the church's channel carries `by`, which credits
its maker. A broadcast scheduled for Christmas Eve goes in as `livestream`; the matching service is then marked as streamed.

**Batches:** videos found church by church go in `tools/ce/church-videos/<date>-batch-<n>.json` (one row per video, checked on
YouTube), then `python3 tools/ce/church_videos_build.py` writes `worker/src/church-videos-list.js`. Churches written by hand in
`church-videos.js` are refused there, so nothing is listed twice.

**Every field comes from YouTube, not from memory:** title, description (first lines), `published_at` with its
offset, `duration_sec`, `channel_id`. With the Firecrawl connector that is provider `youtube-com`, capability
`videos/video_details` (one video) and `videos/channel_videos` (list a channel). `note` is our own one line saying
why the video is on the page. `verified_on` is the day you checked.

Then: `python3 tools/ce/videos_sql.py` and load `tools/ce/out/videos.sql`. The page shows the player, loads YouTube
only when the visitor presses play, and shows a Google ad when the video starts. The ad slot is created at that
moment on purpose: an ad element inside a hidden box does not load.

**Watching live on the page.** The watch module sits directly under the hero, always open, and the phone's bottom bar
starts with a Watch button. What the player does depends on the time:

| When | What the visitor gets |
|---|---|
| Any time | The first replay in `data/videos.json` (rank 1), played in place |
| From 10 minutes before a streamed service until 20 minutes after it ends | A "Live now" badge, and play loads the church's live broadcast: the scheduled broadcast if one is in the data, otherwise whatever the church's YouTube channel is broadcasting (`embed/live_stream?channel=<UC id>`) |
| Before the next streamed service | "Next livestream: 5:00 PM ... in 3 hr" and a "Remind me to watch live" Google Calendar link that points back to the page |

A service counts as streamed when its `ce_services` row says so (the "Livestream online" tag on its card). The channel
embed only works if the church streams that service **on YouTube** and allows embedding; if it streams on its own site
the player says "unavailable" and the status line links to the church's stream instead. So, for each church, in the week
before Christmas:

1. Look at the church's YouTube channel "Live" tab (Firecrawl `youtube-com` > `videos/channel_live`). If the Christmas
   Eve broadcast is scheduled, add it to `data/videos.json` with `"kind": "livestream"`, `published_at` = the scheduled
   start with its offset, `duration_sec` = the expected length, then run `videos_sql.py` and load `out/videos.sql`. The
   page then plays that exact broadcast, and its schema carries a `BroadcastEvent` (eligible for the LIVE badge in search).
2. If nothing is scheduled on YouTube, leave it: the channel embed is tried at service time and the fallback link covers
   the rest. Do not mark a service as streamed unless the church says so.

While a video plays and the visitor scrolls on, the player shrinks to a small pinned frame (with a close button) so
they can keep watching while reading times or directions.

**Phones.** Check every change at 390 px wide inside the real site frame (see lesson 26). The page takes its sticky
offsets from the site at run time: `--cp-top` is the height of the site's fixed header, `--cp-bot` the height of the
site's own bottom bar ("My Christmas plan"), so the church page's bars sit beside them, not under them.

Things the renderer does that you should not undo:

- Every section and question starts open (Dec 24 2026; it was only "Pick your service"). Folded, there were 95px of page between
  two ads, and Mediavine fills by the length of the page. Each section can still be folded.
- Calendar: each service has a Google Calendar link built on the server (correct time zone; a service with no
  published end time gets one hour and the invite says the end is an estimate; an 11 PM service ends the next day).
- The checklist is built only from that church's rows. Do not add generic items.
- Site-wide schema for the book's own videos is removed on church pages, so the page's video schema is exactly the
  videos a visitor can play there.
- Title: `Christmas Eve at <church>, <city>, <state> (2026): service times` when it fits in 80 characters; longer
  names drop the suffix, and a name that already contains the city does not get the city twice.
- Print (`Print` button or the browser's print): a clean one-column sheet, all sections open, no ads or buttons.

Preview a church page locally exactly as the Worker builds it:
`node --no-warnings tools/ce/page/preview.mjs <church_id>` writes `tools/ce/page/out/<church_id>.html`.

---

## 7. Check the work: the flow audit

`tools/ce/audit/flow_audit.js` reads the five levels of one flow and prints `ok` or `FAIL` for each check. Open any
page of the site in Chrome, paste the file into the DevTools console, press Enter. Change the `FLOW` paths at the top
for another city. It only reads pages.

What it checks, and what each failure means:

| Check | If it fails |
|---|---|
| Each page: 200, one `h1`, title 21 to 80 characters, description, self canonical, indexable, JSON-LD parses | A head or template problem on that page |
| Hub links to the country and state; each level links down and back up | Internal linking is broken at that level. The hub's United States row is added by `healServicesHub` |
| City: no church twice in the `ItemList`; entries = cards | The schema list and the visible list disagree. Counts above the city will be wrong. See `addMissing` in `city-guide-edge.js` |
| City: `Event` nodes = rows of the times table | A time is shown without schema, or the reverse. The site-wide service count will be wrong |
| City: every "N churches", "N with 2026 times", "See all N service times" and the map label agree with the page | A number in the copy is stale. The recount block in `city-guide-edge.js` must cover that phrase |
| State row for the city = the city page | The hourly counter has not run since the last change, or it is reading the city differently. Run `services-counts` |
| Church: `x-rtt-church: edge`, no error header | The church is not on the database-built page (`design`), or D1 failed |
| Church: its services = its rows on the city page | City and church disagree about that church's times |
| Church: one open section, teasers, a Google Calendar link per service, ad slots, no removed sections | The renderer regressed |
| Church: `VideoObject` count = videos playable on the page | Schema claims a video the page does not have |

Also run the unit tests before every pull request: `cd worker && node --test test/*.test.mjs`. Two files,
`heal.test.mjs` and `sqsp.test.mjs`, fail on `main` for unrelated reasons; everything else must pass.

---

## 8. Shipping a change

1. Branch from `origin/main`. Change `worker/src/` and tests. Do not include `worker/deploy/rtt-hreflang.min.js`.
2. If the change needs new columns or tables: add a file in `tools/ce/migrations/`, update `schema.sql` to match, and
   make the Worker tolerate the old schema (wrap the new query in `try`), so the order of "merge" and "run SQL"
   cannot break a page.
3. Open the pull request and confirm GitHub reports it mergeable before asking for the merge. Matt merges.
4. After the deploy, run the flow audit on the live site.

---

## 9. What the December 4 audit found and fixed

| # | Level | Bug | Fix |
|---|---|---|---|
| 1 | City | Six churches were in the schema `ItemList` twice (38 entries for 32 cards). Names with an apostrophe were read from the card HTML as `&#x27;` and not recognised as the same church. The hourly counter then reported 39 churches for New York City on the state page and in the hub totals | Names are compared with entities decoded and apostrophes ignored; existing duplicates are merged |
| 2 | City | "Showing all 35 churches", "Show all 35 churches", "The 35 churches on this page" and "Map of 27 churches" were stale (32 cards, 25 pins) | Recounted on every request |
| 3 | City | Fifth Avenue Presbyterian has three verified 2026 times in the database but no `/churches/` page, so the guide showed it as unconfirmed with none of its times | Verified churches without a page are listed (no link), counted once, never dropped |
| 4 | City | Six verified times in the table had no `Event` in the schema, so the counter could not see them | Every verified time in the table gets its `Event` |
| 4b | City | The schema kept `Event` nodes for times the database no longer has (Holy Trinity at 10:30 PM while the table says 11:00 PM; Saint Thomas at noon) | A Christmas Eve `Event` for a database church at a time the database does not have is removed. Christmas Day events are left alone |
| 4c | City | A card rebuilt from "last year's times" to "confirmed" lost its tradition filter word, so the tradition chips skipped it | The `t-...` word is kept, and `late` is set from the times |
| 5 | Hub | No link from the hub to `/christmas-eve-services/united-states` (the UK, Canada and Australia lists each start with their country row) | "All of the United States" row added above the regions |
| 6 | Church | Every church page carried five `VideoObject` nodes for the book's own films, which are not on the page | Removed on church pages only |
| 7 | Church | Titles up to 101 characters; "The First Baptist Church in the City of New York, New York, NY" | Title rule in section 6 |
| 8 | Data | Re-running a city's SQL file reset `design`, switching its church pages back to the old layout | The upsert keeps an `edge` design |
| 9 | Church | Calendar file ended an 11 PM service at midnight of the same day (shipped earlier the same day in #536) | End moves to the next day |

Still open, each needs a decision or outside work:

- **Danish Seamen's Church (New York City).** The city guide shows a confirmed 2:00 PM service. The database row is
  not verified (it was imported from the page, and no 2026 source is recorded). Either verify it on dskny.org and add
  it to the overlay with its source, or change the card on the Squarespace page to "last year's times".
- **Fifth Avenue Presbyterian** has verified times and no church page. Create the Squarespace post to give it one
  (section 5, last paragraph).
- **Only Trinity has a channel name and videos.** St. Bartholomew's and the Cathedral of St. John the Divine already
  have channel ids in their profiles; the other eleven New York City churches need a channel check and a video pick.
- **Page weight.** The hub HTML is about 1.7 MB and the guides 0.7 to 0.9 MB before compression, mostly inline data and
  site-wide scripts. Not changed in this audit; worth its own project (`cloudflare:web-perf`).
- **The hub has no night-sky banner** (the country, state, city and church pages do). A design choice to confirm.

---

## 10. Lessons learned building this (read before you repeat it for another city)

Each of these cost at least one failed deploy or one wrong number on the live site in December 2026. They are written
as rules so the next build does not pay for them again.

### Checking the live site

1. **The shell cannot read the live site.** `curl` from a build machine gets `403`. Check live pages from a real
   browser (same-origin `fetch` in the console, as `tools/ce/audit/flow_audit.js` does) or through a scraping tool.
2. **The Worker fetching its own site needs a browser-like `User-Agent`.** Without one the origin returned an empty
   answer and the banner code never arrived. `bannerCode` sends a UA and `x-rtt-raw: 1`.
3. **`x-rtt-raw: 1` asks for the page before the Worker's own layers.** Use it when one layer needs another page's
   source, and when simulating a change against real input.
4. **Cloudflare Rocket Loader rewrites `<script>` tags** (it changes the `type` attribute). A regex that expects an
   exact `<script id="...">` will miss. Match `<script id="..."[^>]*>` and write a plain tag back out.
5. **Add a response header for anything that can silently fall back** (`x-rtt-church`, `x-rtt-church-err`,
   `x-rtt-banner`). Four deploys were spent on the banner because nothing said which step had failed. The fifth added
   the header and found it at once.

### Changing a page that is half hand-built

6. **Simulate on the real page before the deploy.** Unit tests use small fixtures; the real city page is 950 KB of
   hand-built HTML and always has a case the fixture lacks. The method that worked: bundle the changed function with
   esbuild, load it in the browser console on the live site, feed it the live page (`x-rtt-raw`) and the city's rows,
   and run the audit checks on the output. This caught three bugs the tests had passed (rows with no `Event`, a doubled
   "Christmas Eve Christmas Eve" name, a lost filter tag).
7. **Run every transform twice.** The second pass must change nothing. Every layer here is applied to pages that may
   already carry its output.
8. **Compare names as people read them, not as HTML.** `St. Bartholomew's`, `St. Bartholomew&#x27;s` and
   `St. Bartholomew’s` are one church. Decode entities and ignore apostrophes and punctuation before comparing
   (`nameKey` in `city-guide-edge.js`). The same trap exists in any code that matches a card to a schema entry.
9. **When you prune JSON-LD, remove entries, never containers.** A deep "drop anything that mentions this church"
   deleted the whole `ItemList` and the hub counts fell to 14 churches. Remove the list item, the church node or the
   `Event`, and keep the list and the `@graph`.
10. **A number written in copy will go stale.** Every "N churches" phrase the page prints has to be in the recount
    block, and the audit has to check it. When you add a new phrase with a number, add both.
11. **A script that starts only when it finds a marker element needs that marker on the new page.** The banner script
    looked for `.cev2.c2q`; church pages have `.cp`. The Worker rewrites the selector.

### Data

12. **An upsert must not overwrite a switch someone set by hand.** `design = 'edge1'` is set in D1, not in the data
    files, so the city SQL must keep it (`CASE WHEN design LIKE 'edge%'`). Ask this of every column before adding it to
    an `ON CONFLICT ... DO UPDATE`.
13. **New table or column: make the Worker work without it first.** Read it in its own `try`, so merging the code
    before running the migration cannot break a page. Then the order of "merge" and "run SQL" does not matter.
14. **Counts flow up from the city page's JSON-LD.** If the hub or a state is wrong, look at the city page's
    `ItemList` and `Event` nodes first, then run `services-counts`. Do not patch a number higher up.
15. **Verified means read on the church's own page this season, with the URL and date recorded.** A time copied from
    our own page is an import, not a verification (the Danish Seamen's Church row).
16. **Every YouTube field is read from YouTube on the day** (title, upload date, duration, channel id). A scheduled
    livestream is not a video yet: add it after it becomes a replay.

16b. **The live database can hold rows the repo no longer produces.** The SQL files upsert and never delete, so a church
    whose id changed leaves its old row behind (same name, no page). Code that reads `ce_churches` must expect two rows
    for one church: the row with a page wins. This doubled Plymouth Church's times on the city guide for a day, and a
    simulation with repo data could not see it. After a fix that reads the database differently, check the live page.

16c. **A city's tradition pages count toward the city.** `/christmas-eve-services/new-york-ny-catholic` is folded into New
    York City by the counter. A church on a tradition page but not on the city page makes the state and hub disagree
    with the city (33 vs 32 on Dec 7). The counter now matches a tradition page's churches to the city's by name
    (ignoring a trailing "Roman Catholic Church" and the like), and the city sync adds a card for any verified church that
    has a page but no card, so the city page lists every church its tradition pages do.
16d. **One church, one id.** Two ids for one parish meant two pages and two rows. Keep the id with the right street
    address, `suppress_reason` the other in the overlay, hide its row (a migration), and 301 its page in `RTT_REDIRECTS`.
    An overlay entry for an id that is no longer in `churches.json` does nothing in the repo but stays alive in D1: remove
    it from the overlay and hide the row with a migration.

### Church page behaviour

17. **An ad element inside a hidden box does not load.** Create the ad slot at the moment it becomes visible (the
    video ad is built when the visitor presses play).
18. **Build calendar links on the server and test the edge times.** An 11 PM service ends the next day. A missing end
    time gets one hour and the invite says it is an estimate. Always pass the time zone (`ctz`).
19. **Site-wide schema is on every page, including pages where it is wrong.** The book's `VideoObject` nodes were on
    every church page. Check the whole page's JSON-LD, not only the block you wrote.
20. **Print needs its own check.** Hiding "the site header" with a `header` selector also hid the page's own
    `<header>`. Render with print media and look at the result.
21. **Keep the per-page HTML small.** CSS and JS are shared files named by their content hash, so a church's HTML is
    only its content and schema. A test fails if the block passes 60 KB.

### Phones and accessibility

26. **Look at the page at phone width inside the real site.** Resizing the desktop window may not change the viewport.
    What works: on the live page, replace the body with an `<iframe src="(same page)" style="width:390px;height:760px">`
    and inspect `iframe.contentWindow` (media queries then behave as on a phone). First number to read:
    `document.documentElement.scrollWidth` must equal 390.
27. **One unbreakable line can widen the whole page.** The visually hidden heading (`white-space:nowrap`) sat in a grid
    column; a grid or flex child is never narrower than its longest unbreakable line, so the column became 583 px and
    every church page was 628 px wide on a 390 px phone. Grid and flex children that hold text get `min-width:0`.
28. **The site frame has its own fixed bars.** A fixed header (44 px on phones) and a fixed bottom bar cover anything
    the page pins at `top:0` or `bottom:0`. Measure them at run time; do not hard-code their heights.
29. **Run axe** (`axe.run` on the `.cp` block with WCAG 2.2 AA rules) with every section open. It found a second
    `<main>` inside the site's own and three ad landmarks with the same name. Touch targets are 44 px on phones.
30. **Do not promise a live stream the page cannot play.** A channel that streams on its own website gives an
    "unavailable" player on ours. Trinity's YouTube channel has carried concerts but no regular services since 2023, so
    its 2026 Christmas Eve stream may be on trinitychurchnyc.org only: check the channel's Live tab before the day.

31. **On phones the page runs edge to edge.** The site template pads every blog post 23 px a side; the church block
    breaks out with `width:100vw;margin-left:calc(50% - 50vw)` and sets its own 16 px gutters (wider in a notch, via
    `env(safe-area-inset-*)`). Video is full width.
32. **Nothing of ours is sticky at the top on phones.** The site header changes height as the visitor scrolls (the
    announcement strip collapses), so a bar pinned beneath it jumps. The bottom action bar is the one fixed control,
    and the pinned video sits just above it.
33. **Things that make a phone page "move around":** a form control under 16 px (iOS zooms the page on focus), text
    that appears when the script starts (render it on the server), any element wider than the screen (set
    `overflow-x:hidden` on `html` for these pages as a backstop), and bars that re-measure on scroll. Measure layout
    shift with a `PerformanceObserver` for `layout-shift` and read which element moved.
34. **Do not repeat the bottom bar in the hero.** On phones the hero drops Directions, Share and the stats grid so the
    player is one swipe from the top.

35. **Run the feature QA with real click events.** `element.dispatchEvent(new MouseEvent('click',{bubbles:true}))` on
    every control, inside a 390 px frame of the live page. Do not replace `HTMLAnchorElement.prototype.click` to catch
    downloads in the same frame: it silently disables every link click after it. Calendar files are `data:` links.
36. **Nothing may change shape after the first frame.** Fixed Dec 7 (country 0.23 to 0, state 0.18 to 0, hub 0.10 to 0, city
    0.14 to 0 layout shift on a phone). What moved, and the rule each fix follows:
    - the header: its styles and classes were added by scripts at the end of the page, so a phone drew the plain header,
      then grew it by the search row (52px to 120px). Now `hnInject` and `ssInject` put the styles in `<head>`, the classes
      (`rtt-hn`, `rtt-ss-on`) on `<html>`, and the search buttons in the header HTML (`ssButtons`). Their scripts still run
      and find nothing left to add;
    - the first section's background: Squarespace pulls it up behind the header after load. `bgSettle` writes that
      position from the start, using the `--header-height` variable Squarespace sets before the first paint;
    - the night-sky banner: `xhSettle` (src/xhsettle.js) does what its script did, on the server: moves the eyebrow line in,
      sets `xh-eb`/`xh-on`, adds `xh-cev` to `<body>` where the rules need it, moves the banner stylesheet into `<head>`, and
      wraps the year in `<em>` (the gold face is narrower and re-wrapped the title).
    The general rule: if a script changes a class, a style or the DOM above the fold, do the same on the server and let the
    script find it already done. Measure with a `layout-shift` PerformanceObserver on the real page HTML written into a
    390 px frame (host the frame on `/robots.txt`, not on a site page: the site's own scripts on the host page can stop
    the frame from laying out).
37. **A church that streams twice needs every broadcast in the data** (Dec 7, NYC rich pass). St. Bart's streams at 4
    and 7 PM and the cathedral at 4 and 10:30 PM. The page used to take only the first `livestream` row, so at 4 PM it
    would have played the 7 PM broadcast. Now `D.live.l` carries every scheduled broadcast and the player picks the one
    whose window (start minus 10 min to start plus length plus 20 min) holds the current time, else the channel's live
    embed. Add each scheduled broadcast as its own `livestream` row, start time with offset, length from last year.
38. **YouTube's scheduled time is in the viewer's zone.** `video_details` on an upcoming broadcast gives the creation
    date and length 0; the scheduled start is in the title, the description or the church's own service time. Do not
    copy the "Scheduled for" time a Pacific browser shows.
39. **Preview with the videos file named.** `preview.mjs <id>` takes only the first matching SQL file, so it renders
    without videos. Run `node --no-warnings tools/ce/page/preview.mjs <id> out/<city>.sql out/videos.sql`.
40. **Read the church's own schedule notes as well as the event pages.** Saint Thomas lists its Vigil Mass at 6 PM on
    the event page and 5:45 PM in its Christmas Eve note. Keep the event page time and say so in `svc_notes`.
41. **Every page gets the church's own channel and the best video it has**, in this order: last year's full Christmas
    Eve service, then a concert or lessons and carols, then a sermon. Churches that stream elsewhere (Plymouth on
    BoxCast, Holy Trinity and Saint Augustine and Saint Francis Xavier on Facebook) get `stream.channel_url` pointing
    there and a `watch` entry; the page links out instead of playing in place. The NYC content for this pass is in
    `tools/ce/page/enrich_nyc_rich.py`, with the phone and neighborhood on each church row through the overlay
    `church` block (which now accepts `phone`).
42. **The city guide has its own watch section** (Dec 7, `worker/src/guide-watch.js`, called from `cityGuideLayer` when the
    city profile has `guide_sync`; set `guide_watch: false` in the city profile to turn it off). It reads the same rows as
    the church pages (ce_videos, each church profile's `stream.services`, ce_streams) and puts, after the times section:
    one player, the Dec 24 livestream schedule (YouTube services play in place, Facebook or church-site streams link out),
    one replay per church, and a VideoObject per video (BroadcastEvent for scheduled broadcasts). When several services
    are on at once the player takes the most recently started one that can play here. Lists show 6 and expand on tap,
    so the phone page stays short. Nothing to fill in per city: add channels and videos and the guide picks them up.
43. **Every church page plays something, even without YouTube.** A church that streams on BoxCast gets a profile
    `embed` ({src, live: true, kind: 'boxcast', title, label, note}): the page player loads the church's own BoxCast
    player, which carries the service live (Plymouth, Saint Augustine and Saint Francis Xavier). A church with audio
    only gets `kind: 'audio'` and an audio player (First Baptist). A Facebook-only church keeps its newest YouTube
    video and the page says to use the Facebook link at service time (Holy Trinity). On the guide, every schedule
    button names the church ("Watch Trinity", "Holy Trinity's stream", from `shortName`) and links to its Rally page,
    never straight to an outside site.
44. **Making a new church page** (Dec 7, five NYC churches). In a signed-in Squarespace admin tab, read any church post
    (`GET /api/content/blogs/6afeb36328735f61ebf24095/text-posts/<id>`) as a template and `POST` a new one to
    `/api/content/blogs/6afeb36328735f61ebf24095/text-posts` with header `X-CSRF-Token` = the `crumb` cookie: `urlId` =
    the church id, `workflowState: 1`, `seoData.seoHidden: true`, and a body of one html block (type 1337) holding a
    short line plus the church's `Church` JSON-LD (name, url, telephone, address, geo). `tools/ce/extract.py` reads that
    JSON-LD into `data/churches.json`. Then give the church an overlay entry with verified times and
    `"church": {"indexable": 0}`: the build keeps it out of search and the Worker serves it `x-robots-tag: noindex`
    (header `x-rtt-church: edge-review`) until it is reviewed. To publish one after review:
    `UPDATE ce_churches SET indexable = 1 WHERE church_id = '...'` and remove `indexable` from its overlay entry.
45. **Check the website on file belongs to the right church.** Two NYC listings pointed at churches of the same name in
    other states (Calvary in Grand Rapids, Prince of Peace in Gaithersburg). The phone area code on the site gives it away.

46. **Every church page is at least 80% unique (a rule the build enforces).** Measure: the page's visible text cut into
    5-word phrases; the share of them that appear on no other database-built church page on the site (all cities, not
    just its own). `python3 tools/ce/build_sql.py --check` and `worker/test/uniqueness.test.mjs` (in CI, which also runs
    when `tools/ce/**` changes) fail if any page is under 80%. Audit any time:
    `node --no-warnings tools/ce/page/uniqueness.mjs all` (`--show <church_id>` lists the shared phrases).
    What it taught us (Dec 7, NYC went from 31 to 66% up to 80 to 91%):
    * Template text must be about the church: headings, buttons and teasers carry its name or its own data
      ("3 services at Grace Church", "Directions to Grace Church"), never a fixed sentence every page repeats.
    * Say each fact once or twice. Times, the address and the subway line were each repeating 3 to 12 times.
    * City-wide links (trains, hubs) rotate: one per page, picked by church, so they spread over the city.
    * Nearby churches show a short name and distance only; their times live on their own pages.
    * Profile text written to a pattern ("the way Rally would", "For families with children") counts as shared too.
    * A thin page needs its own content from the church's own site: history, music, the building, who preaches,
      access, parking, December events, and an FAQ question only that church can answer.
    * `build_sql.py` no longer deletes `out/videos.sql` and `out/profiles.sql`; `--check` rebuilds both first.

47. **Search heads come from Search Console, and every NYC page is built from the database** (Dec 7, via Supermetrics GSC).
    People search "<church> christmas eve services", "christmas eve mass times", "christmas eve service nyc", "midnight mass".
    * Church title: the church name first, then "Christmas Eve Service Times 2026, NYC" (Mass Times for Catholic and
      Orthodox), 60 characters at most, never cut. Description: times, then what kind of evening, then source; 155 at most.
      H1: "Christmas Eve Services at <church>, NYC (2026)". A name that already says New York does not get NYC twice.
    * Schema: one image (the church's own video still, else Rally's title art) on the page, the church and every Event, and
      og:image / twitter:image (the pages had none). Church telephone when known; performer on each Event. No offers and no
      invented end times: those stay empty when the church does not publish them.
    * City guides (`src/guide-page.js`, `renderGuidePage`): every confirmed service by time with filters, live streams,
      Christmas Day, churches by neighborhood, not posted yet, traditions, FAQ; CollectionPage + ItemList + an Event per
      service with the same @id as the church pages. Tradition pages (`<city>-catholic`) are the same city filtered.
      A city profile turns it on: `"guide_design": "edge1"`, tradition pages listed in `"guide_variants"`. Until then
      `?rtt-edge=1` previews it, served noindex. Brooklyn is a guide-only city (`flagship.json` "guide_only"): its 90
      listing churches are its own, and `"include"` adds the NYC churches in Brooklyn; one church shows once.
    * A church with no confirmed times gets an honest page ("times not posted yet", nearest confirmed churches), always
      noindex. Merged duplicates: overlay `"church": {"status": "hidden"}` plus an RTT_REDIRECTS entry.
    * Every NYC-connected guide in the old design loses the post byline, the Previous / Next footer and the Article schema
      (`tidyGuidePost`). Audit locally: `tools/ce/page/compose.mjs` and `compose_guide.mjs` apply the renderer to the raw
      Squarespace page (from the .squarespace.com host), then axe-core at 390 px with the site CSS loaded.

48. **NYC beyond Manhattan, midnight Mass, and "starting soon"** (Dec 7). New churches with no page of their own come
    straight from an overlay: `"new": true` plus a `"church"` block (name, address, geo, phone, website, denomination,
    area), and an overlay service can carry `"lang"` (es, ko, fr, it). The Bronx is a guide-only city like Brooklyn
    (`flagship.json` `guide_only`, its 66 churches from its own guide, `data/overlays/bronx-ny.json`,
    `city_profiles/bronx-ny.json`). The NYC guide takes in the other boroughs' churches that have confirmed times
    (`also_cities` in its city profile). A Mass that starts at 12:00 AM is stored as Dec 25 00:00; the guides list it at
    the end of Christmas Eve as "Midnight" while the schema keeps the real start. Each guide opens with "Christmas Eve at
    a glance" (one tap to each part of the day); from 6 AM on Dec 24 to 1:30 AM on Dec 25 the script turns it into
    "Starting soon", the next three hours (test any time with `?rtt-now=2026-12-24T15:10`). The New York state page
    (`/christmas-eve-services/new-york`) is built from `city_profiles/state-ny.json` plus the NYC rows (`renderState`).
    Queens and Staten Island have no Squarespace post yet: their churches are on the NYC guide until a blank post exists
    at `/christmas-eve-services/queens-ny`.

### Shipping

22. **Never commit `worker/deploy/rtt-hreflang.min.js`.** CI rebuilds it. Committing it is what caused the merge
    conflicts earlier in the season.
23. **Confirm the pull request is mergeable before asking for the merge**, and rebase on `origin/main` first.
24. **One CI job reads live data** ("served city page matches runHealer"). It can fail on one run and pass on the
    next for the same commit. Re-run it before treating it as a real failure. `heal.test.mjs` and `sqsp.test.mjs` fail
    on `main` for unrelated reasons.
25. **Terminal commands are written whole**, starting with `cd /Users/matt/sitemaps &&`, so they work from a new window.

### The order that works for a new city

1. Verify times on each church's own page, record the source (section 5, steps 1 to 3).
2. Load the rows and the city profile with `guide_sync` on (steps 4 and 5).
3. Look at one church page with `?rtt-edge=1`, then turn on `edge1` for the city (step 6).
4. Run `services-counts`, then the flow audit. Fix every FAIL at the level it names.
5. Add channels and videos last (section 6). They make the page richer and nothing else depends on them.

## Church profiles (Dec 21 2026)

Matt: "audit all 200 and make sure they are as fully researched as trinity in new york and high quality".

The New York churches keep their profiles in the database. Every other church can now have one too, with no Squarespace edit and no
database load: `tools/ce/church-profiles/<church_id>.json` holds what was found on that church's own site, each fact with its page.
`python3 tools/ce/church_profiles_build.py` checks the house rules (source, no dashes as punctuation, no exclamation marks, no stock
phrases) and writes `worker/src/church-profiles-list.js`; `church-profiles.js` merges it in.

- `times`: `status` confirmed or changed, `source_url`, `quote`, `services` (all Dec 24 services at that address). They replace the
  page's own times on the church page, in its US city guide and in "churches nearby", and move the "checked" date.
- `story`, `know`, `families`, `svc_notes`, `transit`, `also`, `faq_extra`, `ready`: the sections Trinity Church Wall Street has.
- `place`, `address_line`, `city`, `zone`: corrections when the page has the wrong address, city guide or time zone. A church with a
  `city` leaves the guide it was wrongly in.
- `fixes`: what was wrong, for whoever edits the Squarespace page later. Not shown.
- A profile replaces the page's older notes. The page's own questions stay only when the profile has fewer than three.

The UK, Ireland, Canada, Australia and New Zealand city pages are still the old design and print the times in their own body, so a
changed time there needs an edit to that page too.

## German church pages in the New York design (Dec 24 2026)

`worker/src/kirchen-page.js` redraws a page in `/kirchen-in-deutschland/` in German with the New York layout and six
Mediavine slots, one church at a time: only a slug with an entry in `PAGES` changes. First one:
`kirche-bredenfelde-woldegk-ot-bredenfelde-de`.

- Its old 16:30 time was wrong. The parish calendar has that service in the church in Hinrichshagen and none in Bredenfelde
  on Dec 24. `linkFix` corrects the pages that link to it (small-towns list, churches nearby).
- The site-wide house ad opened a blank box 2,675px tall above the service times on this template. The redesigned page drops
  its loader. The other German pages still have it, and have no in-content Mediavine slots (`EVE` in `mediavine.js` only
  matches the English folders).
- To add a church: read the parish's own calendar first and check the building, not just the parish name. kirche-mv.de lists a
  service under the parish, and the church can be in another village.
- Test: `node --no-warnings worker/test/kirchen.test.mjs`.

### Mecklenburg-Vorpommern times checked on Dec 24 2026

On the same morning every German church page (5,227) was read and the 3,700 or so built from eight regional church calendars were
compared with 11,335 Dec 24 entries exported that day. The differences are in `worker/src/kirchen-times-de.js` (184 churches, 32 of them from the calendars of Erzbistum Köln and five northern church districts: moved,
added, no longer listed, one cancelled) and use the same code as below.

`worker/src/kirchen-times.js` corrects nine church pages, and the pages that repeat their times, after a comparison of all 219 pages
that use kirche-mv.de with that site's own export (the "csv" link under its day listing: name, time, church, town). 198 matched for
Dec 24, 9 have only Christmas Day services. Only Dec 24 was compared. An entry whose old times are no longer on the page does nothing.
Test: `node --no-warnings worker/test/kirchentimes.test.mjs`.

## Dec 24 2026: France and the UK checked against today's calendars

`worker/src/eve-times.js` (code) and `worker/src/eve-times-data.js` (one line per church that differs). France: 3,698 pages compared
with messes.info, asked per postcode for the 24th and 25th (`/horaires/<postcode> noel 24-12-2026`). UK: 611 pages compared with
their achurchnearyou.com events list. It runs before the church layer, so UK pages in the New York design are built from the
corrected post; `eveTimesNote` adds the note there.

### Dec 24 2026, later: Sweden, the US, Canada and churches in the wrong town
- `eve-times-data.js` also holds Sweden (compared with svenskakyrkan.se) and US and Canadian churches whose own page gives other times today. `tongueOf` reads each American page's zone and way to write a time.
- `church-wrong-town.js`: 64 churches filed under a town of the same name in another state (Arlington, Virginia in the Arlington, Texas guide). They leave the wrong guide, and their page gets the right town and time zone. A card with no page of its own is dropped when its address names the same town in another state (`away` in `eve-from-page.js`).
- `rightZone` in `eve-times.js`: 18 Canadian pages outside British Columbia that said Pacific Time.
- `tools/ce/out/dec24-fixes.sql`: the four churches whose times come from the database.

### Dec 24 2026, second US pass (7:30 AM Pacific)
- Every US and Canadian church page with Dec 24 times was read again: source page, home page and the Christmas pages it links to. Pages that need a browser were opened in one; sites that refuse automated visits were checked through search results.
- `MISPLACED` in `church-wrong-town.js`: churches whose address had been looked up by name alone and came back as another church. A page whose address ends in ", United States" came from that lookup: check it against the church's own site before trusting it.
- Calendars that draw times in the visitor's own time zone (Church Center, Google Calendar embeds) can look hours off when read by a machine. Check the zone before correcting.
