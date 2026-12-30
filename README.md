# Rally Takes the Train sitemaps

**New agent? Read [docs/AGENTS.md](docs/AGENTS.md) first.** It covers how Matt works, the full system map, where every live
feature's code, docs, tests and data are, and how several agents work at once. Every flagship live today:
[docs/flagship-inventory.md](docs/flagship-inventory.md). Search: [docs/site-search.md](docs/site-search.md). What lives in
Squarespace code injection: [docs/squarespace-code-injection.md](docs/squarespace-code-injection.md).

## Start here (status on Dec 1 2026)

**Agents: read [AGENTS.md](AGENTS.md) first** (standing rules, how several agents work at once, where each handoff is).

- **Christmas Eve services, NYC and the next cities (Dec 7 2026):** [docs/agents/christmas-eve-handoff.md](docs/agents/christmas-eve-handoff.md)
  (state, file map, recipes, checks, open work), [docs/agents/christmas-eve-log.md](docs/agents/christmas-eve-log.md)
  (what Matt asked for and why), [docs/christmas-eve-services-system.md](docs/christmas-eve-services-system.md) (the
  full reference, lessons 1 to 48), and the audit tools in [tools/ce/audit/](tools/ce/audit/README.md).

This repo holds the sitemaps, the `rtt-hreflang` Cloudflare Worker that formats every Christmas events page on
www.rallytakesthetrain.com, and the jobs that keep counts, sitemaps and hreflang pairs correct. To pick the work up:

- **International rollout (the current project):** [docs/international.md](docs/international.md) has the status
  table (what is live, what is next), the per-country routine, how the language layer works, and the checks. Live
  now: U.S., France, Germany, Austria, Switzerland, Netherlands, Paris arrondissements, Belgium, Luxembourg (French
  and English), Italy, Spain, Portugal, Ireland. Next: 15 countries whose pages are in the local language but still
  served as English (Sweden, Latvia, Hungary, Finland, Poland, Greece, Czechia, Denmark, Slovakia, Croatia, Cyprus,
  Lithuania, Slovenia, Estonia, Romania), then a native-speaker review of the live countries, then IndexNow.
- **Tools for a country batch:** [tools/intl/README.md](tools/intl/README.md) (fetch raw pages, local render audit,
  live sweep, the language-layer generator).
- **Christmas train pages (Dec 1 2026):** [docs/train-pages.md](docs/train-pages.md): every ride from one dataset
  (`tools/trains/`, D1 `rtt_trains`), state guides in the city-page format, ride and state today pages built by the
  Worker (`worker/src/trains.js`), train structured data, and the launch steps.
- **City page format and today pages:** [docs/city-pages.md](docs/city-pages.md), [docs/today-pages.md](docs/today-pages.md).
- **Create Your Christmas, the planner (Dec 3 2026):** [docs/create-your-christmas.md](docs/create-your-christmas.md):
  what visitors see, how it loads on every page from the Worker (`worker/src/plan.js`, `worker/src/plan-core.js`),
  Plan it for me, accessibility, the GA4 events, and how to change and test it.
- **The phone menu and its Christmas Live card (Dec 4 2026):** [docs/phone-menu.md](docs/phone-menu.md): how
  `worker/src/menu.js` is built, step by step, so another agent can change or rebuild it: the Squarespace menu DOM, the
  pinned card, the `/api/globe` data, tracking, how it lives with `headnav.js`, tests and the live phone-size check.
- **Browser notifications for Christmas Live (Dec 4 2026):** [docs/browser-notifications.md](docs/browser-notifications.md):
  the `rally-push` and `rally-social` Workers (dashboard-edited, not in this repo), the `/rtl-sw.js` service worker,
  the stay-on-screen fix, and what macOS and Safari control.
- **Gift search on the gift guide (Dec 4 2026):** [docs/gift-search.md](docs/gift-search.md): the search box on
  `/best-christmas-gifts-for-kids`, the `rally-gift-hub` Worker and `gift_` D1 tables, Kelsey's picks and the approved
  "More ideas" list, the Creators API status, the Black Friday and Cyber Monday removal, and the source in `gifts/`.
