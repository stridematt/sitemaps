# Search on rallytakesthetrain.com: every search box, its data and how to work on it (Dec 7 2026)

Search is how parents find an event, a train or a booking, and it's now a GA4 key event. There are six search surfaces.
Five run from this repo; the gift search runs from its own Worker.

| Surface | Where people use it | Code | Data |
|---|---|---|---|
| **Site search** (header) | magnifier in the header of every English page; "/" opens it | `worker/src/sitesearch.js` | `/rtt/search.json`, logs in rally-offers D1 |
| **Hub finder** | the search box on `/christmas-events-for-kids` (and `?q=`) | `worker/src/hubsearch.js` (+ `nearall.js`, `explorer/`) | the hub's guide list, `/christmas-events-for-kids/near.json`, `/rtt/geo/us/<st>.json` |
| **City guide explorer** | "Type of event" filter on flagship guides (`#xf-<type>`) | `worker/src/explorer/explorer.js` (built by `scripts/build_explorer.mjs`) | the page's own cards |
| **Train finder** | ticket search on the Christmas train pages (on the hub, through the search sheet) | `worker/src/trains.js` (`tsIntent`, `TS_KIND`, `TS_ALIAS`), `worker/src/trainsheet.js` | `getTrains` (D1 `rtt_trains`) |
| **404 search** | every dead end shows a search row filled from the broken address | `worker/src/notfound.js` (`nfQuery`, `nfInject`) | opens site search |
| **Gift search** | `/best-christmas-gifts-for-kids` | `gifts/` (the `rally-gift-hub` Worker), see [gift-search.md](gift-search.md) | `gift_` tables |

Squarespace's own header code injection still sends some older search events (`events_nav_search`, `cev_nav_search`,
`halloween_search`); see [squarespace-code-injection.md](squarespace-code-injection.md). They are not in this repo.


## Christmas is out of search (Dec 30 2026)

Matt: "the city guides are still in search. We have 410d all those pages so all christmas events, christmas eve
services everything christmas needs to be removed". One switch, `SS_XMAS_ON` in `worker/src/sitesearch.js`, now `false`.

- Search answers with train museums (first), train experiences to book that are not Christmas ones, and Rally's pages.
- Gone: city guides, events, Christmas trains, Christmas Eve services, Christmas experiences, Christmas Live rows,
  trending searches, the hotel, flight, rental car, gift and decoration cards, the event filters, the "Christmas trains"
  tile, and every link to the Christmas finder.
- City names and ZIP codes still work. The guide list is only read to know where a city is.
- Enter and "Search all 650 train museums for ..." open `/train-museums?q=...`; the hub runs that search.
- "gifts" answers with Train gifts for kids (`/best-train-gifts-for-kids`).
- The events, church and Christmas Live lookups are not called at all, so a search is quicker.
- For Christmas 2027 set `SS_XMAS_ON` to `true`. `sitesearch.test.mjs` still runs the whole Christmas search with it on
  (it imports `test/xmas-on.mjs` first), so it keeps working. Everything below this section describes search with it on.
- Test: `node --no-warnings worker/test/searchnoxmas.test.mjs`.

## 1. Site search (the header search)

Since Dec 9 2026 the events hub (`/christmas-events-for-kids`) has the header search too (Matt: "the main navigation
is wrong on the main christmas events page it should look like the christmas trains page where there is search and it
is centered"). It had been left out because it has its own finder, which left it with the one-row header.

**Shimmer (Dec 14 2026).** Matt: "add some shimmer to the search bar on desktop and mobile to make people want to
engage". Every search entry point (header button on desktop and phones, the hub pill `.hp-pill`, the train pills
`.tf-pill`, the in-page find rows `.rtt-find__q`) gets a gold glow ring and a light sweep: first at 1.2 s, then every
7 s, five times, then it rests. Hover replays the sweep. After a visitor's first search (`rtt_ss_seen` in
localStorage, class `rtt-ss-seen` on `<html>`) it is one quiet sweep per page, no glow. Off with reduced motion. CSS
only, in the loader's `rtt-ss-css0` (pseudo-elements, no layout shift); the loader is about 2.5 KB gzipped.

