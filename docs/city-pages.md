# City pages: the New York upgrade, and how to give it to another city

New York (`/christmas-events/new-york-ny`) is the model. Everything on it was built by the rtt-hreflang Worker
(`worker/src/index.js`) and the rtt-images Worker (`images-worker/src/index.js`) on top of the Squarespace page,
so a city gets the same upgrade without anyone rewriting its Squarespace page. This file lists what New York has,
what every city already gets, and the steps to roll it out to one more city. The today page has its own playbook:
[today-pages.md](today-pages.md). For the full researched, hand-written standard (New York City, Dec 2 2026), see
[city-flagship-playbook.md](city-flagship-playbook.md).

> **Address rule from Dec 2, 2026 (Matt): every city page that is built or upgraded from now on lives in its state's own
> collection at `/<state>-events/<city>/best-christmas-activities`** (New York City:
> `/new-york-events/new-york-city/best-christmas-activities`; Los Angeles:
> `/california-events/los-angeles/best-christmas-activities`). The old `/christmas-events/<city>-<st>` page 301s to it
> once the database move is in, and every link to it is rewritten. Event pages, today pages
> (`/christmas-events/<city>-<st>/this-weekend`) and state guides keep their `/christmas-events/` addresses. Do the move
> first, before any other work on the city: the steps are section 0 of
> [city-flagship-playbook.md](city-flagship-playbook.md). Pages not yet upgraded stay at `/christmas-events/<city>-<st>`
> until their turn; the Worker upgrades on this page apply at either address.

## What every city page already gets (no action)

| Feature | Where | Notes |
|---|---|---|
| Journey rail and guided tour | `MD_RAIL`, `mdAddRail` (city healer) | Phones: slim bar under the header. Computers: floating card over the column (the side margins hold ads). Stops: Top picks, What's on today, Find your events, Free events, Ticketed events, The season calendar, Weekly emails, Your questions (whichever exist, at least 3). Tips open only when asked (Dec 18 2026): a ? button on the bar opens the tip for the part you are in, with a dot when that tip is new to you; it stays open until "Got it", ? again or the next part; "Hide tips" removes the ? (`rtt-rail-tips-v1`). Computers only. Tracks `city_rail_go`, `city_rail_tip`, `rail_tip_open`, `city_rail_tips_off`. Sits under the header and under the promo bar `#rtt-cy` and its pull-down tab. |
| Large previews for Discover | `mdRobots` (every HTML page the Worker serves) | `max-image-preview:large, max-snippet:-1, max-video-preview:-1`, merged into any robots tag; `twitter:card` becomes `summary_large_image`. |
| Each listed event shows its own image | rtt-images `patchLd` (listing pages) | On a page with more than one Event, the page image stays on the page (og:image, Article, WebPage) and each Event gets its own 16:9, 4:3 and 1:1 crops as URLs. Header `x-rtt-img: on-list`. |
| Planner sheet name | rail script | Names the Create Your Christmas sheet "Your Christmas plan" for screen readers until it builds its own heading. |
| Event links open event pages | `mdCardLinks` (city healer) | Every `#ev-…` link (Top picks, Santa and free lists, FAQ answers) goes to the event's own page when its card has one (`data-rtt-evp`); a link to a card not on the page loses its dead link and keeps its words. |
| Confirmed marks | `mdConfirmedMarks` (city healer), agenda rows | Every event is confirmed: season-calendar rows say "✓ Confirmed", link-list counts say "all confirmed" with a ✓ on each name, and every "Coming up" / today-page row has a green ✓ CONFIRMED chip. |
| Filters button on the rail | `MD_RAIL` | A "Filters" pill on the bar jumps to `#find` (pulses the filters, focuses the first chip); the stop is named "Filters". |
| Back to the city from event pages | `MD_EV_BACK` (discover, every event page) | "← Back to <City> Christmas events" / "← Back to what's on in <City>" / "See all events in <City> →"; it docks at the bottom of the screen (above the plan bar) once you scroll past it, on phones and computers. Clicks are captured on city and today pages by `mdEvFromJs` (`rtt-ev-from`). |
| Back to the city from the live page | `MD_LIVE_BACK` (discover, `/christmas-live-around-the-world`) | Same pill and dock for readers who opened the live globe from a city or today page. |

