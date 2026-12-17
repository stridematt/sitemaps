# Site search handoff (Dec 14 to 16, 2026)

Everything built on rallytakesthetrain.com site search in one long working session with Matt, Dec 14 to 16, 2026:
what it does now, where it lives, every PR, the numbers, the analytics, the decisions Matt made, and what is still open.
The feature-by-feature reference stays in [../site-search.md](../site-search.md). This file is the map and the history.

Start here if you are picking up search. Read section 9 before shipping anything.

## 1. Where it lives

| Part | File | Notes |
|---|---|---|
| Server answer (`/rtt/search.json`) | `worker/src/sitesearch.js` (`siteSearchJson`) | Ranks guides, events, trains, services, offers, pages. Edge cached; key `https://rtt-ss.internal/v6/...` (bump on any answer change) |
| The search sheet (client) | `worker/src/sitesearch.js` (`SS_JS`, inside `String.raw`) | Served at `/rtt/ss.<hash>.js`, loaded the first time someone opens search |
| The small loader on every page | `worker/src/sitesearch.js` (`SS_LOADER`, 10000 char test limit) | Search bar shimmer, typing line, prefetch. It has no `track` and no sheet state: put sheet logic and its GA4 events in `SS_JS` |
| Event search | `worker/src/nearall.js` (`findJson`) | Word scoring for trains, retry without the first word |
| Search log, requests, unlock | `worker/src/sitesearch.js` (`searchLog`, `searchRequest`, `planCount`) | `POST /rtt/search-log`, `POST /rtt/search-request` |
| Pass check | `worker/src/passcheck.js` (`GET /rtt/pass`) | `{"member":true/false/null}` from Squarespace's `/ad-free`, never cached |
| Pass price and promo | `worker/src/pass-promo.js` (`PROMO`), `pass-price.js`, `pass-one.js` (`PASS_LOGO`) | The wall reads `PROMO`; with no code it says "One time payment, yours for life" |
| D1 tables | `worker/offers/search.sql`, `worker/offers/search_live.sql` | Database `rally-offers` (`8d6aa372-7fda-44f8-9c13-0f131108318d`): `search_log`, `search_picks`, `search_requests`, `search_live` (all present Dec 16) |
| Tests | `worker/test/sitesearch.test.mjs` | Includes a real-data block (`tools/truth/live.json`, `tools/geo/us`) |
| Feature reference | `docs/site-search.md` | One section per feature, newest at the bottom |

## 2. Every PR from the session

All by branch `search/*` unless noted. Matt merges; nothing here was merged by an agent.

| PR | What | Status |
|---|---|---|
| #1259 | City guides and their events first; Near me button | merged Dec 14 |
| #1263 | Near me (carried over, it missed #1259's merge) and a better phone layout | merged |
| #1266 | Gold shimmer on the search bars | merged |
| #1267 | Search bars type "Ready for some Christmas magic?" until clicked; clearer helper text | merged |
| #1270 | Gift guide banner above the first result | merged |
| #1272 | `search_gift_click` event on the gift banner | merged |
| #1276 | Speed and accuracy (geo list, state names, non-English guides, typos) | merged |
| #1277 | Shorter LIVE wait, fresh answers today | merged |
| #1282 | Show what is on near you before typing | merged |
| #1285 | Trending chips show the place, not the typo | merged |
| #1288 | Need a hotel for Christmas or New Year's? (Stay22) | merged |
| #1289 | One compact "Plan your holidays" row | merged, then undone by #1290 (Matt did not like it) |
| #1290 | Gold gift banner back, matching hotel card; "san diego" missing hotels fixed | merged |
| #1291 | Faster to open, roomier on phones | merged |
| #1292 | Live feed of searches for the dashboard (`search_live`) | merged |
| #1293 | "contact" shows We would love to connect with the email | merged |
| #1294 | "This search is blocked" for sitemap, probe and bot searches | merged |
| #1301 | "Still need to decorate?" banner | merged |
| #1302 | Compact gift, decorations and hotel cards on phones | merged |
| #1303 | "More results below" hint after 2 seconds | merged |
| #1304 | The hint says what is below and lands on it | merged |
| #1343 | Fixes for searches whose results nobody opened (from the dashboard) | merged Dec 15 |
| #1368 | Ad free searches go to /ad-free | merged Dec 16 |
| #1372 | 2 free searches, then the Christmas Lifetime Pass | merged |
| #1376 | Rally's wreath on the wall; wall tap tracking (missed #1372's merge) | merged |
| #1384 | Unlock 3 more searches with an email (Zapier) | merged |
| #1391 | Get 3 more free searches button after the second search; wall phone layout (missed #1384's merge) | merged |
| #1392 | Last minute flight and rental car cards | merged |
| #1393 | Scroll to the first result with promos in view; flight and car side by side | **open** at the time of writing |

