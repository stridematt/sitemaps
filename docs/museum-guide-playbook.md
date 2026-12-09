# Museum guide pages: the upgrade playbook

Written December 8, 2026, after finishing the Colebrookdale Railroad guide
(`/museums/colebrookdale-railroad-boyertown-pennsylvania`) end to end. It records what an upgraded museum guide is, how
each part is built, the rules Matt set along the way, the mistakes made and how they were fixed, and the checklist to
bring the next page to the same standard. Read it before changing any museum guide.

Related: [train-ride-conversion-playbook.md](train-ride-conversion-playbook.md) (the FareHarbor booking model the
museum pages reuse), [squarespace-code-injection.md](squarespace-code-injection.md) (what the site-wide injection
holds), [train-pages.md](train-pages.md).

---

## 1. Where we are

| | |
|---|---|
| Museum guides upgraded to the Arkansas & Missouri design (`amx-page`) | 106 (only FareHarbor commission railroads; 6 non-FareHarbor pages skipped) |
| Pages with coordinates in their structured data | 106 of 106 |
| Pages with a nearby Viator city (within 160 km) | 100 (no widget on the other 6) |
| Pages with a YouTube video (now a tap-to-play poster) | 20 |
| Page with every step below done, including a history hook | Colebrookdale (the model page) |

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
  ("Facts from the railroad's FAQ and FareHarbor pages, checked December 8, 2026").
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

**Write the museum page's fields for its own searches only.**
- Title (60 or fewer characters): `<Railroad> Tickets {year}: Christmas Trains`. The railroad's name and "Tickets" first
  (that is the search), the season after. Never "<Town> Christmas", never a train's own name, never a price.
- H1: `<Railroad> Tickets and Schedule: Christmas, Dinner and <Line> Trains ({year})`. "Schedule" picks up the
  schedule searches the page ranks 20 to 30 for.
- Description (158 or fewer, in `MUSEUM_XMAS.desc`): every kind of train, "dates, cars and live prices", and the
  depot's town. No train names, no prices.
- The history `hook` opens the page; the trains follow in one sentence, and **each train's name links to its ride
  page**. That sends Christmas readers to the page that books it, and the link text tells Google which page owns
  that train's name. The Christmas card, the year calendar and "Our full guide to this train" links do the same.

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
| `fareharbor_paid_click` | any ticket button to FareHarbor (fare cards, sticky bar, panel) | should be: it is the page's sale |
| `train_ticket_click` | a ticket link that is not FareHarbor | yes |
| `generate_lead` | alert or email sign-up | yes |
| `museum_link_click` | ride page history link to the guide (`from: ride_top`) | no, a navigation measure |
| `museum_fold_open`, `museum_fold_all`, `quick_nav` | sections opened | no |
| `museum_fold_ad` | ad placed in an opened section | no |
| `museum_section_view` | hotels, things to do or Christmas card half on screen | no |
| `museum_partner_click` | a tap into the Stay22 map or the Viator widget | candidate |
| `museum_video_play`, `museum_sticky_shown` | video poster tapped, sticky bar shown | no |
Marking a key event is an account setting: ask Matt first.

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

1. Pick the page from `/home/claude/museum-queue/priority.txt` (scratch queue, not in the repo) and claim it
   ([agents/parallel-work.md](agents/parallel-work.md)).
2. Read the live page and the railroad's site, FAQ and FareHarbor listing. Note facts with where they came from.
3. Search Console (Supermetrics, source `GW`): the page's and its ride pages' queries for 90 days. Split them by
   owner and write the title, H1 and `desc` for the museum page's own searches (section 3a).
4. `MUSEUM_XMAS` entry if it runs Christmas trains: `titles`, `h1`, `desc` (section 3a), `lead` (fallback description) and
   `hook` (history-first, for the page). Write the hook from checked facts: the oldest or first thing, a surprising
   person or story, and what families ride today, in three or four sentences. Add `histLine` with it: adding the hook
   turns on the history link on the museum's Christmas train pages (section 3c).
5. Post: fares table and year calendar with a FareHarbor link per train, FAQ price answers linking to `#fares`, each
   section's teaser, photos with credit.
6. Open a PR for any Worker change; Matt merges. Check the PR's head commit is the one merged before saying it is
   live (`gh api repos/stridematt/sitemaps/pulls/<N> --jq .head.sha`); commits pushed after a merge need a new PR.
7. Audit the served page: `python3 tools/museum/audit_page.py <slug>`. Every line must say ok.
8. Look at it at 390, 1360 and 1920px: the quick nav, the panel, each fold, the hotel map, the Viator widget, Next
   stops. Nothing wider than the column, everything centered, no script errors.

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

## 10. Status and open items

- **Not replicating yet (Dec 8).** Matt is still doing QA on Colebrookdale. Do not roll this page's changes out to
  other museum guides until he says the model page is done.
- When we replicate, every other `MUSEUM_XMAS` page gets its own researched history `hook` (section 8, step 4). The
  description is written per section 3a.
- Kids section voice: decided, leave it as is (section 3).
- Site-wide Code Injection pass (section 5).