- **How changes ship:** branch → PR → CI (28 worker tests) → the owner merges → Cloudflare Workers Builds deploys the
  Worker within minutes. Agents never merge, force-push, delete branches, edit the Worker in the dashboard, or paste
  tokens into chat (the GitHub token lives only in Cloudflare as `GH_DISPATCH_TOKEN`).
- **Scheduled jobs (GitHub Actions, every 3 hours):** hreflang auto-pairing, live counts (`tools/truth`), sitemap fix
  list, llms.txt; plus the worker tests on every change to `worker/`. Workflows are in `.github/workflows/`.

Static files served at https://sitemaps.rallytakesthetrain.com/ through GitHub Pages.

- `hreflang-sitemap.xml`: language and region alternates for the international pages on https://www.rallytakesthetrain.com/. Generated; do not edit by hand.
- `tools/clusters.json`: the source for the hreflang sitemap. Each cluster is one guide in its different languages or countries, with its x-default.
- `tools/build_hreflang.py`: checks `clusters.json` (valid codes, no page in two clusters, no code used twice in a cluster, x-default present) and writes `hreflang-sitemap.xml`.
- `tools/auto_pair.py`: runs every 3 hours in GitHub Actions. Reads the site sitemap, opens pages it hasn't seen before and adds them to `clusters.json` when the site itself declares them as language versions of each other, then rebuilds the sitemap and commits. Sources it trusts: the cluster list in the site-wide Squarespace language script, each page's language switcher link (the `rtt-post__meta` line, e.g. "Lire en français"), and matching Christmas Eve denomination URLs across countries. Every page must be live, canonical to itself, indexable and declare the expected language. Doubtful cases go to the review issue instead.
- `tools/find_unpaired.py`: pattern check run with the job above; lists likely pairs by URL and clustered pages that no longer exist.
- Both report to one GitHub issue, "hreflang: pages to review", which closes itself when everything is paired. Rejected suggestions go in `tools/hreflang-ignore.txt`.
- `worker/`: the Cloudflare Worker on www.rallytakesthetrain.com (see below).
- `images-worker/`: the `rtt-images` Worker and the pipeline that makes the event page images (see "Event images" below).
- `CNAME`: the custom domain for GitHub Pages
- `llms-full.txt` and `llms.txt`: the complete AI guide to https://www.rallytakesthetrain.com/ with every address written in full. The version served at https://www.rallytakesthetrain.com/llms.txt lists the same pages, with the three large directories written as site paths.
- `robots.txt`: allows crawling and points to the sitemap

## What the hreflang sitemap covers

- Christmas events for kids: the country hub (`/christmas-events-for-kids` for the U.S. plus every country guide, including the English country guides as `en-<country>`), and each city guide paired with its local-language version.
- Christmas Eve services: the hub (`/christmas-eve-services-near-me`) with Canada, the UK and Quebec (French), and each denomination page across those countries.
- Christmas train rides: the U.S. page with the UK, Germany, Austria, Switzerland, France and Italy pages.
- Event pages that have a version in a second language (705 pairs on 2026-11-29: English with Russian, Latvian, German, Norwegian, Turkish, Thai or Georgian). `auto_pair.py` pairs them when both pages link to each other through the event template's language switcher (`a.rvx-lang`); the English page, which declares no language of its own, takes the code the partner's switcher gives it. The English page is the x-default.

## Adding pages