## What a city gets when it is switched on (`MD_PAGES`)

**Switched on:** New York City, plus wave 1 (Nov 30 2026), the 20 largest US cities: Los Angeles, Chicago, Houston,
Phoenix, Philadelphia, San Antonio, San Diego, Dallas, Fort Worth, Jacksonville, Austin, San Jose, Charlotte,
Columbus, Indianapolis, San Francisco, Seattle, Denver, Nashville and Oklahoma City; and wave 2 (Nov 30 2026), the next
41 US cities: El Paso, Las Vegas, Boston, Detroit, Louisville, Portland, OR, Memphis, Baltimore, Milwaukee, Albuquerque, Fresno, Tucson, Sacramento, Atlanta, Kansas City, MO, Mesa, Raleigh, Colorado Springs, Miami, Omaha, Virginia Beach, Long Beach, Oakland, Minneapolis, Bakersfield, Tulsa, Tampa, Aurora, CO, Arlington, TX, Wichita, KS, Cleveland, New Orleans, Henderson, NV, Honolulu, Anaheim, Orlando, Lexington, KY, Stockton, Newark, NJ, Riverside and Irvine. Wave 3 (Nov 30 2026) added the next 100 US cities by event count: Salt Lake City, Fort Myers, Richmond, VA, West Palm Beach, St. Petersburg, Grand Rapids, Plano, Winston-Salem, Sarasota, Lancaster, PA, Knoxville, Baton Rouge, Akron, Tacoma, Springfield, MO, Pittsburgh, Corpus Christi, St. Louis, Savannah, Reno, NV, Lansing, Greensboro, Gainesville, Durham, NC, Roanoke, Des Moines, Birmingham, AL, Waukegan, South Bend, Shreveport, Little Rock, Cincinnati, Montgomery, AL, Hartford, Athens, GA, Allentown, Syracuse, Scottsdale, Norfolk, VA, Mobile, AL, Dubuque, Charleston, SC, Port Saint Lucie, New Haven, Waco, Port Orange, Madison, WI, Lincoln, NE, Eugene, Buffalo, Brooklyn, Tallahassee, Santa Rosa, Saint Paul, Naperville, Worcester, Topeka, Fort Wayne, Evansville, Eau Claire, Albany, NY, West Chester, Vancouver, WA, Spokane, Columbia, SC, Bowling Green, Sioux Falls, Salem, OR, Port Arthur, Longmont, Leavenworth, Lakeland, Kissimmee, Chandler, Champaign, Cary, Anchorage, Rock Hill, Modesto, McAllen, Lafayette, LA, Kankakee, Jonesboro, High Point, Harrisburg, Fort Lauderdale, Wilmington, DE, Pensacola, Palm Beach, Olympia, Niles, Littleton, Huntsville, Green Bay, Davenport, Columbus, GA, Bossier City, Augusta, GA Annapolis and Springfield, IL. Each has its own hook
(`MD_INTRO`), hand-picked date ideas (`MD_COUPLES`), image sets for the city page and the today page (R2 + D1), and
a line in llms.txt. `MD_WK_IMG` follows `MD_PAGES`, so a city needs its today-page images before it is switched on.

Add the city page path to `MD_PAGES` in `worker/src/index.js`. That one line turns on, for that city:

1. **Multi-date cards** (`addMultiDates`): every date and time on each card, with live and "open today" states.
2. **What's on today** section right under Top picks (`mdAgenda`, `mdAfterTopPicks`), plus the **today page** at
   `<city page>/this-weekend` and its plain-text copy `<city page>.md`, both in the sitemap and llms.txt.
3. **Opening** (`mdIntro`): the drop-cap paragraph written for kids, families and couples, "With kids / With the
   whole family / As a couple" lines with counts from the cards, **How to use this guide** (5 linked steps), and
   "More Christmas" links to the state guide (from the state name: `/christmas-events/<state-name>`), Christmas Eve
   services in the city, and the live globe.
