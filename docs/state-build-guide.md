# Building a state: region guides, the state flagship, weekend pages, redirects (complete guide)

Written Dec 9 2026 after Virginia was finished end to end. Follow it top to bottom and you can build the next state
(or rebuild a Virginia page) with no other context. Every command below was run for Virginia; every code example is the
real code or a trimmed copy of it. Where a step has a gotcha we hit, it is called out right there.

**Virginia, as shipped:**

| Page | Address | Holds |
|---|---|---|
| State flagship | `/virginia-events/best-christmas-activities` | its own towns (Ashland, Charlottesville, Fredericksburg, Danville and others) plus the biggest events of every other Virginia guide; title counts the whole state (225 events) |
| Region guide | `/virginia-events/northern-virginia/best-christmas-activities` | 21 towns |
| Region guide | `/virginia-events/hampton-roads/best-christmas-activities` | 9 towns (Norfolk and Virginia Beach keep their own) |
| Region guide | `/virginia-events/roanoke-blue-ridge/best-christmas-activities` | 11 towns, replaced the old Roanoke guide |
| City guides (built earlier) | `/virginia-events/richmond/...`, `/norfolk/...`, `/virginia-beach/...` | their cities |
| Weekend pages | every guide + `/this-weekend` | the state one pools every Virginia guide (113 events on Dec 12 and 13) |
| Redirects | 50 town pages, `/christmas-events/virginia`, the old Roanoke guide | 301 to the guide that took them in |
| Breadcrumbs | every Virginia event page | Christmas Events > Virginia > region or city guide > event (or Christmas Events > Virginia > event) |

