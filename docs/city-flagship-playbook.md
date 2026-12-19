# Flagship city pages: how New York City was built, and how to build any city to the same standard

New York City (`/new-york-events/new-york-city/best-christmas-activities`) is the first **flagship city page**. A
flagship goes beyond the city pages that `MD_PAGES` switches on ([city-pages.md](city-pages.md)). It is researched
event by event and written in Matt and Kelsey's voice, and every event has its own page. It has plans a parent can
follow, full schema, and links into the train, today and hub pages. It updates itself every 10 minutes, and collapsed
sections keep it short to scroll.

Los Angeles (`/california-events/los-angeles/best-christmas-activities`) was the second, on Dec 2, 2026, and Chicago
(`/illinois-events/chicago/best-christmas-activities`) the third, the same night. Everything Matt had to point out on
LA and Chicago is written into this file.

Use this file to bring any city to that standard. It covers the research standard, the sections, the writing rules,
the schema, event pages, internal links, the Worker switches, QA, and every mistake we hit on New York, so the next
city doesn't repeat them.

Related playbooks: [city-pages.md](city-pages.md) (what every city gets), [today-pages.md](today-pages.md),
[train-pages.md](train-pages.md), [train-ride-pages-playbook.md](train-ride-pages-playbook.md),
[international.md](international.md), [weekend-page-playbook.md](weekend-page-playbook.md) (the city's this-weekend
page, built after the guide), [site-search.md](site-search.md). Start at [AGENTS.md](AGENTS.md) if you are new.
Every flagship live today: [flagship-inventory.md](flagship-inventory.md) (generated).

