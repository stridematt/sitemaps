# Christmas Eve services: handoff (state on December 7, 2026)

Read this, then pick a task from "Open work" at the bottom, claim it (see [parallel-work.md](parallel-work.md)), and
go. Everything you need is in the repo: the data, the renderers, the build, the tests and the audit tools. The long
reference is [docs/christmas-eve-services-system.md](../christmas-eve-services-system.md) (lessons 1 to 48); this file is
the map and the recipes.

## 1. What exists

```
/christmas-eve-services-near-me                         hub (Squarespace)
  /christmas-eve-services/united-states                 country (Squarespace)
    /christmas-eve-services/new-york                    New York state page        Worker-built (renderState)
      /christmas-eve-services/new-york-ny               New York City guide        Worker-built (renderGuide)
        /christmas-eve-services/new-york-ny-catholic    tradition page             Worker-built
        /christmas-eve-services/new-york-ny-episcopal   tradition page             Worker-built
        /christmas-eve-services/brooklyn-ny             Brooklyn guide (+ -catholic, -baptist)
        /christmas-eve-services/bronx-ny                Bronx guide
          /churches/<church>-new-york-ny                church page                Worker-built (renderChurch)
```

Every Worker-built page is the Squarespace page with its body replaced by the Worker (`applyChurchPage`). The
Squarespace post must exist (a blank post is enough). The title, H1 (in the night-sky banner), description, canonical,
og tags, schema and body all come from the database.

### NYC status

| What | Count | Notes |
|---|---|---|
| Churches with confirmed 2026 times on the NYC guide | 33 | 74 services; Manhattan, Brooklyn, Queens, Bronx |
| Church pages (own URL) live and indexable | 23 | list in section 6; Calvary-St. George's released in #689 |
| Church pages held (noindex) on purpose | 3 | Christ Church NYC (87th St) and Prince of Peace: no 2026 times; duplicate SASFX page redirects |
| Churches on guides with no page of their own | 10 new | St. Patrick's Cathedral, St. Francis of Assisi, St. Francis Xavier, St. Vincent Ferrer, St. Catherine of Siena, St. Peter's (Barclay St), Holy Name of Jesus, Immaculate Conception Astoria (Queens), Immaculate Conception Melrose and Holy Rosary (Bronx) |
| "Not posted yet" on the NYC guide | 14 | plus 64 on the Bronx guide and 90 on Brooklyn's |

Merged pull requests, in order: #658 uniqueness rule, #669 NYC design/SEO/schema, #670 release to Google, #672 Brick
fix, #674 guide banner, #679 phone and desktop design pass, #685 wider NYC (parishes, Bronx, Queens, midnight Mass, state
page, "Starting soon"), #689 Calvary indexed, #691 breadcrumbs.

**Database loads.** Each merge that changes `tools/ce/out/*.sql` needs Matt to run the load. Do not assume it ran:
check the live page (section 7). The loads for #685 and #691 are:

```
cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/ce/out/new-york-ny.sql --yes && npx wrangler d1 execute rally-events --remote --file tools/ce/out/bronx-ny.sql --yes && npx wrangler d1 execute rally-events --remote --file tools/ce/out/profiles.sql --yes
```

### Scheduled tasks already set up (Matt's account)

- `NYC Christmas Eve times recheck (Dec 15)`, Dec 15 9:43 AM Pacific, id `trig_01Ly9cxwkLKhCaSL9sDi6TV2`
- `NYC Christmas Eve times recheck (Dec 21)`, Dec 21 9:43 AM Pacific, id `trig_01QQm6ngyRTyfSAThx6tFvnM`

Each one rechecks every overlay source, adds newly posted churches, opens a PR and reports with the load command. If
you do the same work by hand before then, say so in your claim so the scheduled run does not duplicate it.

## 2. File map

### Data (the truth)

