# Today pages: "Christmas events in <city> today and this weekend"

Each Christmas city guide can have a second page at **`/christmas-events/<city>/this-weekend`**. It answers the
time-sensitive searches ("Christmas events NYC today", "things to do with kids in NYC this weekend", "free Christmas
events NYC this weekend"). The city page stays the season guide ("NYC Christmas events 2026 for kids, families and couples").

New York is the first city: https://www.rallytakesthetrain.com/christmas-events/new-york-ny/this-weekend

The Worker builds the page from the city page it already serves, inside the site's own header, menu and footer. There
is no Squarespace page to create or keep up. Everything below is automatic once a city is switched on.

The city page itself (opening, audience, couples questions, images, the journey rail) has its own playbook:
[city-pages.md](city-pages.md).

## Add a city (one line)

1. **Check the city page.** It needs event cards with dates (`data-cal`), event-page links, and timed events in its
   structured data. The time zone is read from those times. Big cities with 20+ upcoming events are the best
   candidates.
2. **Switch it on.** Add the city path to `MD_PAGES` in `worker/src/index.js`:
   ```js
   var MD_PAGES = new Set(["/christmas-events/new-york-ny", "/christmas-events/chicago-il"]);
   ```
3. **Open a PR and merge.** CI runs `worker/test/today.test.mjs`, which enforces the rules below. Workers Builds
   deploys.
4. **Check it live:**
   ```sh
   node tools/check-today-page.mjs chicago-il
   ```
   Every line must say PASS.
5. **Search Console.**
   - URL Inspection on the new URL, then Request indexing.
   - A week later, check Performance for both pages. "Today / this weekend" queries should land on the today page,
     and "2026 / guide" queries on the city page.
6. **Google's Rich Results Test.** Run it on the new URL: Event and Breadcrumb should be detected with no errors.

Switching a city on also gives it the city-card teaser, the `.md` plain-text copy, the sitemap entry and the llms.txt
listing. The llms.txt line is added by hand, in the "What's on today" section.

## Rules: what makes it its own page

These are numbered as in `worker/test/today.test.mjs` and `tools/check-today-page.mjs`.

1. **Own intent, own tags.**
   - Title "Christmas Events in <City> Today & This Weekend (<year>)" (the short city name only when that runs past 62 characters); description "Christmas events in <City> today and this weekend: 14 on today (6 free), 20 this weekend. Times, prices and weather for kids, families and couples, updated daily." (shortened to fit 160 characters). The H1 reads "…Today and This
     Weekend".
   - The meta description is written from today's summary sentence and changes every day.
   - The canonical, og:url and twitter:url point to the page itself.
   - One H1. No hreflang copied from the city page.
2. **The city page is a teaser, not a second today page.**
   - The city card's heading is "Coming up in <city>" and never says today or this weekend.
   - Its lists are short, and "and N more" plus "See everything on today and this weekend" link to the today page.
   - The dated `ItemList`s live only on the today page.
3. **Content the city page doesn't have.**
   - Every row shows time, venue, cost and a short description, plus Add to my plan and See the details and price.
   - Quick answers (today, this weekend, free this weekend) are written from that day's lists.
   - The page may share at most 35% of its 8-word runs with the city page. New York shares about 22%. Most of the
     overlap is event names, which is expected.
   - When adding anything new, ask: would a parent get this on the city page? If yes, don't add it here.
4. **Time-aware.**
   - Finished events leave Today, and after the last one ends it shows Tomorrow.
   - It's cached 10 minutes. The page script also hides finished events, marks Live now and reloads at midnight.
   - A today page that shows yesterday is worse than none.
5. **Structured data describes only what the page shows.** See the next section.
6. **Every event is actionable.**
   - Add to my plan writes to the same Create Your Christmas plan as the city page (`rtt-plan-v1`), filed under the
     city slug.
   - See the details and price goes to the event page, for the extra pageview.

7. **Internal links at the foot** ("More Christmas in <city>"), each city its own, nothing set by hand (`mdMoreLinks`):
   - the city's Christmas Eve services page, only when the services data has that city (with its church count);
   - the state's Christmas train rides (`/blog/christmas-train-ride-<state>`, every US state);
   - Best Christmas gifts for kids;
   - How to say Merry Christmas in 103 languages.

   They're also listed in the page's `relatedLink`. The live checker confirms every link answers 200. To add a link
   for every city, add it in `mdMoreLinks`; to add one for a single city, add a condition on its slug there.

8. **Weather near the top**, under the summary sentence (`mdWxSection`):
   - **What it shows:** the first day (today, or tomorrow once today is over) and the weekend days. Each has a high
     and low, the daytime weather, rain or snow, wind and feels-like.
   - **What to wear,** written from that day's weather and events:
     - cold, rain, snow, wind;
     - the evening temperature when there are evening events;
     - the outdoor events by name ("Outdoors today: the tree lighting…"), or "mostly indoors, wear layers".
   - **Data source:** MET Norway (api.met.no, the forecast behind yr.no). It covers the whole world, is free for
     commercial use with credit (CC BY 4.0), and asks for a User-Agent and for caching. The page credits it and
     shows when the forecast was issued.
   - **How the daytime weather is picked:**
     - It's judged on 9 am to 6 pm.
     - Early-morning rain shows as "clearing by 9 am".
     - Rain that falls mostly at night is shown as overnight.
   - **Caching:** forecasts are kept 1 hour per city.
   - **Units:** US cities get °F, mph and inches. Everywhere else gets °C, km/h and mm.
   - **Missing data:** if the forecast is missing, the section is left out. Days beyond the forecast's reach
     (about 9 days) say so. 6-hour steps are marked "early forecast".
   - **Plain-text copy:** it carries the same forecast and advice.

9. **Voice.** The summary sentence and the advice are written the way a friend (or a mom) would say them, not like
   a database.
   - **Summary examples:**
     - "You've got 15 Christmas events to pick from in New York City today, and 7 of them are free. Next up
       is Rockefeller Center Christmas Tree Lighting at 7 pm. Planning ahead? This weekend has 31 more, 10 of them
       free."
     - "Today's events are wrapped up, so here's tomorrow: …"
   - **What to wear** has three parts: a line **for you**, a line **for the kids**, then the day's tips (rain, snow,
     wind, evening cold, outdoor events by name).
   - **Meta description:** the same friendly sentence.