New translated pages are paired automatically within about 3 hours if the site declares them (site script cluster list or the page's language switcher). To add or fix one by hand:

1. Add a cluster, or a page to an existing cluster, in `tools/clusters.json`.
2. Run `python3 tools/build_hreflang.py`.
3. Commit `tools/clusters.json` and `hreflang-sitemap.xml` together.

A page that has no version in another language or country does not need an entry.

## Cloudflare Worker (`worker/`)

Runs on the routes below and reads `tools/clusters.json` from this repo (refreshed every 5 minutes, with a bundled copy as a fallback):

- Adds `<link rel="alternate" hreflang>` tags for the whole cluster, plus x-default, to every clustered page, and sets `<html lang>` to the page's language.
- Serves the hreflang sitemap at https://www.rallytakesthetrain.com/hreflang-sitemap.xml (submit this one in Search Console). Its robots.txt code is inactive: `/robots.txt` has its own route to the rally-indexnow Worker, which takes priority.
- On clustered pages, switches off the old hreflang tags that the site-wide Squarespace language script adds in the browser (their link tags get `rel="x-rtt-hreflang-off"`), so Google only sees the Worker's set. The script still sets the page language, content-language and og:locale.
- Edge cache: anonymous GET requests in these sections are cached at Cloudflare for 5 minutes (404s for 1 minute, errors never), using Tiered Cache, so visitors and crawlers worldwide get pages from a nearby data center. Skipped for signed-in, cart or password cookies (`SiteUserInfo`, `SiteUserSecureAuthToken`, `siteUserCrumb`, `_acloggedin`, `hasCart`, `Locked`, `SQ_LANGUAGE_SESSION`), Squarespace special URLs (`?format=`, `?nochrome`, `?preview`, `?password`) and non-GET requests. Ad tracking parameters (`utm_*`, `fbclid`, `gclid`...) are dropped before the request reaches Squarespace so they don't split the cache. Browsers are told `no-cache`, so they always check back with the edge. An edited page shows up within 5 minutes; to see it sooner, purge that URL in Cloudflare (Caching, Configuration, Purge cache).
- Leaves everything else untouched. If anything fails, the original Squarespace page is returned.

A commit to `clusters.json` goes live on the site within about 5 minutes, with no redeploy. It reads the data from GitHub, then the GitHub Pages copy, then the last good copy saved in Cloudflare's cache; if none are available, pages pass through untouched.

Deployed in Cloudflare as the Worker `rtt-hreflang` (account hello@rallytakesthetrain.com), with its workers.dev and preview URLs turned off.

- **Source of truth:** `worker/src/index.js` is the whole deployed Worker in one file (hreflang, edge cache, sitemaps, llms.txt, and the count healers for the events hub, city pages, state guides, Christmas Eve services, the homepage, `/merry-christmas-in-different-languages` and `/list-your-christmas-event`). `src/heal.js` and `src/services.js` only re-export from it for the tests and the Squarespace sync tool. Only functions may be exported from `index.js`: the Workers runtime will not start a Worker whose main module exports a string or an array.
- **Deploying:** a merge to `main` that touches `worker/` is deployed by Cloudflare Workers Builds (`wrangler deploy`, after the tests in `[build]` in `worker/wrangler.toml` pass). Don't edit the Worker in the Cloudflare dashboard: the next merge replaces it with this repo's code. If an emergency fix has to go in through the dashboard, copy the deployed code back into `worker/src/index.js` the same day.
- **Routes:** `worker/wrangler.toml` lists every route, and a deploy replaces the Worker's routes with that list. Add a route there (and in `tools/worker-routes.txt`), not only in the dashboard. Besides the Christmas and international sections and the sitemap and llms files, the Worker runs on `/`, `/home`, `/merry-christmas-in-different-languages` and `/list-your-christmas-event*`, the pages that state the guide's totals. Favicon, uploaded files, Squarespace API beacons, the blog, shop and other pages never start the Worker. If a clustered page ever falls outside these routes, the 3-hour job flags it in the review issue.
- **Counts:** every page that states the guide's size uses the same numbers as the hub: events from the events database (unique live events; events that already happened still count, so the total never drops as dates pass), cities with events, and countries with events. On city pages, events that have ended move to a Past section at the bottom.
- **Address taps and email gates (since 2026-11-29):** on every `/christmas-events/...` page the Worker switches off the email gates on the event filters and map links (in each page's sign-up script), and adds one script (`id="rtt-go-js"`, `goLayer` in `src/index.js`). On English pages, tapping a card's address copies it and opens that event's page in the same tab, where a short note at the top shows the address with Open in Maps and Share buttons. Other languages keep the plain map link until the note is translated and reviewed. Pages it ran on carry `x-rtt-go: on`. Tests: `node test/go.test.mjs`.
- **Viator banner on event pages (since 2026-12-08):** every individual event page (`article#rvx` with one event card) gets one Viator banner in the top spot, between the blue header and the event card: 728x90 from 768px wide, 300x250 on phones (`viatorBannerAdd` in `src/viator-banner.js`, added in `discover()` beside the event rail). It takes the place of the Audible card (US event pages) and of Google's "Below Header" banner (other event pages): the Worker writes the box into the page as `<aside class="rtt-vb rtt-ad--top">`, and the site's own top card code ("RTT Black Friday top card, early render" in the header and "RTT AdSense v3") leaves the spot alone when an `aside.rtt-ad--top` is already in the article. Take the Worker's box away and both come back on their own; nothing in Squarespace was changed. City, state, hub, train and church pages never get it. A click opens the Viator destination page for the event's own city, picked from `tools/offers/viator-destinations.json` (nearest within 40 km of the event's place in the events database, same country), or a Viator search for the city when no destination is near. The link is built by Viator's own banner script with partner id `P00336553` and campaign `rally-event-banner`. Pass holders and the kids view never get it (`rttAdGate`); the box's space is reserved so the event card does not jump, and Viator's script loads only when the box is within 800px of the screen. GA4 events: `viator_banner_view` and `viator_banner_click` (placement `event_page_top`, banner_size, city, link_kind, viator_destination, event_slug, page_lang). Test: `node test/viatorbanner.test.mjs`.
- **Tests:** `cd worker && npm install && npm run bundle && npm test` runs the full Miniflare suite on saved copies of live pages (in `worker/test/fixtures/dyn` and `worker/test/fixtures/audit`, or set `RTT_DYN` and `FIXTURES`). The unit tests are `node test/<name>.test.mjs` for `sitemap`, `services`, `counts`, `heal` and `sqsp`. GitHub Actions (`.github/workflows/worker.yml`) runs all of them on every change to `worker/`, saving fresh copies of the test pages from Squarespace first, and on main commits the rebuilt `worker/deploy/rtt-hreflang.min.js` (a minified copy for manual upload through the Workers API, if Builds is ever unavailable). Each tagged page gets an `x-rtt-hreflang: tagged` response header and each healed page an `x-rtt-counts` header, which are easy ways to check them.

## Google-only holds on event pages (Dec 3 2026)

After the manual action on `/christmas-events/`, Google keeps only the event pages a flagship city guide links to (Matt, Dec 3 2026: "the bigger move"). Every other event page tells Googlebot alone not to index it (`<meta name="googlebot" content="noindex, follow">` and `x-robots-tag: googlebot: noindex, follow`). Bing, OAI-SearchBot and every visitor get the same page. The reason is in the `x-rtt-google` header: `held:ended` (last day over), `held:uncarded` (no city page lists it), `held:copy` (a city page lists it but the event is counted through another page, usually another language version), `held:not-flagship` (a live, counted event no flagship guide links yet; it returns to Google when its city becomes a flagship), `held:city` (every older `/christmas-events/<city>` page, Matt Dec 3 2026: held until the city is rebuilt as a flagship under `/<state>-events/`), `index:guide` (country and state guides stay), `index`, or `open:*` (lists not loaded yet, nothing held). Any event page a flagship city guide (`EXT_PAGES`) links to is never held, and neither are city, guide, hub and today pages. Lists: `tools/truth/counted_events.json` (counts job, every 3 hours) and the links read from the flagship guides (cached 30 minutes). Code: `eventNoGoogle` in `worker/src/index.js`.

**Sitemaps.** Google's sitemaps list only pages Google may index: held event pages are dropped from `/sitemapN.xml` and `/hreflang-sitemap.xml` (header note `-google-held N`) and listed in `/sitemap-bing-events.xml`, which is in no index or robots.txt. Submit that file in Bing Webmaster Tools only. Nothing is dropped until the flagship links and the city list are loaded. The flagship link list is replaced only when all 45 guides were read, so a guide that fails to load never loses its events.

Duplicate pages of one event (same language, dates, town, venue or street and nearly the same name in the events database) 301 to the counted page through `RTT_REDIRECTS_DUP2`; a redirect is skipped while a flagship guide links to the old page.

## Today pages (`/christmas-events/<city>/this-weekend`)

The New York city page is the model for every city guide: what it has, what every city already gets, the hand-written pieces, the images, the rollout steps and the QA checklist are in [docs/city-pages.md](docs/city-pages.md). `node tools/qa-city.mjs <city-slug> --external` checks a live city and its today page.

A page per city for "today / this weekend" searches, built by the Worker. Add a city with one line in `MD_PAGES`. The rules, structured data and launch steps are in [docs/today-pages.md](docs/today-pages.md). `worker/test/today.test.mjs` enforces them in CI, and `node tools/check-today-page.mjs <city-slug>` checks a live city.

## International countries

Status per country, the batch routine, the language layer in the Worker (`F()` strings, `mdWithLang`, per-language
intro/trust/coming-soon functions, `worker/src/<lang>-client.js` page scripts), hreflang pairs, trust rules, weather
on every today/weekend page (D1 `places` coordinates), and the live checks: [docs/international.md](docs/international.md).
Tools: [tools/intl/](tools/intl/README.md).

## Hosting

`sitemaps.rallytakesthetrain.com` needs a DNS record in Cloudflare (the domain's DNS host): CNAME `sitemaps` to `stridematt.github.io`, set to DNS only (grey cloud) so GitHub Pages can serve its HTTPS certificate. Submit the sitemap in the `rallytakesthetrain.com` Domain property in Google Search Console, which covers both the `sitemaps` and `www` hosts.

## llms.txt

`llms.txt` and `llms-full.txt` are rebuilt from the live site every 3 hours by the same GitHub Action (`tools/llms/build_llms.py`) and served at https://www.rallytakesthetrain.com/llms.txt and /llms-full.txt by the Worker (routes `www.rallytakesthetrain.com/llms.txt` and `/llms-full.txt`).

- Hand-written parts (book facts, guides, museums, policies, the Optional list) live in `tools/llms/template.md`. Edit that file to change them; the `{{...}}` placeholders are filled in by the build.
- Built from the site each run: the Christmas events directory (the A to Z list on /christmas-events-for-kids plus any English city guide in sitemap.xml not yet in that list), the six Christmas Eve sections (every page, via ?format=json), counts, the language list (codes from `tools/clusters.json`), and a "Pages added recently" list for any other new page in sitemap.xml that the template does not mention yet.
- Hand-picked "Start at" links per language (the Christmas train pages) are in `tools/llms/start_links.json`.
- Page titles already looked up are kept in the Actions cache (`.state/llms-titles.json`), so each run only fetches new pages.
- The build refuses to write if the new file has fewer than 95% of the last file's links, a section is missing, or a placeholder is left over, so a bad run never replaces a good file.
- The Worker serves the GitHub copy (cached 5 minutes at Cloudflare), then the GitHub Pages copy, then the last good copy saved in Cloudflare's cache, then Squarespace's own llms.txt.

## Live counts (self-healing numbers)

Every number on the Christmas events pages that changes as the site grows or as the season goes by (events, free events, cities, countries, filter totals, FAQ answers, titles and descriptions) is corrected from one source of truth.

- `tools/truth/build_truth.py` runs every 3 hours in GitHub Actions. It finds city guides from the hub finder and A to Z, from English U.S. and Canada guides in sitemap.xml, and from the city cards on every country and state guide (so a new city counts as soon as its guide links it). It reads every city guide's event cards (dates and free flags), drops events whose last day has passed, and writes `tools/truth/live.json`: totals, countries, U.S. states and Canadian provinces, every city page and every country or state guide. Every page is re-read every run (the sitemap lastmod lags, so it is not trusted), and each city is counted once using its fuller language version. New country and region guides are found from the newest-posts feed and crawled down to their cities. It also writes `tools/sqsp/ids.json` (each page's Squarespace post id).
- A page filed as a U.S. city whose own markup says another country (`data-ke-country`, else its events' `addressCountry`) is left out of the U.S. counts and logged: state codes double as country codes in slugs (`-co` Colombia/Colorado, `-de` Germany/Delaware, `-ca` Canada/California...).
- The Worker (`worker/src/heal.js`) reads `live.json` every 5 minutes and corrects the hub (`/christmas-events-for-kids`), every country and state guide, and every city page as it serves them: past events removed, every count phrase rewritten in about 30 languages (dates, times, ages, prices and years are never touched). Healed pages carry the header `x-rtt-counts: healed` (or `clean` when nothing was stale).
- The hub leads with event counts: each country row reads "N events in M cities", and the city finder shows each city's events.
- Tests: `cd worker && node test/heal.test.mjs && npm test`.

## Squarespace sync (`tools/sqsp/`)

Writes the same corrections back into the stored Squarespace posts (SEO title, SEO description, excerpt, post title, and the code blocks), so Squarespace itself matches the live site. It runs in a signed-in Squarespace admin tab, keeps a backup of every post before writing it, skips drafts and posts edited in the last 15 minutes, and skips any post where it finds a count it cannot read (those are listed for a hand fix). See `tools/sqsp/README.md`.

## sitemap.xml (self-maintaining)

Squarespace's own sitemap lags behind new pages and keeps URLs that now return 404 or redirect. `tools/sitemap/build_fix.py` runs every 3 hours in GitHub Actions and writes `tools/sitemap/fix.json`:

- **Added:** every live, indexable Christmas events city page and country or state guide, every Christmas Eve page, and the new address of any renamed page, when Squarespace's sitemap does not list them yet. Each is checked first: it must return 200, have no noindex, and be canonical to itself. Once Squarespace lists a page itself, it drops off the add list.
- **Removed:** URLs in Squarespace's sitemap that return 404/410 or redirect. Every URL is re-checked about every two days (3,000 per run, plus everything that failed last time). If Squarespace rate-limits the sitemap.xml fetch (429 right after the counts crawl), it waits and retries up to 6 times, then keeps the previous list rather than failing the job. If a run would remove more than 3% of the sitemap at once, it keeps the previous list instead (an outage, not real deletions).

The Worker applies `fix.json` as https://www.rallytakesthetrain.com/sitemap.xml is served (header `x-rtt-sitemap: fixed +N -M`). A request with the header `x-rtt-raw: 1` gets Squarespace's own copy. If the fix list can't be loaded, or the result would pass the 50,000 URL limit, Squarespace's sitemap is served unchanged.

Since 2026-11-25 the site has more than 50,000 URLs, so Squarespace serves `/sitemap.xml` as an index of `sitemap0.xml`, `sitemap1.xml`, ... and lists those files by relative name, which the sitemap protocol does not allow. The Worker (route `www.rallytakesthetrain.com/sitemap*`) then serves:

- `/sitemap.xml`: the index with every file as a full URL, plus `/sitemap-new-pages.xml` when there are pages to add (`x-rtt-sitemap: index N files +new-pages M`)
- `/sitemapN.xml`: Squarespace's file with the dead URLs dropped (`x-rtt-sitemap: fixed +0 -M`)
- `/sitemap-new-pages.xml`: the pages Squarespace does not list yet (`x-rtt-sitemap: new pages M`)

Every script that reads URLs from the sitemap follows the index through `tools/sitemap/sitemap_read.py` (`SR.expand(text, url, fetch)`; tests: `python3 tools/sitemap/test_sitemap_read.py`), and so do `tools/sqsp/link_cards.js` and the rally-events sitemap audit. A new script that reads `/sitemap.xml` should use it too.

## Event images (`images-worker/`)

Every event page (`/christmas-events/<slug>`, 31,079 pages in 28 languages on 2026-11-29) has its own image card, made from the Canva template (design DAHcOyjvVR8: the corgi wreath, Fraunces Bold title, Poppins city and date) in four sizes: 1200x800 for social sharing, and 16:9, 4:3 and 1:1 for Google.

**What the `rtt-images` Worker adds to each event page.** It fetches the page through `rtt-hreflang` (service binding `SITE`), so counts, hreflang tags and the edge cache still run, then adds:
- the 16:9 image as the cover of the event details card (`section.rvx-list`), with alt text, width and height;
- `og:image` (1200x800) with width, height, type and alt; `twitter:image` and `twitter:image:alt`; `twitter:card` = `summary_large_image`;
- Event JSON-LD `image`: the 1:1, 4:3 and 16:9 images as ImageObjects (creator, creditText, copyrightNotice; the 16:9 marked representativeOfPage). WebPage `primaryImageOfPage` and the Article `image` point to the same images;
- for events marked free in the events database: `isAccessibleForFree: true`, and an offer price of 0 where no price is given (in the country's currency);
- on pages that `rtt-hreflang` did not tag (no hreflang cluster), `<html lang>` and `og:locale` from the page's own language (e.g. `ja-JP`), so pages no longer all say `en-US`. Clustered pages keep the language `rtt-hreflang` sets;
- `max-image-preview:large` in the robots meta.

Pages without an image record (city guides, country guides) pass through unchanged, with header `x-rtt-img: nodata`. Event pages that got their image carry `x-rtt-img: on`. Turn it off by deleting the route `www.rallytakesthetrain.com/christmas-events/*` in Cloudflare, or by setting the variable `IMG_OFF` to `1`.

**Where things live.**
- Images: R2 bucket `rally-event-images`, keys `events/<file>.jpg` (social) and `events/<file>-16x9.jpg`, `-4x3`, `-1x1`, served at `https://www.rallytakesthetrain.com/img/events/...` with a one-year immutable cache. File names say what the event is, e.g. `tweetsie-christmas-at-tweetsie-railroad-blowing-rock-nc-nov-28-to-dec-23-2026-16x9.jpg`.
- Each JPEG carries IPTC photo metadata (XMP) that Google Images reads: title, description, alt text, creator, credit line, copyright notice, keywords, city, state, country and event date. The same fields are copied to each R2 object's custom metadata so they show in the Cloudflare dashboard.
- Image records: D1 database `rally-events`, table `rtt_event_images` (slug, file, alt, caption, title, free, lang, cur, updated_at). It is not part of the `rally-events` Worker's schema and that Worker never touches it.
- Image sitemap: https://www.rallytakesthetrain.com/event-image-sitemap.xml (an index; 5,000 pages per file). Submit it in Search Console next to the hreflang sitemap.
- Dec 29 2026: season over. The image sitemaps and every event image named in `rtt_event_images` answer 410, and a cron in `rtt-images` deletes those files from R2 (progress in D1 `season_image_purge`). Train, gift hub and family photos under `/img/events/` stay.

**Deploying the Worker.** From `images-worker/`: `npx wrangler deploy`. It is not connected to Workers Builds. The routes in `wrangler.toml` are exactly the live ones, and a deploy replaces only this Worker's routes. Its routes are more specific than `rtt-hreflang`'s `christmas-*`, so they take over those paths and pass everything on to `rtt-hreflang`. They are deliberately not in `tools/worker-routes.txt`, which lists `rtt-hreflang`'s own routes for the auto-pair check.

**Making images for new events** (from `images-worker/pipeline/`, Python 3 with `pip install -r requirements.txt`, and Node for the fonts):
1. `./fetch_fonts.sh`
2. `npx wrangler d1 execute rally-events --remote --json --file export_rows.sql > rows.json`, then `python3 build_jobs.py` (writes `us_jobs.jsonl`: title, city line, date line, file name, alt text and caption for each page).
3. `python3 batch.py` renders the four sizes with the metadata into `out/`. It skips files that already exist and writes each file under a temporary name first, so an interrupted run can simply be started again. It flags any line that would not fit.
4. `RTT_UPLOAD_KEY=... python3 upload.py` uploads to R2 through the Worker (40 files per request, about 40 files a second; resumable through `uploaded_v3.txt`). Then `RTT_UPLOAD_KEY=... python3 push_meta.py` writes the records.
5. Fill the free flags: `UPDATE rtt_event_images SET free=(SELECT ed.is_free FROM pages pg JOIN editions ed ON ed.event_id=pg.event_id AND ed.season=2026 WHERE pg.slug=rtt_event_images.slug)`.

**International pages** (`pipeline/intl/`): each page's card is in its own language, from `page_detail` (localized title and place) via `export_intl.sql`. Dates, month names and country names come from Babel (Unicode CLDR), e.g. `5.–19. DEZ. 2026`, `5–19 ДЕК. 2026`, `2026年12月5日～19日`; "Free" and the alt-text sentence are in `i18n.py`. Latin script uses the same Fraunces/Poppins; Cyrillic and Greek use Noto Serif/Sans; Japanese, Thai, Georgian and Arabic use their Noto families (Thai and Arabic shaped with RAQM, Arabic right to left). Very long names are shortened on the image only (a bracketed translation, then the part after a colon), and a stored place that is a street address is replaced by the city. Steps: `export_intl.sql` → `build_intl.py` → `batch_intl.py` → `upload_intl.py` → `push_meta_intl.py`.

Titles drop a trailing city name, use one line at the playbook size when it fits and otherwise two balanced lines (three on the square image). Dates read `DEC 5, 2026`, `DEC 12 – 19, 2026`, `NOV 27 – DEC 24, 2026` or `NOV 14, 2026 – JAN 17, 2027`. 