| File | What it is | Who edits it |
|---|---|---|
| `tools/ce/data/overlays/<city>.json` | Hand-verified times per church: `sources`, `services`, `church` facts, `verified_on`. `"new": true` adds a church that has no page and is in no guide. A service can carry `"lang"` (es, ko, fr, it). A 12:00 AM Mass is `date: 2026-12-25, time: 00:00`. | Research agents |
| `tools/ce/data/churches.json` | Every `/churches/*` page read from Squarespace (`extract.py`) | Generated |
| `tools/ce/data/guides.json` | Each guide's listed churches (`extract_guides.py`). Bronx added Dec 7. | Generated |
| `tools/ce/data/videos.json` | YouTube channels and videos per church (`videos_sql.py`) | Research agents |
| `tools/ce/flagship.json` | Cities; `guide_only` = Brooklyn and Bronx (a guide with its own church list, pages stay with NYC) | Rarely |
| `tools/ce/page/profiles/<church_id>.json` | The rich content of one church page: story, know, faq, also, ready, area, tradition, transit, stream, nearby | Content agents |
| `tools/ce/page/city_profiles/<city>.json` | City guide profile: events, trains, hubs, `guide_variants`, `guide_design`, `include`, `also_cities`, `boroughs`, `parent`, `crumb_name`, `crumb_title` | Rarely |
| `tools/ce/page/city_profiles/state-ny.json` | The New York state page: its 29 city guides with listed counts | Rarely |
| `tools/ce/page/enrich_nyc_rich.py` | The script that wrote most NYC profiles (kept for reference and re-runs) | Rarely |

### Built files (never edit by hand, regenerate)

| File | Made by |
|---|---|
| `tools/ce/out/<city>.sql` | `python3 tools/ce/build_sql.py --check` (all cities; keep only the ones you meant to change, see parallel-work.md) |
| `tools/ce/out/profiles.sql` | `python3 tools/ce/profiles_sql.py` |
| `tools/ce/out/videos.sql` | `python3 tools/ce/videos_sql.py` |
| `worker/deploy/rtt-hreflang.min.js` | CI only. Never commit. |

### Renderers (Worker, `worker/src/`)

| File | Key exports | What it does |
|---|---|---|
| `church-edge.js` | `loadChurchInput`, `renderChurchPage`, `applyChurchPage`, `churchLayer`, `crumbsFor`, `bannerCode`, `dropPostHeader` | Reads D1 for one church, renders, swaps the Squarespace body, keeps the night-sky banner as the one H1 |
| `church-page.js` | `renderChurch`, `renderPending`, `CHURCH_CSS`, `CHURCH_JS` (and the internal `crumbNav`) | The church page (and the "times not posted yet" page) |
| `city-guide-edge.js` | `renderGuidePage`, `renderStatePage`, `cityGuideLayer`, `tidyGuidePost`, `NYC_GUIDE` | Reads D1 for a guide or the state page; decides when the database design is on |
| `guide-page.js` | `renderGuide`, `renderState`, `GUIDE_CSS`, `GUIDE_JS` | The guide (time slots, filters, at a glance / starting soon, Christmas Day, churches by borough, FAQ) and the state page |
| `guide-watch.js` | `guideWatch`, `injectGuideWatch` | "Watch Christmas Eve live" on guides |
| `plan-core.js` | | "Add to my plan"; reads Event schema; buttons on `li.cg-card` |
| `index.js` | `RTT_REDIRECTS`, `EVE_HOLD`, `EVE_RELEASED`, `isEveSection`, `RTT_NOINDEX` | Redirects; the hold that keeps `/churches/` out of Google (`EVE_RELEASED` lists the pages let through); the review noindex list; the hooks that call `churchLayer` and `cityGuideLayer` |

### Tools

