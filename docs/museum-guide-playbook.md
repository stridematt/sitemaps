# Museum guide pages: the upgrade playbook

First written December 8, 2026, after finishing the Colebrookdale Railroad guide
(`/museums/colebrookdale-railroad-boyertown-pennsylvania`) end to end, and kept current through the rollout (last update
Dec 9, 2026, after 11 pages). It records what an upgraded museum guide is, how each part is built, the rules Matt set,
the mistakes made and how they were fixed, and the checklist for the next page. Section 0 is the cold start for an agent
with no other context; the rest is the reference. Read it before changing any museum guide.

Related: [train-ride-conversion-playbook.md](train-ride-conversion-playbook.md) (the FareHarbor booking model the
museum pages reuse), [squarespace-code-injection.md](squarespace-code-injection.md) (what the site-wide injection
holds), [train-pages.md](train-pages.md).

---

## 0. Start here (any agent, cold)

This section is enough to pick the work up with no other context. Read it, then sections 3 to 9e.

**The project.** rallytakesthetrain.com is Rally Takes the Train, a children's book site run by Matt Cecil (owner; he
reviews and merges every pull request himself). Among its pages are 112 train museum guides (`/museums/<slug>`). The 46
whose Christmas train books through a FareHarbor company that pays Rally a commission are being brought, one at a time,
to the standard of the model page,
https://www.rallytakesthetrain.com/museums/colebrookdale-railroad-boyertown-pennsylvania :
- an opener that starts with the railroad's history (a researched `hook`), then this Christmas's trains, linked by name;
- an SEO title, H1 and description written from Search Console data to win more clicks, without taking searches from
  the railroad's own Christmas train ride pages (`/christmas-train-rides/<state>/<ride>`, section 3a);
- a Christmas train photo first in the header;
- every trip with a "**$X to $Y** projected price" line and a "See live pricing" button to its own FareHarbor item with
  Rally's commission tags, and a two-sentence disclosure;
- links to each ride page that name the train, and a "Learn the history of <railroad>" link back from each ride page;
- clean structured data (one graph, every Christmas Event priced and placed);
- the post's publish date (`publishOn` in Squarespace and `datePublished`/`dateModified` in the post's JSON-LD) set to
  the day of the upgrade (Matt, Dec 9).

**Where things are.**

| What | Where |
|---|---|
| Repo | `stridematt/sitemaps` (GitHub). `worker/` is the Cloudflare Worker `rtt-hreflang` that rewrites every page; Workers Builds deploys `main` in about 3 minutes after a merge |
| Page text | the Squarespace post body (one code block per post), edited through the admin API from a signed-in Chrome tab (section 6, `tools/museum/agent/publish.js`) |
| Per-page Worker settings | `worker/src/museum-xmas.js` (`MUSEUM_XMAS`: rides, titles, h1, desc, lead, hook, histLine, why) and `MUSEUM_HERO` in `worker/src/trains.js` (header photos) |
| Ride data | `tools/trains/trains.json` (rebuilt every 3 hours by `build_trains.py`; never edit it), with fixes in `status.json`, `stories/<state>.json`, `museum_fix.json`, `extra_rides.json`; prices and sold-out flags also load into D1 (section 9e) |
| Each finished page's record | `tools/museum-posts/<slug>.prev.html` (stored body before), `.html` (after), `.model.py` (the edits) |
| Agent kit | `tools/museum/agent/`: `BRIEF.md` (one page, start to finish, definition of done), `queue.txt` (the pages left, in order), `xm.mjs`, `hero.mjs`, `qa.mjs`, `shot.mjs`, `buttons.mjs`, `stored.js`, `publish.js`; `tools/museum/audit_page.py` |
| Repo rules | `AGENTS.md`, `docs/AGENTS.md`, `docs/agents/parallel-work.md` (claims, several agents at once) |

**Access an agent needs.** The repo with push access (`gh` CLI); the Supermetrics MCP (Search Console, data source
`GW`); Firecrawl MCP (fares and research); Chrome through Claude in Chrome with a tab signed in to the Squarespace admin
of rallytakesthetrain.com (scripts only, never navigate that tab, never open new tabs; Matt approves new ones); Node 22
with Playwright (`/opt/node-tools/node_modules/playwright`; elsewhere `npm i playwright` and change the import) and
`axe-core` in `tools/ce/audit/node_modules`. Curl to rallytakesthetrain.com needs a browser user agent
(`-A "Mozilla/5.0 Chrome/131"`). Not needed and not to be touched: Cloudflare's dashboard, account settings (ask Matt).

**State on Dec 9, 2026, 11:30 Pacific.** 46 of 46 done. 36 are merged and live (batch 7 #931, the Mistletoe Magic
rename #933 and the Wikipedia cleanup #936 all merged Dec 9). The batch 8 PR (`museums/batch-8`) adds the Worker layer
and ride data for the last 10, whose posts are already published (Leadville, Pennsylvania Trolley Museum, Buckingham
Branch, Cape May Seashore Lines, Everett, Rockhill Trolley Museum, Adirondack, Grand Canyon Railway, Kentucky Railway
Museum, Cumbres & Toltec). `tools/museum/agent/queue.txt` is empty. No post is half published (each read back equal
after the publish). What is left: section 11 step 5 on the batch 8 pages after the merge, the D1 command, and the open
items in section 10.

**How to work.**
- *One agent, one page*: follow `tools/museum/agent/BRIEF.md` from top to bottom. It ends with a PR for Matt.
- *A lead with several agents* (four worked well on Dec 9, about 20 minutes a page each): section 9d. The lead hands each
  agent the brief and a shared notes board and claims folder, reviews every page against the model with `xm.mjs` and
  the live checks, merges the agents' branches by full sha into one `museums/batch-N` branch (resolve the `MUSEUM_HERO`
  conflict by keeping both), runs the full test suite against a clean `origin/main`, opens one PR with every page's
  link and what was checked, and owns all shared code and this playbook.
- *After every merge*: wait for the deploy, then `audit_page.py` and `buttons.mjs` on each page, check each ride page's
  history link, and when the next ride data build has run, give Matt the D1 command (section 9e).
- *If an agent was stopped*: `stored.js` on its claimed pages before anything else (section 9e).

**What Matt expects in a report.** The PR link, each page's link, what was checked and how, anything not done yet and
why. No em dashes, no exclamation marks, never "magical", in reports as on pages.

## 1. Where we are

| | |
|---|---|
| Museum guides upgraded to the Arkansas & Missouri design (`amx-page`) | 106 (only FareHarbor commission railroads; 6 non-FareHarbor pages skipped) |
| Pages with coordinates in their structured data | 106 of 106 |
| Pages with a nearby Viator city (within 160 km) | 100 (no widget on the other 6) |
| Pages with a YouTube video (now a tap-to-play poster) | 20 |
| Pages with every step below done, including a history hook | 46 of the 46 FareHarbor commission guides (36 live, 10 in the batch 8 PR; section 0 and section 10) |

Colebrookdale is the reference. When in doubt, open it and match it.

## 2. What an upgraded guide is, top to bottom

Each part says where it comes from. "Post" means the Squarespace blog post body (edited through the Squarespace
API, section 6). "Worker" means `worker/src`, applied on every request, only on pages whose post has `amx-page`.