## 3. What search does now, top to bottom

**Before typing.** The search bars shimmer gold until first used (`rtt-ss-seen` in localStorage), and type "Ready for some
Christmas magic?" one letter at a time until clicked. The placeholder reads "Try a city, ZIP code, Santa or trains".
Opening the sheet shows "This weekend near <city>" from a preloaded near-me answer, "Families are searching" chips
(the place name, not the typed words) and recent searches.

**The search bar row.** Near me (phones: a full width "Show Christmas events near me" row) runs a near search, then
asks for the precise location. Filters: All, Today, This weekend, Free. "free events", "this weekend" and "today" with
nothing else run near the reader with that filter on.

**The free search line** (section 5) sits at the top of the results.

**The promo box** (Dec 1 to Jan 1, on searches with results; not the Christmas Eve services kind):
- Still need a gift? (`/best-christmas-gifts-for-kids`, red "N days left" tag)
- Need a hotel? Christmas Dec 24 to 26 / New Year's Dec 31 to Jan 2 (Stay22 Allez links with the place's coordinates,
  `aid=rallytakesthetrain`, `campaign=site_search`; Christmas dates until the 25th; gone after Jan 1)
- Need a (last minute) flight? `https://kiwi.tpk.lv/SjZdSmVi` (Kiwi.com via Travelpayouts; lands with the affilid)
- Need a rental car? `https://getrentacar.tpk.lv/HtL7PS1C` (GetRentACar via Travelpayouts; lands with the track_id)
- Still need to decorate? (`/gift-guides/best-christmas-decorations`; shown for decoration words even with no results)