Things not to do:
- Don't build rows as city-page cards (`section.rtt-pe-ride`). The ad script would put ads between rows, and the
  planner would treat the short list as the whole city and flag a family's other events as "no longer listed".
- Don't put dates in the URL.
- Don't copy the city page's intro or tips.
- Don't add `VideoObject` (see below).

## Structured data (`mdWkSchema`)

One `@graph`, built in one function so every city gets the same complete set:

| Node | What | Notes |
|---|---|---|
| `CollectionPage` (`<url>`) | name, headline, description (today's sentence), inLanguage, datePublished (launch), dateModified (render time, city time zone), isPartOf `#website`, publisher `#org`, author `#kelsey`, about, contentLocation and spatialCoverage (`City` with `GeoCoordinates` from the page's og:latitude/og:longitude), audience (parents), primaryImageOfPage and image (city image, https), breadcrumb, mainEntity (both lists), hasPart (lists and FAQ), relatedLink (city guide, live page and the internal links at the foot), significantLink (city guide, live page), keywords, speakable (H1, summary, answers) | The site-wide `#website`, `#org` and `#kelsey` nodes are already on every page |
| `BreadcrumbList` | Christmas events › <city> › Today and this weekend | Matches the visible breadcrumb |
| `ItemList #today` | Today's (or tomorrow's) events in time order | Each item is the full dated `Event` from the city page's own data. `isAccessibleForFree` is set when the guide says free. `url` is the event page. `subjectOf` is the city guide and this page |
| `ItemList #weekend` | The weekend's dated sessions, then what's open all weekend | Same |
| `FAQPage #qa` | The three quick answers, word for word as shown | Google limits FAQ rich results to some sites, but the markup still helps AI answers and is valid |

The checks (test and live checker) require these four types, every listed Event to have name, startDate, location
and url, list counts and positions to match, and every `@id` reference to resolve on the page.