**Gift guide banner (Dec 14 2026).** Matt: "can we integrate gift guides into search. above the first result they get
put a link to /best-christmas-gifts-for-kids". Above the first result of every list (typed or Near me) sits "Still
need a gift? Our picks for kids", "The best Christmas gifts for ages 1 to 10", with a red "11 days left" tag counted
from the visitor's own date. It shows only before December 25, not on a gift search (those already lead with the
gifts row) and not on a Christmas Eve service search. Enter still opens the first guide or event. Clicks arrive as
`site_search_select` with type `gift_promo` and in `search_picks`, and (since Dec 14, Matt: "make the selection of this
button a key event in GA") as **`search_gift_click`**, a GA4 key event: `placement` `banner` (this card) or
`gift_search` (the gifts row on a gift search), `search_term`, `days_left`, `link_url`.

**Phones and speed (Dec 14 2026).** Matt: "improve mobile friendliness and speed". Measured on an iPhone-sized
screen with the CPU slowed 4x (network not counted): opening went from 574 to about 400 ms, and the first city guide
moved up from 453 to 379 px.
- The loader prefetches the sheet script (`<link rel=prefetch>`, low priority, cached a year) 2.5 s after the page has
  loaded and gone idle, unless the reader saves data or is on 2G, so a tap does not wait on the network.
- The first reach for search (hover, focus, touch) also starts the near-you answer (`window.__rttPreP`), so "This
  weekend near you" arrives with the sheet instead of after it.
- On phones the gift banner is one line ("Still need a gift?" and the days left) and the hotel card is its title and
  the two date buttons.
- The styles of the retired tile row are gone (1.3 KB).
The loader is about 3.7 KB gzipped (test limit 10000 characters).

**Gift banner and hotel card (Dec 14 2026, final).** Matt: "i liked the previous design when it was just christmas
gifts. that was nice and on brand" and "i dont like that it says stay 22". The gold gift banner is back as it was. Under
it, a matching gold card: "Need a hotel for the holidays?", "Family hotels near <place>, dates filled in", with two
white date buttons, **Christmas** (Dec 24 to 26, until the 25th) and **New Year's** (Dec 31 to Jan 2). No Stay22 name
on it (the links stay `rel="sponsored"`). On phones the two buttons sit side by side under the text. The short-lived
"Plan your holidays" tile row is gone. The search answer cache key is `v3`: answers saved before the hotel card had no
`geo`, so "san diego" showed no hotels while "san dieg" did; bump the key whenever the answer's fields change.

**More results hint (Dec 14 2026).** Matt: "if they are looking or dont click/tap after 2 seconds i want to hint to keep
scrolling so they can see all of the results, mobile first". Two seconds after a list of results, if the reader has
not scrolled, tapped or pressed a key and results lie below what they can see (on a phone, above the keyboard too), a
navy button says "8 more results below" with a bobbing arrow and the bottom of the list fades. Any scroll, tap, key or
new search puts it away; a tap on it closes the keyboard and scrolls the list down by three quarters of its height.
No motion with reduced motion. GA4: `site_search_more_click` (`n`). (`moreArm`, `moreShow`, `moreHide`.)
Then (Matt: "make it better"): the button names what waits below, the one or two kinds there are ("6 more events and 2
trains below", "3 more things to book below", "2 more events and a city guide below"; "N more results below" when
there are more kinds or none it names), and a tap lands on the first result the reader could not see (`moreLabel`).

**Phones, round two (Dec 14 2026).** Matt: "make the mobile experience better". With the decorations banner the three
cards took about 260 px before any result: on an iPhone SE the first event started below the screen. The cards now sit
in one box (`.s-prw`). On a computer nothing changes (gift, hotel, decorations, stacked). On a phone gift and
decorations share a row (`.s-pr2`, title and the days left only) and the hotel card is "Need a hotel?" with its two
date buttons on the same line (under 380 px wide the buttons go to a second line). iPhone 13: the city guide moved from
451 to 339 px down, the first event from 580 to 468.

**Decorations banner (Dec 14 2026).** Matt: "add a 4th thing under gifts, same style and have it say still need to
decorate? and link to /gift-guides/best-christmas-decorations". Under the hotel card, in the gift banner's gold: "Still
need to decorate? Our picks for your home", "Decorations for the tree, front door, mantel and table" (phones: the title
alone), a tree icon. Same conditions as the gift banner (with results, before December 25, not on a Christmas Eve
service search), and also on a decorations search with no results (`DECOR_RX`: decorations, ornaments, wreaths,
garlands, tree toppers, stockings, tinsel, mantel). Enter still opens the first guide or event. GA4:
**`search_decor_click`** (`search_term`, `days_left`, `link_url`), plus `site_search_select` type `decor`.