4. **Audience** (`mdAudience`): title `<Short> Christmas Events <year>: <N> for Kids, Families & Couples`,
   description `<N> Christmas events in <City> for <year>, <F> free: <kinds> for kids, families and couples.`,
   H1 `Christmas Events in <City> for Kids, Families and Couples (<year>)`, section headings without "for kids",
   FAQ heading "questions families ask", and the same title and headline swapped through the JSON-LD.
   `mdCity` reads both the old and the new H1.
5. **One researched-and-confirmed box** (`mdFoundBox`, or `mdConfirmBox` when the page has no summary box).
6. **Collapsed link groups** (`mdCollapseLinks`): "Where to see Santa" and similar link lists open on tap.
7. **No email clutter**: the "Rally's Christmas research" sign-up section is removed (`mdDropElement`), each card's
   form becomes a "Get weekly emails of the best Christmas events all season long" button, and one sign-up sits just
   above the questions (`mdEmailButtons`, `#weekly-emails`). No "Meet Rally" box.
8. **Couples questions** at the top of the FAQ, on the page and in the FAQPage data (`mdAddCouplesFaq`): "What are
   the most romantic Christmas things to do in <City>?" and "What are some free Christmas date ideas in <City>?".
   Dates come from the cards; past events drop out.
9. **Link repairs** (`mdFixUrls`): outside addresses that moved (`MD_URL_FIX`), and links to event cards that are not
   on the page (`MD_ANCHOR_FIX` sends them to the event's own page; otherwise the words stay and the dead link goes).
10. **"Use the filters" first** in How to use this guide (highlighted step linking `#find`).
11. **Confirmed wording**: the intro and description say "<N> confirmed Christmas events", "last checked <date>",
    "<n> confirmed chances to meet Santa".
12. **Personal event buttons** (`mdCardCta`): each card's event-page button gets a headline for its kind of event
    (`MD_CTA_HEAD`, then `MD_CTA_TAG`), a line with the event's short name, why now (on today, tomorrow, this
    weekend, ends soon, next date) and Free, a badge, a shimmer, an arrow nudge and a pop on view. Clicks:
    `city_event_cta_click`.
13. **Dates link to the event page** (`mdDateLinks`): date stubs, the dates in "Special dates" / "See all dates",
    and the date tile at the top of the card.

## Hand-written pieces for each city

These make a city read like a person wrote it. All live in `worker/src/index.js`.

- **`MD_INTRO[path].hook`**: one or two sentences that open the page, naming three season-long favourites. Use
  `{a:<event-slug>|<words>}` to link an event page; a link only appears if that event is on the page.
  New York: skating at Rockefeller Center, Santa at Macy's, the holiday shops at Bryant Park.
- **`MD_COUPLES[path]`**: up to six date ideas, each `[event-slug, "phrase with {a}", "short label"]`.
  Without a list the city gets picks from its own cards (lights, markets, shows, outings; no kids-only events).
- **`MD_URL_FIX` / `MD_ANCHOR_FIX`**: whatever the QA run below finds.

## Images (search, Discover and sharing)

Each page gets the same four-size set as an event page, in the Canva event-card style:

1. Render with `images-worker/pipeline/render.py` and embed metadata with `xmp.build`:
   - city page: title `Christmas Events in <City>`, sub `Kids, Families & Couples`, date `<YEAR> SEASON GUIDE`,
     file `christmas-events-<city-slug>-<year>`;
   - today page: title `Christmas Events Today & This Weekend`, sub `<City>`, date `UPDATED EVERY DAY`,
     file `christmas-events-<city-slug>-today-this-weekend-<year>`.
   Sizes: social (no suffix, 1200x800), `-16x9` (1200x675), `-4x3` (1200x900), `-1x1` (1200x1200). Add
   "Christmas date ideas" and "Christmas events near me" to the keywords.
2. Upload the eight files to R2, bucket `rally-event-images`, folder `events/` (dashboard Upload). New files only:
   images are cached for a year, so a changed image needs a new name.
3. Add two rows to D1 `rtt_event_images`: slug `<city-slug>` (the city page) and `<city-slug>/this-weekend`, with
   file, alt, caption, title, `lang` `en-US`, `free` NULL. They list both pages in `/event-image-sitemap.xml`, and
   rtt-images fills the city page's og:image, twitter:image and structured-data images.
4. Add the city page path to `MD_WK_IMG` so the today page uses its set.