**Where the tools are:** the batch pipeline and its research briefs are in `tools/flagship/` (see its README; they
used to live only in one session's workspace). The Houston generator every city copies is in
`tools/flagship/reference/houston/`. International page tools: `tools/intl/flagship/` (Paris), `tools/intl/frankfurt/`.
FareHarbor offers: `tools/offers/` (`scan_city.js`, `cities/<city>.json`, `build_city.mjs`).

## 0a. The short version (what a finished flagship is, and the order to build it)

1. **Address first** (section 0): the guide lives at `/<state>-events/<city>/best-christmas-activities` (U.S.) or
   `/<country>-events/<city>/best-christmas-activities` plus a local-language guide (international, section 14). The
   D1 move (`tools/moves/<city>.sql`, Matt runs it) gives the 301 from the old `/christmas-events/<slug>` page.
2. **Research every event** (section 2), only real ones with a 2026 date from the host.
3. **Write it in Matt and Kelsey's voice** (section 3; `tools/flagship/batch/VOICE.md`), in the New York anatomy
   (section 3.5), never from an old city page (Frankfurt's lesson, 14.y).
4. **Schema that matches the page** (section 4), event pages for every card (section 5), internal links (section 6).
5. **Switch it on in the Worker**: add the guide path on its own line in `worker/src/flagship-pages.js` (section 7);
   a guide with no old address also goes in `FLAGSHIP_OWN` (14.y).
6. **FareHarbor offers** for the city (`tools/offers/`, section 14.x), Matt runs the SQL.
7. **QA** (section 9), then the city's this-weekend page from [weekend-page-playbook.md](weekend-page-playbook.md).
8. Rerun `node tools/docs/build_inventory.mjs` and commit `docs/flagship-inventory.md`.

## 0b. Several flagship cities at once (one agent per city)

- **Name the cities first** and check none is already in `worker/src/flagship-pages.js`, `tools/moves/`, or an open PR
  (`gh api repos/stridematt/sitemaps/pulls --jq '.[].title'`). Open a draft PR early with the city in its title so other
  agents see it is taken.
- **Each agent touches its own files**: `tools/moves/<city>.sql`, `tools/offers/cities/<city>.json` and its SQL, its
  research folder in its own workspace, and **one line** in `worker/src/flagship-pages.js` (after the last city of the
  same state or country). Different cities land on different lines; if git still reports a conflict there, keep both lines.
- **Shared code** (`worker/src/index.js`: `FOLDS`, `MD_COUPLES`, the city hooks, `RTT_NOINDEX`, `RTT_REDIRECTS`): add
  your entry in its own line, near the same state, never by reformatting or reordering a list. Import lines at the top of
  index.js are a classic conflict (two agents adding an import after the same line): add yours in a different place, and
  when it conflicts keep both.
- **Squarespace** (publishing posts, editing the stored post, code injection) is done **one agent at a time** in Matt's
  admin tab. Publishing a new post is safe in parallel; editing the same post or the code injection box is not
  ([squarespace-code-injection.md](squarespace-code-injection.md)).
- **Before asking Matt to merge**: `git fetch origin main && git merge origin/main`, rerun all tests, confirm the PR is
  `mergeable_state: clean`. Give him each SQL command (moves, offers) as a complete command from a fresh terminal.

## 0c. What Paris and Frankfurt taught us (international flagships, details in section 14)

- **Two guides, one event list**: English at `/<country>-events/<city>/best-christmas-activities`, local language at
  `/<keyword>/<city>` (`/noel-avec-les-enfants/paris`, `/weihnachten-mit-kindern/frankfurt`). Every current event on
  both, with the same host link, dates and times, so each counts once and hreflang pairs them through the events database.
- **No two-letter language folders** in Squarespace (`/fr` fails); read a collection back after saving it.
- **Local search norms decide sections**: French parents search with the year and the place and plan Wednesday
  afternoons and school holidays; the French guide has those sections, "en amoureux", and non-breaking spaces before
  `: ; ? !`. German: "Weihnachten in der Nähe von <Stadt>", St. Nicholas, prices like `41 €`.
- **A guide with no old `/christmas-events/` address gets nothing from the Worker** until it's in `FLAGSHIP_OWN`
  (Frankfurt shipped raw on Dec 4 and Matt called it "awful").
- **Build from the New York anatomy, not an old city page**: Frankfurt inherited Paris's boxes and counts;
  `tools/intl/frankfurt/fix_nyc.py` cleaned it up. Compare the new page's `h2`s with NYC's before publishing.
- **FareHarbor in euros**: EUR listings use `asn=fhdn-eur`; one offer row on the English guide, the other language reads
  it from `offer_text` through `BA_ALIAS`. Frankfurt had no family Christmas listings (nothing kept is a valid result;
  record the scan anyway in `tools/offers/cities/<city>.json`).
- **Event pages in the other language** are built by the same builder fed local content (`tools/intl/flagship/`).
- **Publishing through the API**: `excerpt` is an object `{html, raw}`; create with empty tags and categories, then PUT.
  Long loops time out the admin tab after 45 seconds: run them as a background promise and poll.

---

## 0. URL architecture: build the city in its per-state collection first

**This comes before any research or writing.** LA was first rebuilt at its old address and had to be moved afterwards
("you didn't build it in the new blog with the new link structure"). Every flagship city lives in its state's own
collection:

| Page | Address | Notes |
|---|---|---|
| Flagship city page | `/<state>-events/<city>/best-christmas-activities` | NYC: `/new-york-events/new-york-city/best-christmas-activities`; LA: `/california-events/los-angeles/best-christmas-activities` |
| State collection | `/<state>-events` | one Squarespace blog per state, e.g. `/california-events` (collection id `6b10b06e80df1229cf5218ff`) |
| Old city page | `/christmas-events/<city>-<st>` | stays in Squarespace, but the Worker answers **301** to the new address once the database move is in |
| Today page | `/christmas-events/<city>-<st>/this-weekend` | **does not move**; keep linking it at this address |
| Event pages | `/christmas-events/<event-slug>` | **moving, city by city (Dec 8 2026, NYC first)**: `<guide>/<event-name>`, see the section at the end |
| State guide | `/christmas-events/<state>` | breadcrumb level 3 of the city page |

`<state>` is the full state name, lowercase and hyphenated (`new-york`, `california`). `<city>` is the city name
without the state code (`los-angeles`, `new-york-city`).

### 0.1 Steps (in this order)

1. **Make the state collection** if it doesn't exist. In Squarespace: Pages, *Not Linked*, +, Blog, side-by-side
   layout. Title "<State> Events", URL slug `<state>-events`.
   - The URL slug field adds its own leading slash: typing `/california-events` gave `//california-events`. Press End
     and Backspace to fix it.
   - The page name came out as "California EventsBlog": fix it in the page settings.
     Houston (Texas, Dec 2) came out as "Texas EventsBlog" with URL `/texas-eventsblog` too. Fix title, navigation
     title and slug in the gear menu (General). On a Mac select a field with **Cmd+A**, not Ctrl+A, or the new text is
     added to the old. `SaveCollectionSettings` answers 500 to a direct call, so do settings and both code boxes in the
     dialog, set the code with `CodeMirror.setValue`, and press SAVE once at the end; then read it back with
     `GetCollection` and compare it with Illinois (title, `urlId`, `categoryPagesSeoHidden`, `tagPagesSeoHidden`, both
     codes with the collection id swapped).
   - Settings: turn on "hide category and tag pages from search".
   - The settings save through `POST /api/commondata/SaveCollectionSettings`; read a collection with
     `GET /api/commondata/GetCollection?collectionId=<id>` to compare it with California's.
   - Code injection: copy the events collection's **Page Header** and **Post Blog Item** code into the new collection,
     replacing every `6ae8c64da7d5c013a6eb8e11` (the events collection id) with the new collection's id. The CSS is
     scoped by collection id, so without this the page has no styling. Copy from California (it already has the
     swap pattern): read its `headerInjectCode` and `postItemInjectCode` with GetCollection, swap California's id
     `6b10b06e80df1229cf5218ff` for the new one, open each code box in Settings › Advanced and set it with
     `document.querySelector('.CodeMirror').CodeMirror.setValue(...)` (80 KB is too long to type), then press Save.
   - **Delete the sample posts** Squarespace adds: back each one up, then `DELETE /api/content-items/<id>`. Setting
     `workflowState: 2` through the API returns 200 but does not stick, and a live sample post shows up as the city
     page's "next post" link. Check `/<state>-events?format=json` lists only real posts.
2. **Make the post**: `POST /api/content-items` into the new collection with urlId `<city>/best-christmas-activities`.
   Copy from the old post: layout, title, excerpt, SEO title and description, post code injection, featured image
   (`systemDataId` and friends) and **social image** (`seoData.seoImageId`; without it the page has no `og:image` and
   shares show no picture). The POST ignores `seoData`: send a PUT straight after with the old post's `seoData`. No tags or categories. Set **`publishOn` to today** (now) and the stored
   BlogPosting **`datePublished` to the same moment**, with the city's UTC offset (`2026-12-02T23:17:00-06:00`). Both
   must agree, or Squarespace's Article schema and our BlogPosting give Google two dates. Never keep the old post's
   date: Chicago kept Nov 26 and Google showed it as "1 week ago" the day it launched (Matt, Dec 2). Set both again on
   the day the rebuilt page goes live. Inside the stored HTML, rewrite the
   page's own old path to the new one (`/christmas-events/<old>(?![a-z0-9/-])`) and leave the today page
   (`/<old>/this-weekend`) alone.
3. **Database move**: copy `tools/moves/los-angeles.sql` to `tools/moves/<city>.sql` and change the paths, `place_id`
   and folder. It marks the old `pages` row `gone`, adds the new row (`kind city`, `role main`, `folder
   <state>-events`), repoints events' `city_path` and `page_listings`, and writes an audit row. The directory's
   `/api/city-move` only accepts the old folders, so this is run by Matt:
   `npx wrangler d1 execute rally-events --remote --file tools/moves/<city>.sql`, **from the repo root after
   `git checkout main && git pull`** (on Chicago it was first run from inside `images-worker/` and could not find the
   file).
   **Until this runs, the new page is served raw**: the Worker only builds city pages it knows, so the stored post's
   "Every <City> event has to earn its spot" and "The corgi behind this list" boxes show, a second "more events" box
   appears, and "Coming up", the confirmed count and "Past events" are missing. Check the page only after the move. Within 5 minutes the Worker 301s the
   old address and rewrites every link to it across the site (hub, state guide, home page, train guide, today page,
   sitemap).
4. **Worker** (`worker/src/index.js`, PR, merged by Matt): add the new path to `EXT_PAGES` (explorer cards, folds,
   live weather, icon sprite, shared cache). Add any new event pages' paths to `RTT_NOINDEX` (section 5).
5. **Images Worker**: add `{ pattern = "www.rallytakesthetrain.com/<state>-events/*", zone_name = "rallytakesthetrain.com" }`
   to `images-worker/wrangler.toml` and deploy it by hand: `cd images-worker && npx wrangler deploy` (it is not on
   Workers Builds).
6. **Check**:
   - `curl -sI https://www.rallytakesthetrain.com/christmas-events/<city>-<st>` → `301` to the new address.
   - The new page: `200`, canonical and `og:url` are the new address, an `og:image` is present, and the
     BreadcrumbList is Home › Christmas Events for Kids › <State> › <City> with the new URL last.
   - The hub, the state guide, the home page, the train guide and the today page all link the new address (fetch each
     and search for it); the sitemap lists it once.
   - No link anywhere on the page still points at the old city path (the today page path is fine).

---

## 1. What "done" means for a flagship city

A city is done when all of these are true. Check each one on the live page, not in the code.

| # | Standard | New York | Los Angeles |
|---|---|---|---|
| 1 | Every Christmas event a family could go to in the city and its near towns has a card: the big famous ones, plus markets, lights, trains, Santa, shows, skating, parades, tree lightings, museums, zoo and garden lights, story times and church events. | 60 cards (53 at the start of Dec 2, 7 added) | 85 cards, 40 free |
| 2 | Every card links to its own event page (`data-rtt-evp`), so the counts include it and authority flows to it | 60 of 60 | 85 of 85 |
| 3 | Every date on every card was checked on the host's own page this season, with a "checked" date | checked 2026-12-02 | checked 2026-12-02 |
| 4 | Three "perfect day" plans (kids / whole family / just the two of you) in walking order with times | `#rtt-days` | `#rtt-days` |
| 5 | The **Christmas break** list (Dec 26 to 30, what is actually open) | `#rtt-break` | `#rtt-break` (20) |
| 6 | The **sensory-friendly** list (quiet hours, low-sensory sessions, calm alternatives) | `#rtt-calm` | `#rtt-calm` (8) |
| 7 | **Christmas trains** in and near the city, grouped by distance, linking every train ride and train-show page | `#rtt-trains`, 37 links | `#rtt-trains`, 10 |
| 8 | Full JSON-LD: an Event node for each card, expanded per date when an event runs on set days; TouristTrip for each plan; ItemList for each list; FAQPage; BreadcrumbList | 179 Event nodes, 3 TouristTrip, 4 ItemList | 101 Event nodes (86 stored), 3 TouristTrip, 4 ItemList |
| 9 | Links in from the hub, the state guide, the home page, the train guide and the today page; listed in the sitemap and the events directory | all | all |
| 10 | Live: weather, "today", "this weekend" and past-event removal update without anyone touching the page | every 10 minutes | every 10 minutes |
| 11 | As much as possible is collapsed, while Google still reads every word and every schema node | folds + explorer cards | same |
| 12 | Fast: shared finished-page cache; large scripts and styles moved out of the HTML | 238 to 274 ms cached | same cache |
| 13 | Phones and accessibility: no sideways scroll at 390px, 12px minimum text, 4.5:1 contrast, focus rings, reduced motion, labelled controls | passed | passed |
| 14 | No duplicates: one page per event; merged pages 301 to the kept page, and links point straight at it | 4 merged | none needed |

Chicago (Dec 2): 115 cards, 3 TouristTrip, 4 ItemList, 13 trains, 98 nearby towns, 2 new event pages (Maggie Daley
Skating Ribbon, Walnut Room breakfasts), 1 duplicate merged.

---

## 2. Research: how to find every event (and only real ones)

### 2.1 Start from what we already have (free)

1. **The directory brief.** Run `GET /api/brief?cc=<state>&city=<City>` in the directory tab
   (`rally-events.billowing-wave-c5de.workers.dev`). It lists every known event, past search, dead domain, best domain
   and cool-down.
2. **The city page's own cards.** Read the live page and list every card: name, host link, dates, and whether it has an
   event page. In New York, 3 of 7 new cards had no event page until we checked.
3. **Search Console (Supermetrics, source `GW`, account `sc-domain:rallytakesthetrain.com`, report `SearchQueries`).**
   For the last 28 days, pull the queries and pages for the city's name and its big events. These show what parents
   search and where we rank on page 1 to 2. In New York that pointed at "polar express long island" (position 5.8),
   "holiday nostalgia train nyc" (8.5) and the Whippany Polar Express (about 8).
4. **The train data.** Read `tools/trains/trains.json` (`page`, `town`, `start`, `end`, `season`) for every train ride
   within about 2 hours of the city, and the train-themed event pages in the directory (search `train`, `polar`,
   `trolley`, `railroad`).

### 2.2 The coverage checklist (go through every line)

For each line, either a card exists or you have searched and found nothing for 2026. Write down which.

- **The famous five to ten** (the ones in every listicle). For New York: Rockefeller tree, Macy's parade and windows,
  Bryant Park, the Botanical Garden train show, Bronx Zoo lights, Dyker Heights, Saks, Lightscape, the Rockettes and
  the Nutcracker. A missing famous event is the fastest way to lose a parent's trust.
- **Holiday markets** (each one, with hours by weekday)
- **Light shows and displays**: zoo, botanical garden, drive-through, neighborhood, store facades
- **Trains**: model train shows, museum trains, Polar Express and Santa trains, trolleys, holiday subway or transit cars
- **Santa**: breakfasts, photos, arrivals (by train, boat or fire truck)
- **Shows**: Nutcracker (every company), A Christmas Carol, holiday concerts, kids' theatre
- **Skating rinks** (seasonal ones only, with dates)
- **Tree lightings and menorah lightings** (one night, exact time)
- **Parades** (date, start time, route)
- **Museums and libraries**: holiday exhibits, story times, family days
- **Church and community**: Christmas Eve services (these feed the services section), Las Posadas, carol sings
- **Sensory-friendly** sessions (quiet hours, sensory-friendly showings, calm viewing days)
- **Dec 26 to 30**: what is actually open that week, at what hours (many places close or change hours)
- **Near towns** within about 45 minutes (they appear in "Towns near <City>")

### 2.3 Rules for an event to count (EVENT_SPEC, applied strictly)

- A **2026 date** between Nov 1, 2026 and Jan 6, 2027, read on the **host's own page** (organizer, venue, ticketing
  site, city). A listicle is a lead, never a source.
- For kids or families. Adult-only and business events don't count.
- **Never stretch a fact.** If the host hasn't posted it, say so on the page and give last season's pattern as a guide.
  That's what Saks got until its times appeared in coverage. Empty is better than invented.
- When two sources disagree (Macy's parade date, Flemington dates), the host's page wins; write down which one you
  used and why.

### 2.4 Search cheaply (Firecrawl credit rules)

Matt (Chicago): do page reading in the built-in browser (Claude's browser) where it is available. It renders ticket
widgets that WebFetch can't (the Goodman's prices only appeared after clicking the List view), costs no credits, and
loops over a list of host pages in one script.


The full rules are in the rally-country-builder skill. In short:
- `firecrawl_search` with `limit` 5 to 10 and **no** `scrapeOptions` (2 credits). Send every result to
  `POST /api/triage` and read only those labelled `read`.
- Read pages with the free `WebFetch` first. Use Firecrawl markdown (1 credit) only when WebFetch fails.
  Never use `formats: query/json/summary`, `crawl`, `map` or agent jobs without Matt's budget.
- Log every search and read (`/api/log-search`, `/api/log-scrape`) with its credits.
- Booking calendars often tell you more than the event page. Example: FareHarbor's
  `/api/v1/companies/<co>/items/<id>/calendar/<y>/<m>/` read from a FareHarbor tab gave Black River's open dates. Use
  them for seats-left notes, not as the schedule itself.

---

## 3. What makes the page unique (the writing standard)

Google's helpful-content signals and parents both reward the same thing: a person who has been there telling you
exactly what to do. Every section must pass these tests.

### 3.1 Voice: Matt and Kelsey, two parents

- First person plural, specific opinions: "the one we'd cross the city for", "our favorite free five minutes".
- **Concrete, checkable details** in every card: subway lines and stops, entrances, hours by weekday, last entry,
  stroller and bathroom notes, which side of the street to stand on, which days are calmer.
- A **parent tip** on every card that only someone who planned the trip would know. Example: the Botanical Garden's
  sensory-friendly viewing on Jan 9, 2027.
- Banned: "magical", "unforgettable", "in the heart of", "fun for the whole family", "something for everyone",
  "don't miss", dashes, exclamation marks, filler intros. Short sentences, real names.
- Never claim a visit or experience Matt and Kelsey didn't have. Opinions about *why* a place suits kids are fine.
  Invented memories are not.

### 3.2 Sections only a planner would write (each is its own reason to rank)

| Section | What it is | Why it's unique |
|---|---|---|
| **Our perfect day, three ways** (`#rtt-days`) | Three full-day plans: with the kids, with the grandparents and cousins, just the two of you. Every stop is a card on this page, in walking order, with times and a total cost. | No listicle gives a route. Becomes 3 `TouristTrip` nodes. |
| **Christmas break, Dec 26 to 30** (`#rtt-break`) | What is actually open that week, by day, with changed hours | The week parents search most and sites cover least |
| **The sensory-friendly list** (`#rtt-calm`) | Quiet sessions, calm viewing days, low-crowd times, a calmer alternative for each big event | Rarely compiled anywhere. `ItemList` |
| **Christmas trains** (`#rtt-trains`) | Every train ride and train show, grouped by how far you have to go, with dates from each page's own data | Rally is a train brand; this passes authority to the train pages (`ItemList`) |
| **Top picks** (`#rtt-big`) | 8 to 12 with a one-line reason each | Opinionated ranking |
| **Today and this weekend** (`rtt-ag`, automatic) | Live list plus the today page | Freshness |
| **FAQ** | Questions parents actually search (from Search Console), answered from this page's own cards | `FAQPage` matches the visible text |

### 3.3 Each card (the explorer layout)

A card should give, in this order:
1. The **story**: two short paragraphs in voice.
2. The **tip** callout.
3. A labelled **facts** grid: When, Where (map link), Cost, Ages, Host.
4. The **actions** row: event page, calendar, map, share.
5. The **"checked <date>"** small print.

Dates live in `data-cal` (`{n,l,u,m,d:[[date,start,end,endDate]]}`); everything live (today, this weekend, ends soon)
is computed from it, so get it right.

### 3.4 Page design: match New York exactly (Matt checks this first)

Open the NYC page beside the new city and compare section by section. On LA Matt had to point out each of these, so
check them all before saying the page is done.

**Must be there, collapsed the same way as NYC:**

- **Our own intro**: `<p class="rtt-post__lede" data-own>` in Matt and Kelsey's voice. Without `data-own` the Worker
  adds its generic "How to use this guide" box above ours (two how-to boxes) and the weather box is skipped
  (`x-rtt-kwx: no-own-copy`). Chicago's old generated intro also sent readers to the Wisconsin guide and to Madison
  as "the biggest list in the area" (`p.rtt-metro-up`): replace the whole intro and delete that paragraph.

| Piece | Markup | Notes |
|---|---|---|
| "Who this guide is for" box | `<details class="rtt-faqbox rtt-fold">` with `<span class="rtt-faqbox__q">Who this guide is for, and how to use it</span>` and a `ul.rtt-how__who` inside `div.rtt-fold__b` | written in the city's own voice: with our kids, the grandparents, date night. Not copied from NYC |
| History | `section.h.rtt-hist` → `p.rtt-hist__k` ("A little Christmas history"), `h2`, `p.rtt-hist__lede`, then `details.rtt-hist__d data-open-ad` whose `summary` holds year chips (`span.rtt-hist__y0`) and `span.rtt-hist__go`; the body is `div.rtt-hist__body` with `h3 data-y="<year>"` per era | the style block `<style id="rtt-hist-css">` must be on the page once |
| FAQ (bottom, and any per-event FAQ) | `h2#faq`, then `<details class="rtt-faqbox" data-open-ad>` with `summary` = `span.rtt-faqbox__q` ("Looking for an answer?"), `span.rtt-faqbox__n` ("19 questions", the real count) and `span.rtt-faqbox__go`; inside it the existing `div.rtt-post__faq` | the style block `<style id="rtt-faqbox-css">` once. Never leave a FAQ list open |
| Sources | `<details class="rtt-src">` at the very end of the page with an `ol` of links | the history section's citations; collapsed |
| Planner sections | `#rtt-big`, `#rtt-days`, `#rtt-trains`, `#rtt-break`, `#rtt-calm` | section 3.2 |
| Towns near the city | stored as `<section class="h"><h2>Christmas events near <City></h2><p class="rb-n"><b>More <City> area towns:</b> <a…>Town, ST</a>, …</p></section>`, placed right before `<script data-fp-v="2">` (after the past events). The Worker folds it into "Towns near <City>" with a "<n> towns" chip | every city page with events within about 60 miles, alphabetical (NYC 54, LA 77). LA was missing it until the Dec 2 review. Section 6 says how to build the list |
| Live weather | `span.rtt-kwx` added by the Worker | if it is missing, read the `x-rtt-kwx` response header: it says why (for example `already`, which was a bug where text inside a script looked like an existing box) |

**Must not be there** (all were on LA's first build and had to be removed):

- The bottom banner image, `figure.rtt-shareimg` ("Christmas events in <City> for kids, the 2026 guide from Rally
  Takes the Train"). The social image is set in the post's settings instead (step 0.1.2).
- The organizer pitch: the "Event hosts: free events are listed first… Inquire about the #1 spot" line
  (`p.rtt-hostline`) **and** the "For event hosts / Put your event first on this page" box. The box's class is
  `rtt-host x-feat`, so search for `<aside class="rtt-host` without the closing quote, or you will miss it.
- Town headings that link nowhere, `p.rtt-fp__town` ("Christmas events in Altadena" and so on). NYC has none.
- Squarespace's "next post" link to a sample post (step 0.1.1).
- Any template leftover text, or a visible price damaged by the `$1` bug (section 8).

Minimum text size is 12px everywhere; the Worker's `minText` enforces it for the known label classes, so a new label
class may need adding to `MIN_TEXT_SEL`.

### 3.5 Page anatomy: every section, in order, and who builds it

Both flagships now have exactly this order (checked on the live pages, Dec 2). "Stored" means it is in the
Squarespace post and you write it; "Worker" means `rtt-hreflang` adds or rewrites it on every request, so don't
write it into the post. Headings in **bold** are the patterns to copy, with `<City>` swapped.

| # | Section | Heading (`h2`) | Markup | Built by |
|---|---|---|---|---|
| 1 | Intro, live weather | (the post title is the `h1`) | `span.rtt-kwx` weather box | stored intro; Worker weather (`kidsWeather`) |
| 2 | How to use the guide | "How we'd use this guide" (NYC) / "How to plan an LA Christmas with this guide" | `section.rtt-how.rtt-how--own`, `h2#rtt-how-h`, `ul.rtt-how__who` | stored; Worker folds it ("Who this guide is for, and how to use it") |
| 3 | Today and this weekend | **Coming up in <City>** | `section.rtt-ag`, plus `script#rtt-ag-ld` (WebPage) | Worker (from the cards' `data-cal`) |
| 4 | Top picks | **Biggest Christmas events and activities in <City>** | `nav#rtt-big` | stored; Worker folds the picks |
| 5 | Perfect days | **Our perfect Christmas day in <City>, three ways** | `#rtt-days`, `details.rtt-pl__d[data-plan]` | stored (Worker closes every plan) |
| 6 | Trains | **Christmas train rides in and near <City>** (add "and train shows" when there are any) | `#rtt-trains` | stored |
| 7 | Count box | **<N> Christmas events in <City>, researched and confirmed** | `aside.rtt-conf` / `section.rtt-conf--found` | Worker (count from the cards) |
| 8 | More events upsell | **Rally the corgi has <N> more <City> events researched for you.** | `section.rtt-ul` (template `rtt-ul-tpl`) | Worker; removed when the count is 0 |
| 9 | Free events | **Free Christmas events in <City>** | `h2.rtt-fp__h--free`, then the free cards (`section.rtt-pe-ride`) in date order | stored cards; Worker moves cards whose free flag disagrees with the directory and turns them into explorer cards |
| 10 | Book box | **Story time with Santa in <City>? Bring Rally home.** | `rtt-s1` | Worker (`trains.js`), inserted after the free cards |
| 11 | Paid events | **Ticketed and paid Christmas events in <City>** | `span.rtt-fp__a#paid-events`, `h2#town-paid-events` | stored cards |
| 12 | Christmas break | **Things to do in <City> with kids December 26 to 30, 2026** | `section.h.rtt-plan.rtt-plan--break`, `#rtt-break` | stored; Worker folds it and moves it above the past events |
| 13 | Sensory-friendly | **Sensory-friendly (and accessible) Christmas events in <City>** | `section.h.rtt-plan.rtt-plan--calm`, `#rtt-calm` | stored; same as 12 |
| 14 | Past events | **Past Christmas events in <City>** | `span.rtt-fp__a#past-events`, `h2#town-past-events` | Worker moves finished events here |
| 15 | Towns near | **Christmas events near <City>** | `section.h` + `p.rb-n` (3.4) | stored; Worker folds it |
| 16 | Search box and further afield | (no heading) | `p.rtt-xafter`, `form.rtt-xs`, "Looking further afield" and "Closer to <City>" paragraphs, the Christmas Eve services link (`p.cev-xl`) | stored |
| 17 | History | **The story of Christmas in <City>** | `section.h.rtt-hist` (3.4) | stored |
| 18 | History questions | **Questions about Christmas in <City>** | `h2#history-faq` | stored |
| 19 | FAQ | **Christmas events in <City>: questions families ask** | `h2#faq`, `details.rtt-faqbox` | stored |
| 20 | Sources | (no heading) | `details.rtt-src` | stored |

The footer and the email box come from the site template. Every card has the explorer markup the Worker builds
(`rtt-xh` header, `rtt-xc` facts, `rtt-xd` tip, `rtt-xf` filters, `rtt-lx` links, `rtt-md` multi-date strip); you
store the plain card (3.3) and the Worker converts it, so never hand-write the explorer classes.

**Verified cards** (LA has them, NYC doesn't yet): a host who verified their event through
`/christmas-events/organizer` gets `section.rtt-pe-ride.rtt-pe-ride--verified` with a `span.rtt-pe-tag--ver` tag and
`data-rvc-*` attributes. Their Event node's `url` is still the event page (4.1).

**JSON-LD blocks**: the main graph holds the BlogPosting, BreadcrumbList, FAQPage and the Event nodes; the
TouristTrip and ItemList nodes can sit in the main graph (NYC) or in a second block (LA). Either is fine as long as
every block parses and no `@id` repeats. Lists and their `@id`s: `#events`, `#trip-kids`, `#trip-family`,
`#trip-date`, `#list-christmas-break`, `#list-sensory-friendly`, `#christmas-trains`.

**Response headers to read when checking** (GET the page; signed-out):

| Header | Means | Good value |
|---|---|---|
| `x-rtt-page` | shared page cache | `hit` on the second request |
| `x-rtt-counts` | counts rewritten from the truth file | `healed` |
| `x-rtt-ext` | `<scripts and styles moved out>/<images>/<sprite icons>` | three numbers, third above 0 |
| `x-rtt-kwx` | why the weather box was or wasn't added | `ok` |
| `x-rtt-alias` | scripts rewritten for the moved address | a number |
| `x-robots-tag` | only on `RTT_NOINDEX` pages | absent on the city page |

---

## 4. Schema (structured data)

Rule from Matt: **never reduce structured data if it could hurt AI search.** Add, never thin.

| Node | Source | Notes |
|---|---|---|
| `Event`, one per card | stored post JSON-LD | `@id` `<page>#event-<city>-<card-slug>`, `url` = the event page (not the host), `mainEntityOfPage` = the event page, `location` with full `PostalAddress`, `organizer`, `offers` (price 0 when free), `isAccessibleForFree`, `eventStatus`, `image` |
| Per-date `Event`s | Worker `mdLd` from `data-cal` | An event with set nights (Bronx Zoo: 28 nights) becomes one node per date; nodes are matched to cards by `url` = the card's link, so keep them identical |
| `TouristTrip` × 3 | perfect days | `itinerary` is an ordered `ItemList` of the stops' Event `@id`s (resolve names via `alternateName`; Event `@id`s can carry suffixes) |
| `ItemList` | Christmas break, sensory-friendly, trains, the main event list | `ListItem` with `url` and `name` |
| `FAQPage` | the FAQ | text must match the page exactly |
| `BreadcrumbList` | page | Christmas Events for Kids › State › City (required by the counts job) |

Check after every save: every `<script type="application/ld+json">` parses, and there are no duplicate `@id`s
(`node tools/qa-city.mjs`).

### 4.1 Make the schema match the page (check every event)

Matt's rule: don't cut structured data, but it must be fully aligned with the page, accurate and complete. On LA a
full check found these, all fixed from data we already had. Run the same check on every city:

- **Times**: each event's `startDate` **and** `endDate` carry the time shown on the card (`data-cal` start and end).
  19 LA events had a date-only `endDate` while the card showed "11 am to 1 pm"; 5 had no start time at all. Use the
  city's offset (`-08:00` for LA in winter, `-05:00` for New York).
- **Offers on every event**: `Offer` with `price` (0 when free) or `AggregateOffer` with `lowPrice`/`highPrice` when
  the card gives a range; `priceCurrency`, `availability`, and a **real** `url` (never `""`). The URL is the host's own
  ticket or event page, never a listing site, and it must belong to the same host as the card's link (two Grove
  cards pointed at The Americana at Brand).
- **`isAccessibleForFree`** on every event, matching the card.
- **Addresses**: `streetAddress` and `postalCode` on every venue. Take them from the event page's schema, else verify
  them (city or venue site, Wikipedia infobox). Leave a field out rather than guess.
- **`url` = the event page**, also for verified cards (LA's two verified cards pointed at `#ev-...` anchors).
- **`description`, `performer`, `typicalAgeRange`**: fill from the event page's schema when missing; the Worker's
  per-date nodes copy the base node, so fixing the base node fixes them all.
- **Page-level**: BlogPosting `description` and the SEO description must not feature an event that has passed (LA's
  said "Hollywood Christmas Parade Nov 29" on Dec 2). Squarespace's Article `datePublished` must match the
  BlogPosting's (fix `publishOn`). Every FAQ question must be visible on the page, word for word.

- **One stored Event node per card.** The Worker expands each stored node into one node per date from `data-cal`, so
  three stored nodes for the Nutcracker became three copies of every performance (Chicago: 32 duplicate date nodes
  from 7 events). Keep one node per event page `url` and let the Worker add the dates. Check: count `(url, startDate)`
  pairs on the served page; every pair once.
- **Nights that have passed get no node** (Dec 18 2026). `mdLd(html, ids, mod, day)` skips dated copies before `day`
  (the page's local day); before that, a run still going kept a node for every night already over (Chicago served 24
  ended Events). The card and the event page still list every date. Test: `test/ldfuture.test.mjs`.
- **Fixing a stored post by hand** (Chicago audit, Dec 18 2026): the PUT is refused with "Nonexistent member account:
  null" when the post has no `authorId`; set it to `Static.SQUARESPACE_CONTEXT.authenticatedAccount.id` first, and
  decode the `crumb` cookie (`decodeURIComponent`) for `X-CSRF-Token`. A cancelled event loses its card and plan row on
  the guide, and its event page gets `eventStatus` EventCancelled and a "Cancelled" line in place of the tickets button.

Quick way to run it: fetch the live page and every event page it links (from the Mac shell, 2 at a time, retry 429s
slowly), then compare each city Event node with its card's `data-cal` and with its event page's Event node. The
stored post holds one node per card; the Worker adds the per-date nodes, so the post has fewer Events than the live
page (LA: 86 stored, 101 served).

### 4.2 Prices: find the real one, and "no price listed" is not "free"

Cards that said "see the host page for prices" lose the price in the schema and tell the parent nothing. For each:
1. Read the host's info page with WebFetch (free). Prices are often **not** there.
2. Read the **ticket page** (1 Firecrawl credit): tscheckout, sharpseating, arts-people, zentix, Fever, Eventbrite,
   box-office carts (`cart.<theatre>.com`), FareHarbor. These list the real prices.
3. Firecrawl search (2 credits) for parades, light shows and mall events to confirm "free" from an official listing
   (the city, the county, the venue's own event page).
4. Write the card's Cost line in plain words ("$40 to $58; ages 2 to 18 half price; lap seats under 2 $10") and the
   matching `Offer`/`AggregateOffer`.
5. Mark an event **free only when the host says so**. When nothing official gives a price (theme parks "included with
   admission", Santa photo packages, resale-only shows), leave it ticketed with the host link and list it for Matt.

LA: 21 events fixed for 34 credits; 8 had no published price.

### 4.3 When an event turns out to be free

Free and paid placement is decided by the events directory, not by the page alone:
1. Update the card: Cost "Free", add `free` to `data-xf-fl`, add `<span class="rtt-pe-tag">Free</span>`.
2. Update the **event page's** schema too (`offers.price` 0, `isAccessibleForFree: true`) and its visible Cost line.
3. Reset the directory's copy: Matt runs `npx wrangler d1 execute rally-events --remote --command "UPDATE events SET
   detail_at=NULL WHERE slug IN ('<slug>', ...)"`, then **trigger the re-read right away** from the directory tab:
   `fetch('/api/backfill',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({n:50})})`.
   Don't wait for the 15-minute schedule; check `GET /api/detail?slug=<slug>` shows `is_free: 1`.
4. **Move the card into the free section of the stored post**, in date order (between `h2.rtt-fp__h--free` and
   `<span class="rtt-fp__a" id="paid-events">`). The Worker only moves a card when the directory disagrees with the
   card's own flag, so a card already flagged free stays wherever the post has it.

---

## 5. Event pages (every card needs one)

A card without an event page is invisible to the counts, and passes no authority. Build missing pages the same day.

1. **Write an event JSON** in the listed-event format. Copy a sibling from the same city as the template
   (New York used `lightscape-brooklyn-ny.json`, from
   `Documents/rally-city-backup/CITY_EVENT_PAGES_BACKUP_2026-11-16/examples/nyc/events_nyc/`). Fill `survey`,
   `page.about` (the card's paragraphs), `tip`, `faq`, `quick`, `locations`, `dates_list`, and `nearby_events` (3 real
   pages). Set `cities` to the city's **current** path. The script that does this for New York is
   `content/nyc/evpages/mk3.py` on branch `content/nyc-trains`.
2. **Build**: `python3 build_listed.py events/<slug>.json` (from
   `Documents/rally-city-backup/us-pipeline/`, with `tracker.py` and `assets/xn_scene.svg` beside it; Python 3.12+,
   which the cloud workspace has). Check: no "Ticketed" or template leftovers, `endDate` right, breadcrumb right.
3. **Publish without a review step, hidden from search**: POST `/api/content-items` from the Squarespace admin tab with
   the template post's layout (the `RTTUS.publish` logic in `rtt_us_lib_v6.js`). Squarespace's `seoHidden: true` does
   **not** add a noindex on these posts, so also add the path to `RTT_NOINDEX` in `worker/src/index.js`; the Worker then
   sends `noindex, follow` (meta and `X-Robots-Tag`). To release a page, remove its path from the set.
4. **Directory**: `POST /api/import` with `status: live`. A `needs_review` (MAYBE) means open both pages. If they're
   different events, resend with `confirm_new: true` (Union Square was flagged against the Herald Square fair).
5. **Link the card**: wrap the `<h3>` title in `<a class="rtt-evp-h" href="<event page>" data-rtt-evp="<slug>">`, point
   the book button at the event page with the same `data-rtt-evp`, and set the Event node's `url` and
   `mainEntityOfPage` to the event page. Exactly 2 `data-rtt-evp` per card.

---

## 6. Internal links (pass authority both ways)

- **In**: the hub `/christmas-events-for-kids`, the state guide `/christmas-events/<state>`, the home page, the
  matching train guide `/blog/christmas-train-ride-<state>` (add a sentence in its "Drive times" or intro section), and
  the today page. Rewrites happen automatically once the city's move is in the database (`MOVES`).
- **Out**: every event page (cards), every train ride and train-show page (`#rtt-trains`), the state and neighboring
  train guides as **visible** links (not only in a closed FAQ), the today page, near-town pages, and Christmas Eve
  services.
- **Check with numbers**: count links to each target in the served HTML (fetch with `credentials:'omit'`). In New York
  the train guide went from 2 hidden links to visible links; New Jersey, Connecticut, Calverton and Whippany went from 0.
- **Duplicates**: if two pages cover one event, keep the better one (usually the train-ride page for rides) and add the
  other to `RTT_REDIRECTS`. `redirectLinks()` then points every link and schema `url` straight at the kept page, while
  `data-rtt-evp` keeps the old slug so the counts stay right.
- **Moved city pages** answer **301** to the new page (a gone page with no replacement still answers 410).
- **Trains, all of them**: every train ride within about 150 miles, the state's "Christmas trains this weekend" page
  (`/christmas-train-rides/<state>/this-weekend`), the dedicated ride page as well as the event page when both exist
  (LA: The Polar Express in Perris), the state train guide, and the train museum pages near the city
  (`/museums/...-<state>`) plus the state museum list (`/museums/train-museums-<state>`). Open each museum page first:
  Fillmore & Western's says it has closed, so it was left out.
- **Nearby towns**: a "Closer to <City>" paragraph linking every city page within about an hour that has events,
  grouped by area (LA: Orange County, Inland Empire, LA County, Ventura County; 27 links). Take the list and event
  counts from `tools/truth/live.json` (`cities`: count, then coordinates); skip pages with no events. The statewide
  "Looking further afield" list sorted by population is not enough on its own.
- **The "Christmas events near <City>" section** (3.4, 3.5 #15) lists every town page within about 60 miles that
  has events, alphabetical, as "Town, ST". Build it from `tools/truth/live.json` `cities` (entries with coordinates:
  distance from the city; entries without coordinates: add the ones you know are within reach, like Anaheim, Irvine and
  Long Beach for LA), then fetch every link for a 200 before saving.
- **Every link must return 200 directly.** Test all internal links (from the Mac shell, a few at a time; our site
  answers 429 when hit fast, so retry those slowly). Point redirecting links at the final page
  (`/verify-your-christmas-event` → `/christmas-events/organizer`).

---

## 7. Worker switches for a flagship city (`worker/src/index.js`)

| Switch | What it does | For a new city |
|---|---|---|
| `MD_PAGES` | the standard city upgrades ([city-pages.md](city-pages.md)) | usually already on |
| move in the database (`pages`, kind `city`) | per-state address, 301 from the old one, all links rewritten | `/api/city-move` only knows the old folders, so run a SQL file like `tools/moves/los-angeles.sql` with wrangler |
| `EXT_PAGES` (from `worker/src/flagship-pages.js`) | explorer cards, folds, live weather, sprite icons, externalized scripts/styles, shared page cache | add the guide path on its own line in `flagship-pages.js` |
| `FOLDS` | which sections collapse and their labels | nothing: the labels read the city from the page ("Towns near Los Angeles" comes from the `<h2>Christmas events near Los Angeles</h2>`). A new collapsible section needs a new `FOLDS` entry |
| `kidsWeather` (+ `data-until`) | weather box: before noon today's high/low; noon to 7 pm "now and tonight"; after 7 pm tomorrow | needs the city's coordinates |
| heal cache key includes a 10-minute bucket | the page refreshes every 10 minutes | automatic for `EXT_PAGES` |
| `sharedPageRequest` cache | one cached finished page for everyone, signed-in included (`x-rtt-page: hit/miss`) | automatic for `EXT_PAGES` |
| `RTT_NOINDEX` | holds new event pages out of Google | add/remove paths |
| `keepFlagshipIndexable` | a city page in `EXT_PAGES` is **never** sent with a noindex (header or meta), whatever the origin, the thin-page rule or `RTT_NOINDEX` say (`test/flagship.test.mjs`) | nothing beyond adding the path to `EXT_PAGES`. Never put a city page in `RTT_NOINDEX`; only its new event pages go there |
| `RTT_REDIRECTS` | merged duplicate pages | add pairs |
| `hubFlagshipData` / `hubFlagshipJs` (in `healHub`) | the hub finder (`/christmas-events-for-kids`) links every moved city at its new address, never the redirecting `/christmas-events/<slug>`, and lists **every** flagship city in the visitor's country under "Near you", biggest first (US: Chicago, Los Angeles, New York City). Tested by `test/hubflagship.test.mjs` | nothing beyond adding the path to `EXT_PAGES` and running the database move: the finder reads both |

After changing explorer code, rebuild the assets: `node worker/scripts/build_explorer.mjs`. Add any new test to the
list in `.github/workflows/worker.yml`. Merging to `main` deploys.

---

## 7b. Moving a city to its per-state collection

Moved to **section 0** at the top of this file: it is the first step for every flagship city, not a Worker detail.

## 8. Editing the stored Squarespace post (safely)

- Read: `GET /api/content/blogs/<collectionId>/text-posts/<itemId>` from the admin tab (ids come from the live page:
  `Static.SQUARESPACE_CONTEXT.collectionId` and `data-item-id`). The page is one code block (`type 1337`).
- **Back up first**, every time: `IndexedDB rtt-sqsp-sync / backups`, key `<id>@<updatedOn>`.
- Edit `value.html` and `value.wysiwyg.source` to the **same** string, then `PUT` with header `X-CSRF-Token` (the
  `crumb` cookie).
- Large payloads: build them in the workspace (under `/home/claude`), then hand them to the admin tab through a file
  input: add `<input type="file" id="rtt-up">` to the admin page with JS (its `onchange` parses the file into
  `window.__up`), find it with `find`, and send the file with Claude in Chrome `file_upload`. Up to 3.8 MB per call.
  Never paste large HTML through the browser tool.
- Stored text uses `&#x27;` for apostrophes and `’` in copy; match both when replacing.
- After saving, check the served page. The shared cache holds a page for up to 5 minutes; add `?nc=<time>` to skip
  it when checking.
- **Find a card by its heading link** (`class="rtt-evp-h" href="/christmas-events/<slug>"`), then take the
  `<section class="rtt-pe-ride` before it and the `</section>` after it. Starting from the first link to the event
  can land in the intro, and slicing from there corrupted the whole page in a dry run (16 copies of every card).
- **Never insert text with a replacement string.** `String.replace(x, "…$19.99…")` reads `$1` as a placeholder:
  "$19.99" became "9.99" on LA. Pass a function: `replace(x, () => text)`.
- **Validate before every PUT**: card count unchanged, every JSON-LD block parses, Event count as expected, no nested
  `<span class="rtt-xc__sr">` inside a card's `rtt-xc__v`. Abort the save if any check fails.
- Edit the stored post in the admin tab (`rally-takes-the-train-site.squarespace.com`); its own origin also serves the
  public pages without the Worker, so event pages can be fetched there too.

---

## 9. QA before calling it done

1. **Content**: every card has a 2026 date from the host and a checked date; no past-only events in "today"; every
   famous event present; counts in the intro match the cards.
2. **Links**: every link on the page returns 200 (fetch them all from a browser tab); no links to redirected pages;
   train and today links visible.
3. **Schema**: every JSON-LD block parses; Event count = cards + extra nights; TouristTrip, ItemList and FAQPage
   present. Spot-check one node per type.
4. **Phone (390px)**: no sideways scroll; folds open and close; search box fits; actions 3 across; 12px minimum text.
5. **Accessibility**: 4.5:1 contrast, visible focus ring, `aria-label` on icon buttons, headings in order (fake
   headings get `role="heading" aria-level`), reduced motion respected.
6. **Speed**: `curl -s -o /dev/null -D - <url> | grep -i x-rtt-page` (GET, not `-I`: HEAD isn't cached) shows `hit`
   after the first request. Page weight was about 172 KB gzipped for 60 cards.
7. **Database and hubs**: `GET /api/city-page?path=<path>` is live; the hub, state guide, home page and sitemap link it.
8. **Search Console** after 1 to 2 weeks: the city's queries, its train queries and its biggest event names.
9. **Dates**: both `datePublished` values on the served page (Squarespace's own Article schema and our BlogPosting) are the launch day, and
   `dateModified` is the post's last real save in Squarespace (the Worker copies it into every block, in city time). Check with `curl -s <url> | grep -o '"datePublished":"[^"]*'`.
   **Address and indexing**: old address 301s to the new one; canonical, `og:url` and breadcrumb use the new one; an
   `og:image` (1200×630) is present; the page is indexable and new event pages are noindexed until Matt reviews them.
10. **Design against NYC** (3.4): "Who this guide is for", history, FAQ and sources collapsed; no banner image, no
    organizer pitch, no unlinked town headings, no "next post" to a sample post; weather box showing.
11. **Schema alignment** (4.1): every Event has times matching its card, an offer with a real URL, the free flag, a
    full address and the event page as `url`. Prices filled where the host publishes one (4.2).
12. **Free section**: every free card is between `h2.rtt-fp__h--free` and `#paid-events`, and the free count matches.
13. **Sitemaps**: the city page and every event page it links are in a sitemap. Squarespace's `sitemap0.xml` is full
    at 50,000 URLs and Squarespace lists new pages a day or more late, so `tools/sitemap/build_fix.py` (hreflang
    workflow, every 3 hours) adds every flagship page in `EXT_PAGES`, and every page it links, to
    `/sitemap-new-pages.xml` until Squarespace lists them. Pages in `RTT_NOINDEX` stay out until released, then
    appear within one run. Check: fetch `/sitemap.xml`, then search `sitemap0.xml`, `sitemap1.xml`,
    `sitemap-new-pages.xml`, `sitemap-today-pages.xml` and `sitemap-train-pages.xml` for each path.
14. **Page weight**: HTML under 2 MB (Google reads the first 2 MB); icons go through the sprite (`x-rtt-ext` third
    number is the sprite count). Aim for 1.9 MB or less. Chicago with 113 cards was served at 2,097,125 bytes, 27
    bytes under the limit, with 803 KB of JSON-LD; `slimCopy` (per-date copies drop the repeated image set, audience,
    sameAs, subjectOf, mainEntityOfPage, map link and organizer details) and merging duplicate stored nodes fixed it.
    Measure with `curl -s <url> | wc -c` after every big save. After `LD_DATE_CAP` (one Event per long run past 8
    dates) Chicago is about 1.6 MB with 115 cards.
15. **Same anatomy as the last flagship** (3.5): list the `h2`s of both live pages side by side; the new city has every
    section in the same order, with the city name swapped. Read the response headers in the 3.5 table.
16. **Trains match the train data**: every ride in `#rtt-trains` says what `tools/trains/trains.json` says about
    `sold_out` and `few_left` (Chicago first listed the sold-out Wheaton Santa Express and Monticello Polar Express as
    bookable).
17. **On the hub**: open `/christmas-events-for-kids` from the city's country (time zone decides "Near you"). The city
    shows under "Near you" with the other flagships, its count matches the cards on the page, and the link goes
    straight to the per-state address (200, not 301). Searching the city name in the finder gives the same link.
18. **Every Event on the page has a card, and every current card has an Event**: compare card links with the `url` of
    the Event nodes, and check that each `@id` an ItemList or TouristTrip names exists (Chicago had four current
    events with no Event node and three list entries pointing at ids that did not exist). Events with more than 8
    dated performances get one Event for the whole run (`LD_DATE_CAP`), which keeps long daily runs from eating the
    2 MB budget.

---

## 10. Mistakes we made on New York and Los Angeles (don't repeat them)

- **Date conflicts across pages** (Macy's parade, Flemington). Fix every page that states the date, including URL-encoded
  calendar links, and note which source won.
- **A parser that dropped dates.** "Dec 5 and 6, 12 and 13, and 18 to 20" lost its last weekend on 62 train rides. When
  dates come from text, test the parser on the real season strings and diff before and after.
- **The database copy wins.** Train departures in D1 override the JSON. After a data fix, `git pull` **before**
  `npx wrangler d1 execute rally-events --remote --file tools/trains/schedule.sql`, or you reload the old file.
- **`seoHidden` is not noindex** on these Squarespace posts; use `RTT_NOINDEX`.
- **A preview that replaces the DOM breaks clicks.** Reload the real page to test.
- **Schema `@id`s with suffixes.** Match Events by `alternateName`, not by guessing ids.
- **Fold regexes.** Sections can carry extra classes (`rtt-pz`); match with `\b[^"]*`.
- **Site CSS fights you.** Squarespace forces `content-box`; use `!important` where needed.
- **"Today's high" in the afternoon is wrong.** The forecast only covers the hours still ahead; that's why the weather
  box has three phases.
- **PRs merge early.** Check whether a PR has merged before pushing more to it; open a new one if it has.
- **Browser tool limits**: no literal `<` in scripts, replace `= ? & %` in output, and fetch from the site's own
  tab (cross-origin fails).
- **Counts depend on `data-rtt-evp`**, not the visible link. Repoint hrefs freely, but keep the marker.
- **Stock phrases repeat across cards** (LA): "See the host page for prices" sat on 11 cards, and a page-wide
  replace changed all 11. Cut the card's own `<section id="ev-...">` out first and replace inside that slice only.
- **Secondhand sources slip in** (LA): one card cited the tourism board's performance count. Re-read every card for
  "lists", "according to" or a tourism board, and swap in the host's own facts.
- **Check sensory claims on the host page.** The Griffith Park train's own FAQ said 5 to 7 pm is its peak every night,
  the opposite of our "5 pm is quietest" tip; the same check found LA Ballet's relaxed Nutcracker and the Zoo's
  KultureCity bags, both now in `#rtt-calm`.
- **`$1` swallowed prices** (LA): text put into the page with `String.replace(x, replacementString)` treats `$1`, `$2`
  and so on in the inserted text as placeholders. "$19.99" became "9.99" and "$10" became "0" on five cards. Always
  pass a function (`replace(x, () => text)`), and before saving check that no card has a nested
  `<span class="rtt-xc__sr">` inside its own `rtt-xc__v`.
- **Free versus paid comes from the directory** (LA): changing a card to free is four steps, including the event
  page, a directory reset with `/api/backfill`, and moving the card in the post. See section 4.3.
- **"No price listed" is not "free"** (LA): prices are usually on the ticket page; mark free only when the host
  says so. See section 4.2.
- **Check that each card's links belong to its host.** Both Grove cards and their event pages sent readers to The
  Americana at Brand. Compare the host link, the `data-cal` link and the schema offer URL on every card.
- **Find a card by its heading link** (`class="rtt-evp-h" href="/christmas-events/<slug>"`), not the first link to the
  event: the intro links some events before their card, and slicing from there corrupted the page in a dry run.
- **Built at the old address** (LA): the whole page was rebuilt at `/christmas-events/los-angeles-ca` and had to be
  moved. Do section 0 first.
- **Design gaps against NYC** (LA): history, FAQ and sources were open lists instead of collapsed boxes; a banner
  image, the organizer pitch and unlinked town headings were on the page. Section 3.4 lists them all.
- **Missing sharing image after the move** (LA): the new post had no `seoImageId`.
- **A free event filed as paid**: Port of LA's Holidays by the Sea said "See the host page for prices"; the host says
  free. Section 4.3.
- **No "Christmas events near" section** (LA): the towns list was only in the "Closer to" paragraph. Compare the
  `h2` list with NYC (QA 15); that is how it was found.
- **Generated intro pointing at another state** (Chicago): the old intro linked the Wisconsin guide and Madison. Read
  every sentence of the stored intro before keeping it (3.4).
- **Checked the page before the database move** (Chicago): the raw post showed boxes that should not be there. Run the
  move first (0.1.3), then compare the `h2` list with LA.
- **Duplicate stored Event nodes** (Chicago): 4.1.
- **Two cards for one event** (Chicago): Brookfield Zoo Holiday Magic had a tourism-listing card and the zoo's own
  card. Remove the weaker card and 301 its event page in `RTT_REDIRECTS`.
- **Uniqueness check before saving**: compare each planner section with the last flagship city using 6-word phrases.
  Rewrite any shared intro. LA ended at 0.6% (days), 2.9% (break) and 0% (calm) against New York.

---

### Houston (Dec 2): rebuilding a city that was never a flagship

Houston had the old generic layout: the Worker's "How to use this guide" fold, no planned sections, a host box, a
share image, town headings and "A story for the drive home". Rebuild it like this, in one save:
- Keep the researched history and FAQ facts from the old `<div class="rtt-soon">` block (Tree of Light 1919, Will
  Horwitz, Dickens 1974) and fold them into the new `rtt-hist` timeline; replace only the old history questions in
  the FAQPage (match them by name) and keep the page FAQ.
- Region classics that already have event pages in nearby towns (Moody Gardens, Dickens on The Strand, the Galveston
  Polar Express, the Clear Lake boat parade, Market Street in Lights) become cards built from those pages' own Event
  JSON-LD. Before naming a new card, search the page for an existing `href="#ev-..."` to it and use that id (the
  boat parade was already linked as `#ev-kemah-christmas-boat-parade-on-clear`).
- A card's Event node can sit under a dated `@id` (`...-20261212`); point it back at `#event-<card id>` and fix the
  lists that name it.
- Check every claim in the planned sections against the card it links (the first draft called a 1 hour 40 minute
  play "one hour").

## 11. The routine for one city (in order)

0. **Address first**: build or move the city into `/<state>-events/<city>/best-christmas-activities` (section 0),
   with its collection, code injection, social image, database move, `EXT_PAGES` and images-worker route.
1. Inventory: directory brief, live cards, Search Console, train data (section 2.1). Write the gap list.
2. Research the gaps against the coverage checklist (2.2), cheaply (2.4). Import new events to the directory.
3. Write the new cards and the four planner sections (perfect days, Christmas break, sensory, trains) in voice (3),
   plus the "Who this guide is for" box, and match NYC's design piece by piece (3.4).
4. Build the JSON-LD additions (4), then run the alignment check (4.1) and fill prices (4.2). Save the post with a
   backup and the pre-save checks (8).
5. Build, publish (noindex) and link the event pages for every card without one (5).
   Check the page has every section in 3.5, in order.
6. Internal links in and out, all train pages and museums, the nearby-towns paragraph, and merge duplicates (6).
   Test every link for a direct 200.
7. Worker: add the path to `EXT_PAGES`, check that the `FOLDS` labels name the city, then test and open a PR (7).
7b. **Book ahead (FareHarbor offers), required for every new city page** (Matt, Dec 4 2026: "make it part of the
   process for all new city pages"). Run `tools/offers/scan_city.js` in the FareHarbor Marketplace tab with the city's
   box and its Christmas words, check the candidates' open dates from a fareharbor.com tab, write
   `tools/offers/cities/<city>.json` (every listing read, what was kept and why the rest were left out, even when
   nothing is kept), and run `node tools/offers/build_city.mjs <city>`. Ship the SQL in the city's PR and give Matt the
   `rally-offers` command. A second-language guide needs its `BA_ALIAS` row (bookahead.js) and `offer_text` in that
   language (English, French and German are built in). Section 14.x has the details.
8. QA (9). Fix and re-check.
9. Release the new event pages from `RTT_NOINDEX` once Matt has reviewed them.
10. Write what you did and anything new you learned into this file.

---

## 12. What every flagship gets automatically since Dec 4, 2026 (nothing to build, but check it)

These came out of the Dec 3 to 4 night on the hub and the guides. All of them key off `EXT_PAGES` (or the page type),
so a new flagship gets them the moment its path is in `EXT_PAGES` and its database move has run. Check each on the
live page (signed out, `?nc=<time>` to skip the shared cache).

| What | Where it shows | Code | Check |
|---|---|---|---|
| **Weekend SEO title and description** | `<title>`, meta description, `og:`/`twitter:` title and description of every English flagship | `guideSeo` (index.js) + `citySeo` (hubnet.js) | Fri/Mon to Thu: "Christmas Events in <City> This Weekend: Dec 5 & 6"; Sat: "... Today & Tomorrow: Dec 5 & 6"; Sun: "... Today, Sunday Dec 6". The description starts with the guide's own counts ("25 Christmas events in Houston this weekend (Dec 5 and 6), 4 free, plus 18 today"). Title 60 characters or fewer, description 158 or fewer (long names fall back to "<City> Christmas Events This Weekend: ..."). The stored SEO title is replaced at serve time, so don't hand-tune weekend wording into the post |
| **Watch Christmas happen live in <City>** | a dark card under the intro (`a.rtt-golive`, `data-rtt-live-cta="city_top"`); on today pages under the summary (`today_top`); on event pages in the hero (`event_top`) | `livelink.js` (`livePage`, `liveFor`) | The globe (rally-social `/api/globe`) opens on a city with `?city=<hub>`, and a hub is the old city slug (`encinitas-ca`). Own slug first, else the closest globe city with videos within 40 miles ("... near Chula Vista", "In Coronado, 8 mi away"). Every Christmas Live link on the page gets `?city=`; an event row's own Watch live / preview / recap link opens on that event's town when the globe has it (slug suffix `-pasadena-tx`) |
| **Journey rail on event pages** | the "Next stop / Go" bar with a dot per section on every English event page (`article#rvx`) | `MD_RAIL_EV`, `evAddRail` | stops: The details, Watch it live, Quick answers, What to expect, Where it is, Good to know, Make a day of it, More nearby. GA4 `event_rail_*` |
| **On the hub** | the city appears in the fact-checked list (folded to 3 with "Show N more cities"), in "Christmas events by city" (by state, folded), in the weekend list when it has an indexable weekend event, and in the hub's Dataset/llms counts | `hubCityGuides`, `HUB_MORE_JS`, `netData` | open `/christmas-events-for-kids`, search the city, open the folded lists |
| **Weekend list + Bing events sitemap** | need the flagship link list (`evg.flag`): every event page a flagship links | `evgRefresh` reads 12 guides per request and falls back to the guide's saved copy in KV (`heal-src<old path>`) when Squarespace answers the Worker with 429 | `/sitemap-bing-events.xml` lists event pages (not 503 "Not ready"); the hub shows "Christmas events this weekend" |

### 12.1 The hub (`/christmas-events-for-kids`) as of Dec 4

So a city build never fights it:
- **Header**: eyebrow "Christmas 2026 · Updated <date> · Every event checked on the host's own page", a lede that
  starts with the action ("Type your town below..."), the by-the-numbers line (events, cities, countries, free, on this
  weekend, train rides, churches with Christmas Eve times, in-depth city guides), and the Christmas Live line
  (`data-rtt-live-cta="hub_hero"`). The YouTube "Christmas Eve Express" subscribe line is gone.
- **Search**: label "Where are you celebrating Christmas?", placeholder "Town, city, state or ZIP code", three numbered
  steps under it. A place search shows "Watch Christmas happen live in <town>" (near.json `live`, cta `hub_search`).
- **Lists**: every long list shows 3 rows and a red-bordered "Show N more ..." button that names what's inside
  (`HUB_MORE_JS`); hidden rows stay in the HTML for Google. The about box ("Newly updated and fact-checked city
  guides") keeps the badge, heading, teaser, red report box and byline visible and folds the rest behind "Who we are
  and why we built this" (it holds the Christmas Day 2020 paragraph and the link to /our-story). No "Near you" country
  row under the fact-checked list.
- **Rail**: the journey rail with the hub's own stops, as wide as the search card on computers (`MD_RAIL_HUB`,
  `HUB_RAIL_FIT`).
- **Ads**: no banners, house ad or live globe promo on the hub; Google's script loads only when a visitor uses a
  feature, and one in-feed unit (slot 8923300643) goes after the first group of results (`hubads.js`). Auto ads should
  be excluded for this URL in AdSense.
- Since Dec 9 2026 the hub also has one in-feed ad on the first view, between the night scene and the search ticket
  (Matt: "install this ad on the main christmas events page between the blue section and where they search"; the
  same unit, `HUB_TOP_AD` in `hubads.js`). Google's script still does not download with the page: the ad is asked
  for after the page has loaded, once the spot is within 600px of the screen. Its space (130px) is kept from the
  first paint on a computer. Pass holders and the kids view never get it. GA4: `hub_top_ad`.
- **Schema and AI**: Dataset node with every count, weekend ItemList, Organization `knowsAbout`, FAQ with "this
  weekend", "free" and "watch live" questions; `/christmas-events-for-kids.md` and a "Christmas network by the
  numbers" block in llms.txt (`hubnet.js`).
- **SEO title**: "Christmas Events Near Me Today & This Weekend: Dec 4 to 6" and the like (`hubSeo`).

### 12.2 QA additions for every new flagship

19. The served `<title>` names this weekend (or today) with dates and the description starts with real counts.
20. The "Watch Christmas happen live" card is under the intro and every Christmas Live link has `?city=`.
21. Open one of the city's event pages: the rail shows and its live card names the right town.
22. On the hub, search the city: the panel shows its events and a live card; the city sits in the folded lists.
23. Book ahead: `tools/offers/cities/<city>.json` exists with a dated scan. When offers were kept, the guide shows
    `#rtt-book` within about 10 minutes of the SQL run (and the second-language guide shows it in its own words);
    `/__rtt/ba-avail?p=<path>` answers `"src":"db"`. When none were kept, the file says why, and the city is scanned
    again on the next pass (FareHarbor adds Christmas listings through December).

---

## 13. The batch pipeline (how 10 cities a night were built, Dec 2 to 4)

The scripts and briefs are in `tools/flagship/` (copy them to `/home/claude/batch` in a new session; see its README).
Each city's working folder lives in the workspace under `/home/claude/<slug>/` and is rebuilt by `prep_city.py`.

1. **Pick cities**: the US pages with the most events in `tools/truth/live.json` (`pages[path][0]`), minus every city
   already in `EXT_PAGES`.
2. **Raw post**: save `https://rally-takes-the-train-site.squarespace.com/christmas-events/<slug>?format=json` as
   `/home/claude/b4raw/<slug>.json` (the builtin domain answers the workspace directly), then
   `python3 batch/prep_city.py <slug>` writes `origin.html`, `old_stored.html`, `old_meta.json`, `cards.json` and
   `near.json` (towns within 50 miles that have events).
3. **Research and write** (one city at a time): follow `batch/BRIEF2.md`, `BRIEF3.md`, `BRIEF5_ADD.md`, `BROWSER.md`
   (built-in browser, never WebFetch when Matt is away) and `VOICE.md`. Output `gen.py`, `sections.json` (Houston keys
   plus `newcards_meta`), `notes.md`. Checks: `batch/uniq.py` (8-gram overlap with every other city), `batch/vcheck.py`
   for a voice pass, weekdays checked with Python.
4. **Build the post**: `batch/build_city.sh <slug> <state>-events <city> <ST> "<City>"` runs `finalize.py` (new cards'
   JSON-LD from their event pages in `/home/claude/evcache/`), `apply_fixes.py` (price and date fixes) and
   `assemble.py` (new stored HTML) and prints any dangling `#ev-` link and the size.
   Since batch 8 it also drops season-planner rows that link to a card no longer on the page, and points the
   TL;DR's `#free-events` links at the card list (`#city-<slug>`) when the old post has no free and paid split
   (Saint Paul). Then check the live page for any `#` link with no matching id.
5. **Publish** (admin tab): new state collection if needed (section 0.1.1), then POST the post into it with the old
   post's layout and the new HTML, PUT its `seoData`, `publishOn` today.
6. **Repo**: `batch/mk_batchN.py` writes `tools/moves/batchN.sql` and the new states' routes to
   `images-worker/wrangler.toml`. Add the guide paths to `worker/src/flagship-pages.js` one per line (mk_batch8.py
   predates that file and edits index.js: change it before the next batch). Matt merges, runs the SQL with wrangler and deploys the images Worker.

Done so far: batch 8 (Dec 5 2026, PR #578): Shreveport, Memphis, Virginia Beach, Syracuse, Riverside, Omaha, Mesa,
Minneapolis, Hartford, Buffalo, Stockton, South Bend, Fresno, Cleveland, Topeka, Santa Rosa, Port Saint Lucie,
Port Orange, Naperville, Saint Paul. New state collections: nebraska-events `6b1462a878c1bd2bcec334f6`,
minnesota-events `6b14634c78c1bd2bcec344af`, connecticut-events `6b1463a59436e3519b1e7bf3`.

---

## 14. International flagships: two languages, one event list (Paris, Dec 4 2026)

Matt: "the biggest European markets where Christmas is huge", in English and the local language. Paris was first.

**Addresses (best SEO, chosen with Matt):** one domain, no subdomain. English in a country collection, the local
language in a collection named by its own keyword:

| Page | Address | Collection |
|---|---|---|
| English | `/france-events/paris/best-christmas-activities` | France Events `6b13093474c9df196f2daae4` |
| French | `/noel-avec-les-enfants/paris` | Noël avec les enfants `6b130981b3c1d821ee98a249` (urlId `noel-avec-les-enfants`) |
| German (next) | `/germany-events/<city>/best-christmas-activities` and `/weihnachten-mit-kindern/<city>` | to make |

Squarespace refuses a two-letter language folder: the URL slug `fr` gave "Couldn't update collection: Invalid URL".
Setting a slug that short or reserved fails silently in the dialog until you press Save, so read the collection back
with `GetCollection` after saving (title, `urlId`, both SEO toggles, both code boxes).

**One event list for both languages.** Every current event is on both pages, with the same host link, dates and times,
so each counts once and the two pages are true language versions (hreflang pairs them through the events database:
same `place_id`, different `lang`). Paris: English 83 + French 115 cards paired by host link and first date; 29 French
only events got English cards and pages, 9 new events (Hôtel de Ville, La Villette, Galeries Lafayette, Samaritaine,
Saint-Germain, Bel Hiver, Vincennes, Gare de l'Est, Grande Armée) went on both. 113 current events on each page.
The 53 arrondissement-level French events stay on their arrondissement pages (they roll up to Paris).

**Event pages for the other language.** The English pages are built by the sa/ pipeline from cards
(`city2/parse.py`, `conv_intl.py`, `enrich_listed.py`, `build_intl.py`). The French pages use the same builder fed
French content, then `tools/intl/flagship/frjson.py` (page fields) and `frpost.py` (template strings, matched to the live
French event pages). Scripts and a README in `tools/intl/flagship/`.

**Publishing event pages through the API:** a post's `excerpt` is an object `{html, raw}`, not a string; sending a
string answers 400 with an empty body. Create with `tags: []`, `categories: []`, then PUT the SEO data, excerpt, tags
and categories. Long loops time out the admin tab after 45 seconds: start them as a background promise and poll.

**The Worker:** a moved international city page is healed under its old address (`MOVES.from`), so the French
language detection (`noel-avec-les-enfants-` paths, `MD_PAGES`) keeps working at the new address. The hub's city guide
list is U.S. only (`hubGuideList` needs a U.S. state), so international flagships are not on it yet.

**D1 move:** `tools/moves/paris.sql` inserts the new row as `pending`, retires the old row, then sets the new row
`live`, so the one-live-main-city-per-place-and-language index never sees two live rows (batch 7 failed on that index
because West Sacramento's page carried Sacramento's place).

**French search norms (Paris, Dec 4):** from Search Console, people in France search with the year and the place
("marché de noël tour eiffel 2026", "parc floral noel 2026", "marché de noël alsacien paris", "la maison du père noël
paris 2026", "que faire à paris ce week-end avec des enfants", "vacances de noël à paris"). The French page therefore has
a Wednesday afternoon plan (no school on Wednesday afternoons), a school holiday section for the real dates (Saturday
December 19, 2026 to Monday January 4, 2027, all zones), "en amoureux" rather than "à deux", FAQs that answer those
searches, and non-breaking spaces before : ; ? !. The Worker gives the French flagship a weekend title and description in
French (`frCitySeo` in `worker/src/hubnet.js`).

### 14.y A guide with no old address, and the New York anatomy (Frankfurt, Dec 4 2026)

**English Frankfurt was the first flagship that never had a `/christmas-events/` page.** The Worker heals, folds and
formats a city page only when it knows it by that address (`healerFor`, `MD_PAGES`, `MOVES`), so the English guide
went out raw: no "Coming up", no top-picks fold, no explorer cards, and every leftover of the template it was built
from (Rally's promise box, the corgi book box, both "Rally the corgi has N more" sign-up
boxes with Paris's counts, the free and paid chips with Paris's counts, "Below is every event…"). Matt: "awful and do
not match the nyc design at all". **Any new guide without an old address goes in `FLAGSHIP_OWN` (index.js) in the
same PR as its routes.**

**Build from the New York anatomy (3.5), never from an old city page.** The Frankfurt guides were assembled from the
old Paris page and kept its boxes. `tools/intl/frankfurt/fix_nyc.py` is the clean-up that brought them in line:
drop those boxes (keep `div.rtt-post__tldr`, "What Rally found": the Worker turns it into the count box), add `nav#rtt-big` (top picks, St. Nicholas, free events, two questions), a free section ahead of
the paid one on the German guide, "Christmas events near <City>" (German: "Weihnachten in der Nähe von <Stadt>") with
the city pages within about 70 km, and plain card names (no "2026" or capitals from the old listings). The fold bars
follow the page's language (`FOLD_T`: German and French). Before publishing, list the `h2`s of the new page beside
NYC's served page and check every row of 3.5.

### 14.x Book ahead (FareHarbor offers) on an international flagship (Paris, Dec 4 2026)

The "Book ahead" section and the hub's Featured row both read the **rally-offers** D1 database (`worker/offers/schema.sql`), not a hand list. For a city outside the US:

1. **Find the listings** in the FareHarbor Marketplace (partner.fareharbor.com, signed in as hello@). The list API is `partner-be.fareharbor.com/api/item/?page_size=100&ne_lat=…&ne_lng=…&sw_lat=…&sw_lng=…` (same-origin from the dashboard tab). Read every listing in the city box for Christmas words in name, summary and headline, in English and the local language (Noël, Weihnachten, Navidad). Keep only family outings with open dates this season (`fareharbor.com/api/embed/<co>/bookability/v1/`, run from a fareharbor.com tab) and read each price list (`price-preview/per-item/v2`).
2. **Currency decides the affiliate link.** The Marketplace gives EUR listings `asn=fhdn-eur` (USD ones `asn=fhdn`); the `ref` stays `rallytakesthetrain-usd`. `fhAsn(currency)` in `offers.js` builds it, so set `currency` right on every offer.
3. **One offer row, one city_path (the English guide).** The other-language guide is an alias in `BA_ALIAS` (bookahead.js) that reads the English guide's offers in its own words from `offer_text` (one row per offer and language). An offer with no `offer_text` row stays off that guide. Prices in French are written `41 €` with a narrow no-break space, dates "du 5 au 31 déc.".
German (Frankfurt, Dec 4 2026) is built in too: `41 €` with a no-break space, dates "5. bis 31. Dez.", the page
script says "Nächster Termin". A new language needs its words in `BA_T`, a page script like `BA_JS_DE` and a branch in
`baWhen` and `baMoney`.

**Frankfurt, Dec 4 2026: nothing kept.** 43 listings in the box (49.90 to 50.30 N, 8.30 to 9.10 E), 2 with Christmas
words: the Fackel-Glühwein-Wanderung (cult-touren 130931, no open dates) and the Advent walk with Icelandic ponies
(cult-touren 154154, one date, meets in Dietzenbach, outside Frankfurt, and the listing doesn't say whether that date is
the Advent walk). Both guides are wired (`BA_ALIAS`), so offers show as soon as a row is added.

4. **Ship as SQL** from the builder (`node tools/offers/build_city.mjs <city>` reads `tools/offers/cities/<city>.json`;
   `tools/offers/build_paris.mjs` was the first one): `cc`, `region`, `tz` (Europe/Paris), `currency`, English copy on `offers`, the translation on `offer_text`. Matt runs it with `npx wrangler d1 execute rally-offers --remote --file tools/offers/<city>-<date>.sql`. The offers cron fills open dates within about 10 minutes; nothing shows until then (no checked dates means not visible).

## Search Console titles, descriptions and headings (Dec 8 2026)

Matt asked for the flagship guides' SEO title, description and H1 to follow Search Console. The data, flagship guides
only, Nov 24 to Dec 7, 27,353 impressions at 2.9% CTR:

- "near me" queries are 55% of impressions; "events" 10,425 (3.8%), "activities" 3,386 (2.9%), "things to do" 1,932,
  "free" 1,034 (4.4%), "for kids" 859 (4.3%), "today" 3,082 (3.9%).
- Parades are 3,581 impressions at 2.3% CTR, the weakest big intent. In 29 cities parade searches are 14% or more
  of the guide's impressions (`GUIDE_PARADE` in `worker/src/index.js`; Gainesville 46%, Fresno 46%, Montgomery 53%).

What the Worker does now (`guideSeo`, `mdAudience`, `citySeo`, `ukCitySeo`):

- Moved guides (they have a this-weekend page): title `<City> Christmas Events 2026: <n> Activities for Kids, <f> Free`,
  shortening to fit 60 characters. A `GUIDE_PARADE` city with a parade still to come uses
  `<City> Christmas Parade and Events 2026: <n> Activities` ("Parades" for two or more), leads the description
  with that parade and puts "Christmas Parade," in the H1. Once the parade has passed, the page goes back to the normal
  Only a parade in the city itself (its name or address names the city) goes in the title and the heading. A parade
  in a nearby town (Annapolis for Baltimore, Ripon for Stockton) still leads the description, because the guide covers
  the whole area (live QA, Dec 8).
  title by itself.
- The description's first lead is "All <n> Christmas events and activities in and near <city>". It is used only when
  it names as many events as the shorter leads.
- H1: `Christmas Events in <city> for Kids, Families and Couples (2026): <n> Activities and Things to Do, <f> Free`.
  The start must stay as it is, because `mdCity` reads the city from it.
- Guides without a weekend page (23): on a weekday with events on today, the title says "Today & This Weekend", in the
  same way as the weekend pages. The UK guides use "Today and This Weekend". The English Frankfurt guide names
  "Christmas Market & Events", because 69% of its impressions are market searches.
- Dates: every guide's byline says "Updated <date>". `mdFreshDates` now adds that line when the byline only showed
  the reading time (Toronto, Paris and others). Since Dec 19 2026 (Matt: "make sure the page is not auto updating and
  that we are only updating when we are actually updating") that date and every `dateModified` are the post's real last
  save in Squarespace (`mdRealModified`), in the city's time, never the hour the page was built. The reading time
  ("91 min read") is taken off the byline.

Re-run the Search Console pull before the next change; refresh `GUIDE_PARADE` from the same query.

## Event pages at their guide's address (Dec 8 2026, NYC first)

Matt: individual event pages move to `https://www.rallytakesthetrain.com/<state>-events/<city>/best-christmas-activities/<event-name>`,
with the words of the event's name joined by "-" (`.../best-christmas-activities/holiday-train-show-at-the-new-york-botanical-garden`).

- **The list** is `worker/src/event-moves.js`, generated by `tools/evmoves/build.py` from the guide as the site serves it
  (a CI `test-pages` copy or a Firecrawl rawHtml): every card linking to `/christmas-events/<slug>` moves; train rides
  stay. The name comes from the card. An address, once live, never changes; rerunning only adds new cards and cities.
  `this-weekend` is reserved.
  `python3 tools/evmoves/build.py /new-york-events/new-york-city/best-christmas-activities <saved NYC guide HTML>`
- **How it is served** (`worker/src/evmove.js`, `evMovedServe` in `index.js`): the page still lives in Squarespace at
  its old address. The new address is answered by the Worker, which asks itself for the old page (header
  `x-rtt-evmove`, so it is not redirected) and rewrites every reference to the old address: canonical, `og:url`,
  `<base>`, structured data, the page's own links and encoded share links. Scripts that test the address for
  `/christmas-events/` keep seeing the old one (`aliasPage`). Response header `x-rtt-moved: event-new`.
- **The old address** answers 301 to the new one (query kept, `x-rtt-moved: event`).
- **Links everywhere** (guides, weekend pages, the hub, other event pages, sitemaps, `.md` copies) point at the new
  address (`evMoveLinks` in `discover`, `moveXml` and `fetch`). Image paths and card keys (`data-rtt-evp`,
  `data-rpl-k`) keep the old slug, so plans, counts and images are untouched.
- Noindex rules still follow the old address (the Worker builds the page as the old one), so a held event stays held.
- Test: `worker/test/evmove.test.mjs`.

### Events the Worker adds to a guide (`worker/src/extra-events.js`)

For an event with no Squarespace page, booked through a partner. First: **Wollman Rink Ice Skating in Central Park**
on the NYC guide, after the Rockefeller Center rink card, with our Viator affiliate link exactly as Matt gave it.
The card is added before healing (`healed()`), so counts, explorer, agenda, CTA and weekend page all see it; its Event
goes into the guide's graph. Its own page is built by the Worker at
`/new-york-events/new-york-city/best-christmas-activities/wollman-rink-ice-skating-in-central-park` in the site's
header and footer (`mdShell`), with hours, prices, FAQ and its own WebPage, BreadcrumbList, Event and FAQPage data.
Facts from wollmanrinknyc.com (Dec 8 2026). Viator rules hold: the link unmodified, `rel="sponsored nofollow noopener"`,
new tab, no Viator text or reviews. A new page is `noindex` and out of the sitemap until Matt reviews it
(`index: false`; set it to `true` to release).

### The event page design (Dec 8 2026, `worker/src/extra-page.js`)

Matt asked for a one-of-a-kind listing page that follows E-E-A-T, is authentic and useful, sells the Viator ticket, has
complete structured data and is easy for AI to read. Wollman Rink is the first. What the template does, in order:

- **Hero**: the headline sits in the photo's own night sky (the hero color is sampled from the photo), with the byline
  "By Kelsey and Matt Cecil, who skated here themselves" and the updated date.
- **The short version**: six facts a reader or an AI can lift as is (best for, season, where, tickets, one tip, no re-entry).
- **The ticket**: the only amber on the page. On computers it stays in a right-hand rail while the reader scrolls; on
  phones a slim bar with "Get tickets" appears once the ticket has scrolled away (the plan bar moves up to make room).
  Every Viator link is Matt's link, unchanged, `rel="sponsored nofollow noopener"`, with a GA4 `booking_open` event
  (`partner: viator`, `placement`: top, steps, tickets or bar).
- **Our night**: their own account first, then "what we loved" and "what we would warn you about". Only what they told us.
- **The night as six steps**, then the reference facts: hours and ice cuts by day (today's row is marked, New York
  time), getting there with subway and bus badges, igloos and movie nights (Instagram posts load only when near the
  screen), Melba's, the Stay22 hotel map, good to know, questions.
- **More Christmas experiences**: Matt's Viator widget of New York Christmas tours, exactly as he gave it, after the hotel map.
- **More Christmas in New York City**: Matt's four links (this weekend, the guide, Christmas Live, New York trains) and
  the two other rinks.
- **Who wrote this, and how we checked it**: who they are, that they went, where each fact came from and when, and the
  commission disclosure.
- **Structured data**: one graph tied together by `@id`: WebPage (authors, speakable, dates), Article, ImageObject,
  BreadcrumbList, Event (two Viator offers, $40 and $28), the rink as a Place with opening hours for the season, HowTo
  (the six steps) and FAQPage. The test checks that every reference resolves and that every FAQ and step is on the page.
- **For AI readers**: `<page>.md` serves the same content as plain text (linked from the page's head), and the page's
  sections are plain HTML with real headings, lists and one table.
- No rink price list on the page (Matt: it competes with the Viator sale); prices shown are Viator's, with the date checked.