| File | Use |
|---|---|
| `tools/ce/build_sql.py --check` | Build every city's SQL, load it into SQLite, check FKs, counts, and the 80% uniqueness rule |
| `tools/ce/page/uniqueness.mjs all [--show id]` | Uniqueness scores for every church page (5-word shingles, whole visible page) |
| `tools/ce/page/compose.mjs` / `compose_guide.mjs` | One church page / one guide (or `state-ny`) as the Worker serves it, from a saved raw page |
| `tools/ce/audit/compose_nyc.sh` | Every NYC page at once into `/tmp/rv` |
| `tools/ce/audit/axe.mjs`, `overflow.mjs`, `shot.mjs` | Accessibility, sideways scroll and tap targets, screenshots (see `tools/ce/audit/README.md`) |
| `worker/test/*.test.mjs` | `church`, `guidepage`, `guidewatch`, `uniqueness`, `evehold`, `noindex`, `plan*` are the Christmas Eve ones |

## 3. Recipes

### A. Add a church that has posted its times (no page of its own)

1. Read the times on the church's own site. If the schedule is an image, open it in a browser and read it. Note the
   URL and today's date.
2. Get the address, geo and phone from Google Places (places_search) or the church's site.
3. Add an entry to `tools/ce/data/overlays/<city>.json` under `churches`:
   ```json
   "st-example-church-new-york-ny": {
     "new": true,
     "sources": [{"url": "https://church.org/christmas", "note": "Read Dec 7, 2026: the parish Christmas schedule"}],
     "services": [
       {"date": "2026-12-24", "time": "16:00", "end": null, "name": "Christmas Eve Family Mass", "tags": ["family"], "note": null},
       {"date": "2026-12-25", "time": "00:00", "end": null, "name": "Midnight Mass", "tags": ["communion"], "note": "Carols from 11:30 PM"},
       {"date": "2026-12-25", "time": "10:00", "end": null, "name": "Christmas Day Mass in Spanish", "tags": [], "note": null, "lang": "es"}
     ],
     "church": {"name": "St. Example Church", "short_name": "St. Example", "street": "1 Example Street", "locality": "New York",
                "region": "NY", "postal_code": "10001", "lat": 40.75, "lng": -73.99, "phone": "(212) 555-0100",
                "website": "https://church.org/", "denomination": "catholic", "area": "Midtown"},
     "verified_on": "2026-12-07"
   }
   ```
   A church that is already listed on a guide (in `guides.json`) uses the slug the build gives it
   (`slugify(name) + '-' + city_id`) and no `"new"`. Tags: `family`, `candlelight`, `carols`, `communion`.
   Locality decides the borough filter (Brooklyn, Bronx, Queens names, else Manhattan).
4. `python3 tools/ce/build_sql.py --check && python3 tools/ce/profiles_sql.py`, keep only your city's `out` file.
5. Compose and look at the guide (section 4), open a PR, give Matt the load command.

### B. Give a church its own page