## Lessons from wave 1

- Titles stay at 65 characters or fewer: long city names drop the count, then "Families" (`mdAudience`).
- An old title that starts with the count ("42 Christmas Events for Kids in Charlotte") is not a city name: the city
  from the H1 is used.
- The H1 can read "Christmas Events in <City> for Kids (2026)" (Los Angeles) as well as "Christmas Events for Kids in
  <City> (2026)"; `mdCity` and `mdAudience` read both.
- Date ideas never show a date that has passed: a series shows its next date ("December 4 and later dates").
- Free date ideas leave out church events, reindeer visits and repeated names; two picks read "both free".
- On a today page, an event without its own page links to its card on the city page (`<city>#ev-…`).
- The R2 dashboard takes 100 files per upload: upload a wave's images in batches of 80 (10 cities).

## Lessons from wave 2

- Smaller cities can have only a handful of events (Newark has 4). When a today page has nothing on today, tomorrow
  or this weekend, it asks search engines not to index it (`noindex, follow`) until something is on again.
- A city with fewer than three hand-picked date ideas falls back to picks from its cards, which can read oddly
  (library crafts, toy drives): give every city at least three hand picks.
- The D1 image rows for a whole wave fit in one `INSERT … SELECT` from a `VALUES` list of slug and city name.

## Lessons from wave 3

- Some older city pages still carry a coming-soon box ("Already confirmed in <city>") that repeats one card with the
  same id; `mdTidyCards` removes it once the page has cards. It also renames a second card with the same id
  (`-2`), and gives "Jump to the free events" a target when the page has no free-events heading.
- A few city pages use a different template (a second H1, "Christmas with kids in <city>", and no `id="faq"`): Coral
  Gables, St. Augustine and Franklin, VA. They are left out until that template is handled.
- Washington, DC is a guide page in the counts (`live.guides`), not a city page, so the city format never ran on it
  and its today page was a 404. DC was swapped for
  Springfield, IL.
- The date-ideas question needs at least two picks; with fewer it is left out (Lafayette, LA).
- The R2 upload runs ten batches of 80 from one script in the dashboard tab (click Upload, set the files, wait for
  "All files were successfully uploaded", click Done).

## Wave 4 (Nov 30 2026): 500 more cities, built from their own cards

- The next 500 US cities by event count (Coral Gables, St. Augustine and Franklin, VA first, then Roswell, GA to
  Temecula, CA) are switched on in `MD_PAGES`. Left out: Middleburg, FL (its name makes a title over 65 characters)
  and Winnetka, IL (nothing on the season calendar).
- These cities have no hand-written `MD_INTRO` hook. `mdAutoHook` builds one when the page renders, from the page's
  own upcoming cards: up to four headline events (runs, light shows, markets, parades, ballets and shows first;
  library crafts, story times, Santa photo sessions and plain names like "Holiday Tree Lighting" last), one of each
  kind, each linked to its event page, after an opening line picked for the city. It never names a past event.
- Date ideas come from the cards too (the fallback in `mdCouplesFaq`); a city with fewer than two good picks has no
  date-ideas question.
- The newer guide template is handled: its second H1 ("Christmas with kids in <city>") becomes an H2 and its FAQ gets
  `id="faq"` (`mdTidyCards`). Those pages have no filter bar, so the intro starts with the today page.
- llms.txt names the first 162 cities one by one and the 500 in one line that points to the today-pages sitemap.

## Wave 5 (Nov 30 2026): 500 more cities, and no today page under 4 events

- The next 500 US cities by event count (ties broken by free events, then name: Casselberry, FL to Arlington, TN)
  are switched on in `MD_PAGES` (1,162 cities). Washington, DC (a guide page), Middleburg, FL and Winnetka, IL stay
  out.
- Owner rule: a city page with fewer than 4 events gets no today-and-this-weekend page. Those 64 cities are in
  `MD_NO_WK`; `mdHasWk` keeps them out of the route (Squarespace answers 404), the today-pages sitemap, the agenda's
  "see everything" and "and N more" links, the How-to-use step, the `.md` copy and `MD_WK_IMG`. They get only the
  city-page image set and one D1 image row.
