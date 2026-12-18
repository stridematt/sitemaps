# Start here: working on rallytakesthetrain.com (for any Claude agent)

This is the handbook for picking up the work on **Rally Takes the Train** (www.rallytakesthetrain.com) exactly where the
last session left off: who you work for and how he works, how the site is built, where every live feature's code,
docs, tests and data are, and how several agents can work at the same time without breaking each other's work.
Written Dec 7 2026 from a full working session; keep it current (section 9).

## 1. Who and what

- **Matt Cecil** (Co-Founder & CTO) and **Kelsey Cecil** (author of the book) run the site. Rally Takes the Train is a
  corgi picture book (ages 0 to 8) that grew into a worldwide Christmas guide: events for kids, Christmas trains,
  Christmas Eve services, Christmas Live videos, a planner, gift guides.
- **Goal:** every Christmas event and every Christmas Eve service in the world on the site; organic search traffic
  (SEO and AI search); revenue from FareHarbor bookings, hotel bookings (Stay22), ads (AdSense, Mediavine), the
  Ad-Free pass and the book.
- **Every page** prioritizes schema depth, internal linking and unique, useful content written for parents.

## 2. How Matt works (standing rules; follow them without being asked)

**Shipping**
- Branch, PR, CI, and **Matt merges**. Never merge, force-push, delete branches or edit the Worker in the Cloudflare
  dashboard. A merge to `main` that touches `worker/` deploys the Worker (Cloudflare Workers Builds) within minutes.
- **Before asking him to merge, confirm the PR is mergeable**: `git fetch origin main && git merge origin/main`, rerun
  tests, then `gh api repos/stridematt/sitemaps/pulls/<n> --jq '.mergeable_state'` must be `clean`. GitHub can take a
  minute to compute it (`unknown`): poll. He has said merge-conflict errors must stop.
- CI flake: "served city page matches runHealer" can fail on a minute rollover: `gh run rerun <id> --failed`.
- **Terminal commands for Matt** always work from a fresh terminal: `cd ~/sitemaps && ...`.
- **Matt runs all D1 SQL** (`npx wrangler d1 execute <db> --remote --file ...`). Give him one complete command.

**Safety**
- Never search the environment for Cloudflare tokens; never print `RTT_SECRETS_PRIVATE.txt` or any token. Never `rm -rf`.
- Squarespace admin work happens in **Matt's admin tab** (Claude in Chrome), one agent at a time on the same post or box.
- New event pages stay **noindexed** (`RTT_NOINDEX`) until Matt reviews them.
- **Never request indexing** in Google Search Console.
- Downloads to Matt's Mac need his OK. Firecrawl costs money: watch credits (a youtube-com call is 5 credits).
- Don't spawn subagents unless he asks.

**Voice (every word on the site)**
- First person from Matt and Kelsey, two parents planning Christmas for their kids, family days out and date nights.
- No dashes (en or em), no exclamation marks, no emoji. Never: magical, magic, unforgettable, nestled, boasts,
  "in the heart of" (the batch briefs add whimsical, must-see, bustling, vibrant, gem, delve).
- Never claim a visit ("we went"); never name or age the kids. "No price listed" is not "free". Every fact comes from
  the event's own page or our data.

**Reporting back** (what he expects at the end of a task)
- Lead with the result and whether the PR is ready to merge (with its link), then what changed, as short bullets.
- Say plainly what you checked live and what you could not check (for example a phone payment test).
- List anything he must do (merge, run SQL, approve copy) as exact steps, and anything still open.

## 3. Your access (what works from where)