**Video.** No `VideoObject` or `BroadcastEvent` on the today page. Google only allows video markup for a video that
plays on that page, and the Watch live buttons link to another page. The place for video markup is
`/christmas-live-around-the-world`, which embeds YouTube videos. If those embeds are marked up there (`VideoObject`,
plus `BroadcastEvent` with `isLiveBroadcast` for real live streams), the live page can show a LIVE badge in search.
If a today page ever embeds a stream, mark up that stream on that page.

## Google Discover image (one more line per city)

Discover shows a page with a large image only when the page allows it and has an image at least 1200 px wide.
Every page the Worker serves now carries `max-image-preview:large` (`mdRobots`), and its sharing card is the large one.

Each today page also gets its own lead image, so it doesn't share the city page's image:

1. Render it from the Canva event-card template:
   `cd images-worker/pipeline && python3 -c "import render; [render.render(k,'Christmas Events for Kids This Weekend','<City>','UPDATED EVERY DAY').convert('RGB').save(f'/tmp/{k}.jpg',quality=88) for k in ('16x9','social')]"`
2. Render all four sizes (social, 16x9, 4x3, 1x1) with `xmp.build` metadata, named
   `christmas-events-<city-slug>-today-this-weekend-<year>[-16x9|-4x3|-1x1].jpg`, upload them to R2 (bucket
   `rally-event-images`, folder `events/`), and add a row to D1 `rtt_event_images` with slug `<city-slug>/this-weekend`
   and that file name. The row puts the page and its four images in `/event-image-sitemap.xml`. (The city page itself
   gets a row with slug `<city-slug>` and file `christmas-events-<city-slug>-<year>`: rtt-images then sets its og:image,
   twitter:image and structured-data images, exactly as on event pages.)
3. Add the city page path to `MD_WK_IMG` in `worker/src/index.js`.

The wide image becomes the page's `og:image`, `twitter:image` and `primaryImageOfPage`, and both are listed in the sitemap.

## Files

- `worker/src/index.js`:
  - `MD_PAGES` is the switch.
  - `mdWeekendPage` builds the page, `mdWkSchema` its structured data and `mdShell` its frame.
  - `MD_WK_CSS` and `MD_WK_JS` are the page's styles and script.
  - `serveWeekend` serves the page and caches it for 10 minutes.
  - The city card is `mdAgenda`, the plain-text copy `mdMarkdown`, and the sitemap entry `mdSitemap`.
- `worker/test/today.test.mjs`: the rules, run in CI and before every deploy.
- `tools/check-today-page.mjs`: the same rules against the live site.

## Moving a city's today page into the new link architecture (Dec 7 2026, NYC first)

**Full step-by-step: [docs/weekend-page-playbook.md](weekend-page-playbook.md).**

`/christmas-events/new-york-ny/this-weekend` now lives at `/new-york-events/new-york-city/best-christmas-activities/this-weekend`.

* **Which cities:** `WK_MOVED` in `worker/src/index.js`. A city goes in only after its city page has moved (the `pages`
  table says so, `MOVES`) and it has an entry in `WK_CITY` (its own sections).
* **What happens:** the old address answers 301 to the new one (anchors such as `#today` carry over in the browser);
  `rewriteMoves` points every link on the site, in JSON-LD, sitemaps and llms.txt at the new address; canonical,
  `og:url`, the page's `@id` and the breadcrumb (hub > state > city > This weekend) use the new address. The Google
  hold on `/christmas-events/*/this-weekend` does not apply at the new address, so the page is indexable.
* **Its own content (`wkPlus`):** the weekend by area (one sentence with the real split and a filter on the lists),
  "Last chance this weekend" (runs that started earlier and close by the weekend's last day), "After dark this
  weekend" (from 4 PM), a getting-around note written for the city, and three more quick answers. All from the city
  page's own Event data. Title: `<n> Christmas Events in <short> This Weekend (<dates>)`.
* **Next city:** add `WK_CITY[<old base>]` (short name, how to read an area from ZIP and locality, area order, the
  area word, a getting-around note), add the old base to `WK_MOVED`, extend `worker/test/wkmove.test.mjs`.