- 50 pages whose events were too plain for `mdAutoHook` (Santa visits, library programs) got hand-written openings
  (45 of wave 5, 5 of wave 4), so no page opens with the stock line.
- Images: 3,744 files (500 city sets, 436 today sets), uploaded to R2 in batches of 80 from the
  `r2-upload-tmp` branch; 936 D1 rows from one `INSERT … SELECT`.

## Wave 6 (Nov 30 2026): every other US city

- The remaining 805 US city pages with at least one event this season are switched on in `MD_PAGES` (1,967 cities),
  from Winnetka, IL to Yacolt, WA. Still out: Washington, DC (a guide page), Middleburg, FL (its two-town name makes a
  title over 65 characters), and 11 city pages with no events this season.
- 733 of them have fewer than 4 events, so they are in `MD_NO_WK` (797 in all) and get no today page; the 72 with four
  or more have one.
- Small pages opened on the stock line, since `mdAutoHook` needs two good picks. `mdSmallHook` now steps in: it names
  every upcoming event on the page (up to three), each with its own date, after one of ten openings picked for the
  city. A card without its own event page is named but not linked. No wave 6 page opens on the stock line.
- Images: 3,508 files (805 city sets, 72 today sets), uploaded to R2 in batches of 80 from the `r2-upload-w6` branch;
  877 D1 rows from one `INSERT … SELECT`.
- Everything else from Nov 30 applies to these pages as to every `/christmas-events/` page: the phone layer (`mdPerf`),
  the top bar (`mdTopBar`), the Cyber Week bar removal (`mdCyberOff`) and the ad-note fix (`mdAdNoteFix`).

## Link audit (Nov 30 2026)

All 662 city pages and their today pages were rendered and every internal link (16,834 addresses) was checked
against the site. Two causes of 404s, both fixed in the Worker:

- The "More Christmas" line linked every city to `/christmas-eve-services/<city>`, but only 414 of the 662 have
  that page. It now links the city's services page only when the services index (`MD_SV`, loaded before healing)
  has it, and the services finder (`/christmas-eve-services-near-me`) otherwise.
- Some Squarespace pages link their state as `/christmas-events/<two letters>` (ca, nj, wi, or …), which 404s.
  `mdStateLinks` points those at the state page (`/christmas-events/california`), on every city page, in links and
  schema alike.

One card (Breakfast with Santa at Outlets at Castle Rock) links to an event page that no longer exists; that card
needs fixing in Squarespace.

## Rollout steps for one city

