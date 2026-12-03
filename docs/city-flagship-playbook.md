# Flagship city pages: how New York City was built, and how to build any city to the same standard

New York City (`/new-york-events/new-york-city/best-christmas-activities`) is the first **flagship city page**. A
flagship goes beyond the city pages that `MD_PAGES` switches on ([city-pages.md](city-pages.md)). It is researched
event by event and written in Matt and Kelsey's voice, and every event has its own page. It has plans a parent can
follow, full schema, and links into the train, today and hub pages. It updates itself every 10 minutes, and collapsed
sections keep it short to scroll.

Use this file to bring any city to that standard. It covers the research standard, the sections, the writing rules,
the schema, event pages, internal links, the Worker switches, QA, and every mistake we hit on New York, so the next
city doesn't repeat them.

Related playbooks: [city-pages.md](city-pages.md) (what every city gets), [today-pages.md](today-pages.md),
[train-pages.md](train-pages.md), [train-ride-pages-playbook.md](train-ride-pages-playbook.md),
[international.md](international.md).

---

## 1. What "done" means for a flagship city

A city is done when all of these are true. Check each one on the live page, not in the code.

| # | Standard | New York result |
|---|---|---|
| 1 | Every Christmas event a family could go to in the city and its near towns has a card: the big famous ones, plus markets, lights, trains, Santa, shows, skating, parades, tree lightings, museums, zoo and garden lights, story times and church events. | 60 cards (53 at the start of Dec 2, 7 added) |
| 2 | Every card links to its own event page (`data-rtt-evp`), so the counts include it and authority flows to it | 60 of 60 |
| 3 | Every date on every card was checked on the host's own page this season, with a "checked" date | checked 2026-12-02 |
| 4 | Three "perfect day" plans (kids / whole family / just the two of you) in walking order with times | `#rtt-days` |
| 5 | The **Christmas break** list (Dec 26 to 30, what is actually open) | `#rtt-break` |
| 6 | The **sensory-friendly** list (quiet hours, low-sensory sessions, calm alternatives) | `#rtt-calm` |
| 7 | **Christmas trains** in and near the city, grouped by distance, linking every train ride and train-show page | `#rtt-trains`, 37 links |
| 8 | Full JSON-LD: an Event node for each card, expanded per date when an event runs on set days; TouristTrip for each plan; ItemList for each list; FAQPage; BreadcrumbList | 179 Event nodes, 3 TouristTrip, 4 ItemList |
| 9 | Links in from the hub, the state guide, the home page, the train guide and the today page; listed in the sitemap and the events directory | all |
| 10 | Live: weather, "today", "this weekend" and past-event removal update without anyone touching the page | every 10 minutes |
| 11 | As much as possible is collapsed, while Google still reads every word and every schema node | folds + explorer cards |
| 12 | Fast: shared finished-page cache; large scripts and styles moved out of the HTML | 238 to 274 ms cached |
| 13 | Phones and accessibility: no sideways scroll at 390px, 12px minimum text, 4.5:1 contrast, focus rings, reduced motion, labelled controls | passed |
| 14 | No duplicates: one page per event; merged pages 301 to the kept page, and links point straight at it | 4 merged |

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

---

## 7. Worker switches for a flagship city (`worker/src/index.js`)

| Switch | What it does | For a new city |
|---|---|---|
| `MD_PAGES` | the standard city upgrades ([city-pages.md](city-pages.md)) | usually already on |
| move in the database (`pages`, kind `city`) | per-state address, 301 from the old one, all links rewritten | `/api/city-move` only knows the old folders, so run a SQL file like `tools/moves/los-angeles.sql` with wrangler |
| `EXT_PAGES` | explorer cards, folds, live weather, sprite icons, externalized scripts/styles, shared page cache | add the city path |
| `FOLDS` | which sections collapse and their labels | **the "Towns near New York City" label is hard-coded**: make it read the city name before the second city goes on |
| `kidsWeather` (+ `data-until`) | weather box: before noon today's high/low; noon to 7 pm "now and tonight"; after 7 pm tomorrow | needs the city's coordinates |
| heal cache key includes a 10-minute bucket | the page refreshes every 10 minutes | automatic for `EXT_PAGES` |
| `sharedPageRequest` cache | one cached finished page for everyone, signed-in included (`x-rtt-page: hit/miss`) | automatic for `EXT_PAGES` |
| `RTT_NOINDEX` | holds new event pages out of Google | add/remove paths |
| `RTT_REDIRECTS` | merged duplicate pages | add pairs |

After changing explorer code, rebuild the assets: `node worker/scripts/build_explorer.mjs`. Add any new test to the
list in `.github/workflows/worker.yml`. Merging to `main` deploys.

---

## 7b. Moving a city to its per-state collection (do this first, before any other build step)