Phones: gift and decorations share a row, the hotel card is one row, flight and car share a row (#1393). Computers:
gift, hotel, flight and car side by side, decorations. All sponsored links open in a new tab with
`rel="sponsored nofollow noopener"`; Enter never opens a promo.

**Results order.** With a place: guides (the place's own guide as a highlighted top card with Open), events, offers,
trains, more trains, services, pages. With no place: pages first. Train searches: trains first, train events only.
Christmas Eve searches: services first. ZIP codes and towns get their closest guide as the top card; a state gets its
state guide.

**Page rows ("On Rally").** "contact" shows "We would love to connect", mailto hello@rallytakesthetrain.com. "about"
goes to /our-story. "ad free", "adfree", "no ads", "remove ads", "ads" show one highlighted "Go ad free" card
(/ad-free) and nothing else; Enter opens it. Page searches never show unrelated events and are never walled.

**Blocked searches.** `ssBlocked` (`SS_BLOCK`, `SS_BOT`): sitemap, xml, probes and bot strings answer `{blocked:1}`;
the sheet says "This search is blocked." Not logged.

**Scrolling.** After results draw, `pullFirst()` scrolls just enough to show the first result, never past the last two
promo rows, and not while the out-of-searches offer shows (#1393). The "N more results below" hint appears after 2
seconds when more is below, never on top of the first result; tapping it scrolls to the next result.

**Nothing found.** "Can't find what you're looking for? Tell us and we'll find it for you." posts to
`/rtt/search-request` and the Zapier lead hook (tag `search-request`).

## 4. Accuracy and speed

Accuracy (#1276, #1343): U.S. place list (`/rtt/geo/us` shards) for towns without a guide; state names and "ma",
"me" (Maine) after a town; a state named anywhere in a long search wins ("museums lebanon mason monroe railroad ohio"
is Lebanon, OH); non-English guides with language labels; country words and local names (nurnberg, roma); typos with a
wrong first letter from 6 letters; kind typos; kind words in event names first ("nutcracker"); title search without a
place needs every word at the start of a word; "free events" sets the Free filter and the when word is in the cache key.

Speed: new searches went from 300 to 900 ms to about 150 to 350 ms (offers and the globe fetched in parallel, LIVE
wait 250 ms). Phones: tap to open 574 to about 400 ms.

Known misses (open): "new york city" shows a New Jersey event first; "create your" has no planner page to link to;
"eve services add your church" has no church sign-up page; "our lady of" returns nothing (church names are not
searched).

## 5. The search paywall and email unlock

Matt, Dec 16: "paywall search and only allow 2 free searches and make them sign up for the christmas lifetime pass to
get unlimited search", then "Give an email address to unlock 3 more searches ... send through zapier webhook", then
"after their second search show a button that opens a section to enter email to get 3 more searches i dont think
people are going to search again if they are out of credits".

- **What counts.** A search counts when results with a guide, event, train or service stay on screen 1.4 seconds (the
  search log's "view" rule), or when one of its results is opened. The same words again are free. Typing a word letter
  by letter counts once. Page searches and blocked searches never count.
- **The line.** "2 free searches remaining" / "1 free search remaining" with a link to the pass. After the second
  search counts: "That was your last free search. Add your email to get 3 more, free." with a red **Get 3 more free
  searches** button (opens the email form in place) and a pass link.
- **The wall.** The next new search shows Rally's wreath (`PASS_LOGO`), "You have used your 2 free searches", the email
  form (if not used), "or", the pass button (`/ad-free?buy=search_paywall`), the price line from `PROMO`, and
  "Already have the pass? Sign in" (`/account`). Enter and Near me are walled too.
- **Email unlock.** Once per browser: 3 more searches (`SS_BONUS`), so 5 in all; the sixth new search walls with the
  pass only. The search they were on opens at once.
- **Pass holders** search without a limit or counter: `html.rtt-adfree`, or `{"member":true}` from `/rtt/pass` (asked
  once a page when one free search is left). If `/rtt/pass` cannot tell, the search goes through.
- **Storage.** localStorage `rtt_ss_used` (keys searched), `rtt_ss_bonus`, `rtt_ss_email`. A soft wall: a private
  window or another device starts again.
- **Switches.** `SS_PAYWALL_ON`, `SS_FREE` (2), `SS_BONUS` (3), `SS_PASS_HREF`.
- **Phones.** The wall fits an iPhone SE (568px): wreath beside the heading, one short line, email label read out but
  not shown, 16px input (no iOS zoom), Go key, form scrolls into view on focus, pass button one line down to 320px.

## 6. Zapier: what the unlock sends

`POST /rtt/search-request` with `src: "search_unlock"`. The Worker keeps a row in `search_requests` and sends the lead
hook `https://hooks.zapier.com/hooks/catch/29219243/49kh13v/` (form encoded):

| Field | Value |
|---|---|
| `email` | what they typed |
| `source` | `search unlock` |
| `lead_source`, `list`, `tags` | `search-unlock` |
| `newsletter` | `yes` (the form says "We will email you Christmas picks for your area. Unsubscribe anytime.") |
| `consent` | `search_unlock_form` |
| `search_wants` | `Unlocked 3 more searches` |
| `search_query`, `search_place`, `page`, `page_url` | the search and where it happened |
| `city`, `region`, `country` | from Cloudflare |
| `submitted_at` | ISO time |

Checks: hidden field (bots thanked, nothing kept), under 0.8 s dropped, 5 a day per connection. **Matt to check:** the
Zap's Code step routes by signup page; make sure `search-unlock` lands in the Sender group he wants (likely General
site). Nothing has been sent live yet: no real test email was submitted.

## 7. GA4 events

| Event | When | Params |
|---|---|---|
| `site_search_open` | sheet opened | placement |
| `search` | a search settled (1.4 s) or Enter | search_term, source, results |
| `site_search_no_results` | nothing found | search_term |
| `site_search_near_me`, `site_search_locate` | Near me, location asked | precise, ok |
| `site_search_quick` | a trending or near chip | quick |
| `site_search_more_click` | the more results hint | n |
| `search_gift_click` | gift banner | |
| `search_hotel_click` | hotel card | partner stay22, stay, city, search_term, link_url |
| `search_flight_click` | flight card | partner kiwi, city, search_term, link_url |
| `search_car_click` | rental car card | partner getrentacar, city, search_term, link_url |
| `search_decor_click` | decorations banner | |
| `site_search_free_used` | a free search counted | left |
| `search_unlock_offer` | the Get 3 more line shown | where |
| `search_unlock_open` | Get 3 more tapped | where |
| `search_unlock_email` | email unlock done | search_term, bonus, where (results or wall) |
| `search_unlock_error` | unlock failed | error |
| `search_paywall_view` | wall shown | search_term, free, email_offer |
| `search_paywall_click` | wall or counter link | where (wall, counter, signin), used |

Key events: the property is at GA4's 30 key event limit. Suggested to star `search_unlock_email` and a custom
`search_paywall_buy` (`search_paywall_click` where `where` is not `signin`). To make room, candidates named earlier:
`halloween_alert_signup`, `purchase`, `booking_close`. Matt has not chosen. One test `search_paywall_click` came from
Matt's browser during the Dec 16 live check.

## 8. The search dashboard

Claude Data artifact, slug `368d9fe7-b865-4b46-8818-7ead5d3d00a1`
(https://claude.ai/artifact/7jiU2cvBjC2RyzBp3VrNB2). Live queries run through the Cloudflare Developer Platform
connector (`d1_database_query`) on `rally-offers`. Datasets: `kpi`, `daily`, `top`, `noresults`, `unopened` ("Results
nobody opened", last 7 days, top 25), `opened_types`, `opened_pages`, `countries`, `requests`, `live`, `live_hour`.
`search_live` keeps 3 days (about 1 in 200 writes clears older rows). The #1343 fixes came from the `unopened` list.

Not yet on the dashboard: wall views, unlocks and which searches hit the wall (GA4 only; could be logged to D1).

## 9. Lessons and gotchas

- **Commits pushed after a merge are lost.** Three times a fix was pushed to a branch minutes after Matt merged it
  (#1259, #1372, #1384). Before pushing to an open PR, check it is still open; if it merged, carry the commit into the
  next PR and say so.
- **Bump the cache key** (`rtt-ss.internal/vN`) whenever the answer's fields change; stale answers survived deploys at
  v2, v3 and v4. Put every word that changes the answer in the key (the when word was missing until v5).
- **Loader vs sheet.** `SS_LOADER` has no `track`, `used()` or sheet state; a paywall click handler placed there threw
  on every tap and tracked nothing. Sheet behaviour goes in `SS_JS`.
- **Live checks in Chrome**: run `fetch('/rtt/search.json?q=...')` on the site and sanitize output with
  `.replace(/[^A-Za-z0-9 ,;:|/().'&-]/g,'')`, or the tool blocks it as query-string data. The search script loads only
  when search opens; click the search button first, then find `/rtt/ss.<hash>.js` in performance entries.
- **Mocks.** Phone and desktop QA used Playwright on a mock page that serves `SS_JS` and fixed answers (`/tmp/shot` in
  the session, not in the repo): iPhone SE, iPhone 13, Pixel 7, 1366x900, 1280x720, axe-core for WCAG 2.2 AA.
- **CI** fails on main for two old tests (`wkpool` "capped at 3" and the city page vs runHealer diff in `test.mjs`);
  `sitesearch.test.mjs` must pass.
- **Voice rules** for anything a visitor reads: no dashes, no exclamation marks, no emoji, never "magic" or "magical"
  outside the typing line Matt asked for, no "Polar Express" in suggestions (a test enforces it).
- A privacy hook refuses shell reads of `worker/src/index.js` that print email addresses; use the Edit tool there.

## 10. Matt's decisions (Dec 14 to 16)

- Guides and their events first, to drive guide page views.
- Liked the gold gift banner; rejected the compact "Plan your holidays" row; did not want the word "Stay22" shown.
- Hotels for Christmas and New Year's; then flights and rental cars "below hotels"; then flight and car made compact.
- "contact" shows hello@rallytakesthetrain.com; bots and sitemap searches are blocked; "ad free" goes to /ad-free.
- Paywall at 2 free searches for the Christmas Lifetime Pass; Rally's wreath on the wall; email for 3 more, through
  Zapier; offer the email right after the second search.
- Scroll to the first result but keep at least two promos in view.

## 11. Open items

1. Merge #1393 (pull to first result, flight and car side by side).
2. Zapier: route `lead_source=search-unlock` to the right Sender group; then one live test unlock (sends a real lead).
3. GA4: free a key event slot, star `search_unlock_email` (and `search_paywall_buy` if wanted).
4. Live check as a pass holder (only tested on mocks; Matt's browser has no pass).
5. Search accuracy misses in section 4.
6. Watch guide page views against pass sales and unlocks; `SS_FREE` and `SS_BONUS` are one-line changes, and the wall
   can be turned off with `SS_PAYWALL_ON`.
7. Ideas not built: show what is behind the wall ("Houston: 41 events, 12 free") with blurred results; carry the
   search into the pass page and back after buying or signing in; log wall views and unlocks to D1 for the dashboard;
   share-to-unlock with the RALLYFREE4LIFE reward.