1. Add the path to `MD_PAGES` (and `MD_WK_IMG` once the images exist).
2. Write `MD_INTRO` and, if you like, `MD_COUPLES`.
3. Make and upload the images; add the two D1 rows.
4. Update llms.txt and llms-full.txt entries for the city ("Christmas events in <City> for kids, families and
   couples"; "…today and this weekend").
5. Run the tests (`cd worker && for f in services sitemap counts go today; do node test/$f.test.mjs; done`), open
   the PR, merge.
6. **QA the live pages** (below). Fix anything it finds with `MD_URL_FIX` / `MD_ANCHOR_FIX` or in the event data.
7. Check Search Console after a week or two: clicks, impressions and click-through rate for the city and its today
   page.

## QA checklist (what New York passed)

- `node tools/qa-city.mjs <city-slug> --external`: titles (65 or fewer) and descriptions (160 or fewer), H1,
  large-preview robots tag, every JSON-LD block parses, no duplicate ids, every `#anchor` exists, every link to our
  own pages returns 200, outside links (404s fail; 403/429 and Cloudflare checks are sites refusing scripts: open
  those in a browser).
- **Accessibility**: run axe-core (WCAG 2.2 AA plus best practices) on both pages. New York passed except two items
  that live in Squarespace code (ad boxes as repeated landmarks; the planner sheet, now named by the rail script).
  Text must reach 4.5:1 contrast: use #6b625b, not #8a7f76, for small grey text on white.
- **Phone, 390px wide**: no sideways scroll; the rail shows after Top picks and sits clear of the promo bar's tab;
  filters (Santa shows only Santa events; All shows them all); FAQ answers, link groups and calendar buttons open;
  no console errors.
- **Computer**: the rail card floats over the column, clear of the side ads; tips point at the right stop.

## Known items outside the Worker (Squarespace)

- The promo bar (`#rtt-cy`, Cyber Monday) is 122px tall on phones; with the rail, filter button and planner bar
  about a third of a phone screen is covered while scrolling. Make it one line, or let it collapse on scroll.
- Ad text at 8px ("Free shipping" in the Black Friday ad), and the footer "Cookie preferences" button is 18px tall
  (24px is the minimum tap target).
- `rtt-plan-core-1i.js`: hide the planner overlay from screen readers while it is closed.

## Share buttons (Nov 30 2026)
Each city page's share script keeps its events in `D.ev`. On 360 of the 662 new city pages that list was damaged on the Squarespace side: an extra `}` ended it early on 129 pages (a syntax error, so no share button on the page opened, on phones or computers), an entry sat inside the one before it, or cards had no entry. `mdShareData` (city healer, every city page) rebuilds `D.ev` from its entries, adds missing cards from the card's first date, town and free flag, and leaves the page alone if the result would not parse.

## Page counts (Nov 30 2026)
Every count a city page states follows the cards it shows (`pageCountsOf`, the same numbers the worker saves to `rtt_page_counts` in D1). `mdShareCounts` (city healer, every city page) brings the rest in line: the share captions (`c_ev`, `c_pg`, `fr`), the tickets FAQ ("For N of the M…", "K are ticketed or paid"), "All N / F of the N … confirmed for 2026 are free" (city names with a period too, like St. Louis), the lede's "M …, F of them free", "confirmed F free …", "See all F free events", "has confirmed N for 2026", Santa visits (the cards' Santa tag) and "N events run on Christmas Eve or later". `mdCity` now reads the post's own heading first; Squarespace's previous/next links had made Los Angeles say "in Chicago today".

## Unique pages (Nov 30 2026)
- `mdFaqLocal` (every city page): the FAQ answers for Santa, lights, shows, Christmas Eve, story times, tickets, free events, who runs them, where, nearby towns, how we confirm and train rides are written from the page's own cards (names link to the cards, digits for every count). A question with nothing to answer it, or a second question asking the same thing, is dropped along with its FAQPage entry; the FAQPage text always matches the page.
- Meta descriptions name the page's top 2–3 events (`mdTopPicks`, shared with the auto hook).
- City names that exist in two states get the state in the H1 (`mdSameName`).
- The intro's "With kids / whole family / as a couple" lines each name one of the page's events.
- 80 thin pages got hand-written openings (MD_INTRO, "hand-written openings for the 80 city pages").
- `mdDropSoonHead` also removes story subsections whose text is "undefined" (Celina, Rockwall).

## France (Dec 1 2026): the format in French

94 French city pages are switched on: 82 in French (`noel-avec-les-enfants-<ville>`) and the 12 English pages paired
with French ones (`christmas-in-<city>-with-kids`). 70 have a today page; the 24 with fewer than 4 events are in
`MD_NO_WK`. The 15 French pages with no events this season stay as they are.

- **One switch for the language.** `mdIsFr` (the path `noel-avec-les-enfants-…`) sets `MD_FR` for one render
  (`runHealer`, `mdWeekendPage`, `mdMarkdown`, through `mdWithLang`). Every piece of the format that writes words asks
  `F(english, french)`; dates and times follow (`mdShort` "24 déc.", `mdDay` "sam. 5 déc.", `mdLong`
  "mardi 1er décembre 2026", `frTime` "14 h 30"). `frA`/`frDe` put the right preposition on a city ("au Havre", "du Mans",
  "d’Angers").
- **Written in French, not translated word for word:** the opening (`mdIntroFr`, `mdFrHook`), the who-it-is-for lines
  ("Avec les enfants", "En famille", "En amoureux"), "Comment utiliser ce guide", the found box (`mdFoundBoxFr`), the
  couples questions (`mdCouplesFaqFr`), the weekly email, the card buttons (`MD_CTA_HEAD_FR`, `MD_CTA_TAG_FR`), the
  weather and what to wear (`mdWearFr`, °C), the today page and the plain-text copy.