Every flagship lives at `/<state>-events/<city>/best-christmas-activities` (NYC: `/new-york-events/new-york-city/...`,
LA: `/california-events/los-angeles/...`). Missed on LA at first; the steps:
1. **Collection**: if the state has none, add a Blog page (side-by-side layout) under *Not Linked*, title
   "<State> Events", slug `<state>-events`. Copy the events collection's Page Header and Post Blog Item code injection
   into it with `6ae8c64da7d5c013a6eb8e11` replaced by the new collection id (the CSS is scoped by collection id), and turn
   on "hide category and tag pages from search". Delete the sample posts Squarespace adds with
   `DELETE /api/content-items/<id>` (back them up first). Setting `workflowState: 2` through the API returns 200 but does
   not stick, and a live sample post becomes the flagship's "next post" link.
2. **Post**: POST `/api/content-items` into the new collection with urlId `<city>/best-christmas-activities`, copying
   the old post's layout, title, excerpt, SEO title and description, post code injection, featured image
   (`systemDataId` and friends) and social image (`seoData.seoImageId`; without it the page has no `og:image`), with no
   tags or categories. Set `publishOn` to the old post's date, or Squarespace's own Article schema says the move date
   while our BlogPosting says the original. Rewrite the page's own old path to the new one
   (`/christmas-events/<old>(?![a-z0-9/-])`), leaving its today page (`/<old>/this-weekend`) alone.
3. **Database**: the SQL file (step above) marks the old row gone and adds the new live row; the Worker then 301s the
   old address and rewrites every link to it (within 5 minutes).
4. **Worker**: put the new path in `EXT_PAGES`; add `/<state>-events/*` to `images-worker/wrangler.toml` and deploy it
   with `npx wrangler deploy` from `images-worker/` (it is not on Workers Builds).

## 8. Editing the stored Squarespace post (safely)

- Read: `GET /api/content/blogs/<collectionId>/text-posts/<itemId>` from the admin tab (ids come from the live page:
  `Static.SQUARESPACE_CONTEXT.collectionId` and `data-item-id`). The page is one code block (`type 1337`).
- **Back up first**, every time: `IndexedDB rtt-sqsp-sync / backups`, key `<id>@<updatedOn>`.
- Edit `value.html` and `value.wysiwyg.source` to the **same** string, then `PUT` with header `X-CSRF-Token` (the
  `crumb` cookie).
- Large payloads: build them in the workspace, push to a `content/<city>-*` branch, and `fetch` the raw GitHub URL from
  the admin tab. Never paste large HTML through the browser tool.
- Stored text uses `&#x27;` for apostrophes and `’` in copy; match both when replacing.
- After saving, check the served page. The shared cache holds a page for up to 5 minutes.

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

---

## 10. Mistakes we made on New York (don't repeat them)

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
- **Free versus paid comes from the directory.** The Worker moves a card to the free or paid section by the directory's
  `is_free`, which the detail backfill reads once from the event page's own schema (offers price 0 or
  `isAccessibleForFree`). When an event turns out to be free, fix the event page's schema too, then have Matt run
  `npx wrangler d1 execute rally-events --remote --command "UPDATE events SET detail_at=NULL WHERE slug='<slug>'"` so
  the next 15-minute run re-reads it.
- **"No price listed" is not "free".** Prices usually sit on the ticket page, not the info page: tscheckout,
  sharpseating, arts-people, zentix, Fever, Eventbrite and box-office carts all list them. Mark an event free only when
  the host says so; otherwise give the real price or range (`AggregateOffer`) or leave it ticketed with the link.
- **Check that each card's links belong to its host.** Both Grove cards and their event pages sent readers to The
  Americana at Brand. Compare the host link, the `data-cal` link and the schema offer URL on every card.
- **Find a card by its heading link** (`class="rtt-evp-h" href="/christmas-events/<slug>"`), not the first link to the
  event: the intro links some events before their card, and slicing from there corrupted the page in a dry run.
- **Uniqueness check before saving**: compare each planner section with the last flagship city using 6-word phrases.
  Rewrite any shared intro. LA ended at 0.6% (days), 2.9% (break) and 0% (calm) against New York.

---

## 11. The routine for one city (in order)

1. Inventory: directory brief, live cards, Search Console, train data (section 2.1). Write the gap list.
2. Research the gaps against the coverage checklist (2.2), cheaply (2.4). Import new events to the directory.
3. Write the new cards and the four planner sections (perfect days, Christmas break, sensory, trains) in voice (3).
4. Build the JSON-LD additions (4). Save the post with a backup (8).
5. Build, publish (noindex) and link the event pages for every card without one (5).
6. Internal links in and out, and merge duplicates (6).
7. Worker: add the path to `EXT_PAGES`, check that the `FOLDS` labels name the city, then test and open a PR (7).
8. QA (9). Fix and re-check.
9. Release the new event pages from `RTT_NOINDEX` once Matt has reviewed them.
10. Write what you did and anything new you learned into this file.