Related docs: [region-guide-playbook.md](region-guide-playbook.md) (the shorter per-region playbook),
[virginia-regions.md](virginia-regions.md) (Matt's decisions and status), [weekend-page-playbook.md](weekend-page-playbook.md),
[weekend-cities/](weekend-cities/) (one file per region with its numbers), [agents/parallel-work.md](agents/parallel-work.md).

---

## 0. Words used here

- **Guide** (flagship): a Squarespace blog post at `/<state>-events/<place>/best-christmas-activities` whose body is one
  code block built by `build_region.py`. The Worker adds the live parts (title, h1, counts, hotels, Viator, Christmas Live).
- **Region guide**: a guide for an area with no old page of its own (Northern Virginia, Hampton Roads).
- **State flagship**: the guide at `/<state>-events/best-christmas-activities` (no place segment).
- **Weekend page**: `<guide>/this-weekend`, built entirely by the Worker from the guide's cards (`serveWeekend`).
- **Event page**: `/christmas-events/<slug>`, one Squarespace post per event. Event pages are **not** indexed right now.
- **Town page**: the old `/christmas-events/<town>-va` city page. After the merge they 301 to a guide.
- **Card**: one `<section class="rtt-pe-ride" id="ev-..." data-cal="...">` on a guide. Everything the Worker knows about
  an event on a guide comes from its card (`data-cal` holds name, place and the date rows).
- **Base**: the old-style address a guide is keyed by in the Worker (`/christmas-events/<key>-va`). For a region or state
  it is a placeholder that never had a page.

## 1. Standing rules (Matt) — read before anything

- Every event is checked on its host's own page: 2026 date, each session's start time, price, ages only if stated,
  address, coordinates. No 2026 date, no listing. Past events stay in the database; only listings change.
- "No price listed" is not free. Free only when the host says free. Library pages that state no fee:
  `cost='No fee listed by the library'`, `free=False`, database flag NULL.
- Never invent a fact. Never claim we attended. Never name or age the kids.
- Voice: Matt and Kelsey, plain and specific. No em or en dashes, no exclamation marks, no "magical" or "magic".
- Only guides and weekend pages are indexed. Event pages stay in `RTT_NOINDEX`. Never request indexing in Search Console.
- New pages stay held (`RTT_NOINDEX`, `FLAGSHIP_HOLD`) until Matt reviews them live; release is its own PR.
- Only add new events when a big, flagship-worthy event is missing. Otherwise use stored events.
- Matt merges PRs and runs all D1 write SQL as one command from `cd ~/sitemaps && ...`. Agents only read D1.
- Never print or search for tokens or secrets. Never `rm -rf`. No user-agent spoofing.
- One Chrome tab, reused (Matt's Squarespace admin tab). Don't open new tabs. If Matt is using the tab for something
  else, say so before navigating it away. Firecrawl costs money: use it only when the tab can't do the job.
- Don't spawn subagents unless Matt asks.
- Before starting, claim the task (`docs/agents/claims/<date>-<task>.md`, see [agents/parallel-work.md](agents/parallel-work.md)).
  Another session may be editing the same guide (one added the state page's region finder while we worked on it):
  `git fetch` and check `git log origin/main -- tools/regions/<st>/pages/` before republishing a guide.

## 2. The machinery (where everything lives)

```
Squarespace (origin)                 Cloudflare Worker rtt-hreflang (worker/src/index.js)          D1 rally-events
  guide post: one code block   --->    healer + per-request layers on every page:                     pages, page_listings,
  event posts: one code block          RTT_REDIRECTS (301s, first thing in fetch)                     events_v3, editions,
                                       MOVES (old base <-> guide, from D1 'gone'+'live' rows)         occurrences, venues,
GitHub stridematt/sitemaps             redirectLinks + crumbTidy (links and breadcrumbs)              page_detail, places
  tools/regions/<st>/  built HTML      guideSeo (title, description, counts)                           (Matt writes; we read)
  worker/              Worker code     serveWeekend (weekend pages, pool)
  docs/                                RTT_NOINDEX / FLAGSHIP_HOLD (held pages)
                                       wk-cities/<key>-va.js (per-guide settings)
```

- Pages are published by copying the built HTML from GitHub (at a commit SHA) into the Squarespace post through the
  admin API, from Matt's admin tab (`tools/regions/squarespace-publish.js`).
- The Worker caches: `MOVES` 5 minutes, weekend pages 10 minutes, pool counts 10 minutes. After any merge or publish,
  **wait about 5 minutes** before judging the live page. A new region's weekend page answers 404 for those minutes.
- D1 database id: `b02b08f8-ba97-419f-ab1c-a9c658365e96` (Cloudflare MCP `d1_database_query`, read-only use).

### Files (Virginia)

| Path | What |
|---|---|
| `tools/regions/va/ev_<key>.py` | the guide's events (cards), host-checked |
| `tools/regions/va/reg_<key>.py` | the guide's settings and prose |
| `tools/regions/va/build_region.py` | builds the guide's stored block from the skeleton |
| `tools/regions/va/skeleton/` | the skeleton (the Roanoke guide's post body) and the card template |
| `tools/regions/va/regions_nav.py` | the state guide's region finder (called by `build_region.py`) |
| `tools/regions/va/mk_evjson.py` | event JSONs for new events (`new=True`) |
| `tools/regions/evp/build_listed.py` | builds an event page from its JSON (Python 3.12) |
| `tools/regions/va/mk_region_sql.py` | SQL: the guide's page rows, new events, listings |
| `tools/regions/va/mk_fix_region.py` | SQL: stored events brought to the host checks |
| `tools/regions/va/dryrun_sql.py` | runs SQL on an in-memory copy of the schema |
| `tools/regions/va/pages/<key>-guide.html` | the built guide block (what gets published) |
| `tools/regions/va/pages/<slug>.html`, `events/<slug>.json` | new event pages and their JSON |
| `tools/regions/va/*-ledger.json`, `*-notes.md` | research notes |
| `tools/regions/va/*.sql` | every SQL file Matt ran, by region |
| `tools/regions/squarespace-publish.js` | admin-tab helpers: create and republish posts |
| `worker/src/wk-cities/<key>-va.js` | per-guide Worker settings |
| `worker/src/wk-cities/index.js` | registers them (regions and states **last**) |
| `worker/src/flagship-pages.js` | every guide path (makes it a flagship: `EXT_PAGES`) |
| `worker/src/index.js` | `RTT_NOINDEX`, `FLAGSHIP_HOLD`, `GUIDE_PARADE`, `RTT_REDIRECTS`, `VA_GUIDES`, `VA_GUIDE_NAMES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`, `guideSeo`, `serveWeekend` |
| `worker/test/wk-city-<key>-va.test.mjs` | the weekend page test for a guide |
| `docs/weekend-cities/<key>-va.md` | how that guide was built (required by `wkcity.test.mjs`) |

## 3. Plan the state

Write the split in `docs/<state>-regions.md` before building (Virginia: [virginia-regions.md](virginia-regions.md)).
Get Matt's decisions on it. One table: guide, address, which town pages it takes in. Every live town page must land in
exactly one guide. List the live town pages:

```sql
SELECT p.path, p.status, p.place_id, (SELECT count(*) FROM page_listings l WHERE l.city_path=p.path) nev
FROM pages p WHERE p.kind IN ('city','hub','region')
  AND (p.path LIKE '/christmas-events/%-va' OR p.path='/christmas-events/virginia' OR p.path LIKE '/virginia-events/%')
ORDER BY p.status, p.path;
```

Order: region guides first (each released before the next), then the state flagship, then the merge (redirects).
Existing city guides (Richmond, Norfolk, Virginia Beach) stay as they are.

## 4. Research a guide

### 4.1 Stored events in the area

```sql
SELECT p.slug, pd.real_name, pd.venue, pd.street, pd.locality, pd.postal, pd.url, ed.price_text, ed.is_free,
  (SELECT group_concat(o.date||' '||ifnull(o.start_time,'')||'-'||ifnull(o.end_time,''),'; ') FROM occurrences o
     WHERE o.edition_id=ed.edition_id AND o.date>='2026-12-09') occ, v.lat, v.lng
FROM pages p JOIN page_detail pd ON pd.slug=p.slug
LEFT JOIN editions ed ON ed.event_id=p.event_id AND ed.season=2026
LEFT JOIN events_v3 e ON e.event_id=p.event_id LEFT JOIN venues v ON v.venue_id=e.venue_id
WHERE p.slug IN ('...','...');
```

To find a town's events: `SELECT event_slug FROM page_listings WHERE city_path='/christmas-events/<town>-va'`.
Keep a ledger (`<key>-ledger.json`): `stored` (status ok / fix / omit with why) and `new`.

### 4.2 Check each event on its host's page (Chrome tab)

Navigate the one tab to the host page, then read only what you need. The javascript tool truncates output at about
1,000 characters, so extract with a pattern rather than dumping the page:

```js
// after navigating the tab to the host page
const t = (document.querySelector('main') || document.body).innerText.replace(/\s+/g, ' ');
JSON.stringify([...t.matchAll(/[^.]{0,140}(?:\d ?(?:p\.?m|a\.?m)|\$\d|closed|free|dec(?:ember)?\.? \d+)[^.]{0,120}/gi)].map(m => m[0]).slice(0, 14))
```

- Accordion FAQs are hidden from `innerText`: use `document.body.textContent` and slice from the question.
- One `browser_batch` can navigate and then run JS **on the same site only**; a second site needs a new batch.
- Pages on our own site: navigate the tab to `www.rallytakesthetrain.com` first, then `fetch('/path')` (cross-origin
  fetches fail). `fetch(p, {redirect:'manual'})` gives status 0 for a redirect; use `redirect:'follow'` and `r.url`.
- curl from the workspace gets 403 from the site; use the tab.

### 4.3 Coordinates

D1 venues often have no lat/lng. Geocode from the tab (Nominatim allows CORS; one request a second):

```js
const Q = { ginter: 'Lewis Ginter Botanical Garden', fxvc: '601 Caroline Street, Fredericksburg, Virginia' }, out = {};
for (const [k, q] of Object.entries(Q)) {
  const j = await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us&q=' + encodeURIComponent(q))).json();
  out[k] = j[0] ? [+(+j[0].lat).toFixed(5), +(+j[0].lon).toFixed(5), j[0].display_name.slice(0, 40)] : null;
  await new Promise(r => setTimeout(r, 1100));
}
JSON.stringify(out)
```

Check the `display_name`: "Lynnhaven Inlet" came back as the wrong spot; a named business on the shore fixed it.

### 4.4 Reusing another guide's cards

For the state flagship we took the big events of Richmond, Norfolk and Virginia Beach from those guides' live cards
(already host-checked) instead of re-researching. Read a card's facts from the live guide:

```js
// on www.rallytakesthetrain.com
const c = document.getElementById('ev-richmond-dominion-energy-gardenfest-of-lights'), tc = c.textContent.replace(/\s+/g, ' ');
const g = (a, b) => { const i = tc.indexOf(a); if (i < 0) return ''; const j = tc.indexOf(b, i + a.length); return tc.slice(i + a.length, j < 0 ? i + 300 : j).trim(); };
JSON.stringify({ when: g('When:', 'Where:'), where: g('Where:', '(opens'), cost: g('Cost:', 'Ages:') })
```

Region guides' own events are reused straight from their `ev_<key>.py` (see `PICKS` in `ev_va.py`).

## 5. Write the events file: `ev_<key>.py`

One dict per card. Real example (Hampton Roads):

```python
from ev_nova import days          # days(first, last, fn, skip=()) -> one row per open day; fn(weekday, 'YYYY-MM-DD') -> (start, end) or None
NO_FEE = 'No fee listed by the library'

E = [
 dict(slug='celebration-in-lights-newport-news-va',            # the event page slug (existing page, or new)
      n='Celebration in Lights at Newport News Park',           # card name (HTML entities: &rsquo; &amp;)
      town='Newport News', tag='Christmas lights', ty='lights', # ty: space-separated from santa story lights parade show crafts market outing animals history food trains
      venue='Newport News Park', street='13560 Jefferson Ave', loc='Newport News', zip='23603', lat=37.17977, lng=-76.55232,
      d=days('2026-12-09', '2027-01-01', lambda w, s: ('17:30', '22:00')),   # [date, start 'HH:MM' or '', end or '', last_date or '']
      when='Nightly through January 1, 2027, 5:30 to 10 pm',
      cost='$15 a car Monday to Thursday, $20 Friday to Sunday', free=False, ages='All ages',
      body=['A drive-through light show ...', 'Admission is by the car ...'],   # 1 to 2 paragraphs, facts only
      tip='Monday to Thursday is $5 less a car than the weekend.',
      host=('Newport News Parks and Recreation', 'https://nnparksandrec.org/'),
      src='https://nnparksandrec.org/event/celebration-in-lights/2026-11-26/', signup='Pay by the car'),
 # new=True for an event that gets a new event page (default False)
]
for _e in E: _e.setdefault('new', False)
```

**Date rows (`d`) decide the weekend page. Get them exactly right:**
- One row per open day when the schedule has gaps (`days()` with `None` for closed days, `skip=` for closures).
- Never a range row that **starts in the future** (`['2027-01-06','','','2027-01-31']`): the weekend schema used its
  start date. A range that started in the past is fine (Legendary Santa `['2026-11-27','','','2026-12-24']`).
- Two sessions on one day: two rows (`[d,'14:00','',''], [d,'19:00','','']`).
- Unknown start time: `''`, never a guess.
- Comment at the top: what was left off and why.

## 6. Write the guide settings and prose: `reg_<key>.py`

```python
from ev_hr import E
R = dict(key='hampton-roads',                       # -> place US-VA/hampton-roads, base /christmas-events/hampton-roads-va
         lat=36.95, lng=-76.55,                     # the region's middle (place row)
         path='/virginia-events/hampton-roads/best-christmas-activities',
         name='Hampton Roads', short='Hampton Roads', say='Hampton Roads', **{'in': 'in Hampton Roads'},
         h1='Christmas Events in Hampton Roads for Kids (2026)',      # the Worker rewrites title, h1 and description live
         seo_title='Hampton Roads Christmas Events for Kids 2026',     # stored fallbacks (Squarespace SEO fields)
         seo_desc='...',
         towns=[...],                               # "Also in this guide" jump links, in order
         picks=[12 slugs],                          # "Biggest Christmas events" box, in order
         nb=[(path, label), ...],                   # nearby-guides strip: link GUIDES, never town pages a guide took in
         faq_events=[8 slugs])
# State flagship only: around='across Virginia', area='Virginia', state=True  (see section 12)
LEDE = '...'                                        # 3 to 4 sentences, specific events, ends "We checked every one on its host's page ..."
WHO = [(label, html), x3]; HOW_H, HOW = '...', [3 html bullets]; BIG_P = '...'
TRAIN_LINKS = [(path, label), ...]; EVE = '...'; FOUND_WHERE = 'in A, B and C'
DAYS_H, DAYS_P = '...', '...'
DAYS = [dict(k='kids', who='With the kids', ti='...', lede='Saturday, December 12, ...',
             stops=[('8 am', '<slug or empty>', 'Stop name', 'One line.'), ...], x=f'Alternative with <a href="#{cid("<slug>")}" data-card="">...</a>'), ...]   # kids, family, couple
TR_H, TR_P = '...', '...'
TRAINS = [dict(k='near', who='Still running', ti='...', lede='...', rows=[(when, path, name, town, note), ...]),
          dict(k='gone', who='Sold out for 2026', ...)]
TR_X = '...'; BREAK_H, BREAK_P, BREAK = '...', '...', [(heading, [(slug, note), ...]), ...]   # Dec 26 to 30
CALM_P, CALM = '...', [(heading, [(slug, note), ...]), ...]   # sensory-friendly / small and short
NEAR = [(path, label), ...]
HIST = dict(h='...', lede='...', steps=[(year, title, text) x4], today=[(name, text) x5], kid='one paragraph for kids')
HIST_FAQ = [(question, answer_html) x6]; EXTRA_SQL = []
```

Every link in the prose must answer 200. Check them from the tab:

```js
const ps = ['christmas-eve-services/williamsburg-va', 'christmas-events/williamsburg-va', 'museums/train-museums-virginia'];
const out = []; for (const p of ps) { const r = await fetch('/' + p, { redirect: 'manual' }); out.push(r.status + ' ' + p); } out.join('\n')
// 200 = page, 0 = redirect (fine for links the Worker rewrites), 404 = remove the link
```

## 7. SEO from Search Console (Supermetrics)

Supermetrics source `GW`, account `sc-domain:rallytakesthetrain.com`, `report_type` `STANDARD`. Two pulls per guide:

```json
{ "ds_id": "GW", "ds_accounts": "sc-domain:rallytakesthetrain.com", "fields": "query,impressions,clicks,position",
  "date_range_type": "last_28_days", "settings": {"report_type": "STANDARD"},
  "filters": "query =~ (hampton|williamsburg|newport news|chesapeake|suffolk|christmas town|grand illumination)", "max_rows": 200, "compress": true }
```
```json
{ "ds_id": "GW", "ds_accounts": "sc-domain:rallytakesthetrain.com", "fields": "page,impressions,clicks,position",
  "date_range_type": "last_28_days", "settings": {"report_type": "STANDARD"},
  "filters": "query =~ (light up the tracks|legendary santa|gardenfest|garden of lights)", "max_rows": 40, "compress": true }
```

The second (by page) tells you which of **our** pages already win a query. Don't make a new guide lead with an event
whose own page or another guide already ranks: that competes with ourselves (Light Up the Tracks' event page had
1,222 impressions and 81 clicks at position 4, so the state guide leaves it out of its description).

How the data maps to settings (section 9): parades 14% or more of impressions with parades still to come ->
`GUIDE_PARADE` (+ `paradeLocal`, `paradeFirst`); a dominant non-parade intent -> `guideWord` ("Lights"); no clear
intent -> no `guideWord` (the title uses events, activities, kids, free, the best-clicked words site-wide); the events
people search by name -> `demand`; the guide's headline event -> `landmark`; a **different** headline for the weekend
page -> `wkLandmark`; names that already rank elsewhere -> `guideSkip`. The guide and its weekend page must lead with
different events. Check the result with the script in section 8.3 before publishing.

## 8. Build

### 8.1 The guide

```bash
cd tools/regions/va
python3 -B build_region.py reg_hr /tmp/hr.html pages/hampton-roads-guide.html
# prints: Hampton Roads: 45 events (13 free, 32 paid), 13853 words, 822 KB / voice issues: [] | exclamations: 0 / stored block ...
grep -c Roanoke pages/hampton-roads-guide.html     # 0, or only real Roanoke links: the skeleton is the Roanoke guide
```

`build_region.py` takes the Roanoke guide's body (`skeleton/roanoke-guide-body.html`) and rewrites it: cards, top picks,
day plans, trains, break week, calm list, history, FAQ, JSON-LD, share data. Every region-specific string in the
skeleton is replaced (`ROA()`, the share popup's per-event data `D.ev`, hashtag, placeholders). After any change to
`build_region.py`, rebuild **every** guide and check the others did not change:

```bash
for r in "reg_hr hampton-roads" "reg_nova northern-virginia" "reg_va virginia" "reg_br roanoke-blue-ridge"; do set -- $r
  python3 -B build_region.py $1 /tmp/x.html /tmp/x-$2.html >/dev/null && cmp -s /tmp/x-$2.html pages/$2-guide.html && echo "same $2" || echo "CHANGED $2"; done
```

### 8.2 New event pages

```bash
cd tools/regions/va
python3 -B mk_evjson.py reg_va                       # writes events/<slug>.json for every new=True card
cd ../../..
python3.12 tools/regions/evp/build_listed.py tools/regions/va/events/<slug>.json   # -> tools/regions/evp/out/<slug>/page.html, meta.json
cp tools/regions/evp/out/<slug>/page.html tools/regions/va/pages/<slug>.html
cp tools/regions/evp/out/<slug>/meta.json tools/regions/va/pages/<slug>.meta.json
```

`meta.json` has the post title, slug, SEO title and description to publish with.

### 8.3 Check the guide's live title and description before publishing

```js
// /tmp/gseo.mjs  (node /tmp/gseo.mjs tools/regions/va/pages/<key>-guide.html <guide path>)
import { readFileSync } from "node:fs";
import { loadAllMoves, freezeClock } from "/home/claude/sitemaps/worker/test/lib/wkfixture.mjs";
const M = await import("/home/claude/sitemaps/worker/src/index.js");
await loadAllMoves(); freezeClock();
const [f, path] = process.argv.slice(2), U = "https://www.rallytakesthetrain.com" + path;
const html = `<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body>${readFileSync(f, "utf8")}</body></html>`;
const g = M.guideSeo(html);
console.log((g.match(/<title>([^<]*)/) || [])[1]); console.log((g.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
```

The description says "in this city" in this harness (no page around it); live it says the place.
The wk-cities file must be registered first (section 9) or `S` is empty.

## 9. Worker settings: `worker/src/wk-cities/<key>-va.js`

Full annotated example (Hampton Roads, trimmed):

```js
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/hampton-roads-va",          // placeholder: the SQL adds a 'gone' row here and a 'live' row at the guide (same place_id)
  guide: "/virginia-events/hampton-roads/best-christmas-activities",
  stay22: { lat: "37.0871", lng: "-76.4730", v: "Newport News, Hampton Roads", c: "hampton-roads-this-weekend-map" },
  short: "Hampton Roads",   // FAQ questions "in X this weekend" (14 characters at most)
  seo: "Hampton Roads",     // titles
  inName: "Hampton Roads",  // "Christmas Events in X Today and This Weekend"
  say: "Hampton Roads", placeWord: "region",     // "state" for a state flagship (its description then says "across")
  footer: { stayH, stayP, todoH, todoP, todoTerm: "Williamsburg, Virginia", state: "-va", stateName: "Virginia",
            links: [[path, title, note], ...] },  // every link checked live
  demand: /parade|grand illumination|celebration in lights|.../i,   // events people search by name, ranked after the landmark
  guideWord: "Lights",                            // season title word when there's no parade still to come; omit for no word
  paradeLocal: /williamsburg|yorktown|.../,       // a parade in any of these towns counts as local (GUIDE_PARADE)
  paradeFirst: [/suffolk/i, /smithfield/i],       // the parades to name first, in order
  guideSkip: /.../i,                              // names left out of the guide description (they rank on their own pages)
  wkLandmark: { name: "Newport News Park Lights", re: /celebration in lights/i, main: /celebration in lights/i },  // weekend page's lead
  landmark: { name: "Busch Gardens Christmas Town", re: /christmas town at busch gardens williamsburg/i, main: /.../i, tip: "..." },   // guide's lead + FAQ
  areas: (pc, loc) => { const z = zip(pc); if (inR(z, "23185", "23188")) return "Williamsburg, Yorktown and Poquoson"; /* ... */ return "Newport News and Hampton"; },
  order: ["Williamsburg, Yorktown and Poquoson", "Newport News and Hampton", "..."], unit: "area",
  hub: "suffolk-va",        // Christmas Live city for the live-videos block
  lat: 36.95, lng: -76.55, r: 0.75,   // offers (Viator, FareHarbor) within r degrees; r is 1 at most (wkcity test)
  city: "Hampton Roads", metro: "norfolk", state: "/christmas-events/virginia",
  // pool: [bases]          // state flagship only: other guides whose cards its weekend page and counts include (section 12)
  hood: (pc, area) => area,
  intro: [`200 to 700 characters`, `200 to 700 characters`],   // wkcity test checks the lengths
  stay: { "<area>": "<Viator/Stay22 term>", ... }, stayCity: "Williamsburg, Virginia",
  around: `Getting around: ... <a href="https://www.gohrt.com/" rel="noopener">Hampton Roads Transit</a> ...`,
};
```

Naming gotchas (each one broke a test or a description):
- `landmark.name` / `wkLandmark.name` made only of generic words ("Celebration in Lights") is dropped by `mdPlainName`:
  add a place word ("Newport News Park Lights").
- A landmark name that appears on another city's page fails the FAQ leak check in `wkfixture.mjs` (Richmond's page
  says "Christmas Town at Busch Gardens Williamsburg"): use the searched form ("Busch Gardens Christmas Town").
- Names over ~40 characters don't fit the 158-character description; the renaming only applies when the card name is
  longer than `name`.

Register it, **last** in the list (a guide added mid-list shifts other cities' wording and breaks uniqueness tests):

```js
// worker/src/wk-cities/index.js
import hamptonRoadsVa from "./hampton-roads-va.js";
// ...
export default [ /* ...every city... */ roanokeBlueRidgeVa, northernVirginiaVa, hamptonRoadsVa, virginiaVa ];
```

Then in the same PR:

```js
// worker/src/flagship-pages.js
  "/virginia-events/hampton-roads/best-christmas-activities",

// worker/src/index.js
var RTT_NOINDEX = new Set([
  // Dec 9 2026: Virginia region guide Hampton Roads and its weekend page, held until Matt reviews them
  "/virginia-events/hampton-roads/best-christmas-activities", "/virginia-events/hampton-roads/best-christmas-activities/this-weekend",
  "/christmas-events/<each new event page>",
  ...
var FLAGSHIP_HOLD = new Set(["/virginia-events/hampton-roads/best-christmas-activities"]);
// only when parades lead the area's searches:
var GUIDE_PARADE = new Set([ ..., "/virginia-events/hampton-roads/best-christmas-activities", ... ]);
```

The weekend test (copy an existing one and change the events and assertions):

```js
// worker/test/wk-city-hampton-roads-va.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
const BASE = "/christmas-events/hampton-roads-va";
await loadAllMoves(); freezeClock();   // the clock is Dec 9 2026 1 pm Eastern; the weekend is Dec 12 and 13
// [id, slug, name, calendar rows, free, when text, startDate, endDate, ZIP, locality, region]
const EV = [["hr-a", "celebration-in-lights-newport-news-va", "Celebration in Lights at Newport News Park",
  [["2026-12-12", "17:30", "22:00"], ["2026-12-13", "17:30", "22:00"]], false, "Nightly through January 1, 2027", "2026-12-12T17:30:00-05:00", "2027-01-01", "23603", "Newport News", "VA"] /* 8 events */];
const p = commonChecks(assert, BASE, EV);
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.areas("23185", "Williamsburg"), "Williamsburg, Yorktown and Poquoson");
assert.match(p, /<h1 class="rtt-wk__h1">\d+ Christmas Events in Hampton Roads Today and This Weekend \(Dec 12 and 13\)<\/h1>/);
{ const dsc = (p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ""; assert.ok(/like Newport News Park Lights/.test(dsc), "weekend lead: " + dsc); }
console.log("ok   Hampton Roads this-weekend page");
```

And `docs/weekend-cities/<key>-va.md` (the `wkcity` test requires it), plus the test name in the `docs/AGENTS.md` row.

Run before every PR:

```bash
cd worker
for t in test/wk-city-*.test.mjs test/wkcity.test.mjs test/flagship.test.mjs test/wkmove.test.mjs test/wkpool.test.mjs test/wkpoolseo.test.mjs test/varedirects.test.mjs; do
  timeout 300 node $t >/dev/null 2>&1 || echo "FAIL $t"; done
```

Known to fail on `main` before this work (not ours): `evmove`, `heal`, `moves`, `pageswr`, `sqsp`, `viator`, and
`test/test.mjs`. If one of these fails, run it on `main` (`git stash`) to confirm before chasing it.

## 10. SQL

```bash
cd tools/regions/va
python3 -B mk_region_sql.py reg_hr 99028 hr-region.sql     # <first new event number>; prints the next free number
python3 -B mk_fix_region.py ev_hr hr-fixes.sql              # stored events only (new=False)
python3 -B dryrun_sql.py ev_hr hr-region.sql hr-fixes.sql   # must print "ok" for each file
```

- `mk_region_sql.py`: place `US-VA/<key>`, a `gone` row at `/christmas-events/<key>-va`, a `live` `main` row at the guide
  (same place, so `MOVES` joins them), new events (venue, event, 2026 edition, occurrences, event page, page_detail)
  numbered from the number you pass, and listings for every card. Record the next free number in
  `region-guide-playbook.md` (after the Alabama state guide: **RTT-0099036**).
- `mk_fix_region.py`: for each stored card: venue and coordinates, edition dates (keeps an earlier start), price text,
  source, free flag (1 host says free, 0 a $ price, NULL none), page_detail, and the coming dates (future rows the host no
  longer lists are deleted, the checked rows inserted; past rows are never touched).
- Never overwrite an existing SQL file another guide's run used (`va-fixes.sql` was Virginia's earlier batch; the state
  guide's is `va-state-fixes.sql`). Matt may already have run it.
- For a guide whose cards include other guides' events (the state flagship), pass a filtered module
  (`ev_va_fix.py`) so `mk_fix_region.py` touches only its own towns' events.

The command for Matt, always in this form:

```
cd ~/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/regions/va/hr-region.sql --yes && npx wrangler d1 execute rally-events --remote --file tools/regions/va/hr-fixes.sql --yes
```

## 11. PR, publish, check, release

### 11.1 PR (GraphQL is blocked: use the REST API)

```bash
git checkout -b va/hampton-roads && git add -A docs tools/regions/va worker && git commit -m "..." && git push -u origin va/hampton-roads
gh api repos/stridematt/sitemaps/pulls -f title="..." -f head=va/hampton-roads -f base=main -f body="..." --jq .html_url
# conflicts after another merge:
git fetch origin && git rebase origin/main   # keep both sides of doc notes; rerun tests; git push -f
gh api repos/stridematt/sitemaps/pulls/<n> --jq '[.mergeable,.mergeable_state]'
```

Commit messages end with the attribution lines your session's system reminder gives; PR bodies too.

### 11.2 Publish (after Matt merges and runs the SQL)

In Matt's admin tab (`https://rally-takes-the-train-site.squarespace.com/config/pages`), paste
`tools/regions/squarespace-publish.js` into the javascript tool, then:

```js
const SHA = '<merge commit sha from: git rev-parse HEAD on main>';
JSON.stringify([
  await RRP.createGuide({ templatePath: '/virginia-events/northern-virginia/best-christmas-activities', urlId: 'hampton-roads/best-christmas-activities',
    title: 'Christmas Events in Hampton Roads for Kids (2026)', seoTitle: R_seo_title, seoDescription: R_seo_desc,
    excerpt: '<p>45 Christmas events for kids in Hampton Roads for 2026, ...</p>', file: 'tools/regions/va/pages/hampton-roads-guide.html', sha: SHA }),
  await RRP.createEvent({ slug: '<slug>', title: '<post_title>', seoTitle: '<seo_title>', seoDescription: '<seo_description>',
    file: 'tools/regions/va/pages/<slug>.html', sha: SHA }),
])
// later changes to a guide: await RRP.republish('/virginia-events/hampton-roads/best-christmas-activities', 'tools/regions/va/pages/hampton-roads-guide.html', SHA)
```

- The state flagship's `urlId` is `best-christmas-activities` (no place segment).
- Never set `excerpt.raw` (Squarespace answers 400).

### 11.3 Live check (wait about 5 minutes first)

```js
// on www.rallytakesthetrain.com
const chk = async (p) => { const r = await fetch(p + '?v=' + Date.now(), { cache: 'no-store' }); const t = await r.text(); const d = new DOMParser().parseFromString(t, 'text/html');
  const g = [...d.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => { try { const j = JSON.parse(s.textContent); return j['@graph'] || [j]; } catch (e) { return []; } });
  const bc = g.find(x => x['@type'] === 'BreadcrumbList');
  return { status: r.status, robots: r.headers.get('x-robots-tag'), meta: (d.querySelector('meta[name=robots]') || {}).content, title: d.title,
    desc: (d.querySelector('meta[name=description]') || {}).content, h1: (d.querySelector('h1') || {}).textContent?.replace(/\s+/g, ' ').trim(),
    events: new Set(g.filter(x => x['@type'] === 'Event').map(x => x.name)).size, bc: bc && bc.itemListElement.map(x => x.name).join(' > '),
    hotels: !!d.getElementById('hotels'), roanoke: (t.match(/Roanoke/g) || []).length }; };
JSON.stringify([await chk('/virginia-events/hampton-roads/best-christmas-activities'), await chk('/virginia-events/hampton-roads/best-christmas-activities/this-weekend')], null, 1)
```

Expect while held: `robots` `noindex, follow`. The guide's Event count can be higher than its cards (an Event per date
for multi-date events); compare unique names. The title count is upcoming events only, so it drops as events pass.
Also check the page at 390 px wide (an iframe in the tab; resizing the window does not work in that Chrome).

### 11.3b Phone check (before asking Matt to review; Dec 9 2026, after his Alabama phone testing)

Matt tests every new guide on his phone. Run this first, on the guide and its weekend page, on fresh loads at 390px, three
times each (the result depends on timing). It is the script from the phone review
([agents/reviews/2026-12-09-alabama-state-guide-mobile.md](agents/reviews/2026-12-09-alabama-state-guide-mobile.md)),
extended to count overflow and text under 12px. Navigate the tab to `https://www.rallytakesthetrain.com/robots.txt` first
(same origin, nothing else on the page), define `run`, then call it one page per javascript call (each takes about 30 s):

```js
window.run = async function (path) {
  document.body.innerHTML = '<iframe id="ph" src="' + path + '?r=' + Date.now() + '" style="width:390px;height:844px"></iframe>';
  const f = document.getElementById('ph'); await new Promise(r => f.onload = r);
  const w = f.contentWindow, d = w.document; await new Promise(r => setTimeout(r, 5000));
  let cls = 0; const big = [];
  new w.PerformanceObserver(l => l.getEntries().forEach(e => { cls += e.value; if (e.value > 0.05) big.push(Math.round(w.scrollY) + ':' + e.value.toFixed(2)); })).observe({ type: 'layout-shift' });
  for (let y = 0; y < d.documentElement.scrollHeight; y += 100) { w.scrollTo(0, y); await new Promise(r => w.requestAnimationFrame(() => setTimeout(r, 30))); }
  const wide = [...d.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > 392 || b.left < -2) && w.getComputedStyle(e).position !== 'fixed' && !e.closest('iframe,[aria-hidden=true],.rtt-wk__xs,.swiper,[class*=scroll],[class*=rail]'); }).length;
  const small = [...d.querySelectorAll('body *')].filter(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return false; const cs = w.getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || e.offsetParent === null) return false; return parseFloat(cs.fontSize) < 12; }).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ':' + w.getComputedStyle(e).fontSize);
  return { cls: +cls.toFixed(2), big: big.slice(0, 5), wide, small: [...new Set(small)].slice(0, 8) };
};
JSON.stringify(await run('/alabama-events/best-christmas-activities'))
```

Pass: `cls` under 0.1 on every run, `wide` 0, `small` empty. What it found on the Alabama pages, and the fix:

| Found | Where | Fix |
|---|---|---|
| The guide jumped while scrolling (CLS 0.17 to 3.68): "What's on today and this weekend" opened itself on scroll, adding about 3,141px | shared fold bar (`foldBar` auto-open, PR #783) | #927: the box is open in the HTML from the start |
| Labels at 9 to 11.5px | sitewide injected styles beating `rtt-min12`; `.rtt-kwx__wear i` | #927: `MIN_TEXT_STRONG`, 12px |
| Section bar's first and last dots half off the screen | `.rhj__track` inset | #927: 6px inset on phones |
| "Watch live" pill on every weekend page at 11.5px | `.rtt-ag__w` in `index.js` | 12px (Dec 9, this guide's follow-up; `mintext.test.mjs` checks it) |

Rules that come out of it, for every new guide: nothing opens, grows or inserts itself while the reader scrolls (render
it open, or reserve its height); widgets that load later get their height reserved; check computed font sizes, not the
CSS you wrote (injected sitewide styles win with `!important`); fixed bars stay fully inside 390px. After the fixes all
three Alabama guides and their weekend pages measured CLS 0, no overflow, nothing under 12px.

### 11.4 Release (after Matt approves, its own PR)

Event pages are never released, new or old: they stay in `RTT_NOINDEX` for good (Matt, Dec 9 2026: Google's scaled content policy). Only guides and their weekend pages get indexed.

```js
// worker/src/index.js: remove the guide and /this-weekend from RTT_NOINDEX (event pages stay), and the guide from FLAGSHIP_HOLD
var FLAGSHIP_HOLD = new Set([]);
```

Note it in `docs/weekend-cities/<key>-va.md` and `virginia-regions.md`. After the merge, check `robots` is `null` and
the meta has no `noindex` on both pages. Hand Matt the two URLs. Never request indexing.

## 12. The state flagship (what is different)

- **Address with no place segment** (`/virginia-events/best-christmas-activities`). `wkcity.test.mjs` accepts it; the
  Worker's routing works through `MOVES` like any guide. Place `US-VA/virginia` (a city-kind place of its own) so it
  never collides with the `US-VA` state row.
- **Its cards** (`ev_va.py`): its own towns' events, plus the biggest events of the other guides (their cards reused),
  plus `PICKS` from each region guide. 38 cards.
- **`reg_va.py`**: `state=True, around='across Virginia', area='Virginia'`. In `build_region.py` this gives "across
  Virginia" instead of "in and around Virginia", "Virginia Christmas events" instead of "Virginia-area", a three-step
  breadcrumb (Home > Christmas Events for Kids > Virginia), a back link to the national hub, a pointer to the region
  guides, and leaves out (Matt) the sign-up gate panel, the December calendar, the town search and the "Looking further
  afield" list. `regions_nav.py` adds the region finder under the lede.
- **Weekend page pools every guide** (`pool` in `virginia-va.js`): `serveWeekend` fetches the other guides' pages and
  `wkPoolMerge` adds their cards (hidden) before the weekend page is built; each event once (same event page or card id);
  other guides' past cards left out.

```js
pool: ["/christmas-events/richmond-va", "/christmas-events/northern-virginia-va", "/christmas-events/hampton-roads-va",
       "/christmas-events/norfolk-va", "/christmas-events/virginia-beach-va", "/christmas-events/roanoke-blue-ridge-va"],
```

- **Guide title, description and h1 count the whole state**: `wkPoolCountsLoad` runs before `guideSeo` for a guide
  with `pool`, counts the pooled cards (upcoming, free), and keeps the numbers 10 minutes (memory + edge cache);
  `guideSeo` uses them when they are today's and larger than the guide's own. The page body keeps its own cards.
  The count is shared in KV for every data center. A stale one is used at once and recounted **after the page has gone
  out** (`afterPage`), with the pool guides healed as background builds (`wkPoolOthers(..., { bg: true })` marks their
  requests in `HEAL_BG`, so they wait behind every visitor's build). A recount heals every pool guide (California 19,
  about 11 s of CPU in Node), so never start one inside a visitor's build or at visitor priority. Only a guide with no
  count anywhere makes its reader wait. Test: `staterecount`.
- **SEO**: statewide queries were mostly Christmas trains (the train guide's) and the famous events already rank on
  their own pages, so: no `guideWord`, `guideSkip` for those names, `landmark` Monticello Family Holiday Tour (only on
  this page), `wkLandmark` Fredericksburg Candlelight Tour. Live: "Virginia Christmas Events 2026: 225 Activities, 104 Free".
- **Links**: the state page must link every guide in the state (intro sentence, nearby list, footer `links`).

## 13. The merge: redirects and breadcrumbs

Done after every guide is released (no 301 may point at a noindex page).

```js
// worker/src/index.js, right before `var RTT_REDIRECT_KEYS = Object.keys(RTT_REDIRECTS);`
var VA_GUIDES = {
  "/virginia-events/northern-virginia/best-christmas-activities": ["alexandria", "arlington", /* ... */ "woodbridge"],
  "/virginia-events/hampton-roads/best-christmas-activities": ["chesapeake", /* ... */ "yorktown"],
  "/virginia-events/roanoke-blue-ridge/best-christmas-activities": ["appomattox", /* ... */ "roanoke", "salem", "vinton"],
  "/virginia-events/best-christmas-activities": ["ashland", "charlottesville", /* ... */ "waynesboro"]
};
for (const [g, towns] of Object.entries(VA_GUIDES)) for (const t of towns) {
  RTT_REDIRECTS[`/christmas-events/${t}-va`] = g; RTT_REDIRECTS[`/christmas-events/${t}-va/this-weekend`] = g + "/this-weekend";
}
RTT_REDIRECTS["/christmas-events/virginia"] = "/virginia-events/best-christmas-activities";
RTT_REDIRECTS["/christmas-events/virginia/this-weekend"] = "/virginia-events/best-christmas-activities/this-weekend";
RTT_REDIRECTS["/virginia-events/roanoke/best-christmas-activities"] = "/virginia-events/roanoke-blue-ridge/best-christmas-activities";
var VA_GUIDE_NAMES = { "/virginia-events/best-christmas-activities": "Virginia", "/virginia-events/northern-virginia/best-christmas-activities": "Northern Virginia", /* every guide */ };
```

- `RTT_REDIRECTS` is checked first in `fetch` (301, query kept). `redirectLinks` rewrites every `href` and JSON-LD `url`/
  `item` on every page to the target (exact path only: `/christmas-events/salem-va` never touches
  `/christmas-events/salem-holiday-market-va`).
- `crumbTidy` (after `redirectLinks`, and on weekend pages in `serveWeekend`) names each guide step for its guide
  (`VA_GUIDE_NAMES`) and drops a step that repeats the one before. Old event breadcrumbs were Christmas Events > Virginia
  > Town; they become Christmas Events > Virginia > Region > event, or Christmas Events > Virginia > event when the town
  went to the state guide. Both the visible `ol.rvx-crumb` and the `BreadcrumbList`.
- For the next state: copy the `AL_GUIDES` block (Alabama, Dec 9) with that state's names, add its guides to
  `VA_GUIDE_NAMES` with `Object.assign`, and add the state to `GUIDE_STATE_RE` (the check `crumbTidy` runs first).
- City-flagship guides can take in suburbs too (Alabama: Birmingham and Montgomery). First add the suburbs' upcoming
  events as cards: `tools/regions/al/suburb_cards.py` builds them in the guide's own card layout (its first card is the
  template) and `tools/flagship/batch/add_cards.py` inserts them with their Event data. The stored post body is exactly
  the served `ke-gated` region, so save it whole from the admin tab after a backup (check the stored copy equals the
  served region first). Counts in the text heal themselves from the cards. Check the guide does not already list an
  event under another name (Vestavia Hills' Breakfast with Santa was already there).
- SQL (`va-merge.sql`, written from the same map): each town's events get `city_path` = their guide, the town's listings
  are copied to the guide, and the town rows (and the old Roanoke guide) become `gone`:

```sql
UPDATE pages SET city_path='/virginia-events/northern-virginia/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/manassas-va';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/virginia-events/northern-virginia/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/manassas-va';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/manassas-va' AND status='live';
```

- Change every guide's `nb` strip so it links guides, not the towns it took in; rebuild and republish those guides.
- Test: `worker/test/varedirects.test.mjs`. Live check:

```js
const out = []; for (const p of ['/christmas-events/manassas-va', '/christmas-events/ashland-va', '/christmas-events/virginia', '/christmas-events/williamsburg-va/this-weekend']) {
  const r = await fetch(p); out.push(p + ' -> ' + r.status + ' ' + r.url.replace('https://www.rallytakesthetrain.com', '')); } out.join('\n')
```

## 14. Problems we hit, and the fix

| Symptom | Cause | Fix |
|---|---|---|
| Weekend page 404 right after publishing | `MOVES` and page caches | wait 5 minutes |
| Guide title still "Today & This Weekend" and weekend page 404 about 20 minutes after the SQL ran (North Alabama) | every edge copy has to reload `MOVES`; the weekend page also needs one visit to the base so a copy is saved | wait, then open the weekend page twice (the first visit may bounce to the guide) |
| Weekend schema started an event in January | a range row starting in the future | per-day rows (`days()`) |
| Share captions had Roanoke's dates and #RoanokeChristmas | skeleton share data | `build_region.py` rebuilds `D.ev`, hashtag, placeholders from the page's cards |
| "magic" and "!" in popup copy | skeleton microcopy | replacements list at the end of `build_region.py` |
| `gh pr create` 403 | GraphQL blocked | `gh api repos/.../pulls -f ...` |
| JS tool output "[BLOCKED: Cookie/query string data]" | printed a URL with a query | print counts, statuses and paths only |
| JS tool output cut at ~1,000 characters | tool limit | regex extracts, or page through a string with `.slice(a, b)` |
| Description lost its landmark | generic name dropped by `mdPlainName` | a place word in `name` |
| FAQ leak check failed | landmark name appears on another city's page | the searched form of the name |
| "nothing from Virginia" leak check on Northern Virginia | state `short` inside "Northern Virginia" | fixture skips a name inside the page's own name |
| `wkcity` failed: guide path, `r`, intro length | state address, `r` > 1, intro < 200 | test accepts no-segment paths; `r: 1`; longer intro |
| A merged PR missed the last commit | pushed after Matt merged | follow-up PR with the missing commit (check `gh api .../pulls/<n> --jq .merged` before pushing more) |
| Squarespace 400 on create | `excerpt.raw` set | set only `excerpt.html` |
| `createGuide`/`createEvent` return 200 but nothing is created; a PUT says "Access Denied: Invalid session crumb" (Dec 9 2026) | Squarespace fails the first write after a page load with `crumbFail` and rotates the crumb cookie | `squarespace-publish.js` now retries on `crumbFail` with the crumb Squarespace returns in that answer (rereading the cookie is not enough) and returns `ok`/`error`; check `ok` and `?format=json` after every create. Signing out and in is not needed. The built-in browser works as well as Chrome |
| Overwrote an older SQL file | same name | new name (`va-state-fixes.sql`); restore the old from `main` |
| Matt's tab was on another site | he was using it | don't hijack it; Firecrawl `firecrawl_scrape` with `maxAge: 0` for a read, or ask |
| Live page had another session's changes | parallel session republished | check `git log origin/main -- tools/regions/<st>/pages/`; build from `main` |

### Another state (Alabama, Dec 9 2026)

The shared scripts in `tools/regions/va/` read the state from the region module, with Virginia's values as defaults (the
Virginia guides build byte-identical). A new state keeps its own files in `tools/regions/<st>/` and runs the shared
scripts with `PYTHONPATH`:

```python
# tools/regions/al/reg_nal.py
AL = dict(st='AL', state_name='Alabama', state_hub='/christmas-events/alabama', folder='alabama-events',
          tz='America/Chicago', off='-06:00', train=('/blog/christmas-train-ride-alabama', 'Alabama Christmas train rides'),
          evdir='<this folder>/events')          # mk_evjson.py writes the new event JSONs here
R = dict(AL, key='north-alabama', ...)           # plus, optional: afield (the "Looking further afield" paragraph),
                                                 # state_line (the state guide's rb-q line), nav (regions_nav config dict)
# tools/regions/al/ev_nal.py sets ST = 'AL' (mk_fix_region.py reads it)
```
```bash
cd tools/regions/va
PYTHONPATH=../al python3 -B build_region.py reg_nal /tmp/nal.html ../al/pages/north-alabama-guide.html
PYTHONPATH=../al python3 -B mk_evjson.py reg_nal
PYTHONPATH=../al python3 -B mk_region_sql.py reg_nal 99031 ../al/nal-region.sql
PYTHONPATH=../al python3 -B mk_fix_region.py ev_nal ../al/nal-fixes.sql
PYTHONPATH=../al python3 -B dryrun_sql.py ev_nal ../al/nal-region.sql ../al/nal-fixes.sql
grep -c 'Virginia\|, VA\|-va"' ../al/pages/north-alabama-guide.html     # 0
```

- Set the time zone: the guide's JSON-LD times and schedule time zone come from `tz` and `off`.
- A guide with fewer than three free events works (the free lists say "1 free event: ...").
- `regions_nav.apply(html, cfg)` takes a state's own region list for its state guide (see `VA` in `regions_nav.py`; Alabama passes `NAV` from `reg_al.py` as `R['nav']`).
- A state guide reuses city-flagship cards (Birmingham, Montgomery) by reading When/Where/Cost/tip from the live guide (section 4.4); their D1 editions often have no occurrences, so the date rows come from the card's own date list.
- Dec 9 2026 (Matt): weekend pages open FareHarbor in a new tab, not the in-page sheet (`WK_BOOK_JS` in `index.js`); the `/__rtt/book/` redirect still adds `rallytakesthetrain-usd`.

## 15. Checklist for the next state

1. Claim the task. Plan the split (`docs/<st>-regions.md`), get Matt's decisions.
2. Per region: ledger -> host checks -> `ev_<key>.py` -> `reg_<key>.py` -> Supermetrics -> build -> event pages ->
   SQL + dry run -> wk-cities file + registration + holds + test + doc -> PR -> (Matt merges, runs SQL) -> publish ->
   wait 5 min -> live check -> phone check (11.3b) -> Matt reviews -> release PR -> confirm indexable. Event pages are
   never released (they stay in `RTT_NOINDEX` for good).
   Search Console second pass before release (Dec 9 2026, Alabama): titles use the name people search, which may not be
   the region's name ("Huntsville", not "North Alabama"; "Mobile", not "Gulf Coast"); an event whose own page ranks
   but gets no clicks (position 9 or worse) can lead the guide; the guide and its weekend page lead with different events.
3. State flagship: same, with `state=True`, `pool`, the reused cards, the whole-state counts.
4. Merge: `<ST>_GUIDES` redirects, guide names for breadcrumbs, merge SQL, nearby strips, republish, live check.
5. Update `docs/<st>-regions.md` status, the `docs/weekend-cities/` files, and this guide with anything new.
6. Publishing (11.2): the first Squarespace write after a page load fails with `crumbFail`; `squarespace-publish.js` retries
   with the crumb in that answer. Check each result's `ok` and the page's `?format=json` status. Weekend pages open
   FareHarbor in a new tab (the `/__rtt/book/` redirect adds `rallytakesthetrain-usd`).
7. Reusing a city flagship's cards on a state guide: read When, Where, Cost and the tip from the live card (section 4.4);
   take the date rows from the card's own date list, because those events' D1 editions often have no occurrences.