Needs a Squarespace post at `/churches/<church_id>` (lesson 44 in the system doc explains making one in the signed-in
admin; never type a password). Then a profile `tools/ce/page/profiles/<church_id>.json` rich enough to pass 80%
uniqueness (story, know, faq, also, ready from the church's own pages), `design='edge1'` for the church in D1, and add
its path to `EVE_RELEASED` in `worker/src/index.js` once Matt has reviewed it. Run `uniqueness.mjs all` and the church
tests.

### C. Correct a time

Edit the service in the overlay, update the church's `verified_on`, rebuild, PR, load. If the church's page has a
profile that mentions the old time (story, faq, also), fix the profile too and regenerate `profiles.sql`.

### D. Release pages to Google

A church page is indexable when (1) `ce_churches.indexable = 1` (the build sets it when there are live services), (2)
its path is in `EVE_RELEASED`, and (3) it is not in `RTT_NOINDEX`. Check all three. Then check the live response
(section 7).

### E. Turn on a guide-only city (as Brooklyn and the Bronx are)

Add it to `flagship.json` `guide_only`, extract its guide into `guides.json` (only that city, see the Python snippet in
the #685 PR description or `extract_guides.one(cid)`), add `overlays/<city>.json` and `city_profiles/<city>.json`
(`include`, `parent`, `crumb_title`, `guide_design: edge1`, and `guide_variants` only for tradition pages that exist on
Squarespace). Add the borough to `boroughs` in `city_profiles/new-york-ny.json` and to `also_cities` if its confirmed
churches belong on the NYC guide. Queens and Staten Island need a blank Squarespace post at
`/christmas-eve-services/queens-ny` (and `-staten-island-ny`) first; Matt makes those.

### F. Recheck every NYC time

The same as the scheduled tasks: every `sources` URL in `overlays/new-york-ny.json` and `overlays/bronx-ny.json`, then
the "not posted yet" churches, then the big missing parishes. See the scheduled task prompt in section 1 for the full
list.

## 4. Check your work before the PR

```
python3 tools/ce/build_sql.py --check          # FKs, counts, uniqueness 80%+
python3 tools/ce/profiles_sql.py
cd worker && for t in church guidepage guidewatch uniqueness evehold noindex; do node --test test/$t.test.mjs; done; cd ..
OUT=/tmp/rv bash tools/ce/audit/compose_nyc.sh
(cd tools/ce/audit && npm i --silent && node axe.mjs /tmp/rv/*.html && node overflow.mjs /tmp/rv/*.html)
node tools/ce/audit/shot.mjs /tmp/rv/g_new-york-ny.html 390 /tmp/rv/nyc.png      # then look at it
```

Expected axe output: one moderate `region` note per page (the site-wide Christmas Live strip). Overflow: only `done`.
Look at the screenshots at 390 and 1280. A page that passes the checks can still look wrong.

## 5. Design and content rules that are easy to break

- One H1, in the night-sky banner. Never add a visible H1 in the body; the body keeps a hidden `cp-h1 cp-vh` copy.
- The visible breadcrumb equals the BreadcrumbList: Home > Christmas Eve > United States > New York > New York City
  (> Brooklyn or The Bronx) > church.
- Midnight Mass is stored as Dec 25 00:00 and shown as "Midnight" at the end of Christmas Eve; the schema keeps the real
  start.
- Times: `fm()` gives "4:00 PM"; in sentences use `fmS()` ("midnight" lowercase).
- Titles 60 characters or less, descriptions 155 or less, led by what people search (Search Console: "christmas eve
  mass", "christmas eve services 2026", "midnight mass", "candlelight service", church name + "christmas eve").
- Catholic and Orthodox pages say Mass.
- Every Event has location with address, image, organizer, performer, and the same `@id` on the church page and the
  guide (`<guide url>#svc-<church>-<MM-DD>-<HHMM>`).

## 6. The 23 indexable NYC church pages

```
https://www.rallytakesthetrain.com/churches/calvary-church-new-york-ny
https://www.rallytakesthetrain.com/churches/cathedral-of-st-john-the-divine-new-york-ny
https://www.rallytakesthetrain.com/churches/christ-church-nyc-united-methodist-new-york-ny
https://www.rallytakesthetrain.com/churches/church-of-st-ignatius-loyola-new-york-ny
https://www.rallytakesthetrain.com/churches/church-of-the-heavenly-rest-new-york-ny
https://www.rallytakesthetrain.com/churches/fifth-avenue-presbyterian-church-new-york-ny
https://www.rallytakesthetrain.com/churches/grace-church-new-york-ny
https://www.rallytakesthetrain.com/churches/hope-church-nyc-new-york-ny
https://www.rallytakesthetrain.com/churches/marble-collegiate-church-new-york-ny
https://www.rallytakesthetrain.com/churches/saint-peters-church-new-york-ny
https://www.rallytakesthetrain.com/churches/saint-thomas-church-fifth-avenue-new-york-ny
https://www.rallytakesthetrain.com/churches/st-bartholomews-church-new-york-ny
https://www.rallytakesthetrain.com/churches/the-brick-presbyterian-church-new-york-ny
https://www.rallytakesthetrain.com/churches/the-church-of-the-holy-trinity-new-york-ny
https://www.rallytakesthetrain.com/churches/the-first-baptist-church-in-the-city-of-new-york-ny
https://www.rallytakesthetrain.com/churches/the-riverside-church-new-york-ny
https://www.rallytakesthetrain.com/churches/trinity-church-wall-street-new-york-ny
https://www.rallytakesthetrain.com/churches/west-end-collegiate-church-new-york-ny
https://www.rallytakesthetrain.com/churches/danish-seamens-church-brooklyn-ny
https://www.rallytakesthetrain.com/churches/metropolitan-baptist-church-brooklyn-ny
https://www.rallytakesthetrain.com/churches/plymouth-church-brooklyn-ny
https://www.rallytakesthetrain.com/churches/saint-augustine-saint-francis-xavier-brooklyn-ny
https://www.rallytakesthetrain.com/churches/st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny
```

## 7. Check the live site

In a browser console on www.rallytakesthetrain.com (or Claude in Chrome's javascript tool):

```js
const P = ['grace-church-new-york-ny', 'calvary-church-new-york-ny'];   // church ids
for (const p of P) { const r = await fetch('/churches/' + p + '?z=' + Date.now(), { cache: 'no-store' }); const t = await r.text();
  console.log(p, r.status, r.headers.get('x-robots-tag') || '-', /<meta[^>]+(robots|googlebot)[^>]+noindex/i.test(t) ? 'NOINDEX' : 'indexable', r.headers.get('x-rtt-church')); }
```

`x-rtt-church` is `edge` (database page), `edge-pending` (no times, noindex), `edge-review` (held for review) or
missing (Squarespace page). Guides send `x-rtt-guide: guide-edge <confirmed>/<listed>`. Church pages keep a rendered copy
for 5 minutes, so add `?z=<time>` to see a change right away.

## 8. Open work (pick one, claim it, PR it)

1. **Major parishes still not posted** (as of Dec 15): St. Malachy's (no schedule on its home page), Holy Trinity (UWS,
   only a generic holy day page), Transfiguration (Chinatown, its Christmas page still shows 2025). Recipe A. The other
   seven from the Dec 7 list were added Dec 15.
2. **Leads for the Dec 21 recheck.** The Dec 15 run stopped at its limit of 100 web pages, so most "not posted yet"
   Brooklyn and Bronx churches were covered only by a search of their own sites, not opened one by one.
   * `https://hearth-community.com/mass-times/christmas/diocese-of-brooklyn/` lists 70 Brooklyn and Queens parishes with
     2026 times. It is a list of leads, never a source: open each parish's own site and read the time there.
   * Posted, but as an image nobody has read yet: Holy Name of Jesus, Brooklyn
     (`holynamebrooklyn.com/2026/12/11/christmas-masses-at-holy-name-brooklyn/`) and Sacred Heart, Bayside
     (`sacredheartbayside-queens.org/announcements/christmas-new-year-s-mass-schedule-2026`). A full-page screenshot of
     the page reads an image schedule when the image itself will not open.
   * Not used because the year is unclear: St. Helena (a 2015 post under an undated panel), St. Brendan, Bronx (panel says
     the schedule may vary), St. Brendan, Brooklyn (a 2025 page), Lafayette Avenue Presbyterian (a 2022 event).
   * Old St. Patrick's, Holy Cross (Bronx) and St. Frances de Chantal (Bronx) come from undated "upcoming" Mass panels.
     Confirm each against a December bulletin.
   * Read again by eye: St. Patrick's Cathedral, Immaculate Conception Astoria (image schedules) and Calvary-St. George's
     (the calendar hides two services behind "+3 more"). These three still carry `verified_on` Dec 7.
   * New churches without `lat` and `lng` need them from a map listing; St. Paul the Apostle also needs its street number,
     postal code and phone.
3. **Queens and Staten Island guides**: ask Matt for blank Squarespace posts, then recipe E.
4. **Pages of their own for St. Patrick's Cathedral and other big parishes** (search demand is highest there). Recipe B;
   Matt makes the Squarespace posts.
5. **Other flagship cities on the NYC pattern** (lesson "The order that works for a new city" in the system doc).
   Chicago, Los Angeles and Boston have the most listings.
6. **Search Console follow-up** after indexing: Supermetrics `GW` queries for the NYC pages; adjust titles where the
   query and the page disagree.