**Hotel row (Dec 14 2026).** Matt: "add a need a hotel during christmas or new years? to search under gifts and
integrate with stay 22". Right under the gift banner: "Need a hotel for Christmas or New Year's?", "Family hotels near
<place> · Dec 24 to 26" (after Christmas: Dec 31 to Jan 2; gone after Jan 1), marked Stay22. It links to Stay22's Allez
link, `https://www.stay22.com/allez/roam?aid=rallytakesthetrain&lat=&lng=&checkin=&checkout=&adults=2&campaign=site_search`,
which sends the visitor to hotel results on the partner site Stay22 picks (Hotels.com for San Diego when checked), with
Rally's affiliate tag and the dates filled in. The place is the answer's `geo` (the place searched, a ZIP's middle, or
the reader's approximate city; two decimals). Shown only with guides, events, trains or things to book, not on a
Christmas Eve service search. New tab, `rel="sponsored nofollow noopener"`. GA4: its own event, **`search_hotel_click`**
(Matt: "make this click from search a unique event"), with `placement: site_search`, `partner: stay22`, `stay`
(`christmas` or `new_year`), `city`, `search_term`, `link_url`; also `site_search_select` type `hotel`. It is not
`stay22_click`, so search hotel clicks never mix with the hotel maps' clicks. To count it as a key event, the property
needs a free slot (it is at GA4's limit of 30). Enter still opens the first guide or event.

**Typing line (Dec 14 2026).** Matt: "animated text auto type words until they click? Ready for some christmas
magic? one letter at a time so it draws their attention. then when they click in have that disappear and make the
helper text be more helpful of telling them what to type". The loader (`tyGo`) picks the one search bar a visitor can
see (hub pill, train pill, an empty in-page find row, else the desktop header pill; never more than one) 0.9 s after
load and types, one letter at a time with a gold caret: "Ready for some Christmas magic?", then Try "Santa near me",
Try your city or ZIP code, the line again, Try "Santa train", Try "Christmas lights", and around again until a click.
Long lines scroll with the caret like a text box. A click anywhere on the bar (`tyStop`, deferred one tick so a tap
on the typed words still opens search) puts the bar's own words back. After a first search it types the line once per
page; none of it with reduced motion; it waits while the tab is hidden. Phones' header is an icon, so phones see the
typing on pages with a search pill (hub, train pages, home and 404 find rows). "Polar Express" stays out of all of
it (the suggestions rule).
In the sheet the box says "Try a city, ZIP code, Santa or trains" (phones: "City, ZIP, Santa or trains"), and before
typing a line above the suggestions says: type your city or ZIP code to see everything near you, or what you want,
like Santa, train rides or Christmas lights (`.s-tip`).

**What a parent sees.** A search button in the header (desktop next to Login, phone beside the menu button). It opens
a sheet: type a city, ZIP, event or kind ("santa austin", "polar express", "nutcracker near me"). Results come back
grouped, city guides and their events first (since Dec 14 2026; Matt: "update search on the site so that city guides
and events in those cities show up first to drive the page view"; before that partner experiences led):

1. **City guides** (`g`): city, state and country guides by name (typeahead: "manch" finds Manchester). A matched
   place's guide is the top card.
2. **Events** (`ev`): around the named place, filtered by kind or other words; else by title.
3. **The best Christmas experiences to book now** (`ex`): FareHarbor partners near the place, with price and next date.
4. **Christmas trains** (`tr`) near the place, then **More train experiences to book** (`xt`, FareHarbor trains).
5. **Christmas Eve services** (`ch`). A Christmas Eve search (`kind: eve`) keeps services first, then guides and
   events, then the rest.
6. "See all results" (Enter): the hub finder, `/christmas-events-for-kids?q=`.

Enter (with nothing picked) opens the first guide or event, never a booking row.

**Near me button (Dec 14 2026).** Matt: "in the search bar can we add a near me feature and they click it and it auto
populates results". A "Near me" pill sits in the search bar, beside the box (icon only under 380 px wide). One tap
(`nearMe()`) fills the list at once from the visitor's approximate location (Cloudflare's, `near=1`), then asks the
browser for the precise location and runs again with `lat`/`lng` when it is given; the precise-location row goes away
once it is known, and a second tap uses it without asking again. Words already typed stay ("santa" then Near me is
Santa near me). The pill shows pressed while the list is near the visitor (`aria-pressed`), pulses while the location
is being asked for (`aria-busy`), and typing turns it off. GA4: `site_search_near_me` (`search_term`, `precise`), then
`site_search_locate` with `from: near_me`.

**Phones (Dec 14 2026, Matt: "also improve the mobile experience").** Under 640 px the Near me button is a full-width
row under the search box ("Show Christmas events near me"), so the box keeps its whole width and placeholder; pressed,
it turns navy and names the place ("Near San Diego"). Tapping it, or touching the results list, closes the phone
keyboard so the results can be seen. The "Events near me" popular shortcut is gone (the button does it). Distances
keep their unit on the same line ("3 mi" with a non-breaking space), and the Today / This weekend / Free chips are smaller on phones so
they fit.

Partner rows are marked "Partner" and `rel="sponsored nofollow noopener"`. Since Dec 9 2026 (Matt: "for all
fareharbor links in search change to open in new tab v.s. use lightframe", "track and search fareharbor paid") a partner
row opens FareHarbor **in a new tab** through the counted link `/__rtt/book/<offer>?from=site_search` (with FareHarbor's
GA4 linking: `g4`, `ga4t`, `back`), and search stays open underneath. The Dec 7 booking sheet over the search is gone.
A click or tap follows the link itself (`target=_blank`); Enter from the search box opens the tab from the script. Rows
carry `data-ke-skip` and `data-no-rbo` so the email gate and the Boarding pass pop-up stay out of the way.

**How it works.**
- `GET /rtt/search.json?q=&lat=&lng=&near=1` (`siteSearchJson`): reads the query (`nfTokens`, `KIND_WORDS`, state and
  country words, "near me"), finds the place (`buildGuides`/`matchGuides` over `tools/truth/live.json`'s cities and
  guides at their moved addresses), then events (`findJson`, `nearAllJson` in `nearall.js`), trains, churches and
  offers (`offersFor`: rally-offers D1, live offers with open dates). One answer per query, location and day, cached 10
  minutes at the edge (`https://rtt-ss.internal/v1/...`).
- `ssInject(html, path)` adds the button and a tiny loader to every English page (called from the Worker's page
  pipeline and on 404s). The sheet script `SS_JS` is served at `/rtt/ss.<hash>.js`, cached a year, and loads when the
  browser is idle or on the first tap.
- Accessibility: ARIA 1.2 combobox in a modal dialog, arrow keys, Enter, Escape, focus trap (`inert` on the rest of the
  page), a live region, 48 px rows, 16 px text, safe areas, reduced motion, visible focus rings. Anything added inside
  the sheet must live inside the search panel (`root`), or `inert` blocks it (the booking sheet does this).
- English only: guides in other languages (`NOT_EN`) are left out.

**Blocked searches (Dec 14 2026).** Matt: "if someone searches sitemap xml or a bot does it say this search is blocked".
`ssBlocked` (sitesearch.js): searches for site files and probes (sitemap, robots txt, wp-admin, .env, .php/.xml
addresses, SQL or script bits, runs of brackets, one character repeated 8 times or more) and searches from crawlers and
scripts (user agents such as Googlebot, curl, python-requests, headless browsers) get `{blocked: 1}` and the sheet says
"This search is blocked." They are never written to `search_log`, `search_picks` or `search_live`, so the dashboard
stays clean. Ordinary words that contain these letters ("map of san diego", "mississippi") are not blocked.

**What gets logged (no personal data).**
- `POST /rtt/search-log` (`searchLog`): one row per day, query and country in **`search_log`** (rally-offers D1): `n`
  (reached a result list), `zero` (no quick results), `picks`, `enters` (went to the hub finder), `left_` (closed
  without opening anything), plus `place`, `kind`, `results`. Opened results go to **`search_picks`** (day, query, url,
  type). Queries that look personal (emails, phone numbers: `personal()`) are never stored.
- `POST /rtt/search-request` (`searchRequest`): the "We'll find it for you" form. Stored in **`search_requests`**
  (email, what they want, query, place, page, country, region, city, newsletter, a hashed IP, status `new`), limited
  per IP per day, and sent to the lead hook (Zapier, the same as the planner's) so it lands in the CRM.
- Tables: `worker/offers/search.sql` (run once on rally-offers; Matt runs D1 SQL).

- **`search_live`** (since Dec 14 2026, `worker/offers/search_live.sql`, run once): every logged event with its time
  (`at`, `ev`, `q`, `country`, `place`, `kind`, `results`, and `url`/`type` for an opened result), about 3 days kept.
  It feeds the live feed on Matt's search dashboard (a Claude Data artifact reading rally-offers live). Written as its
  own statement, so the daily log never depends on it.

**GA4 events.** `site_search_open`, `search` (key event since Dec 7: `search_term`, `source: site_search`, `results`),
`site_search_select` (type, position, link_url), `site_search_no_results`, `site_search_filter`, `site_search_quick`,
`site_search_locate`, `site_search_near_me` (the bar's Near me button, since Dec 14), `site_search_request_open`, `live_header_click` (Christmas Live row), and since Dec 9
**`fareharbor_paid_click`** on every FareHarbor partner row (`from: site_search`, `offer_id`, `item_name`, `partner`,
`search_term`, `list_position`, `value`/`currency` when the price is known, `link_url`), the same key event every other
FareHarbor link on the site sends. `site_search_book_sheet` and `site_search_book_new_tab` stopped on Dec 9. `search` is sent **once per query** when the results have settled (1.4 s,
the same moment `search_log` counts a view) and on a pick or Enter if it wasn't sent yet (`sentQ`).

**Before typing (Dec 14 2026).** Matt: "make it even more engaging". When the sheet opens it reads
`/rtt/search.json?q=&near=1` once per page (the reader's approximate location from Cloudflare, no prompt; `preload`):
- **"This weekend near <city>"**: up to three events this weekend around the reader (or "Coming up near <city>" when
  fewer than two are this weekend), then "See everything near <city>" (near me with the This weekend filter).
- **"Families are searching"**: chips from `search_log` (`trending`): searches people opened a result from at least
  twice in 3 days that named a place or a kind of event; no ZIP codes, nothing personal, no test words, one per place,
  six at most, read once an hour. Only with that empty near-me request (`hot` in the answer). A chip shows the place
  the search found, not the words typed ("san marcoos" shows San Marcos, "washington tacoma this weekend" Tacoma).
- **The box types examples** with the reader's city ("Try: Santa in San Diego", "Christmas lights in San Diego",
  "Your ZIP code"; phones without "Try:"), letter by letter, until they type; none with reduced motion (`phStart`).

**Speed and accuracy pass (Dec 14 2026).** Matt: "improve search speed and accuracy". From two weeks of `search_log`
(1,434 result lists, 199 with nothing, 107 left without opening anything) and live timings (300 to 900 ms for a new
search, about 3 ms repeated):
- **Speed:** the things to book (`ex`, `xt`) are read at the same time as the events, not after them (`xt` waits only
  for the sellers to leave out, `opt.skipP`); the Christmas Live globe is read from the start (it could add up to
  900 ms at the end); the sheet waits 130 ms after a keystroke instead of 180. Each answer carries `t` (ms for place,
  events, offers, all) to check speed live.
- Follow-up the same day, from the live timings (server 50 to 280 ms, most of it after the offers): the event LIVE
  pills wait at most 250 ms for a city's video list (they waited up to 900; the globe and the guides' LIVE rows are
  unchanged), `t` also has `coords` and `live`, and the edge cache key is `v2` so a change to search shows at once
  instead of after the day's cached answers.
- **A U.S. town without a guide** ("winnemucca", "elkin", "seneca sc", "mullica hill") is found in the U.S. place
  list (`geoTown`, the same `/rtt/geo/us` files as the hub finder) before any near spelling, and answered with the
  guides and events around it ("City guides near Elkin, NC"); guides up to 300 miles when none are within 120.
- **A different state named after a town** is that town: "salem ma" was Salem, OR. "portland me" is Maine.
- **Typing:** one city clearly ahead is the place ("san die", "corpus chr").
- **Abroad:** a guide in the city's own language when there is no English one ("poza rica mx" finds the Spanish
  guide, labelled "(Spanish)"); country words mx, de, it, br, fr, es and more; local names (nurnberg, munchen, roma,
  wien, praha and others) find the English guide.
- **Typos:** a wrong first letter in longer names ("oasadena"), kind words ("nurcracker"), page words ("museam").
- **Rally's own pages** ("contact", "about", "registration", "wholesale", "teachers", "coloring") in an "On Rally"
  group (`PAGES`, `pagesFor`); first when no place is named. "about" goes to Our Story. Since Dec 14 (Matt: "if someone searches contact. say we would love to connect, please
  email us at hello@rallytakesthetrain.com"), "contact", "email", "reach", "help" and "question" get "We would love to
  connect", "Please email us at hello@rallytakesthetrain.com", a `mailto:` row with an envelope icon, first in the list.
- **"this weekend" / "today"** turn on the sheet's matching filter, and a city with a weekend page gets a "This
  weekend in <City>" row under its guide.
- **Trains and events by name** (`findJson`, shared with the hub finder): trains matching most of the words win
  ("museums coopersville marne railway michigan", an old address read as words, finds the railway); an event search
  that finds nothing tries again without its first word.
- The gift banner shows only above guides, events, trains or things to book (not above a page alone).
Tests: the end of `worker/test/sitesearch.test.mjs` runs these searches against the real `tools/truth/live.json` and
`tools/geo/us`.

### Train museums come from the database (Dec 29 2026)

- Data: the `mu_*` tables in D1 `rally-events`, built by `tools/museum-db` (its README covers the build and load).
- Search: `worker/src/museum-search.js`. `museumSearch` reads the words; `siteMuseums` shapes them for the header search. The new /train-museums hub should call the same file.
- Answer fields: `mu` rows gain `w` (why it matched), `ma` is a direct answer ("does strasburg rail road allow dogs"), `mt` puts museums first.
- Only searches about trains or a named museum put museums first. A place by itself keeps its city guide first; Santa, lights and page searches ("wholesale") list none.
- Nothing in the state: the closest matches elsewhere, never first.
- Backup: an error, an empty table or no answer in 1.8 seconds uses `src/museum-index.js`, kept 60 seconds. That file is generated (`tools/museum-db/fallback.py`); do not edit it by hand.
- The new /train-museums hub asks for everything at once with `/rtt/search.json?hub=1` and searches in the browser: `docs/museum-hub.md`.
- Test: `node --no-warnings test/museumsearch.test.mjs` (real museum data, all three failures, the rows on screen).

## 2. The hub finder (`/christmas-events-for-kids`)

**Since Dec 9 2026 the main search box opens the header search** (`worker/src/hubpill.js`, applied after `healHub`).
Matt: "update the main search bar on christmas events for kids, it should essentially operate the same as the one in
header". The ticket's text box is a pill with `data-rtt-ss-open` (how: `hub_hero`), so it opens the site search sheet
above with all its groups, partner rows first, logging and GA4 events. The "or try" cities open the sheet on that city
(how: `hub_try`). The finder below is unchanged: its `#xn-q` stays in the page, hidden and out of the tab order, so
the sheet's "See all results" (`?q=`) still lists the guides below, and the pill then shows that search and reopens
the sheet on it. Near me still sorts the list below. Test: `worker/test/hubpill.test.mjs`.


Matt's brief (Dec 3): "improve the user experience of search". `hubsearch.js` patches the hub's finder script
(`HUB_SEARCH_JS`, applied by the Worker in `healHub`). The query is read first (`xnIntent`):
- a ZIP code lists the closest guides (ZIP3 centroids, `XN_Z3`, from USPS data);
- nicknames and metros go to their cities (dfw, kc, nola, tampa bay, orange county, twin cities, okc);
- a kind of event (Santa, lights, parades, shows, markets, crafts, story times) is taken out of the query and each guide
  link opens on that filter (`#xf-<type>`, read by the city guide explorer);
- trains and Christmas Eve services link their own guides;
- "near me" and filler words list the closest guides by approximate location;
- a U.S. town with no guide is looked up in `/rtt/geo/us/<st>.json` and the closest guides are listed;
- an exact match on what was typed wins ("santa rosa"); fuzzy matches must start with the same letter; flagship guides
  rank first among equal matches.

`nearall.js` serves `/christmas-events-for-kids/near.json?lat=&lng=&kind=`: events within 25 miles (50 when fewer than
3), trains and Christmas Eve service guides around a place, cached 10 minutes per 0.1 degree. `featured.js` adds the
Featured partner row (rally-offers) when a family searches a town, ZIP or "near me". The hub lists every flagship guide
at its moved address (`hubFlagshipData`).

**Speed: the finder's address never waits for a build (Dec 14 2026).** Workers Logs showed
`GET /christmas-events-for-kids?q=Spring` with 1.56 s of CPU and 24.8 s of wall time (the visitor gave up; it came from
the site search on an event page). Every hub address with a query skipped the shared finished page (`sharedPage`), so
every "See all results", experience link (`?q=`) and number link (`?f=1`, `?w=wk`) paid for a full hub build: 2.2 to
6.4 s measured live from the workspace, far longer while the same copy of the Worker built other pages. The HTML is the
same with or without them (checked live, byte for byte apart from Cloudflare's own font and beacon lines); only the
page's script reads them. `HUB_CLIENT_PARAMS` (`index.js`, beside `SHARED_MORE`) lists them (`q`, `k`, `w`, `f`) and
`sharedPageRequest` drops them for the hub like tracking tags, so those visits get the shared copy (0.4 to 0.7 s, like a
plain visit). Any other query (`?x=123`) still builds fresh, which is how to force a build when testing. Also in
`sharedPage`: visitors who arrive while a page with no copy anywhere is being built wait for that one build
(`PAGE_MISS_RUN`, header `x-rtt-page: miss-shared`) instead of each starting their own. A new finder parameter goes in
`HUB_CLIENT_PARAMS` only if the server never reads it. Test: `worker/test/hubwait.test.mjs`.

## 3. Train finder (Christmas train pages)

**The hub's search sheet (Dec 9 2026, `worker/src/trainsheet.js`).** Matt: "optimize the search on
/christmas-train-rides so that it is as good as christmas events for kids ... add quick selectors where they can more
easily select their state or train ... i like the design of the search in our header", and "more suggestive to drive
them to the christmas train they should book, prioritizing those that earn commission through fare harbour".
On `/christmas-train-rides` the ticket's text box is now the header search's pill; it opens a sheet in the header
search's design, built only from rides the finder can show (no sold-out or finished rides):
- **Empty:** the top partner ride near the visitor (navy card, Book now), three more to book instantly (gold cards,
  Book), quick picks (Near me, This weekend, Book instantly, Polar Express, Santa, steam, under $30, sensory-friendly),
  the visitor's state, every state (rides to book instantly, then every ride), and the Polar Express rides nearby.
- **Typing:** the finder's own `tsIntent` reads the query (kinds, ZIP, nicknames, states, towns); the sheet answers
  Book instantly (partner rides near the place or matching the words), Christmas trains, Places, then "See every
  train" (the finder's own `submit`). When the matches have nothing to book (every Polar Express), "Or book instantly
  near <town>" follows with the two closest partner rides.
- **Quick selectors under the pill:** Near me, Book instantly, Pick your state, This weekend, Pick a train, Polar Express.
- Partner rides (`bk`: open seats through Rally's FareHarbor link) go first wherever they are within 150 miles, the
  finder's own rule. States and towns go through the finder's `pick`, so the list below and its events are unchanged.
- The sheet reaches the finder through `window.rttTF` (added right before `window.rttTrainState`), and waits for it,
  since Rocket Loader can run the finder's script later.
- GA4: `train_sheet_open` (from, view), `search` (`source: train_sheet`, once per settled query),
  `train_sheet_select` (type, position, ride, bk, search_term), `train_sheet_quick` (pick). Book buttons carry
  `data-buy-go="train_sheet"`, so `fareharbor_paid_click` arrives with `from: train_sheet`.
- Test: `worker/test/trainsheet.test.mjs`.

**The same search in every state guide's hero (Dec 9 2026).** Matt: "i want this search functionality in the hero
section of every state page so they can just search, click train and book. prioritize instant book and fareharbor".
`trGuideTop` (trains.js) calls `trSheetHero` on all 50 state guides and the by-state guide: the pill sits right under
the title (before "Live on Christmas Eve"), with Book instantly (the state's count of partner rides with seats), This
weekend, Near me, Pick a train and Other states. A guide has no finder underneath, so the sheet loads
`/christmas-train-rides/sheet.json` (`trSheetData`: every ride that can be served; Book links only for rides with seats
through Rally's FareHarbor link; nicknames and ZIP areas) when the browser is idle or on the first tap, and answers
inside the sheet: the state's top partner ride (else the closest partner rides to the state), more to book, every
train in the state, this weekend, near me (GPS, else Cloudflare's location), kinds, any town or ZIP (the U.S. place
list); another state opens its guide; "Search every Christmas train" opens the hub with `?q=`. Distances show only
when the visitor is within 150 miles of the state. GA4 as on the hub, with `source: state_search` on `search`,
`surface: state_page` on the sheet's events, and `fareharbor_paid_click` with `from: state_search`.

**The finder itself:**

`trains.js`: `tsIntent` reads ZIP codes, "near me", kinds (`TS_KIND`: licensed Polar Express, steam, Santa, sensory and
more) and nicknames (`TS_ALIAS`), then lists rides by distance. GA4: `train_search` (q, kinds, zip, near) and, since
Dec 7, the standard `search` (`search_term`, `source: train_finder`).

## 4. 404 search

`notfound.js`: every 404 keeps Rally's tunnel page and gains a search card after the heading, filled with the broken
address turned into words (`/christmas-events/santa-train-tulsa` becomes "santa train tulsa"), and the sheet opens on
its own. Before the 404, `rescue.js` sends addresses with a clear replacement (an event's city guide, a ride's state
guide) to that page with a 301.

## 5. Reading what people search

Run on rally-offers (Cloudflare dashboard: Workers & Pages > D1 > rally-offers > Console, or from a terminal; all
saved in `tools/search/report.sql`):

```
cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --command "SELECT q, SUM(n) searches, SUM(picks) opened, SUM(zero) no_results FROM search_log WHERE day >= date('now','-7 days') GROUP BY q ORDER BY searches DESC LIMIT 50"
cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --command "SELECT q, country, SUM(zero) times FROM search_log WHERE day >= date('now','-14 days') AND zero > 0 GROUP BY q, country ORDER BY times DESC LIMIT 50"
cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --command "SELECT q, type, url, SUM(n) opens FROM search_picks WHERE day >= date('now','-14 days') GROUP BY q, url ORDER BY opens DESC LIMIT 50"
cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --command "SELECT id, at, email, wants, place, city FROM search_requests WHERE status = 'new' ORDER BY at"
```

Searches with no results are the to-do list for research (events or cities to add) and for search fixes (nicknames,
misspellings). Searches people leave without opening anything point at weak results. The weekend pages also read
`search_picks` for "What <City> families are picking" (`wkData`).

In GA4 (property "Rally Takes The Train", hello@ / matthewccecil@gmail.com in Matt's Chrome): the `search` event with
the **Search term** and **Search source** custom dimensions (created Dec 7).

## 6. Changing search safely

- Site search UI is one string, `SS_JS` (`String.raw` template in `sitesearch.js`): no backticks or `${` inside it,
  and remember backslashes stay as typed. Its file name is a hash of the content, so a change ships with a new URL.
- Tests: `worker/test/sitesearch.test.mjs` (jsdom: endpoint, grouping, partner rows, keyboard, filters, live region,
  the booking sheet, the GA search event), `hubsearch.test.mjs`, `notfound.test.mjs`, `trains.test.mjs`. Run them all
  before a PR. The jsdom "Not implemented: navigation" line in the site search test is expected.
- Search reads `tools/truth/live.json` (updated every 3 hours by the counts job) for guides: a new city shows in search
  after its guide is live and counted.
- New partner experiences appear in search as soon as they're live in rally-offers with open dates (section 8 of
  [weekend-page-playbook.md](weekend-page-playbook.md) and `tools/offers/`).

## Fixes from "Results nobody opened" (Dec 15 2026)

Taken from the dashboard list of searches with results that nobody opened, last 7 days.

- **ZIP codes and towns** (92647, 93635, 61938): the closest city guide is the highlighted top card.
- **States** ("wisconsin"): the state guide is the top card even when it has no map point.
- **A state named late in a long search** ("museums lebanon mason monroe railroad ohio"): towns in that state come first, so Lebanon, OH beats Lebanon, TN.
- **Free**: "free events" runs near the reader with the Free filter on. A search of only free, today or this weekend counts as near me. The edge cache key includes the when word.
- **Kind words in titles**: events whose name has the kind word typed come first ("nutcracker" now leads with Nutcracker shows, not a light show).
- **Title search without a place**: every word must start a word of the event name ("gra" no longer finds "Advent programme").
- **Pages**: a search that names one of Rally's pages ("about", "contact") shows the page and no events.
- **Trains**: a train search lists only train events, and trains come before guides.
- Cache key `v5`.

## Ad free (Dec 16 2026)

"ad free", "adfree", "ad-free", "ads", "no ads", "remove ads" and similar show one highlighted card, "Go ad free", linking to
`/ad-free`, and nothing else. Enter opens it. "free" in these searches does not turn on the Free events filter. Cache key `v6`.

## Search paywall (Dec 16 2026)

**Off since Dec 30 2026** (Matt: "remove the limits on search completely"). Search is free and unlimited for everyone: no
countdown line, no wall, no email unlock, nothing counted in the browser, and `/rtt/pass` is not asked. The switch is
`SS_PAYWALL_ON` in `worker/src/sitesearch.js`; `true` brings everything below back as it was. Test:
`node --no-warnings worker/test/searchfree.test.mjs`. The pass pages still list "Unlimited search" as a benefit.

How it worked while it was on: two free searches, then the Christmas Lifetime Pass for unlimited search.

- A search counts when its results (a guide, event, train or service) stay on screen 1.4 seconds, the same rule as the
  search log's "view", or when one of its results is opened. Repeating the same words is free.
- Each results list starts with a gold line: "2 free searches remaining." (then "1 free search remaining.", then "That
  was your last free search.") linking to `/ad-free?buy=search_paywall`.
- The third new search shows the wall instead of results: "You have used your 2 free searches", a button to the pass,
  the promo price line from `PROMO`, and "Already have the pass? Sign in" (`/account`). Enter to the full search page is
  walled too.
- Never walled: page searches ("contact", "ad free", "about"), blocked searches, and pass holders (`html.rtt-adfree`, or
  `{"member":true}` from `/rtt/pass`, asked once a page when one free search is left). If `/rtt/pass` cannot tell, the
  search goes through.
- The count is in localStorage (`rtt_ss_used`), so a private window or another device starts again. A soft wall.
- GA4: `site_search_free_used` (left), `search_paywall_view` (search_term), `search_paywall_click` (where: counter, wall,
  signin).
- Off switch: `SS_PAYWALL_ON`. Number of free searches: `SS_FREE`.

## Email unlock on the search wall (Dec 16 2026)

Matt: "Give an email address to unlock 3 more searches. do this and send through zapier webhook".

- The first wall offers an email box, "Unlock 3 more searches" (`SS_BONUS`), above the pass button (which becomes the
  outlined second choice). Fine print: "We will email you Christmas picks for your area. Unsubscribe anytime."
- It posts to `/rtt/search-request` with `src: search_unlock`. The Worker keeps it in `search_requests` and sends it to
  the Zapier lead hook (`hooks.zapier.com/hooks/catch/29219243/49kh13v/`) with `source=search unlock`,
  `lead_source`, `list` and `tags` = `search-unlock`, `newsletter=yes`, `consent=search_unlock_form`, plus the search,
  place, page and the visitor's city, region and country. Same spam checks as requests (hidden field, under 0.8 s is
  dropped, 5 a day per connection).
- On success the search they were on opens at once, and the allowance is 5 (`rtt_ss_bonus` in localStorage). Once:
  the next wall (6th search) offers only the pass.
- GA4: `search_unlock_email` (the key event to star), `search_unlock_error`, and `search_paywall_view` now carries
  `email_offer`.
- Zapier: the Code step routes by signup page; check that `lead_source=search-unlock` lands in the Sender group you want.
- Phones (Dec 16 2026, Matt: "mobile optimize it"): the wreath sits beside the heading, one short line ("Add your email to
  unlock 3 more, free."), the email label is read out but not shown, input and buttons full width at 46 to 48px, the
  keyboard shows Go, and the form scrolls into view when the keyboard opens. The whole wall, sign in included, fits on
  an iPhone SE (568px tall); the pass button stays on one line down to 320px. Computers keep the longer layout.

## Get 3 more, before the wall (Dec 16 2026)

Matt: "after their second search show a button that opens a section to enter email to get 3 more searches. i dont think
people are going to search again if they are out of credits".

- When the second search counts (1.4 s on screen), the gold line at the top of its results becomes "That was your last
  free search. Add your email to get 3 more, free.", a red "Get 3 more free searches" button, and a pass link.
- The button opens the same email form as the wall, in place, cursor in the box. Unlocking says "Unlocked. You have 3
  more free searches." and leaves the results as they are. Same hook, tags and checks as the wall's unlock.
- Only for people who have not given an email yet; the wall keeps its own form for anyone who skips the button.
- GA4: `search_unlock_offer` (the line was shown), `search_unlock_open` (button tapped), `search_unlock_email` now has
  `where` = `results` or `wall`.
- Also carries the phone layout of the wall, which missed the #1384 merge.

## Flights and rental cars (Dec 16 2026)

Matt: "add another button below hotels in search that says need a last minute flight for the holidays?" and "also need
a rental car for the holidays?".

- Two cards in the gold promo box, under the hotel card: "Need a last minute flight for the holidays?" (Kiwi.com,
  `https://kiwi.tpk.lv/SjZdSmVi`) and "Need a rental car for the holidays?" (GetRentACar,
  `https://getrentacar.tpk.lv/HtL7PS1C`), both Travelpayouts links. Phones drop "for the holidays" and show each as one
  slim row.
- Shown Dec 1 to Jan 1 on any search with results (not the Christmas Eve services kind), like the hotel card.
- New tab, rel sponsored nofollow; Enter never opens them. GA4: `search_flight_click`, `search_car_click`
  (placement, partner, city, search_term, link_url).
- Checked: the Kiwi link lands on kiwi.com with the travelpayouts affilid; the car link on getrentacar.com with the
  travelpayouts track_id.

## Pull to the first result (Dec 16 2026)

Matt: "auto pull to first result so they still get something but see at least 2 of the promotions so they get what they
want but we still show our promos".

- `pullFirst()` runs after each new results list. If the first result (guide, event, train, service) is below what can
  be seen, the list scrolls just enough to bring it into view, never further than putting the second-to-last promo row
  at the top, so at least the last two promo rows (phones: flight and rental car; computers: rental car and
  decorations) stay on screen.
- It does nothing when the first result is already in view, when the "Get 3 more free searches" offer is showing (it
  would scroll away), or on a filter change.
- The "more results below" hint does not show while it would cover the first result.
- Measured (mock answers, San Diego): iPhone SE scrolls 165px (hotel, flight, rental car, first guide in view); iPhone
  13 9px; Pixel 7 none; 1366x900 81px; 1280x720 222px (flight, rental car, decorations, first guide).
- Later the same night (Matt: "make it better"): flight and rental car share one row (`.s-pr-t`), like gift and
  decorations. Phones read "Need a flight?" and "Need a rental car?"; computers "Need a last minute flight?" with a short
  line under each. The promo box is a row shorter, so on every screen measured (iPhone SE, iPhone 13, Pixel 7,
  1366x900) all five promos and the first result are in view at once; a 1280x720 laptop scrolls 134px and keeps hotel,
  flight, car and decorations.

## Fixes from the search log (Dec 30 2026, Matt: "improve search")

Read from `search_log` and from running what people typed against the live site. Test: `worker/test/searchbetter.test.mjs`.

- **Amtrak routes by name.** All 42 routes (`ROUTES`, `routeFor`) open their "with kids" guide. "coast starlight" used
  to be Starlight, PA. A one word name that is also a place (piedmont, crescent, cardinal) is the route only by itself
  or next to "amtrak".
- **Everyday words are not tiny towns.** "harry potter" was Potter, WI, "winter" was Winter, WI, "thomas" was Thomas,
  WV. A town of the smallest size class is the place only when nothing else unrelated is typed and it is not in
  `NOT_TOWN`. A state after it ("thomas wv") always works.
- **Half typed train words** (`fixHalf`): "tra" is train, "stea train" is steam train.
- **A museum typed by name is the answer.** A place read out of its name is dropped unless the museum is within 40
  miles of it, and the rides to book are only the ones within 8 miles of that museum (`siteMuseums` returns `named`
  and `at`).
- **Rides match the words typed.** "dinner train" lists dinner trains, not the next train of any kind.
- **Christmas searches with Christmas off** (`XM_ASK`): the answer carries `xm: 1`, the sheet says the season is over,
  museums near a named place are listed, and no ride is listed without a place.
- **A state by itself** leads with its best known museums, rides first.
- **Old museum addresses** (`museumRescue` in `museum-search.js`, called from `rescue404`): `/museums/<old name>`
  redirects to the museum's page when every telling word fits exactly one museum. Otherwise it stays a 404. On Dec 25
  to 27 these addresses were the most common "search" on the site, because the 404 page opens search with the address
  as words.