- **French search phrasing** (`mdAudienceFr`): title "Marché(s) de Noël <Ville> 2026 : N sorties en famille" when the city
  has a Christmas market, otherwise "Que faire à Noël à <Ville> en 2026 ? N sorties en famille" (with "et en amoureux"
  when it fits in 65 characters); H1 "Noël à <Ville> : que faire avec les enfants, en famille et en amoureux (2026)";
  description "N sorties de Noël vérifiées à <Ville> en 2026, dont F gratuites : marchés de Noël, illuminations…". The
  today page: "Que faire ce week-end à <Ville> ? Sorties de Noël 2026". `<html lang="fr-FR">` and `og:locale fr_FR`.
- **The page scripts in French** (`worker/src/fr-client.js`): `MD_JS_FR`, `MD_RAIL_FR`, `MD_WK_JS_FR` are the English
  scripts with every phrase swapped; a swap that no longer matches fails at load and in the tests.
- **Pairs:** the English and French today pages point at each other (`mdWkHreflang`, from the city pages' hreflang);
  the event pages' "Retour aux sorties de Noël à <Ville>" button follows the language of the page the reader came from.
- **Links:** "Encore plus de Noël" goes to the France guide, the city's Christmas Eve masses (`/messes-de-noel-france/<ville>-fr`)
  when that page exists, and the live globe. English France pages link "Christmas events across France".
- **Images:** French card text ("Noël à Paris", "Noël aujourd’hui et ce week-end"), files `christmas-events-<slug>-2026`
  and `-today-this-weekend-2026` in R2, rows in D1 with `lang` fr-FR / en-FR.

## Build speed (Dec 14 2026): French rules, and visitors before background rebuilds

Matt: Luxembourg (`noel-avec-les-enfants-luxembourg-ville`) took 6.2 s, Rouen 10 s, Kaunas 18 s. Two causes, both in
the Worker; the browser side was fine (cached page: first paint 0.9 s, largest paint 1.0 s; the 3.4 s load event is the
ads).

1. **French pages: four rules ran over the whole 1.9 MB page** (scripts and styles included). `mdFrStale`'s sentence
   rule tried up to 400 characters at every position, and its `: programme ... attendu` rule and `mdFrTrust`'s
   `(date à confirmer)` rule start with optional spaces, tried at every position (quadratic in long runs of spaces:
   Rouen's page has 223 KB of indentation, Luxembourg's 8 KB, which is why Rouen was slower). Now `segReplace` runs each
   rule only on the stretch of text between tags (and, for the sentence rule, between full stops) that holds the word
   every match needs. Same page byte for byte (`test/citybuild.test.mjs` compares with the old rules on 4,000 random
   pages; Luxembourg, Rouen, Aix, Kaunas, Southampton, Aachen, Amersfoort, Ancona, A Coruna, Almada, Manchester and
   Dublin built with old and new code are identical). Heal in Node: Luxembourg 936 to 622 ms, Rouen 1,878 to 640 ms,
   Aix 1,777 to 577 ms.
2. **Every city page waited for a build slot.** Workers Logs: Kaunas 765 ms of CPU in 18.05 s, Southampton 1.45 s of CPU
   in 14.38 s. `healSlot` allows 2 builds per copy of the Worker, and since every page is shared (`sharedPage`) most
   builds are background rebuilds of pages older than 5 minutes. A visitor with no copy to serve queued behind them, first
   come first served, for up to 15 s (`HEAL_WAIT_MS`), then went ahead anyway. Now builds someone waits for go first
   (rebuilds are marked in `HEAL_BG` by `sharedPage`'s refresh, and the cron warm-up by its `rtt-warm` user agent),
   wait at most `HEAL_WAIT_FG_MS` (4 s), and a visitor asking for a page whose rebuild is still queued moves it to the
   front (`healFg`). Still 2 builds at once. The hub goes through the same slots (`healed`, kind `hub`).

Measure a page: `curl -s -o /dev/null -D - -H 'accept-encoding: gzip' https://www.rallytakesthetrain.com/<path>` shows
`x-rtt-page` (hit, shared, stale, miss) and `x-rtt-build-ms` (how long the saved copy took to build, waits included);
add `?x=123` to force a build. CPU against wall time per request: Workers Logs, Invocations, search the path. A big gap
is waiting, not work.