| Order | Part | Source |
|---|---|---|
| 1 | Title, H1, meta description and the opener (history hook, then this Christmas's trains with next dates, then "Book seats instantly") | Worker: `trMuseumXmas` with the page's entry in `MUSEUM_XMAS` (`worker/src/museum-xmas.js`: `titles`, `h1`, `lead`, `hook`, `rides`) |
| 2 | Hero with credited railroad photo | Worker: `trMuseumHero` (`MUSEUM_HERO`) |
| 3 | Quick nav "Jump to a section": opens the folds, "Open all", and "Book a hotel nearby" at the end | Worker: `trMuseumFold` builds `nav.rtt-qn` from the section headings; `muStayDo` adds the hotel link |
| 4 | At a glance and contact panel (A&M design, Christmas train button, "Save and share" row with passport, coloring book and share) | Worker: `trMuseumPanel2` redraws the post's glance and contact blocks |
| 5 | Sections, each a `<details class="rtt-mf">` fold with its H2 in the summary and a hand-written teaser (`data-teaser`) | Post (content and teasers), Worker (`trMuseumFold`: folds, labels, close buttons) |
| 6 | Christmas trains card, fares table and year calendar, every train linked to its FareHarbor item | Post (`cbf-*`, `cby-*` on Colebrookdale), plus the Worker's Book instantly card |
| 7 | History, story ("Only here"), photos, video, FAQ, kids section ("Rally's Train Explorer"), Museum Verified | Post |
| 8 | Family hotels near the museum (Stay22 map) and More things to do (Viator) | Worker: `muStayDo` in `worker/src/index.js` |
| 9 | More family train guides | Post (site code block), restyled by the Worker (`trMuseumTail`) |
| 10 | Next stops from the town, nearby Christmas trains, state links | Worker: `trMuseumNextStop`, restyled by `trMuseumTail` |

Removed on every upgraded page by the Worker: Rally book promos and the flip book (`trMuseumNoBook`), Amazon in the
structured data and Rally artwork in the kids section (`trNoAmazonLd`, `trMuseumNoStore`), the "We're sorry about the
ads" house ad, the book boarding pass popup (`data-no-rbo` on `<body>`), and 13 unused site-wide blocks
(`museumLean`, `worker/src/museum-lean.js`, section 5).

## 3. Rules Matt set (all still in force)

Voice and facts
- No em or en dashes, no exclamation marks, never "magical". Applies to every visible word, the hook included.
  The one exception is the kids section ("Rally's Train Explorer": "Hi! I'm Rally the corgi", "All aboard!"): Matt
  keeps its kids voice, exclamation marks included (Dec 8). Do not edit it; the audit leaves it out of the voice
  checks.
- Facts only from the railroad's own site, FareHarbor listing or FAQ, read this season. Say when they were checked
  ("Facts from the railroad's FAQ and FareHarbor pages, checked December 8, 2026"). History may also come from an
  authoritative reference (a state encyclopedia such as the Encyclopedia of Arkansas, a National Register nomination),
  listed in the page's Sources. Never from forums, Facebook groups or other train sites, and never from Wikipedia
  (Matt, Dec 9 2026: Wikipedia is not a source; structured data `sameAs` links to a Wikipedia entry are entity links,
  not sources, and stay). A fact only Wikipedia supports is cut.
- Museum Verified pages (the railroad reviewed and approved the page): the railroad's review counts as a source, so a
  reviewed fact stays unless the railroad's own current site contradicts it; then the railroad's site wins (lead's call
  on Matt's "whatever is best", Dec 9 2026).
- Upgrades are additive. Keep every bit of existing history, the kids section and Museum Verified. Never turn a
  guide into a booking page.
- The opener leads with history that makes a reader want to keep reading; booking comes after, in one line
  (Dec 8: "focused on the history not just booking"). The description comes from `desc`
  (section 3a), written for the searches the museum page owns.
- No railroad prices in SEO titles or descriptions.
- Fares are approximate guides: keep them generally correct and send people to the FareHarbor link for live prices.
  For seat-selection items FareHarbor shows no fare until seats are picked; use the railroad's published range.

Booking
- Every train links to its own FareHarbor item, commission format:
  `https://fareharbor.com/embeds/book/<co>/items/<pk>/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no`
  with `target="_blank" rel="noopener sponsored" data-ke-skip="" data-no-rbo=""`.
- Trip cards (Dec 8): the price line reads "**$65 to $102** projected price. Select the button below to see live
  pricing." (with detail: "**$65**, adults in coach, $55 ages 2 to 12. Projected price; select the button below to see
  live pricing."; "a button below" when a card has several). A single button says "See live pricing"; cards with
  several trains keep their labels (Dinner, Lunch, Brunch).
- The booking disclosure is two short sentences, no more: "Dates checked <date>. The buttons open the railroad's
  FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you." Senior fares, gift cards
  and the state guide link do not belong in it (the state guide is already in Next stops).
- FAQ answers about prices link to `#fares`.

Ads and Rally promotion
- No Rally book ads of any kind on museum pages (flip book, book cards, signed copy, boarding pass popup, house ad).
- Coloring pages only for Museum Verified museums that have their own custom book.
- Railroad and FareHarbor photos are fine, always credited.
- The first photo (the header band, and so the share image) is a Christmas train photo whenever the railroad runs
  Christmas trains and one can be found (Matt, Dec 8). Look first at the railroad's own Christmas excursion pages: their
  main image (`og:image`) is usually the best one. Check the gallery (`more` in `MUSEUM_HERO`) before adding a new
  photo; Colebrookdale's was already there at a higher resolution. The band crops to 21:9 at 50% 58%, so check that
  the train stays in frame on desktop and phone.

Design
- Match the Arkansas & Missouri page. Tokens: ink `#231c19`, red `#8c1005`, red hover `#a8170b`, pine `#1f3326`,
  brass `#b8862a` (focus rings), mute `#5f554f`, rule `#e2d9cc`, tint `#f8f4ee`. Headings in Archivo condensed
  (`font-stretch` 62 to 80%, weight 800), body in Nunito.
- Sections open with a rule (6px red for a main block, 2px ink for a secondary one), not cream rounded cards. Lists
  are ruled rows, not card grids. No category eyebrows, no "Explore →" arrows, no coral pills.
- Everything sits in the post's 740px column, centered. Squarespace's containers are wider than the post on screens
  past about 1500px, so any block outside `.rtt-post` needs `max-width:740px; margin:0 auto`.
- Use container queries inside the column, not viewport media queries (the column is narrow on a wide screen).
- Collapsed sections stay in the HTML (native `<details>`), so Google reads everything.

Pages stay independent
- Each page carries only the code it uses (Dec 8: "keep them clean and light"). Page features go through the Worker
  for that page type, never sitewide Squarespace injection.

## 3a. Title, H1 and description: book Christmas trains without competing with the ride pages

The goal (Matt, Dec 8): as many Christmas train bookings as possible from the museum guide, without taking searches
from the railroad's Christmas train ride pages (`/christmas-train-rides/<state>/<ride>`), which book directly.

**Split the searches by who owns them.** Pull 90 days of Search Console (Supermetrics `GW`, account
`sc-domain:rallytakesthetrain.com`, report `STANDARD`, fields `query,page,clicks,impressions,ctr,position`, filter on
the railroad's name and its town), then the page totals for the museum page and each ride page.

| Searches | Owner | Why |
|---|---|---|
| The railroad's name: "<railroad> tickets", "<railroad> schedule", "<railroad> christmas", car names, the line's name | Museum guide | The ride pages never use the railroad's name in their titles |
| The train's own name ("santa's polar bear express boyertown pa") and "<town> santa train" or "<town> christmas train" | Ride page | Their titles are "<Town>, ST Santa Train {year}" and "<Town>, ST Christmas Train {year}" |

**Maximize CTR (Matt, Dec 9: "make sure we are using Supermetrics to optimize pages so we maximize CTRs").** Pull the
page's queries with `ctr` and `position` (Supermetrics `GW`, 90 days and 28 days). For every query with 20 or more
impressions, compare its CTR with what a result at that position usually gets:

| Position | 1 | 2 | 3 | 4 | 5 | 6 to 7 | 8 to 10 | 11 to 15 |
|---|---|---|---|---|---|---|---|---|
| Typical CTR | 28% | 15% | 11% | 8% | 7% | 5% | 3% | 1.5% |

A query well under its line is a title and description problem, not a ranking problem: the page shows and nobody
picks it. Rewrite for that query:
- Put the searcher's own words first, in their order ("Arcade Train Ride 2026", not "Arcade & Attica Railroad 2026:
  Train Rides"), then the railroad's name if it is not already there.
- Promise the thing the official site does not show at a glance: every date and departure, every fare, what is still
  on sale, sold out or the next date. Words that earn clicks on these pages: Tickets, Schedule, Fares, Dates, 2026.
- The description answers the search in the first 100 characters and ends with what the page has that others do
  not (live prices, every car, the history). No train names, no prices (rules above).
- Brand searches where the official site ranks first (CTR under 1% at position 7 to 10 is normal there): win the
  second click with "Tickets and Schedule" wording rather than chasing the brand.
Record the queries, positions and CTRs you used in the entry's `why`, so the next check 28 days later has a baseline.

**Write the museum page's fields for its own searches only.**
- Title (60 or fewer characters): `<Railroad> Tickets {year}: Christmas Trains`. The railroad's name and "Tickets" first
  (that is the search), the season after. Never "<Town> Christmas", never a train's own name, never a price.
- H1: `<Railroad> Tickets and Schedule: Christmas, Dinner and <Line> Trains ({year})`. "Schedule" picks up the
  schedule searches the page ranks 20 to 30 for.
- Description (158 or fewer, in `MUSEUM_XMAS.desc`): every kind of train, "dates, cars and live prices", and the
  depot's town. No train names, no prices.
- The history `hook` opens the page; the trains follow in one sentence, and **each train's name links to its ride
  page**. That sends Christmas readers to the page that books it, and the link text tells Google which page owns
  that train's name. The Christmas card, the year calendar and the fares section link to the ride page too.
- **Every link to a ride page names the train** ("Santa's Polar Bear Express in Boyertown: our full guide", not "Our
  full guide to this train"). Generic link text passes no meaning. Colebrookdale links to each ride page five times:
  opener, Christmas card, "dates and times", panel, fares. The ride pages link back from the top (section 3c).

**Colebrookdale, measured Dec 8 (90 days):** "colebrookdale railroad tickets" 916 impressions at position 7.5 with
0.66% CTR (the opportunity: a top-five result usually gets several times that); "colebrookdale railroad" 53 at 33;
schedule and car names (woodland, beaver, parlor, dining, lounge) about 60 more at 20 to 30. The ride pages: "santa's
polar bear express boyertown pa" at 1, "boyertown santa train" at 8. Last 28 days: museum 16 clicks from 1,264
impressions; Santa's Polar Bear Express page 8 from 657; 'Twas the Night page 4 from 359.

Before: title "Colebrookdale Railroad Tickets 2026: Boyertown Christmas" and H1 "...: Boyertown Christmas and Dinner
Trains", both reaching into the ride pages' "Boyertown Christmas train" searches. After: title "Colebrookdale Railroad
Tickets 2026: Christmas Trains", H1 "Colebrookdale Railroad Tickets and Schedule: Christmas, Dinner and Secret Valley
Trains (2026)", description "Colebrookdale Railroad tickets for 2026: every Christmas, dinner and Secret Valley train
with its dates, cars and live prices, from the depot in Boyertown." Recheck the CTR for the tickets search 28 days
after it ships.

## 3b. Final QA and polish (done on Colebrookdale, Dec 8)

**How it was checked**
- Layout at 320, 375, 390, 768, 1024 and 1360px with every fold open: nothing wider than the screen, standalone links
  and checkboxes at least 24px (WCAG 2.2 target size), no text under 12px.
- axe-core (WCAG 2.1 and 2.2 A and AA plus best practice) at 390 and 1360 on the page's own parts (header, post,
  hotels, guides, Next stops): zero violations after the fixes. The axe build is in `tools/ce/audit/node_modules`.
- Dates: every train's departures in FareHarbor's calendar API (`/items/<pk>/calendar/<yyyy>/<mm>/`) against the trip
  cards and fares table. FareHarbor's public API gives no fares for seat-selection railroads, so prices are checked
  against the railroad's own excursion pages; FareHarbor's booking page is the live price.
- Copy: every visible line scanned for stock phrases, every heading and teaser read in order.

**What `museumPolish` (`worker/src/museum-lean.js`) does on every upgraded page**
- Removes Squarespace's Previous / Next links (two unrelated museums), "NN min read" in the header, the "More for train
  families" box (its links are in Next stops and More family train guides) and the dotted eyebrow on the Christmas
  card.
- Turns off the fade-and-slide-in on scroll (`.rtt-rv`): it left blank screens until each section arrived.
- The fares table becomes one card per train on screens under 900px, each fare labeled by its class.
- Redraws the old-style parts in the A&M design: the opener (no drop cap; the trains as their own short paragraph with
  linked names), the Christmas card, the grown-ups and kids toggle, the highlight tags, the kids prompt, the museum's
  note box, "Only here", and every section heading in Archivo with no accented phrase.
- Accessibility: the coloring book link's name starts with its visible words, Viator's frame gets a title, ads get
  numbered labels, contrast fixes for the toggle, its New badge, the kids button and the ad labels.
- Left as is on purpose: the Museum Verified certificate (its own seal and style) and the kids section's voice.

**Copy rules learned:** never point at something that is not on the page ("not in the finder" became "not in this
table"); instructions follow the layout the reader sees ("Find your train, then your class", not "read across a row").

## 3c. Structured data, ads in sections, GA4 and links from the ride pages (Dec 8)

**Structured data (`museumLd` in `worker/src/museum-lean.js`).** The served page ends with one JSON-LD block, one
graph. The Worker:
- merges the post's graph, the photo header's block (`rtt-mh-ld`) and the Christmas Events (`rtt-mx-ld`) into it;
- drops Squarespace's own single WebSite and Article blocks and the site-wide brand graph (its Organization keys are
  copied first, without the book, videos or brand); the Book node never appears on a museum guide;
- gives every Event an `AggregateOffer` (lowest and highest fare from the same FareHarbor item's TouristTrip,
  `InStock`, the FareHarbor referral URL, seller = the operator), a photo, and the museum's street address and
  coordinates, sub-events too;
- rebuilds `museum.event` from the Events actually in the graph, keeps one VideoObject per video, and removes every
  `{@id}` reference that points at nothing;
- copies the served title and description into WebPage, the H1 into BlogPosting, and the first photo into both.
In the post, each Christmas train that is not on Rally's ride data gets its own Event with `subEvent` per date,
`description`, `performer`, offers with the FareHarbor item. The Worker adds the ride data's Events too, but skips any
train whose FareHarbor item the post already marks up (`trMuseumXmasEvents`), so no train is described twice.
Check after deploy: one block, every Event has offers with prices and a place, zero dangling references.

**An ad at the end of each section the reader opens (`FOLD_AD_JS`).** Matt's AdSense in-article fluid unit, slot
8923300643, layout key `-hh+z+68-1u-8p`. Added the first time a section is opened (never in a section open when the
page loads, until the reader opens it), above "Close this section", labeled Advertisement. Not for ad-free pass
holders or in the kids view. Museum pages set `window.rttNoAds` (kids-facing list) but take ads in the grown-ups view,
so that flag is not read. AdSense loads through the site's consent gate (`rttAdGate`). GA4: `museum_fold_ad`.

**GA4 on a guide (property G-XZGK9M350Q).**

| Event | When | Key event? |
|---|---|---|
| `fareharbor_paid_click` | any ticket button to FareHarbor (fare cards, sticky bar, panel), site-wide | yes, since Dec 9 2026 (Matt) |
| `train_ticket_click` | a ticket link that is not FareHarbor | yes |
| `generate_lead` | alert or email sign-up | yes |
| `museum_link_click` | ride page history link to the guide (`from: ride_top`) | no, a navigation measure |
| `museum_fold_open`, `museum_fold_all`, `quick_nav` | sections opened | no |
| `museum_fold_ad` | ad placed in an opened section | no |
| `museum_section_view` | hotels, things to do or Christmas card half on screen | no |
| `museum_partner_click` | a tap into the Stay22 map or the Viator widget | candidate |
| `museum_video_play`, `museum_sticky_shown` | video poster tapped, sticky bar shown | no |
Marking a key event is an account setting: ask Matt first. GA4 admin opens under `authuser=1` in Matt's Chrome (Dec 9).

**Ride pages link to the finished guide (`trHistGo` in `trains.js`).** Under the Get tickets box at the top of each
Christmas train page: "Learn the history of <railroad>" with a one-line teaser, linking to the museum guide. It appears
only when the guide is finished, which the code reads as: the museum's `MUSEUM_XMAS` entry has a `hook`. Give the
entry a `histLine` (the teaser, from the hook's facts) at the same time. The guide already links to every one of its
Christmas train pages (opener, Christmas card, panel, fares).

## 4. The Worker steps (in order) and what each needs

`trainsLayer` museum chain (`worker/src/trains.js`), each gated on `amx-page`:
`trMuseumXmas` → `trMuseumPanel2` → `trMuseumHero` → `trMuseumNextStop` → `trMuseumNoBook` → `trMuseumNoStore` →
`trMuseumFold` → `trMuseumTail`.

Then in `discover` (`worker/src/index.js`): `siteDiet` (which now runs `museumLean`) and later `muStayDo`.

| Step | Needs on the page |
|---|---|
| `trMuseumXmas` | an entry in `MUSEUM_XMAS`, a `.rtt-post__lede`, rides in `tools/trains/trains.json` that have not ended |
| `trMuseumPanel2` | the post's glance block and contact block ending in `rtt-mp-acts` |
| `trMuseumNextStop` | `ul.rtt-mp-near` in the post and coordinates in the structured data |
| `trMuseumFold` | `section.rtt-mp-sec` blocks with an H2; teasers in `data-teaser` |
| `muStayDo` | coordinates (first `latitude`/`longitude` in a JSON-LD block), the breadcrumb (`nav.rtt-mp-crumb`) for name and town, and `.rtt-xl` or `.rtt-nx2` to insert before |
| `museumLean` | nothing; it only removes the listed blocks |

## 5. Keeping pages light: how blocks were judged unused

`museum-lean.js` lists each removed block with its reason. To add one:

1. Measure CSS coverage per inline block on a sample of upgraded pages (about 10, spread through the list) at 1360
   and 390px with every `<details>` opened and the page scrolled. 0% on every sample is a candidate.
2. A 0% stylesheet can still be needed: popups and modals only match once opened (`#rtt-af-ask`, the cart), and house
   promos fill unfilled ad slots (`.rtt-house`). Check what creates the class before removing it.
3. JS coverage is not reliable here (Rocket Loader runs the inline scripts). Read each script's first lines for its
   own guard instead.
4. A script that "returns when X is on the page" may be the thing that puts X there. The old museum helper returns
   when `.rtt-wsc` exists, and it is the script that builds `.rtt-wsc`. Removing it took 900px off the page.
5. Compare before and after on three pages at two widths: page height, count and size of rendered text elements, script
   errors. All must match exactly.

The bigger version of this (moving page-type code out of Squarespace's site-wide Code Injection) is still to do. It
touches every page, so it gets its own pass.

## 6. Editing the post body (Squarespace)

- Use the one signed-in Chrome tab. GET and PUT
  `/api/content/blogs/6ad6868ebd1bcc554be3c109/text-posts/<post id>` with header `X-CSRF-Token` set to the decoded
  `crumb` cookie.
- Set both `value.html` and `value.wysiwyg.source`.
- Back up the post first to IndexedDB `rtt-backups` under a dated key.
- Return booleans from page scripts, not ids or keys (tool output with hex ids gets blocked).
- Colebrookdale's post id is `6ad696bca8bec44fefd2501c`.

## 7. FareHarbor data

- Items: `https://fareharbor.com/api/v1/companies/<co>/items/`
- Dates: `https://fareharbor.com/api/v1/companies/<co>/items/<pk>/calendar/<yyyy>/<mm>/` (the availability endpoint
  returns HTML; use the calendar one).
- Year calendar cards: one card per trip with what it is, who it suits, the dates, and its own booking link
  (Colebrookdale has 18).

## 8. Checklist for the next page

Arkansas & Missouri (Dec 9) was done with exactly these steps; its post builder is
`tools/museum-posts/arkansas-and-missouri-railroad-springdale.model.py` (the edits, as find and replace on the old body).

1. **Pick** the next page: the first slug in `tools/museum/agent/queue.txt` that is not done (no `hook` on
   `origin/main`) and not claimed (section 0). One page per agent.
2. **Read the served page** and its post body: `curl -s -A "Mozilla/5.0" https://www.rallytakesthetrain.com/museums/<slug>?format=json`,
   `item.body`. The stored post is the part from `<div class="rtt-post rtt-mu-page` to the marker
   `\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">`. Run `python3 tools/museum/audit_page.py <slug>` for the starting point.
3. **FareHarbor, every item** of the railroad's company: `/api/v1/companies/<co>/items/`, then each item's calendar
   for this month and the next twelve (section 7). Look for Christmas trains the ride data does not have (the A&M's
   Monett Holiday Express) and dates the ride data still lists but FareHarbor no longer does (its Springdale December
   22). Fares: Firecrawl scrape of one availability's book page,
   `/embeds/book/<co>/items/<pk>/availability/<availability pk>/book/?full-items=yes&flow=no`, `waitFor` 6000 (the API
   has no prices). One scrape per item is enough unless evening and day fares differ.
4. **Ride data fixes** (`tools/trains/`): a dropped date or changed season goes in `status.json` (`drop_dates`,
   `season`, `tickets`, `checked`); the ride page story in `stories/<state>.json`; a ride's museum page in
   `museum_fix.json`. Every Christmas ride of the railroad goes in its `MUSEUM_XMAS` `rides` list, other states too.
5. **History**: the railroad's own history page, then one authoritative reference for the line (rule above). Find the
   oldest or hardest thing (a tunnel, a furnace), a surprising person or story, and what families ride today.
6. **Search Console** (Supermetrics `GW`, 90 days, page filter on the slug and the ride pages): split the searches by
   owner (section 3a). Write `titles`, `h1` (110 characters or fewer, so it is also the article headline), `desc`
   (158 or fewer, no train names, no prices) for the museum page's own searches. Keep a title written the same week
   unless the data says otherwise: changing it again resets the measurement.
7. **`MUSEUM_XMAS` entry**: `rides`, `titles`, `h1`, `desc`, `lead`, `hook`, `histLine`, a comment with the facts'
   sources, `why` with the queries. Adding `hook` turns on the history link on every ride page of the museum.
8. **Christmas photo first** (`MUSEUM_HERO`): look at the FareHarbor item images of the Christmas trains first (the
   item JSON `images[].image_cdn_url`), then the railroad's gallery. Check the 21:9 crop at 50% 58% before choosing.
   The old first photo moves to `more` with a caption.
9. **Post body** (edit as find and replace on the old body, in a builder script; every replacement must match once):
   - Christmas section: one `amx-trip--xmas` card per Christmas train, by date: the date numeral, what it is, where it
     boards, every departure time, "**$X to $Y** projected price. Select the button below to see live pricing.", a "See
     live pricing" button to the FareHarbor item (commission link) and a link to the ride page that names the train.
     Sold out trains get one line in the intro, not a card.
   - The two-sentence disclosure after each block of buttons (section 3). Fees, senior ages and discounts move to Know
     before you go.
   - Every other trip: projected price line, "See live pricing", its own FareHarbor item (never the company's item
     list), the next posted date when there is one.
   - History section: the facts behind the hook, in more depth, with years and names.
   - FAQ: the price answer links to the fare table; any answer that names a Christmas train links to its ride page by
     name.
   - Sources: add the history reference and the railroad's history page; update the checked date.
   - Voice scan: no em or en dashes, no exclamation marks outside the kids section, no "magical".
10. **Publish date to today** (Matt, Dec 9): with the post body, set the BlogPosting's `datePublished` and
    `dateModified` in the post's JSON-LD to the moment of publishing (`2026-12-09T09:15:00-08:00`, Pacific time) and the
    post's `publishOn` in Squarespace to the same moment (the text-post JSON's `publishOn`, milliseconds). Never a moment
    in the future: Squarespace then schedules the post instead of publishing it. Done for
    Colebrookdale, Arkansas & Missouri and Arcade & Attica on Dec 8 at 23:31 Pacific.
11. **Publish the post** with `tools/museum/agent/publish.js` in the Squarespace tab: commit the old and new bodies
    (`tools/museum-posts/<slug>.prev.html`, the stored body exactly as `stored.js` hashed it, and `.html`), push, and fill
    the script's full commit sha and both SHA-256s. It refuses when the stored body changed since you read it (someone
    else published) or the fetched file differs, backs up to IndexedDB, PUTs `value.html` and `value.wysiwyg.source`,
    sets `publishOn`, and reads it back (section 6). Files come from `raw.githubusercontent.com` by full commit sha only
    (a branch name is cached for about five minutes and serves the old file).
12. **Worker PR**: the full worker suite (`for t in worker/test/*.test.mjs; do node $t; done`), compared with a clean
    `origin/main` worktree; a test that pins the page's old title or H1 gets updated in the same branch;
    `mergeable_state`; PR link to Matt with every page link and what was checked.
13. **QA** the served page before and after the merge: `audit_page.py` (every line ok), `qa.mjs` at 320 to 1360px with
    every fold open (no overflow, zero axe violations on the post's own parts), `shot.mjs` screenshots of the
    Christmas, history and trips sections at 390 and 1360 (look at them), the structured data (one block, every Event
    with offers and its own place, zero dangling references), both directions of the links (section 3c), and after the
    merge `buttons.mjs` (alert buttons, sold-out dialog, quick nav). Before the merge, `xm.mjs` shows what the Worker
    will render with the new entries.

## 9a. What the second page taught (Arkansas & Missouri, Dec 9)

Read this before starting the next page; each point cost time on the A&M.

1. **Start from FareHarbor's full item list, not the ride data.** The item list showed a Christmas train the site did
   not count as the A&M's (Monett, Missouri), a date the ride data still listed but FareHarbor had dropped (Springdale,
   December 22), a sold-out Breakfast with Santa and the first 2027 date of a day trip. None of that was on the page.
2. **Ride data lives in three files** (`status.json`, `stories/<state>.json`, `museum_fix.json`) and the Worker reads
   `trains.json`, which the build rewrites every 3 hours. A data fix shows on the ride pages only after that build.
3. **A railroad that crosses a state line** (A&M: Arkansas and Missouri) needs its out-of-state rides pinned in
   `museum_fix.json`; `build_trains.py` now keeps those.
4. **Same-name trains** need their town everywhere a reader or a search engine sees the name: the opener, the Christmas
   questions and the Event names in the structured data, sub-events included ("Holiday Express Pajama Train from
   Springdale at Arkansas & Missouri Railroad"). The Worker does all three when two of a museum's trains share a name.
5. **Check every place a Christmas Event lands.** Before the fix, every train got the museum's street address. After
   the merge, read the served structured data: one block, zero dangling references, and each Event in its own town.
6. **Write date-bound lines so they stay true after the date.** A card for a train ending tomorrow ("the last three
   trains of the Van Buren run") reads wrong a day later; either word it as the season's dates or revisit the page.
7. **Publish the post from a file on the branch**, never by pasting HTML into a tool call: push `<slug>.prev.html` and
   `<slug>.html`, fetch both from raw.githubusercontent.com in the Squarespace tab, compare SHA-256 with the stored
   body, back up, PUT, read back. Small fixes after that are one find and replace in the tab, mirrored in the repo file.
8. **The builder script is the record.** `tools/museum-posts/<slug>.model.py` holds every edit as a find and replace
   that must match once; rerunning it on the old body gives the new one, and it shows the next agent what changed.
9. **Matt merges within minutes.** Push everything, docs included, before opening the PR. A commit pushed after the
   merge needs its own PR (check `gh api repos/stridematt/sitemaps/pulls/<N> --jq .head.sha`).
10. **A title set the same week stays only if its CTR is on its line** (the CTR table in section 3a). A title under
    the line gets rewritten for the query it is missing.
11. **History from an encyclopedia makes the best hook.** The railroad's own history page gave the company story
    (1986, Burlington Northern, freight); the Encyclopedia of Arkansas gave the human one (300 men, the switchback, the
    renamed town, the date stone brought home in 2007). Use both, cite both in Sources.
12. **GA4 admin's `authuser` index moves** when accounts are added (it was 3, now 1). If GA4 opens on "Welcome to Google
    Analytics" or "Missing permissions", try 0 to 4.

Time on the A&M: research (FareHarbor, history, Search Console, photo) was most of it; the Worker entries, post
edits, QA and PR followed the checklist without surprises.

## 9b. When the Christmas train is sold out (Arcade & Attica, Dec 9)

The A&A's Santa's Wonderland Express had no seats left on any 2026 date. The page still earns: the reader who came for
it needs a way to get on next year, a train with seats this year, and the rest of the railroad's year.
- **Header and opener say so.** The photo header line reads "<train>: sold out for <year>" instead of "next train";
  the opener drops "next train" and ends "Every <year> train is sold out; get an email when <year + 1> tickets go on
  sale." The Christmas questions point at the alerts, not a Book instantly button. All three are automatic from the
  ride data's `sold_out`.
- **The Christmas card stays**, with its projected price, and its button says "Check for returned seats" (seats come
  back one at a time). The 2027 alert button sits beside it.
- **Name the nearest trains with seats**, each linked to its ride page by name ("Santa Express in Gowanda: dates and
  tickets"). Check them in FareHarbor first; `approximate_available_capacity` of 0 without `is_sold_out` is not proof
  of seats either way, so word it as "runs through <date>".
- **Seasons not yet on sale get the alert button first** and the booking calendar as a secondary link.
- **The structured data keeps SoldOut**: `museumLd` takes prices from the trip's fares (one AggregateOffer or a list of
  Offers) but never turns a sold-out Event into InStock.

## 9c. Page-specific styles need the accessibility check too

The A&A's own times table used light gray for "no train" and the struck-out sold times (2.6 and 3.9 to 1), its
breadcrumb's current page was 3.9 to 1, and the table scrolled sideways on phones without being reachable by keyboard.
Run the axe script on every page, not only the model: fix colors in the post's own CSS to the mute ink `#5f554f`, and
give any table or sketch that scrolls sideways `tabindex="0" role="region" aria-label="..."` (a plain fare table,
`<div class="amx-tbl">`, may carry them too: the Worker still stacks it into cards on phones). Scope the breadcrumb fix
as `.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}`: the breadcrumb sits outside the
`.amx-page` wrapper, so a rule that names `.amx-page` never applies.

## 9. Mistakes made, so they are not made again

| What happened | Fix |
|---|---|
| Panel styles used viewport media queries and squeezed in the narrow column | Container queries |
| The site's `.amx-glance` rules leaked into the new panel | Resets with `!important` in the panel CSS |
| Some contact blocks end in `</section>`, not `</div>` | Bound the block by its `rtt-mp-acts` actions |
| Contact rows past the usual four were dropped | Keep every row |
| Entities double escaped (`&amp;#x27;`) | Unescape before escaping again (`trUnEnt` knows `&#x27;`) |
| Class names clashed with the state guides' fold (`rtt-fold`) | Own prefix `rtt-mf` |
| Quick nav overshot while images loaded | Correct the scroll again at 650 and 1300ms |
| Automatic teasers cut at initials or picked addresses and photo credits | Hand-written teasers for all 106 pages |
| Viator's nearest destination for Boyertown was the region "New Jersey" (New York helicopter tours) | Pick only cities, never a REGION; among near ones the bigger city |
| A town-name search put Durango, Colorado in Mexico | No widget when there is no Viator city within 160 km |
| The closing blocks were off center past 1500px | Cap at 740px and center |
| Year cards had no inner padding: the post's `.rtt-post.rtt-post .cby-l>li{padding:0!important}` (a list reset) beat the card's own `.cby-c{padding}` | Put padding on the reset's own selector (`.cby-l>li.cby-c`); give cards 18 to 20px (16px on phones) |
| Headless Chrome got the bot check on the live site | Fetch with curl and serve that HTML to Playwright with `route.fulfill` |
| A PR was merged before the last two commits were pushed | Check the merged head commit; open a follow-up PR |
| Two trains with one name (the A&M's Holiday Express from Springdale and from Van Buren) read as one in the opener and the Christmas questions | The Worker adds "from <town>" when two of a museum's trains share a name |
| `museumLd` gave every Christmas Event the museum's street address, even trains that board in another town | Only trains from the museum's own town get its address and coordinates |
| A ride in another state than its railroad's page (Monett, Missouri; the A&M page is in Arkansas) lost its museum link at every build | `museum_fix.json` entries skip the state check in `build_trains.py` |
| Fold ads added after the page settled kept the same "Advertisement" label (axe: landmark-unique) | The fold ad script numbers every ad label when it adds one |
| A fix to a published post was fetched from a raw.githubusercontent.com branch URL and the old file came back (cached) | Fetch by full commit sha |
| `museumLd` read a trip's offers only as one AggregateOffer, so a trip priced fare by fare gave the Event no price, and it set every Event InStock | Prices from either shape; the Event's own availability wins |

## 9d. Running several agents (Dec 9)

Four agents at a time, each on one page, with a lead. The lead makes a shared folder outside the repo (on Dec 9:
`/home/claude/museum-queue/`) with a notes board (`board.md`, one line each, `- [agent N HH:MM] note`) and a claims
folder (claims are `mkdir <folder>/claims/<slug>`, so two agents can never take one page); the order is
`tools/museum/agent/queue.txt` (impressions, 28 days). Each agent gets `tools/museum/agent/BRIEF.md` plus the folder's
path. Each agent works in its own git worktree and branch
(`museums/<slug>`), changes only its page's post, its `MUSEUM_XMAS` and `MUSEUM_HERO` entries, its ride data lines and
its builder files, and does not open a PR: the lead reviews the page against the model, merges the branches into one
PR and owns every change to shared code (`museum-lean.js`, functions in `trains.js`, tests, this playbook). The shared
Chrome tab is for short fetch-based scripts only: never navigate it, and write only to your own post.

## 9e. What batches 1 and 2 taught (Dec 9)

- **Test every button on the live page, not just the links.** The post's "Alert me" buttons (`data-amx-alert`) did
  nothing on every upgraded page: they scroll to `#ticket-alerts`, which the Worker folds into a closed `details.rtt-mf`.
  The fold script now opens that fold first and keeps the form in view while late images and ads shift the page
  (PRs #873, #875). QA step: click one alert button and the Worker's sold-out "Get 2027 alerts" button at 390px; the
  form must open in view with the right train ticked and the email box focused. Keep the form id `ticket-alerts`.
- **Check the stored body's hash right before every PUT, not only at the start.** Another session can publish the same
  post while you work (the Virginia state guide changed twice in one hour). If the hash no longer matches, merge main,
  re-apply your change to their version, commit, and publish that.
- **An agent stopped mid-task:** before anything else, compare each claimed page's stored body (SHA-256) with its
  `.html` and `.prev.html`. Matches `.html`: published, review its branch like any other. Matches `.prev.html` or the
  post's `updatedOn` predates the claim: untouched, release the claim. Anything else: restore from IndexedDB
  `rtt-backups` or finish the publish by hand. Never leave a post between the two.
- **Batch merges:** agents' `MUSEUM_HERO` entries land next to each other in `trains.js`, so Git always conflicts there.
  Keep both entries (close the first with `    ],\n  },\n`), then `node -e 'import("./worker/src/trains.js")'`.
- **A new title or H1 can break an old test.** `lightframe.test.mjs` pins some pages' titles and H1s (Northern
  Central). Run the full suite on the batch branch, compare with a clean `origin/main` worktree (failing there too means
  it is not yours), and update the pinned text in the same PR. Never amend or force-push a pushed branch: add a commit.
- **The Worker rewrites `#ev-` links.** `mdCardLinks` turns any `href="#ev-..."` into the event's own page and drops the
  link when the card has passed. For an in-page jump to a card, use a link the Worker leaves alone and resolve it in
  the browser after the page loads (the Virginia region finder does this with `data-rg-town`).
- **In-page jumps on long guides land short** because the cards below render lazily. Correct the scroll for about
  3 seconds and stop as soon as the reader scrolls (same pattern as the alert fix).
- **D1 after a merge:** the seed only carries `status.json` changes after the 3-hourly build commits ("Christmas trains:
  N rides in 50 states", about :24 past every third hour UTC). Then, from the repo folder (not the home folder):
  `cd ~/sitemaps && git pull && npx wrangler d1 execute rally-events --remote --file tools/trains/seed.sql`.
- **Extra rides skip `museum_fix.json`.** A ride in `extra_rides.json` gets its museum link there (`"museum":
  "/museums/<slug>"`), since `apply_extra_rides` runs after the `museum_fix` loop (Summerville Santa Special).
- **Agent worktrees:** start every one from a fresh `origin/main` (`git fetch origin main` first); a worktree cut before
  a batch merge renders old Worker wording and sends the lead false bug reports.

## 9f. What batches 3 to 5 taught (Dec 9, eight agents at once)

**Old-layout posts need a full conversion.** Some queue pages were never moved to the A&M design (Conway Scenic, South
Carolina Railroad Museum, Heart of Dixie). `audit_page.py` shows it as `FAIL upgraded design (amx-page)`, so run it
first. A conversion is a builder script that makes the A&M body from the old one: copy the design system (fonts,
`amx-css`, `amx-js`, the repair CSS) from the Arkansas & Missouri post, cut the blocks the site scripts read (crumb,
passport and share row, contact panel, highlights, nearby list, claim box, crosslinks, structured data) with a check
that each occurs exactly once, and match the Heart of Dixie post's structural markers. Keep every true fact, the kids
section, Museum Verified, the coloring book, passport and claim boxes; drop the flip book, "look inside" and every Rally
book card. Expect a conversion to take about twice as long as an upgrade.

**Read the fares for the dates still on sale, not the "starting at" price.** Black River & Western's page said $33.99
(the earliest dates); the one remaining Santa date cost $42.99 to $675. Minnesota's page priced Saturday (with the
caboose ride) at the Wednesday rate. Scrape the FareHarbor book page for a date that is still on sale, and for more than
one date when fares change through the season (Sky Railway's December 20 to 24 fares are higher).

**Header photos.** `lightframe.test.mjs` requires the first photo to be at least 1200px wide; narrower Christmas photos
go in `more`. A portrait photo that loses its subject in the 21:9 crop can be cropped by Filestack itself:
`https://cdn.filestackcontent.com/crop=dim:[x,y,width,height]/<handle>` (Minnesota, South Carolina). When a railroad has
no Christmas train photo at all (Ma & Pa's FareHarbor image is a painted title card), a Christmas photo of the place is
the next best; say so in the report.

**Facts the sources do not support come out.** Blue Ridge Scenic's page carried a mineral-water resort history, a
magazine ranking and a visitor count that neither the railway nor the New Georgia Encyclopedia supports; they were cut.
Facts that a Museum Verified museum reviewed stay. Open question for Matt (Dec 9): facts on older pages sourced only to
Wikipedia, a travel blog or a newspaper (Minnesota, Ma & Pa, Zanesville & Western). Until he decides, keep them, keep
them cited, and list them in the PR.

**A site behind a browser check stays unread.** maandparailroad.com's subpages serve a cookie check; setting the cookie
or routing around it is refused by the permission system and is not to be tried. Use the railroad's open pages, its
PDFs and authoritative references, and say in the report what could not be reread.

**Ride data an agent may fix.** Besides `status.json`, `stories/<state>.json` and `museum_fix.json`, a ride's own block
in `tools/trains/schedules.json` may be corrected when FareHarbor contradicts it (East Broad Top had no Saturdays;
Walkersville listed a 2 pm train every day; Potomac Eagle listed two departures FareHarbor no longer sells). The file is
`json.dumps(d, indent=0)`; load, change only that ride, dump the same way, and check the diff touches only it. `sold` is
dates only; a single sold-out departure goes in `sold_times`, and a departure FareHarbor no longer lists comes out of
`sched` (and `departures` is recounted).

**Shared fixes the agents found (all merged, #891 and #897).**
- The opener's "next train" skips sold-out dates.
- The Christmas schedule answer lists only the dates with seats left and says how many are sold out, once some dates
  have passed or sold out.
- A free lap-child fare is not an Event's `lowPrice`.
- Fare tables with an extra class still stack into cards on phones.
- The "Every train museum in <state>" button wraps at 320px; the "Don't miss" label is 12px.
- The booking answer says "the railroad emails your booking confirmation" (East Broad Top hands out paper tickets).
- `build_trains.py` reads an operator written "<train> (on the <railroad>)" as the railroad in brackets.
These are now the baseline: a page that shows one of these problems after the merge is a regression.

**Branch names.** An earlier round's worktree may still hold the local branch `museums/<slug>`. Make the worktree with a
new local name (`r3/<slug>`) and push to the remote `museums/<slug>`; report the full sha.

**Eight agents at once worked.** Eight shared one Squarespace tab with short scripts and no collisions, because
`publish.js` refuses to write when the stored body changed. Each page took 13 to 38 minutes (a full conversion is the
long end). The lead's review of a finished page takes about two minutes when the report follows the brief.

## 9g. What batch 6 taught (Dec 9, six agents, the lead publishes)

**The lead can publish for everyone.** This session first had no Squarespace tab, so agents stopped at a pushed branch
with `PUBLISH_AT = "<placeholder>"` at the top of the builder. The lead then, per page: `stored.js` (one call for all six
slugs), merge the agent's sha into the batch branch, review, set `PUBLISH_AT` to now, rerun the builder, commit, push,
check the raw file's SHA-256 at that commit, then `publish.js`. Six posts went out in about 12 minutes with no
collisions. It also leaves the lead's review fixes in the builder, where they belong. To keep each call short, load
`publish.js`'s body once as `window.__pub(slug, commit, prevSha, newSha, setPublishNow, backupTag)` in the tab.
A follow-up fix on a page published the same day keeps its publish date (`SET_PUBLISH_NOW = false`).

**A new admin tab has no backup store.** The admin opened at `rally-takes-the-train-site.squarespace.com`, whose
IndexedDB had no `rtt-backups`; `publish.js` then fails before writing anything. Check with `indexedDB.databases()` and
create it once (`indexedDB.open('rtt-backups', 1)`, object store `backups`, keyPath `id`).

**What the lead's review caught that the agents' QA did not.**
- FareHarbor URLs without commission tags in Sources links and in the post's JSON-LD offers (Age of Steam), carried
  over from the old post. Scan every `https://fareharbor.com/` URL in the built body, not only the `href`s you wrote:
  each must carry `asn-ref=rallytakesthetrain-usd` and `ref=rallytakesthetrain-usd`.
- Rally's book art (`Rally_Takes_The_Train_Page_*`) as the share card image (Wilmington & Western). Every other guide
  uses a railroad photo there.
- A fixed countdown ("16 days left", River Fox) carried over from the old post: true only on the day it was written.
  Scan card numerals (`<b>N</b><span>...</span>`) for counts of days, seats or runs left.
- A sentence no source supports ("the seat older kids fight over", Age of Steam).
- A page-specific contrast fault in the post's own CSS (Oregon Rail Heritage Center, River Fox's breadcrumb). Run
  `qa.mjs` on the live page right after publishing, not only on the agent's preview.

**Shared fixes in this batch (now the baseline).**
- `MUSEUM_XMAS` entries may name a ride for the museum page: `names: { "<ride id>": "<name>" }`. Use it when the ride's
  own name is generic once "Magical" comes off (River Fox's "Magical Christmas Train" read "This Christmas, Christmas
  Train runs..."). The opener and the Christmas questions use it; the structured data keeps the event's real name.
- `trBookBtn` drops "Magical" from the Book instantly button's `data-name` and screen-reader label, site-wide.
- `museumLd` replaces a BlogPosting `image` or `thumbnailUrl` that is Rally's book art with the first photo (every
  upgraded guide's post carried it; Granite State and Hesston reported it).

**Titles that lead with "<Town> Train Ride" are fine** when that is the museum page's own top query and the ride pages'
titles say "Christmas Train", "Santa Train" or the train's name (SAM Shortline: "Cordele GA Train Ride 2026: SAM
Shortline Tickets"; Zanesville set the pattern).

## 9h. What batch 7 taught (Dec 9, six agents, the lead publishes)

**The pre-report scan works.** The board listed what the lead caught in batch 6 (untagged FareHarbor URLs in JSON-LD,
book art, countdowns, unsupported lines, contrast); every agent ran it and the lead found none of them this time. Keep
the scan on the board for every batch. The agents also found what no checklist named: stale "left" counts in headings
and teasers, a visit claim ("When we visited"), copy that pointed at the Worker ("The Worker block above").

**`names` can carry the article.** `names: { "<ride id>": "the Santa Train" }` makes the opener read "This Christmas,
the Santa Train runs"; the questions and the ride page drop the article. Use it for any train named with a common noun
(Santa Train, North Pole Express, First Gift Express). A name that starts with "The" in the ride data ("The Tinseliner")
is lowercased after "This Christmas,". A one-day train no longer repeats its date ("runs Dec 12, 2026").

**Shared fixes in this batch (now the baseline).** `trMuseumHero`'s "next train" skips sold-out dates and uses the
page's name; the Christmas schedule answer takes its times from the open dates' own departures (`sched` less
`sold_times`); `xm.mjs` takes a relative worktree path.

**Ride page titles go with the page (#926, and three more here).** Search Console shows the Christmas and Santa train
searches on the ride pages at positions 6 to 10 with CTRs far under the line, mostly in the last 7 days. A ride's
`seo` block in `tools/trains/stories/<state>.json` (titles of 60 or fewer, a short `lead` so the next train's date still
fits the description) leads with those searches; it reaches the page at the next ride data build. Agents may propose
one for their own rides (Cooperstown Christmas Train, Santa Cruz Christmas Train, North Pole Express Parrish FL here).
Never "Polar Express" for a train that is not licensed.

**If the admin tab moves.** Someone used the tab between publishes and it ended on a public page, where the admin API
answers 401 and `window.__pub` is gone. Ask before taking it back to `/config/`, then load `__pub` again.

## 9i. The Wikipedia cleanup (Dec 9, four agents, 21 guides)

Matt ruled Wikipedia out as a source. Four agents took five or six guides each; the lead reviewed and published.
- **Per page:** the stored body must equal `tools/museum-posts/<slug>.html` (Arcade & Attica's repo file was stale: refresh
  it from the stored body first, in its own commit). `<slug>.wiki.py` edits that file in place, keeps the base as
  `<slug>.prev-wiki.html`, asserts each edit matches, no visible "Wikipedia" is left and the voice holds. The publish
  date stays (`SET_PUBLISH_NOW = false`).
- **Each Wikipedia fact** was re-sourced (the railroad's site, a National Register nomination, a Federal Register notice,
  a historical society, the railroad's own magazine) or cut. Re-sourcing also caught errors: Heart of Dixie's
  "Peacekeeper missile" cars are World War II troop kitchen cars rebuilt as guard cars; East Broad Top has over 50 miles
  of track, not 60; Saratoga's depot years are 1866 to 1871.
- **JSON-LD:** `citation` entries naming Wikipedia come out (`tools/museum-posts/_wiki_citations.py`); `sameAs` stays.
- **Museum Verified pages** (Arcade & Attica, Cooperstown, East Broad Top, Lebanon Mason Monroe, Ma & Pa, Northern
  Central, Saratoga): only the credits came out; reviewed facts stay unless the railroad's own site contradicts them
  (section 3). Agents first cut reviewed facts; tell agents this rule up front.

## 9j. What batch 8 taught (Dec 9, ten agents, the last 10 guides)

**Ten agents at once works** when the lead publishes and the agents only push. Reports came in over about 25 minutes, so
the lead reviewed, stamped and published each page as it arrived. Two of the ten were full conversions (Pennsylvania
Trolley Museum, Buckingham Branch: playbook 9f), and they took the longest.

**Merge conflicts are always at the end of a shared file.** Agents add `MUSEUM_HERO` entries and `status.json` rides
at the end, so two agents conflict at the same spot. Keep both and close the first entry. Check that the JSON still
parses (`status.json`) and that `trains.js` still imports.

**Builders must take no arguments.** Buckingham's builder read its input from `argv`, while every other builder reads
`<slug>.prev.html` itself, so the lead's stamp script failed on it. BRIEF.md: `python3 <slug>.model.py` with no
arguments rebuilds `<slug>.html`.

**Small text in a page's own SVG.** `qa.mjs` flags SVG labels under 12px ("tiny"). Cape May's line diagram and map had
labels at 11 and 11.5px. The fix was made in the builder and the page republished with its publish date kept. Agents
should read the "tiny" list in `qa.mjs` and not only the overflow list.

**A full conversion needs a `Museum` node.** `museumLd` merges a page's structured data around the node typed
`Museum`. For a railroad company with no museum (Buckingham Branch), type it `["TouristAttraction","Museum",
"Organization"]`, or the page serves several separate blocks.

**Header photos with lettering.** FareHarbor's Christmas images are often title cards. A Filestack crop
(`crop=dim:[x,y,w,h]`) can cut the lettering out of a FareHarbor image (Leadville). Check the 21:9 band at both widths.

**Shared fixes in this batch (now the baseline).** A Christmas season that runs into January reads "Still to run this
season", not "in 2026" (Grand Canyon, Leadville). The nearby Christmas trains list drops "Magical" from other railroads'
train names (Grand Canyon's list named the Verde Canyon train). `hero.mjs` still needs an absolute worktree path.

**The admin tab.** Someone else used the signed-in tab mid-batch (it ended on another site). With Matt's permission the
lead opened its own admin tab and loaded `__pub` there. Ask before taking or opening a tab.

## 10. Status and open items

- **Colebrookdale is done (Dec 8)** and is the model. Rollout started Dec 8, only museums whose Christmas train books on
  a FareHarbor commission partner (`MUSEUM_XMAS`, 46 pages), most Search Console impressions first (28 days,
  Supermetrics `GW`, page filter `/museums/`; queue in `tools/museum/agent/queue.txt`).
- **Done and live (Dec 9), 21 pages:** Colebrookdale, Arkansas & Missouri, Arcade & Attica; batch 1 (#871):
  Coopersville & Marne, Lebanon Mason Monroe, My Old Kentucky Dinner Train, Heart of Dixie, Saratoga Corinth & Hudson;
  batch 2 (#878): Tennessee Valley, Northern Central, Sugar Express; batch 3 (#891): Minnesota Transportation Museum,
  Potomac Eagle, Sky Railway, South Carolina Railroad Museum; batch 4 (#897): Black River & Western, Blue Ridge Scenic,
  East Broad Top, Ma & Pa, Conway Scenic, Walkersville Southern. All 21 checked live: `audit_page.py` all checks
  passed, `buttons.mjs` ok, every ride page shows its history link.
- **Batch 5 (#912, merged Dec 9 08:11), live and checked:** Zanesville & Western, Oregon Coast Scenic, Oregon Rail
  Heritage Center. After the merge: `audit_page.py` all passed, `buttons.mjs` ok, every own ride page shows its history
  link, screenshots looked at. Oregon Rail Heritage Center had two post-CSS faults (sold date chips 4.29 to 1 from
  `opacity:.6`; `button.amx-link` 20px tall); fixed in its builder and republished (commit 451932e, publish date kept).
- **Batch 6 (#919, merged Dec 9 09:18), live and checked:** River Fox Train, Hesston, Wilmington & Western, Granite State,
  SAM Shortline, Age of Steam. After the merge: `audit_page.py` all passed on all six, `buttons.mjs` ok, all 10 ride
  pages show their history link, one JSON-LD block with no book art. #926 (merged 09:43) gave six of their ride pages
  titles for this weekend's Christmas and Santa searches (section 9h).
- **Batch 7 (PR `museums/batch-7`), posts published Dec 9 10:03 to 10:07 Pacific, Worker layer in the PR:** Danbury,
  Cooperstown & Charlotte Valley, Berkshire Scenic, Roaring Camp, Hoosier Valley, Florida Railroad Museum. Same flow as
  batch 6 (section 9g). Live before the merge: `audit_page.py` passes every line except the hook (needs the merge),
  `qa.mjs` clean apart from Cooperstown's Museum Verified seal text (11.5px, as on Colebrookdale) and Hoosier's Instagram
  fallback link (replaced by the embed). After the merge: section 11 step 5 on all six.
- **Batch 7 (#931), Mistletoe Magic (#933) and the Wikipedia cleanup (#936):** merged Dec 9 between 10:19 and 10:44
  Pacific. Batch 7 checked live after the merge (section 11 step 5).
- **Batch 8 (PR `museums/batch-8`), posts published Dec 9 between 11:00 and 11:20 Pacific, Worker layer and ride data in
  the PR:** Leadville, Pennsylvania Trolley Museum, Buckingham Branch, Cape May Seashore Lines, Everett, Rockhill Trolley
  Museum, Adirondack, Grand Canyon Railway, Kentucky Railway Museum, Cumbres & Toltec. Before the merge, live:
  `audit_page.py` passes every line except the hook (needs the merge) and Grand Canyon's "Magical" in the nearby list
  (fixed in the PR). `qa.mjs` is clean apart from Cape May's SVG labels, fixed and republished. Ride `seo` blocks for
  Leadville, Everett, Adirondack, Grand Canyon and Cape May's Seashore Lines Santa Express are in the PR.
- **Publish dates (Dec 9, 11:52 Pacific, Matt: "today", for freshness):** all 46 guides show Dec 9 in Squarespace
  (`publishOn`) and in every WebPage and BlogPosting date in the post's JSON-LD. Seven were behind (the six Dec 8 pages,
  and old WebPage dates of Oct 19 on Coopersville, My Old Kentucky and Northern Central). `tools/museum-posts/_restamp.py`
  sets them in place; publish with `SET_PUBLISH_NOW = true`. Colebrookdale's and Arkansas & Missouri's stored bodies had
  been edited in Squarespace, so their repo record was refreshed first (the public `?format=json` body holds the stored
  HTML verbatim after a fixed 1691-character wrapper).
- **Resume here:** all 46 FareHarbor commission guides are done; `queue.txt` is empty. After the batch 8 merge: section 11
  step 5 on its ten pages (`audit_page.py`, `buttons.mjs`, every ride page's history link, one JSON-LD block, hotels and
  Viator live on the two full conversions), then the D1 command. Then the shared items below.
- **Shared items still open:** the Christmas Event's `subEvent` list still includes dates that have passed (Hesston,
  Berkshire, Danbury, Staunton; `trMuseumXmasEvents` could leave them out); the panel's Christmas card starts its range at the ride
  data's first date even after it passed (Wilmington: "Dec 3 to Dec 31"); a repo preview tool
  (`tools/museum/agent/preview.mjs`): four agents each rebuilt one in /tmp (the newest, `/tmp/roaring/sim/`, generates
  the exports from current `trains.js`); the ny-milford ride data's `about` says "up to Cooperstown and back" (the
  railroad gives a 10-mile round trip from Milford); Cooperstown's ride cards' "May" numeral touches its heading at
  1360px (the post's own `ccv-css`). The Christmas schedule answer for a sold-out ride (Louisa) gives its season without saying it
  is sold out.
- **Answered by Matt (Dec 9, 10:21):** cut Wikipedia as a source (done on all 21 guides that listed it, #wiki-cleanup);
  Mistletoe Magic by its FareHarbor name (#933); Florida's founding year stays out; the hmdb.org marker text is fine.
- **Questions waiting for Matt (put them in each PR until he answers):** facts sourced only to a travel blog or a
  newspaper (Zanesville & Western's founding story); kids-section facts that are out of date (South Carolina's No. 44
  "restored", East Broad Top's April 14, 1956); whether to add Minnesota's sensory-friendly Santa day (Dec 21) to the
  ride data; sources that disagree (Granite State's own history dates the Lincoln end to 1848, the NH DOT history to
  1895, both kept and attributed; SAM Shortline's Deluxe "all ages" on its site and "13+" on FareHarbor; Age of Steam's
  site says children 3 to 17, FareHarbor sells 3 to 16, the page follows FareHarbor); batch 7: Danbury, Cooperstown and
  Hoosier Valley still list Wikipedia in Sources; Danbury's turntable 1916 (National Register) or 1917 (museum), both
  attributed; Berkshire's Lenox Station donation 1986 or 1987 and first Hoosac Valley rides 2015 or 2016, both
  attributed; Berkshire's marker text read on hmdb.org (a transcription); "Mistletoe Magic" shown as "the Mistletoe
  Cabaret Train" because of the house ban on "magic" (keep, or use the railroad's name?); Florida Railroad Museum's
  founding year left out (sources say 1981, 1982 or 1984); batch 8: Buckingham Branch's own pages give its total
  mileage as 275 and 280 (both shown, attributed), and the Staunton coach fare as $50 on the Santa Express and $67 on the
  class page (both shown, labeled); our sibling page `/museums/buckingham-branch-railroad-excursions-dillwyn-virginia`
  ranks for the same "buckingham branch railroad excursions" query as the guide's new title (merge or redirect it?);
  Leadville's caboose car page says $185 but FareHarbor sells it at $220 (the page follows FareHarbor and says so);
  Leadville's site spells "Doc Holiday", the page uses Doc Holliday.
- **D1:** after each merge, once the next ride data build has run, Matt runs
  `cd ~/sitemaps && git pull && npx wrangler d1 execute rally-events --remote --file tools/trains/seed.sql`.
- Every page gets its own researched history `hook` and `histLine` (section 8, steps 5 and 7) and its own `desc` (section 3a).
- Kids section voice: decided, leave it as is (section 3).
- GA4: `fareharbor_paid_click` is a key event since Dec 9; `museum_partner_click` is still a candidate (section 3c).
- Site-wide Code Injection pass (section 5).

## 11. The lead's runbook (one batch, start to finish)

The lead runs a batch of agents, reviews every page, owns shared code and opens one PR per batch. Every command below
was used on Dec 9.

**1. Before the agents start.**
- Make the shared folder (outside the repo): `mkdir -p <folder>/claims` and a notes board `<folder>/board.md`. Post the
  batch's rules on the board (brief path, queue, any change since the last batch).
- Check `tools/museum/agent/queue.txt` against `origin/main`: a page is done when its `MUSEUM_XMAS` entry has a `hook`.
- Note the open museum PRs (`gh api repos/stridematt/sitemaps/pulls --jq '.[].head.ref'`).

**2. Launch.** One agent per page, each with `tools/museum/agent/BRIEF.md` plus: the repo clone path, the shared folder,
the Squarespace tab id, the axe path, the expected first slug, and the line "FareHarbor commission pages only; if the
Christmas train does not book on a FareHarbor commission item, report and stop". Agents never open PRs.

**3. When an agent reports, review in this order (about two minutes).**
- Read every "Done means" line; anything missing goes back to the agent.
- Render the Worker layer on the batch branch after merging the agent's sha:
  `git merge --no-edit <full sha>` then `node tools/museum/agent/xm.mjs $PWD <slug>`. Check the title against the ride
  pages' titles (curl each ride page's `<title>`): the museum title must not lead with a train's own name or "<Town>
  Christmas Train".
- Resolve the `MUSEUM_HERO` conflict by keeping both entries (section 9e), then `node -e 'import("./worker/src/trains.js")'`.
- Do every shared-code item from the report yourself, on the batch branch, with a test run (`trains`, `museumlean`,
  `lightframe`). If the previous batch's PR is still open and the fix belongs there too, cherry-pick it onto that
  branch and push.
- Reply to the agent: accepted, what you fixed, and its next slug (the first unclaimed in the queue).

**4. The batch PR.** When the previous batch is merged (or stack on its branch while it is open):
- `git merge origin/main`; full suite on the batch branch and the list of failures on a clean `origin/main`; only the
  same failures are allowed; `python3 tools/trains/test_build_fixes.py`.
- Remove `worker/node_modules` links; push; open the PR with `gh api repos/stridematt/sitemaps/pulls -f title=... -f
  head=museums/batch-N -f base=main -F body=@body.md`.
- Body: one block per page (link, title and the Search Console numbers behind it, hook and its source, header photo,
  fixes to facts or fares), the shared fixes, what was checked, the questions for Matt, and the D1 command for after the
  build. End with the attribution lines.

**5. After Matt merges.** Wait for the deploy (about 3 minutes), then for each page:
`python3 tools/museum/audit_page.py <slug>` (all checks passed), `node tools/museum/agent/buttons.mjs <slugs...>`, and
the history link on each ride page (`curl ... | grep -o 'Learn the history of [^<]*'`). A single `buttons.mjs` FAIL can be a slow page load (Ma & Pa's quick nav "missing" on Dec 9 passed on the rerun): rerun that page alone before treating it as a bug. A ride page whose history link names the wrong railroad usually waits on the next ride data build (North Conway's Journey to the North Pole until the `(on the ...)` fix was built). After the next ride data build
("Christmas trains: N rides in 50 states", every third hour at :24 UTC), give Matt the D1 command. Give him the page
links in one list: each museum guide, then its Christmas train pages.

**6. Pausing or stopping.** Post PAUSE on the board, tell each agent to finish only the page it is on, and tell an agent
that has not changed anything yet to release its claim. When an agent was stopped without warning, run `stored.js` on
its claimed pages first (section 9e).

**7. Keep this playbook current.** Every batch adds its lessons as a section 9 entry and updates section 0 and
section 10, in the batch PR or a docs PR of its own, and the same file is copied to the Trains project.