| Tool | What for | Notes |
|---|---|---|
| Cloud workspace shell | the repo, tests, building files | repo at `/home/claude/stridematt/sitemaps` (`gh` works through the REST API only). **The shell cannot fetch rallytakesthetrain.com** (403): check the live site from Chrome or with Firecrawl. fareharbor.com and rally-social are reachable. |
| Claude in Chrome (Matt's Chrome) | the live site (`fetch()` in the console), Squarespace admin, GA4, FareHarbor partner dashboard, PageSpeed | Squarespace and FareHarbor are signed in as hello@rallytakesthetrain.com; GA4 is under matthewccecil@gmail.com (`authuser=1` as of Dec 9 2026; the index changes when accounts are added, so try 0 to 4), property "Rally Takes The Train" (a411123320 p557888753, `G-XZGK9M350Q`). Tool output shows about 1,000 characters: read long text in slices. |
| Supermetrics | Search Console (`GW`, account `sc-domain:rallytakesthetrain.com`, report `STANDARD`) | the trial was ending Dec 8 2026; Search Console in Chrome is the fallback |
| Firecrawl | research and the rare raw page (`rawHtml`, 1 credit) | budget rules in the `rally-country-builder` skill |
| Device bridge (Matt's Mac) | the `sa/` country pipeline (`/Users/matt/Downloads/sa`) | used by the country builder skills |

## 4. How the site is built (system map)

- **Squarespace** hosts every page (posts in collections: `/christmas-events/...`, per-state `/<state>-events/...`,
  per-country and local-language collections, `/churches/...`, `/christmas-train-rides/...`). Site-wide code injection
  carries ads, analytics, pop-ups and many widgets: [squarespace-code-injection.md](squarespace-code-injection.md).
- **`rtt-hreflang` Worker** (`worker/`, this repo) sits in front of almost every page (routes in `worker/wrangler.toml`)
  and rewrites what Squarespace serves: counts, moved addresses and 301s, city page formatting, flagship explorer,
  weather, today and weekend pages, train pages, church pages, search, planner, booking, schema, sitemaps, llms.txt,
  speed work. Entry `worker/src/index.js` (11,000+ lines) plus modules (section 5).
- **Other Workers**: `rtt-images` (`images-worker/`, event images), `rally-gift-hub` (`gifts/`, gift search),
  `rally-events` (the events directory, repo `stridematt/rally-events`), `rally-social` (Christmas Live videos, globe,
  thumbnails, dashboard-edited), `rally-push` (browser notifications), `rally-indexnow`, `rally-tg`, `rally-cyber`,
  `rally-house-ad` (dashboard Workers).
- **Data**: D1 `rally-events` (binding `EVENTS_DB`: events directory, page moves (`pages`), churches `ce_*`, trains
  `rtt_trains`), D1 `rally-offers` (`OFFERS_DB`: FareHarbor `offers`, `offer_avail`, `offer_text`, `offer_clicks`;
  search `search_log`, `search_picks`, `search_requests`, `search_live`; `plan_counts`), KV `RTT_ASSETS` (externalized page files,
  caches, offer tiles), KV `SCHEDULER_KV`, R2 `rally-event-images` (`TR_PHOTOS`: train photos, Christmas Live
  thumbnails), the Cloudflare Images binding (`IMAGES`).
- **GitHub Actions** (`.github/workflows/`): `worker.yml` (bundle and every test on each change), `hreflang.yml`
  (counts, auto-pairing, sitemap fix list, llms.txt), `quick-counts`, `services-counts`, `counts-health`,
  `verify-live`, `indexnow-recent`. The Worker's cron starts them on time (`src/scheduler.js`).
- **GitHub Pages** serves this repo at sitemaps.rallytakesthetrain.com (`hreflang-sitemap.xml`, `llms*.txt`).
- **Outside services**: FareHarbor (FHDN affiliate `rallytakesthetrain-usd`), Stay22 (`lmaID 6b170dcaf342616f8850c21d`,
  map `aid rallytakesthetrain`), Zapier lead hook to the CRM (planner and search requests), Mediavine and AdSense, GA4,
  Search Console, Bing Webmaster Tools.

## 5. Every live feature: where it lives

| Feature | Code | Doc | Tests |
|---|---|---|---|
| Flagship city guides (112 live) | `worker/src/flagship-pages.js`, `index.js` (heal, `FOLDS`, `kidsWeather`, `externalize`), `explorer/`, `bookahead.js` | [city-flagship-playbook.md](city-flagship-playbook.md), [flagship-inventory.md](flagship-inventory.md) | `flagship`, `hubflagship`, `guidepage`, `uniqueness`, `explorer`, `ldcap`, `slimcopy` |
| City pages (every city) | `index.js` (`MD_PAGES`, healers), `*-client.js` (languages) | [city-pages.md](city-pages.md) | `today`, `heal`, `sqsp` |
| This-weekend pages (moved: 11 flagship cities, Dec 7) | `worker/src/wk-cities/`, `index.js` (`wkPlus`, `wkData`, `mdWeekendPage0`, `serveWeekend`, `fhSlots`, `wkStay22`) | [weekend-page-playbook.md](weekend-page-playbook.md), `docs/weekend-cities/` | `wkmove`, `wkcity`, `wk-city-*` |
| Region guides and their weekend pages (Roanoke and the Blue Ridge first, Dec 8 2026) | `tools/regions/va/` (`ev_<key>.py`, `reg_<key>.py`, `build_region.py`, `skeleton/`, `mk_region_sql.py`, `mk_fix_region.py`, `dryrun_sql.py`, `mk_evjson.py`), `tools/regions/evp/build_listed.py`, `tools/regions/squarespace-publish.js`, `index.js` (`VA_GUIDES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`), `wk-cities/<key>-va.js` (`say`, `inName`, `placeWord`, `footer`), `region-footer.js`, `viator-fallback.js` | [state-build-guide.md](state-build-guide.md) (complete, with code), [region-guide-playbook.md](region-guide-playbook.md), [virginia-regions.md](virginia-regions.md) | `region-footer`, `wkpool`, `wkpoolseo`, `varedirects`, `wk-cities-in-md`, `wk-city-roanoke-blue-ridge-va`, `wk-city-northern-virginia-va`, `wk-city-hampton-roads-va`, `wk-city-virginia-va`, `wk-city-north-alabama-al`, `wk-city-philadelphia-suburbs-pa`, `wk-city-lehigh-valley-pa`, `paredirects`, `wiredirects`, `wk-city-madison-wi`, `wk-city-green-bay-wi`, `wk-city-janesville-wi`, `wk-city-wisconsin-wi`, `wk-city-gulf-coast-al`, `wk-city-alabama-al`, `wkcity`, `miredirects`, `wk-city-oakland-macomb-mi`, `wk-city-wayne-county-mi`, `coredirects`, `wk-city-*-co`, `mnredirects`, `wk-city-*-mn`, `garedirects`, `wk-city-*-ga`, `ksredirects`, `wk-city-*-ks`, `arredirects`, `wk-city-*-ar` |
| Region guides and their weekend pages (Roanoke and the Blue Ridge first, Dec 8 2026) | `tools/regions/va/` (`ev_<key>.py`, `reg_<key>.py`, `build_region.py`, `skeleton/`, `mk_region_sql.py`, `mk_fix_region.py`, `dryrun_sql.py`, `mk_evjson.py`), `tools/regions/evp/build_listed.py`, `tools/regions/squarespace-publish.js`, `index.js` (`VA_GUIDES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`), `wk-cities/<key>-va.js` (`say`, `inName`, `placeWord`, `footer`), `region-footer.js`, `viator-fallback.js` | [state-build-guide.md](state-build-guide.md) (complete, with code), [region-guide-playbook.md](region-guide-playbook.md), [virginia-regions.md](virginia-regions.md) | `region-footer`, `wkpool`, `wkpoolseo`, `varedirects`, `wk-cities-in-md`, `wk-city-roanoke-blue-ridge-va`, `wk-city-northern-virginia-va`, `wk-city-hampton-roads-va`, `wk-city-virginia-va`, `wk-city-north-alabama-al`, `wk-city-philadelphia-suburbs-pa`, `wk-city-lehigh-valley-pa`, `wk-city-harrisburg-hershey-pa`, `wk-city-pennsylvania-pa`, `paredirects`, `wiredirects`, `wk-city-madison-wi`, `wk-city-green-bay-wi`, `wk-city-janesville-wi`, `wk-city-wisconsin-wi`, `wk-city-gulf-coast-al`, `wk-city-alabama-al`, `wkcity`, `miredirects`, `wk-city-oakland-macomb-mi`, `wk-city-wayne-county-mi`, `coredirects`, `wk-city-*-co`, `mnredirects`, `wk-city-*-mn` |
| Region guides and their weekend pages (Roanoke and the Blue Ridge first, Dec 8 2026) | `tools/regions/va/` (`ev_<key>.py`, `reg_<key>.py`, `build_region.py`, `skeleton/`, `mk_region_sql.py`, `mk_fix_region.py`, `dryrun_sql.py`, `mk_evjson.py`), `tools/regions/evp/build_listed.py`, `tools/regions/squarespace-publish.js`, `index.js` (`VA_GUIDES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`), `wk-cities/<key>-va.js` (`say`, `inName`, `placeWord`, `footer`), `region-footer.js`, `viator-fallback.js` | [state-build-guide.md](state-build-guide.md) (complete, with code), [region-guide-playbook.md](region-guide-playbook.md), [virginia-regions.md](virginia-regions.md) | `region-footer`, `wkpool`, `wkpoolseo`, `varedirects`, `wk-cities-in-md`, `wk-city-roanoke-blue-ridge-va`, `wk-city-northern-virginia-va`, `wk-city-hampton-roads-va`, `wk-city-virginia-va`, `wk-city-north-alabama-al`, `wk-city-philadelphia-suburbs-pa`, `wk-city-lehigh-valley-pa`, `paredirects`, `wiredirects`, `wk-city-madison-wi`, `wk-city-green-bay-wi`, `wk-city-janesville-wi`, `wk-city-wisconsin-wi`, `wk-city-gulf-coast-al`, `wk-city-alabama-al`, `wkcity`, `miredirects`, `wk-city-oakland-macomb-mi`, `wk-city-wayne-county-mi`, `wk-city-michigan-mi`, `coredirects`, `wk-city-*-co`, `mnredirects`, `wk-city-*-mn`, `garedirects`, `wk-city-*-ga` |
| Region guides and their weekend pages (Roanoke and the Blue Ridge first, Dec 8 2026) | `tools/regions/va/` (`ev_<key>.py`, `reg_<key>.py`, `build_region.py`, `skeleton/`, `mk_region_sql.py`, `mk_fix_region.py`, `dryrun_sql.py`, `mk_evjson.py`), `tools/regions/evp/build_listed.py`, `tools/regions/squarespace-publish.js`, `index.js` (`VA_GUIDES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`), `wk-cities/<key>-va.js` (`say`, `inName`, `placeWord`, `footer`), `region-footer.js`, `viator-fallback.js` | [state-build-guide.md](state-build-guide.md) (complete, with code), [region-guide-playbook.md](region-guide-playbook.md), [virginia-regions.md](virginia-regions.md) | `region-footer`, `wkpool`, `wkpoolseo`, `varedirects`, `wk-cities-in-md`, `wk-city-roanoke-blue-ridge-va`, `wk-city-northern-virginia-va`, `wk-city-hampton-roads-va`, `wk-city-virginia-va`, `wk-city-north-alabama-al`, `wk-city-philadelphia-suburbs-pa`, `wk-city-lehigh-valley-pa`, `paredirects`, `wiredirects`, `wk-city-madison-wi`, `wk-city-green-bay-wi`, `wk-city-janesville-wi`, `wk-city-wisconsin-wi`, `wk-city-gulf-coast-al`, `wk-city-alabama-al`, `wkcity`, `miredirects`, `wk-city-oakland-macomb-mi`, `wk-city-wayne-county-mi`, `coredirects`, `wk-city-*-co`, `flredirects`, `wk-city-broward-fl`, `wk-city-polk-county-fl`, `wk-city-nature-coast-fl`, `wk-city-florida-fl`, `mnredirects`, `wk-city-*-mn`, `garedirects`, `wk-city-*-ga` |
| Region guides and their weekend pages (Roanoke and the Blue Ridge first, Dec 8 2026) | `tools/regions/va/` (`ev_<key>.py`, `reg_<key>.py`, `build_region.py`, `skeleton/`, `mk_region_sql.py`, `mk_fix_region.py`, `dryrun_sql.py`, `mk_evjson.py`), `tools/regions/evp/build_listed.py`, `tools/regions/squarespace-publish.js`, `index.js` (`VA_GUIDES`, `crumbTidy`, `wkPoolMerge`, `wkPoolCountsLoad`), `wk-cities/<key>-va.js` (`say`, `inName`, `placeWord`, `footer`), `region-footer.js`, `viator-fallback.js` | [state-build-guide.md](state-build-guide.md) (complete, with code), [region-guide-playbook.md](region-guide-playbook.md), [virginia-regions.md](virginia-regions.md) | `region-footer`, `wkpool`, `wkpoolseo`, `varedirects`, `wk-cities-in-md`, `wk-city-roanoke-blue-ridge-va`, `wk-city-northern-virginia-va`, `wk-city-hampton-roads-va`, `wk-city-virginia-va`, `wk-city-north-alabama-al`, `wk-city-philadelphia-suburbs-pa`, `wk-city-lehigh-valley-pa`, `paredirects`, `wiredirects`, `wk-city-madison-wi`, `wk-city-green-bay-wi`, `wk-city-janesville-wi`, `wk-city-wisconsin-wi`, `wk-city-illinois-il`, `wk-city-gulf-coast-al`, `wk-city-alabama-al`, `wkcity`, `miredirects`, `wk-city-oakland-macomb-mi`, `wk-city-wayne-county-mi`, `coredirects`, `wk-city-*-co`, `mnredirects`, `wk-city-*-mn`, `garedirects`, `wk-city-*-ga`, `laredirects`, `wk-city-*-la` |
| Today pages (other cities) | `index.js` (`mdWeekendPage`, `MD_WK`) | [today-pages.md](today-pages.md) | `today`, `todayweekend` |
| Events hub `/christmas-events-for-kids` | `index.js` (`healHub`), `hubnet.js`, `hubsearch.js`, `nearall.js`, `featured.js`, `hubads.js` | [site-search.md](site-search.md) | `hubguides`, `hubdata`, `hubsearch`, `hubnet`, `hubads`, `featured`, `hubwait` |
| Site search, 404 search (paywall: 2 free searches, email unlock to the Zapier lead hook, Christmas Lifetime Pass; promo box: gifts, hotels, flights, rental cars, decorations; Dec 16 2026) | `sitesearch.js` (`siteSearchJson`, `SS_JS`, `SS_LOADER`, `searchRequest`), `nearall.js`, `passcheck.js`, `notfound.js`, `rescue.js` | [agents/search-handoff.md](agents/search-handoff.md) (start here), [site-search.md](site-search.md) | `sitesearch`, `notfound`, `rescue` |
| Christmas trains (ride, state, metro pages; train finder; on-page booking) | `trains.js`, `fhdn.js`, `tools/trains/` | [train-pages.md](train-pages.md), [train-ride-pages-playbook.md](train-ride-pages-playbook.md), [train-ride-conversion-playbook.md](train-ride-conversion-playbook.md), [ride-page-qa.md](ride-page-qa.md) | `trains`, `lightframe` |
| Museum guides (106 upgraded to the A&M design: opener and hook, panel, folds and quick nav, hotels and Viator, Next stops, lean pages) | `trains.js` (`trMuseum*`), `museum-xmas.js` (`MUSEUM_XMAS`), `museum-lean.js`, `index.js` (`muStayDo`), post bodies in Squarespace; `tools/museum/audit_page.py` | [museum-guide-playbook.md](museum-guide-playbook.md) | `lightframe`, `museumlean` |
| FareHarbor offers (book ahead, featured, weekend cards, search) | `offers.js`, `bookahead.js`, `featured.js`, `tools/offers/` | weekend playbook section 8, flagship playbook 14.x | `offers`, `bookahead`, `featured` |
| Christmas Eve services, church pages | `index.js` (services healers), `church-edge.js`, `church-page.js`, `city-guide-edge.js`, `guide-page.js`, `guide-watch.js`, `tools/ce/`, `tools/services/` | [christmas-eve-services-system.md](christmas-eve-services-system.md), [church-pages-playbook.md](church-pages-playbook.md) | `services`, `church`, `guidepage` |
| Create Your Christmas (planner) | `plan.js`, `plan-core.js` | [create-your-christmas.md](create-your-christmas.md) | `plan`, `planev` |
| Christmas Live links (videos per city and event) | `livelink.js`; videos from `rally-social` | [browser-notifications.md](browser-notifications.md) | `livelink` |
| Header, navigation, phone menu, banner | `headnav.js`, `menu.js`, `xhsettle.js` | [phone-menu.md](phone-menu.md) (the phone menu and its Christmas Live card) | `headnav`, `menu` |
| Header Christmas Eve Countdown pill, "Christmas Grief" nav item (was "Decorating?" until Dec 17 2026), My Christmas plan in More (Dec 14 2026) | `headnav.js` (`cd`, `decor`, `pn`, `hnInject`) | [header-countdown.md](header-countdown.md) | `countdown`, `headnav`, `plannav` |
| International (languages, hreflang) | `index.js` (`MD_PAGES_*`), `*-client.js`, `tools/auto_pair.py`, `tools/clusters.json`, `tools/intl/` | [international.md](international.md) | `intl` tests in CI |
| Counts (home, hub, guides) | `index.js` (healers), `tools/truth/`, `sqsp.js` | the `rally-country-builder` skill, `claude/counts-sync.md` | `counts`, `sqsp` |
| Sitemaps, llms.txt, IndexNow | `index.js` (`serveSitemap`, `LLMS`), `tools/sitemap/`, `tools/llms/`, `tools/indexnow/` | README.md | `sitemap` |
| Gift guides: search, gift list, sharing, gifts in the planner and on Christmas Live | `gifts/public/inject.js` (widget, released by R2 upload), `gifts/worker/` (rally-gift-hub), `plan-core.js` (`giftHtml`), `livelink.js` (`liveGifts`) | [agents/gifts-handoff.md](agents/gifts-handoff.md), [gift-search.md](gift-search.md), [gift-seo-changes.md](gift-seo-changes.md) | `gifts/test/`, `plan`, `livelink` |
| Viator tours (every city, by Viator destination) | `viator.js`, `offers.js` (`PROVIDERS.viator`, Viator's refresh share), `tools/offers/build_viator_dests.mjs`, `tools/offers/viator-destinations.json` | [booking-analytics.md](booking-analytics.md) (Viator) | `viator` |
| Booking window analytics (weekend, search and train booking windows: GA4 events, FareHarbor GA4 linking, bot clicks) | `bktrack.js`, `index.js` (`WK_BOOK_JS`), `sitesearch.js` (`bookOpen`), `trains.js` (`TR_LF`), `offers.js` (`bookRedirect`, `fhGa4`, `isBot`) | [booking-analytics.md](booking-analytics.md) | `wkmove`, `sitesearch`, `lightframe`, `offers` |
| Speed (externalized files, thumbnails, images) | `index.js` (`externalize`, `spriteIcons`, `serveLiveThumb`), `images-worker/` | weekend playbook 8b | `assets`, `sprite`, `pagecache` |
| Ads, analytics, pop-ups, ad-free pass | Squarespace code injection | [squarespace-code-injection.md](squarespace-code-injection.md) | none (not in repo) |
| Invite groups: the page a friend lands on from an "Invite a friend" link (who invited them, who is in, I'm in, invite someone else, tell the sender, add to calendar, live list, "Sarah is in" alerts; Dec 15 2026); per page wording (send this gift guide, train, experience), gift guide landing card, "How this works" sheet | `worker/src/group/` (`groupApi`, `groupInject`, `client.js`), tables `worker/offers/invite_groups.sql` (rally-offers) | [agents/invite-share-handoff.md](agents/invite-share-handoff.md) (start here), [invite-groups.md](invite-groups.md) | `group` |
| Christmas gift pop-up (the book on Amazon, Kindle, Kindle Unlimited gift; sitewide, after 10 seconds; Dec 13 2026) | `worker/src/giftpop/` | [gift-popup.md](gift-popup.md) | `giftpop` |
| Mediavine targeting (homepage script, mv-ad-slot on display ads, Mediavine-only slots, mv-dual-edge; cookie banner at the top; Dec 13 2026) | `worker/src/mediavine.js`, `cookiebar.js` | [mediavine.md](mediavine.md) | `mediavine`, `cookiebar` |
| Christmas grief hub `/christmas-grief`, Kelsey's first Christmas post, the Light a Candle wall (Christmas wording, Dec 17 2026); header link and Mediavine slots for the hub | Squarespace Code Blocks (no repo code); `headnav.js` (`DECOR`), `mediavine.js` (`LIST`, `data-mv-skip`); candles: dashboard Worker `rally-tg`, D1 `rally-tg-counts` | [agents/christmas-grief-handoff.md](agents/christmas-grief-handoff.md), `docs/grief/` | `headnav`, `countdown`, `mediavine` |
| Ride checking popup email path (email me this link, 2027 alerts, ask on close, `/christmas-train-rides/go/<ride>` tracked link), ride page email box, share this train box with friend email; Dec 13 2026 | `trains.js` (`trCheckPop`, `TR_CP`, `trGoPage`, `trEmailBox`, `trShareBox`) | [popup-email.md](popup-email.md) | `popemail` |

Run every test: `cd ~/sitemaps/worker && for t in test/*.test.mjs; do node $t >/dev/null 2>&1 || echo FAIL $t; done`
(`heal` and `sqsp` fail locally on main too; they need fixture files CI downloads).

## 6. Pick your task

| Task | Read |
|---|---|
| Build a new flagship city guide (U.S. or international) | [city-flagship-playbook.md](city-flagship-playbook.md) sections 0a, 0b, 0c, then the rest |
| Give a flagship city its this-weekend page | [weekend-page-playbook.md](weekend-page-playbook.md) section 0 (Chicago is the worked example: `docs/weekend-cities/chicago-il.md`) |
| Run a whole state without page-by-page review (one PR and one SQL per state, automatic gate; Massachusetts is the worked example) | [state-autopilot.md](state-autopilot.md) (the one-page run, Matt's decisions, the gate and the learnings), with [state-build-guide.md](state-build-guide.md) for the code |
| Build a state: region guides, the state flagship, weekend pages, redirects and breadcrumbs (Virginia done Dec 9 2026) | [state-build-guide.md](state-build-guide.md) (start here, every step with code), then [region-guide-playbook.md](region-guide-playbook.md) and [virginia-regions.md](virginia-regions.md) |
| Add FareHarbor experiences for a city | weekend playbook section 0 step 2 and section 8; flagship playbook 14.x; `tools/offers/README` comments in `scan_city.js` |
| Find new events for a country | the `rally-find-new-events` and `rally-country-builder` skills, [international.md](international.md) |
| Work on search | [agents/search-handoff.md](agents/search-handoff.md) (everything from Dec 14 to 16 2026, open items), then [site-search.md](site-search.md) |
| Train pages | [train-pages.md](train-pages.md) and the ride playbooks |
| Upgrade or finish a museum guide | [museum-guide-playbook.md](museum-guide-playbook.md) (Colebrookdale is the model page) |
| Christmas Eve services | [christmas-eve-services-system.md](christmas-eve-services-system.md) |
| Gift guides, the gift list, gifts in the planner | [agents/gifts-handoff.md](agents/gifts-handoff.md) |
| The invite bar, share sheet, "I'm in" groups, How it works, the share reward (SHARE20) | [agents/invite-share-handoff.md](agents/invite-share-handoff.md) |
| The Christmas grief hub, Kelsey's first Christmas post, the Light a Candle wall | [agents/christmas-grief-handoff.md](agents/christmas-grief-handoff.md) |
| A site-wide widget, ad or analytics change | [squarespace-code-injection.md](squarespace-code-injection.md) first; prefer the Worker |

## 7. Several agents at once

The repo is laid out so agents on different cities or features touch different lines:
- **City work is file-per-city**: `worker/src/wk-cities/<city>.js`, `test/wk-city-<city>.test.mjs`,
  `docs/weekend-cities/<city>.md`, `tools/offers/cities/<city>.json`, `tools/moves/<city>.sql`, and one line each in
  `worker/src/wk-cities/index.js` and `worker/src/flagship-pages.js`.
- **Claim your work**: name the cities up front, check open PRs (`gh api repos/stridematt/sitemaps/pulls --jq '.[].title'`)
  and the files above, and open a draft PR early with the city in its title.
- **Shared lists in index.js** (imports, `FOLDS`, `MD_COUPLES`, hooks, `RTT_NOINDEX`, `RTT_REDIRECTS`): add your entry on
  its own line near related entries; never reformat or reorder. Two imports added after the same line conflict: keep both.
- **Browser**: reading (live checks, FareHarbor scans, GA, Search Console) is safe in parallel in your own tabs.
  Writing to Squarespace (the same post, the code injection box) is one agent at a time.
- **Before every merge request**: merge `origin/main`, rerun tests, confirm `clean`.
- **Data changes** go to Matt as SQL files, one command each.

## 8. Things that bit us (read once)

- Squarespace answers every address with a file extension unless the Worker's route comes before that rule
  (`/rtt/live-thumb/*.webp` 404'd at first).
- Client scripts live in template literals in index.js: `\'` inside them becomes `'` and breaks the script. Avoid
  apostrophes in single-quoted client strings.
- The page's list rows are `display:grid!important`: filters need `!important` and a more specific selector.
- `img{height:auto}` site-wide: photo boxes need a fixed shape (padding-bottom ratio, absolute image).
- Google reads the first 2 MB of each HTML file (uncompressed): keep flagship and weekend pages well under 1.5 MB.
- A browser that cached a 404 keeps it: check with `fetch(url, { cache: "no-store" })`.
- FareHarbor's booking pages can be framed; Booking.com's can't. FareHarbor's own Lightframe takes over the page on
  phones: we use our own sheet there.
- `mdOutdoor` alone calls a "Carol Sing in Times Square" indoor; check names for square, park, plaza, pier, rink, lights.
- Cloudflare's rate limit ("Site scrape limit", 60 requests a minute per visitor) counts every path it doesn't exclude.
  Page files (`/rtt/s/`, `/rtt/live-thumb/`) are excluded since Dec 7; a new path loaded many times per page needs the same
  ([booking-analytics.md](booking-analytics.md)).
- The batch pipeline was only in one session's workspace until Dec 7: it's in `tools/flagship/` now. Keep new tooling
  in the repo, not only in a workspace.
- A state guide's counts are read from its cards, not the database: a state built from a shortlist of cards understates
  every title and H1 (Massachusetts said 70 events with about 200 upcoming). Every live event goes on a guide;
  [state-autopilot.md](state-autopilot.md) section 3b and the learnings in its section 9.
- Nothing may open, expand or insert itself while the reader scrolls: scrolling is not input, so every shift counts
  toward Core Web Vitals. The Dec 8 auto-opening "today and this weekend" list scored a layout shift of up to 3.68 per
  scroll on phones (0.1 is good); it is now open from the start. Test any guide at 390px on three fresh loads with the
  script in [agents/reviews/2026-12-09-alabama-state-guide-mobile.md](agents/reviews/2026-12-09-alabama-state-guide-mobile.md).

- **Memory: never build many guides in one request.** A Worker has 128 MB. The state guides counted the state by healing
  every pool guide at once (California 19, Florida 20, Texas 16) and holding each whole page; with the heal cache keyed by
  `BUILD`, every deploy started it over. On Dec 13 2026 that was about 43,000 "Worker exceeded memory limit" errors in a
  week and the four biggest state guides answering 500 every time (one isolate over the limit also kills the other
  requests it is serving, so small pages failed with it). Pool guides are now read `WK_POOL_PAR` (2) at a time and only
  their cards kept (`wkPoolCards`, `wkPoolOthers`); the count is cached without `BUILD`, with a 12 hour last good copy
  (`wkPoolCountsLoad`). Anything new that reads other pages inside a request: a few at a time, keep only what you need.
  Check Workers Logs (Observability, search "exceeded memory limit") after a big merge.
- **Memory: never rebuild the whole page inside a loop.** `out = out.slice(0, a) + out.slice(b)` once per card, or a
  card taken with `out.slice()` from the page as it was after the last cut, keeps every earlier copy alive (a slice holds
  its parent). `movePast` did it per ended event: 48 copies of a 4.5 MB page on the Los Angeles guide (a guide needed
  256 MB to build, Dublin 400 MB; now 96 and 128 in Node, which counts more than the Worker). Collect the pieces and
  `join` once (`cutCards`). Builds also go through `healSlot` (2 at a time per copy of the Worker) and `HEAL_RUN` (the
  same page asked for twice is built once). To find the next one: `docs/memory-profiling.md`.
- **Work after the response has 30 seconds, and it shares that limit with the request's other background work.** The
  guide liveness sweep (`refreshGuards`) asked Squarespace about all 220 guarded guides one after another (about 0.3 s
  each) every 5 minutes in every copy of the Worker, inside whichever request came next: the home page, the hub, event
  and church pages, even 70 ms page files showed 20 to 36 s of wall time and "waitUntil() tasks did not complete"
  (Dec 14 2026), and the cut also cancelled that request's page refresh and cache saves. Now 6 at a time, 5 s per
  check, no new check after 20 s, a live guide believed for an hour, and the answers kept in the data center's cache
  (`test/guardsweep.test.mjs`). In Workers Logs, wall time far above CPU time with that message means background work,
  not the visitor's wait. Anything new in `ctx.waitUntil`: bounded, parallel where it can be, and with a deadline.
- **Time: a page that is slow to arrive is usually waiting, not working.** Workers Logs show CPU and wall time per
  request: Kaunas used 765 ms of CPU in 18 s (Dec 14 2026), queued in `healSlot` behind background rebuilds. Builds
  someone waits for now go first (`HEAL_BG`, `healFg`, at most 4 s of waiting). And a regular expression that starts with
  an optional part and runs over a whole 2 MB page is tried at every position: `mdFrStale` was 60% of a French city
  page's build. Run such rules only where they can match (`segReplace`). [city-pages.md](city-pages.md), "Build speed".
- **"In the background" is not free in a Worker.** One copy of the Worker runs one thing at a time, so `ctx.waitUntil`
  work started in the middle of a build still holds that build. The state guides' recount (19 heals on California) was
  started before the page was finished: its reader waited 10.8 s for a page with a perfectly good stale count. Work
  nobody waits for goes on `afterPage(ctx, job)` (starts once the response is out), and its builds are marked background
  (`HEAL_BG`, through `mdCityHtml(..., { bg: true })`). In Workers Logs, wall time includes this after-the-page work: a
  20 s wall time with 1 s of CPU on a page view is not a slow page. The request Matt reported (Hawaii state guide, Dec 14
  2026) had no error at all; the memory errors had stopped at 00:18 PST, before #1228 deployed.
- A style that arrives late in the HTML for something near the top shifts the page: the ride photo's Share button was
  styled by `TR_SHARE` at the end of the page, so on phones it sat under the photo, then jumped into it and moved
  everything below (layout shift 0.21 on the Elizabethtown ride page, Dec 14 2026). Put a block's CSS before its markup,
  and don't show or hide buttons from script after load (use CSS media queries).

- **A commit pushed after Matt merges never ships.** He often merges within minutes of a PR opening. Three search fixes
  (Dec 14 and 16 2026) were pushed to branches that had just been merged and only reached the site when carried into
  the next PR. Before pushing to an open PR, check `merged_at`; if it merged, carry the commit into a new PR and say so.

## 9. Keep this current

When you ship something new or change how something works: update the feature's doc, add a row to section 5 if it's a
new feature, rerun `node tools/docs/build_inventory.mjs` when cities change, and add lessons to section 8 or the
feature's playbook. Write it so the next agent never has to ask Matt what you did.
