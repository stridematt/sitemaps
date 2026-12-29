# Create Your Christmas (the planner)

Families build their own Christmas plan on rallytakesthetrain.com: they add events, Christmas train rides and
Christmas Eve services, pick their days, then put the plan in their calendar or send it to family. Nothing is sold
and there is no account. The plan lives in the visitor's browser.

Matt's brief (Dec 3 2026): visitors weren't using it, and he wants it to be core to the site. Visitors should be
able to add anything to it and should understand what it is.

## Status

| Version | What | PR | Live |
|---|---|---|---|
| v1 | Squarespace file `rtt-plan-core-1i.js`, loaded only on `/christmas-events/` pages | — | Retired Dec 3 2026 |
| v2 | Runs site-wide from the Worker; Add on every event; no unasked event; How it works | #435 | Merged Dec 3 2026 |
| v2.1 | Plan it for me, guide intro card, December strip, lighter design, accessibility and phone pass | #440 | Merged Dec 4 2026 |
| v2.2 | Christmas near you (location), Watch Christmas live, no navy promo card | #449 | Merged Dec 4 2026 |
| v2.3 | Watch Christmas live opens the visitor's own city | #461 | Merged Dec 4 2026 |
| v2.4 | Add to plan and See event on Christmas Live videos | this PR | Waiting for merge |
| v2.5 | Gifts card in the plan, linked both ways with the gift list | #558 | Merged Dec 4 2026 |
| v2.6 | Wish list in the plan's share link, a day to order gifts by, pre-filled gift ages | #560 | Merged Dec 4 2026 |
| v2.7 | City guides showed only the book in the plan's gift spot | #562 | Merged, then undone the same day: every page routes to the gift page with our Amazon affiliate link |

## Why v1 wasn't used

- It ran only on `/christmas-events/` pages, which are now hidden from Google. The flagship guides
  (`/<state>-events/<city>/best-christmas-activities`), Christmas train pages and Christmas Eve services had no
  planner at all.
- City cards had no Add button, so visitors had to open each event page first.
- It added a random event the visitor never picked ("Rally picked one for you"), then asked them to add "2 more to
  finish it" without explaining what the plan was for.
- Every flagship guide saved its city as `best-christmas-activities`, so guides overwrote each other's cached lists
  and their links broke.

## How it works now

### Files

| File | What |
|---|---|
| `worker/src/plan-core.js` | The planner itself, browser JavaScript kept as one `String.raw` string. Edit it directly. It must contain no backticks and no `${`. |
| `worker/src/plan.js` | Serves the core (`planAsset`), the loader (`PLAN_LOADER`) and the injector (`planInject`). |
| `worker/src/index.js` | `siteDiet()` calls `planInject()` on every page. The v1 loader entry in `SITE_DIET` has `keep = null`, so it is removed everywhere. The `/rtt/plan/` route serves the core. |
| `worker/test/plan.test.mjs` | jsdom tests: the loader, a flagship guide, a services page, a train page, Plan it for me, and the accessibility checks. |

### Loading

1. `siteDiet()` adds `<script id="rtt-plan2">` (the loader, about 3 KB, ES5) before `</body>` on every HTML page. It
   is skipped on `/cart`, `/checkout`, `/commerce`, `/account`, `/config`, `/ad-free`, `/s`, `/api` and `/static`.
   It is added once only.
   **Not on Christmas train pages** (Dec 12 2026, Matt: "hide my Christmas plan on all train pages"): the hub, the
   state guides (`/blog/christmas-train-ride-*`), weekend pages, ride pages and the European and UK train pages
   (`PLAN_OFF_PATHS` in `src/plan.js`) get no loader, so no Add button and no plan bar, even for a parent who has a
   plan. The ride's sticky Get tickets bar sits alone at the bottom of the phone. Ride event pages
   (`/christmas-events/<ride>`) keep the planner.
2. The loader loads the core **only** when there is something to do:
   - event cards (`section.rtt-pe-ride[data-cal]`), an event page (`#rvx`), or a today page (`[data-wk-plan]`);
   - structured-data Events on a Christmas train or Christmas Eve services page (`PLAN_LD_PATHS`);
   - the visitor already has a plan (localStorage `rtt-plan-v1` or the cookie `rtt-plan-c`), so the bar follows
     them across the site;
   - a share or reply link (`?plan=` or `?going=`).
3. The core is served at `/rtt/plan/rtt-plan-core-<hash>.js`. The hash comes from the content (FNV), and the exact
   name is cached for a year. Any older `rtt-plan-core-*.js` name gets the current core with a 5-minute cache, so a
   cached page never breaks. The name must keep `rtt-plan-core`, because the today pages' `wake()` looks for it.
4. The loader keeps v1's **#1 Featured** block unchanged: the paid #1 event of a city, read from the organizer
   backend (Apps Script `plan_featured`). It only runs on pages with event cards.
5. The loader sets `RTT_PLAN_CONFIG` with `email: false` (plans are saved on the device and nothing goes to
   Zapier), the 15 language packs (Squarespace files `rtt-plan-lang6-<lang>.js`) and `ldPaths`.

### Where visitors add things

| Page | How |
|---|---|
| Flagship city guide (explorer rows) | A **+** on each closed row (`.rpl-q`), plus "Add to my plan" inside the opened card |
| Old city page `/christmas-events/<city>` | "Add to my plan" on every card (`cityAdd` is now `direct`; `page` brings back v1) |
| Event page `/christmas-events/<event>` | "Add to my plan" under the facts, and Add in the bar |
| Today page | Its own buttons (`MD_WK_JS`), which wake the core |
| Christmas train page | One button under the title (after `.rtt-ride-tags`), then pick a day (sub-events become dates) |
| Christmas Eve services city page | A button on each church card (`article.c2-card`). Services are matched to the card by `location.name`. A church with several services opens a chooser. |
| Any other services or train page with Events | One button under the H1: Add for a single event, a chooser for several |

Items from structured-data pages use the page path as their key (`/path` or `/path#hash`), so they link back to
that page. Share links and restoring from the cookie re-read the page's structured data (the `ldList` fallback in
`getCity`).

City keys: an old guide is keyed by its slug (`new-york-ny`); any other page is keyed by its path
(`/new-york-events/new-york-city/best-christmas-activities`). See `cityKeyOf()` and `cityUrl()`.

### What visitors see

- **Empty bar.** On pages with events, after the visitor scrolls 500px or 6 seconds pass: "Create Your Christmas ·
  Tap 'Add to my plan' on any event", with **Plan it for me** on guides and **How it works** elsewhere. × hides it
  for 3 days (`rtt-plan-empty-x`).
- **Bar with a plan.** "My Christmas plan · Next: <event>, <day>". It shows on every page once the visitor has a
  plan.
- **Intro card.** On English city guides, just before the guide's first block. It has one line of text, **Plan it
  for me** and **How it works**, and a link to the plan once it has events. It adds no heading to the guide's
  outline.
- **How it works.** Three steps: add what you like, pick your days, take it with you.
- **Plan it for me** (`mode 'build'`). Shown on English guides and event pages with 4 or more events.
  - Visitors choose who's coming (little kids, kids, whole family, date night) and when they're free (this
    weekend, next weekend, weeknights, Christmas week, any day).
  - **More options** opens what they love (the guide's own `data-xf-ty` types) and free-only or indoor-only
    (`data-xf-fl`).
  - Rally picks one event per free day. The first pass takes one of each kind, then the list is filled up to 6.
  - **Not this one** swaps a pick. **Add all** adds each pick on its chosen day.
  - The scoring is in `buildPlan()`.
- **The plan.**
  - Header: "My Christmas plan", then a summary such as "4 events · 3 free · first one in 2 days".
  - The **Your December** strip comes next. Tapping a planned day jumps to its events; tapping an empty day opens
    Plan it for me for that day.
  - Then the events in date order, with day pickers and clash notes, plus the Christmas Eve card.
  - Actions: Save my plan (or Add to my calendar), and Send to someone.
- **Removed in v2:**
  - the random seed event;
  - the "N of 3" goal and its track;
  - the season badges (`CFG.badges = true` turns them back on);
  - the Next event button in the plan;
  - swiping between event pages (`CFG.swipe = true` turns it back on).

### Christmas near you, and Watch Christmas live (v2.2)

The plan (and How it works, on pages without events) has a **Christmas near you** box with one button: **Show events near me**.
- The browser asks for location; it is rounded to 2 decimals (about 1 km), kept on the device (`plan.loc`, 30 days),
  and sent only to the hub's own lookup: `/christmas-events-for-kids/near.json?lat=&lng=` (`worker/src/nearall.js`).
  If the visitor says no, the same lookup runs without coordinates (Cloudflare's approximate location, U.S. only).
- It lists up to 5 events still to come (closest first, from the events database), up to 2 Christmas train rides, and a
  link to the nearest Christmas Eve services guide. Each event and train has a **+**. Items are keyed by their page path.
- The answer is cached in `sessionStorage` for 10 minutes; a returning visitor with a saved location sees the list
  without being asked again.

**Watch Christmas happen live in your city (Dec 4 2026, with PR #456).** The plan's live row opens Christmas Live
on the visitor's own city (`/christmas-live-around-the-world?city=<hub>`), titled "Watch Christmas happen live in
<city>". The city comes from, in order: the Worker's live card on the page they are on (`a.rtt-golive[data-rtt-live-hub]`,
from `livelink.js`), the `live` field of `near.json` after they share their location (or its approximate location),
or the last one seen (`plan.live`, 30 days). With none, it opens the globe. A city 3+ miles away reads
"In Del Mar, 6 mi away". Clicks send `plan_live_click` and the site's own `live_promo_click` with `cta: plan`.
The row also shows in How it works on pages without events.

Under it, plain rows replace the old navy "Are you free Christmas Eve?" card:
**Watch Christmas live** (`/christmas-live-around-the-world`) and, until Christmas, **Christmas Eve with Rally** (the tracker).

English only for now (`nearOn()`); other languages keep the old card and suggestions.
GA4: `plan_near_ask`, `plan_near_granted`, `plan_near_denied`, `plan_near_loaded` (`source`, `n`), `plan_near_click`,
`plan_live_click`. Funnel: `plan_open` → `plan_near_ask` → `plan_near_granted` → `plan_add` with `source: near`.

### On Christmas Live (v2.4, Dec 4 2026)

The globe (rally-social's `embed.js`, not in this repo) shows a card under each video with **Follow on Instagram** and a
link (`.rgm .acts a.pl`) to the video's event page, labelled "Plan a visit", or to its city guide. The loader now
always loads the core on `/christmas-live-around-the-world`, and `liveHook()` watches the card:
- an event link reads **See event** (the planner's translated `see_event`), and an **Add to plan** button goes before it;
- **Add to plan** fetches the event page and adds it from its structured data (`addFromPage`, also `RallyPlan.addPage(url)`),
  keyed by the event slug with its breadcrumb city, exactly as on the event page; tapping again removes it;
- a city-guide link ("See every Christmas event for kids in Cork") is left alone and has no button.
The event page is read as soon as the video shows (not on a save-data connection), so **Add to plan** is instant, and a line under the buttons says when it is on ("Tue, Dec 8 · 4:30 pm"). An event with nothing still to come gets no button. After adding, the line reads "Added. 3 events on your plan." with **See my plan**, which closes the video and opens the plan (the video sits above everything, so the planner's own bar and toasts can't show there).
Each video's event is read from **`/rtt/plan/ev.json?s=<slug>`** (`planEvJson` in `src/plan.js`): one plan item straight
from the events database (`pages`, `page_detail`, `events_v3`, `editions`, `occurrences`, venue or place coordinates), about
300 bytes, cached 10 minutes at the edge. Only if it has nothing (404 or no dates) does the card read the event page (about 1 MB).
With a saved location (Show events near me) the date line adds the distance ("· 12 mi away", under 300 miles).
A **My plan · 4** button in the video's top bar (next to Sound and Share) closes the video and opens the plan.
The card re-renders for every video; the watcher only writes when something changed. GA4: `plan_add` with `source: live`,
and `live_plan_add`. If the event page cannot be read, the button opens the event page instead.

### Languages

v2 strings (bar, How it works, chooser, first-add toast) are in English plus 15 languages: the `EN2` and `I18N2`
blocks in `plan-core.js`. They are used where a language pack has no translation of its own.

Plan it for me and the intro card are **English only for now** (the `EN3` block; `canBuild()` and `introCard()`
check `LANG === 'en'`). The flagship guides are English.

To translate them, add the `EN3` keys per language and remove the `LANG` check.

### Design

- Light theme: cream (`#fdfaf3` and `#fffdf8`), a single green accent (`#24553f`) for main buttons, and dark text
  (`#2b2622`).
- The light overrides are the `#rpl …` rules at the end of the CSS list.
- The `.rpl-intro` rules style the intro card. It sits outside `#rpl`, so its selectors start with `html body`.

### Accessibility and phones (WCAG 2.2 AA target)

- The sheet is `role="dialog" aria-modal="true"` and is labelled by its heading. Focus moves into it, is trapped
  inside, and returns where it was. Escape closes it.
- Choice groups are `role="group"` and labelled by their question. Chips use `aria-pressed`. **More options** uses
  `aria-expanded`.
- `#rpl-live` is a polite status region that lasts across re-renders and announces Rally's picks. The toast is also
  `role="status"`.
- Focus stays in place after More options and after Not this one. The bar's label says what it opens.
- Focus ring: 3px `#172235`.
- Contrast was checked for every pair: text 5.2:1 or more, borders 3.7:1 or more. No text is under 12px.
- Touch screens (`pointer: coarse`) get 44px targets: chips, **+**, ×, skip, day tiles and links.
- Selects and inputs use 16px text, so iPhones don't zoom in.
- Rally's face bobs 3 times and then stops. `prefers-reduced-motion` turns off transitions and the flash.
  `forced-colors` keeps selected states visible.
- Not done yet: an axe or Lighthouse run in a real browser. Run axe in Chrome DevTools on the NYC guide after
  merging.

### Gifts in the plan (v2.5, Dec 4 2026)

The plan and the gift finder both live in the visitor's browser, so they read each other with no backend. English
only, like the gift guides. `RTT_PLAN_CONFIG.gifts = false` turns the card off.

- **Gifts card** (`giftHtml()`, class `rpl-gift`): in the plan under the events, and on the Saved screen. It reads
  the gift list (`rgs_list_v1`) and has four states:
  - `start`: no gifts saved. "Outings planned. Gifts next?" opens the gift finder.
  - `train`: no gifts saved and a train ride on the plan. "A train gift to open on the ride home" opens the hub
    with a train gifts search.
  - `list`: gifts saved. "5 gifts on your list, 2 bought", Open my gift list, and an Amazon cart link for the
    gifts not yet bought (with the Associates disclosure line beside it).
  - `done`: every gift bought. Offers to find another.
- **From the gift list back to the plan** (`planRow()` in `gifts/public/inject.js`): a row in the list shows
  "Your Christmas plan, Next up: <event>, <day>" with Open my plan (`RallyPlan.open()`), or an invitation to
  `/christmas-events-for-kids` when there is no plan.
- **Tracking:** `plan_gift_click` (where: plan or saved; state: start, train, list, done, cart). The click sets
  `sessionStorage.rgs_from = plan`, and every gift event that follows in that visit carries `entry: plan`, so
  searches, saves and Amazon clicks that began in the plan can be counted. `gift_plan_click` (has_plan) counts the
  other direction.

### Gifts, phase 2 (v2.6, Dec 4 2026)

- **One share link.** When the visitor has gifts saved and not yet bought, the plan's share link adds `&gl=` (up to
  12 gifts, in the gift finder's own list encoding) and `&gf=` (who it is for, from `rgs_for_v1`), and the share
  text ends "Plus 3 gift ideas for Emma." The share panel has a ticked switch, "Include my gift list", so the
  sender can leave it out. The person who opens the link sees the plan, then a **Wish list** card ("Gift ideas for
  Emma") that opens the hub with the shared list. `gl` and `gf` are separate from the hub's own `list` and `for`
  so the gift list does not pop open over a shared plan.
- **A day to order gifts by** (`giftDeadlineHtml()`, `RTT_PLAN_CONFIG.giftBy`, default `12-17`). Under the Your
  December strip: "Order gifts by Thu, Dec 17 · 13 days left", then "Order gifts today", then "Cutting it close on
  gifts?" until Christmas Eve. The day is marked on the strip. It promises nothing about delivery: it points at
  Amazon's own "Arrives by" date. Hidden once every saved gift is ticked as bought.
- **Pre-filled ages.** Plan it for me's "who's coming" is kept as `plan.who`. Little kids shows age buttons 1 to 4
  on the Gifts card, kids shows 5 to 10; each opens the hub already searched for that age.
- **Tracking:** `plan_gift_click` gains where `strip` (state before, today, late), `ages` (state = the age) and
  `shared` (state wishlist); `plan_gift_share_toggle` (on).

## Analytics (GA4 events)

**v1 events still sent:** `plan_start`, `plan_add` (now with `kind` and `page_type`), `plan_remove`, `plan_open`,
`plan_save`, `plan_calendar_add`, `plan_calendar_open`, `plan_share*`, `plan_view`, `plan_restore`,
`plan_change_day`, `plan_featured_added`.

**New in v2 and v2.1:**

| Event | When |
|---|---|
| `plan_empty_view` | The empty bar appears |
| `plan_empty_dismiss` | The visitor hides the empty bar |
| `plan_how_open` | How it works opens (`source`: bar, sheet or intro) |
| `plan_pick_open` | The chooser opens (services or a page with several events) |
| `plan_intro_view` | The intro card scrolls into view |
| `plan_intro_click` | The visitor taps a button on the intro card (`action`) |
| `plan_build_open` | Plan it for me opens (`source`) |
| `plan_build_choice` | The visitor changes a choice |
| `plan_build_skip` | The visitor taps Not this one |
| `plan_build_add` | The visitor adds Rally's picks (`n`, `who`) |

`page_type` is one of `guide`, `city`, `event`, `today`, `train`, `services` or `other`.

Useful funnel: `plan_intro_view` → `plan_build_open` → `plan_build_add` → `plan_calendar_add`.

## Change it

1. Edit `worker/src/plan-core.js` (the browser code between the backticks) or `worker/src/plan.js` (loader and
   paths).
2. Run `cd worker && node test/plan.test.mjs`, then the trains and hub tests if you touched `index.js`.
3. To try the branch on the live site before merging: in Chrome, on a site page, fetch
   `https://cdn.jsdelivr.net/gh/stridematt/sitemaps@<commit>/worker/src/plan-core.js` and cut out the text between
   ``String.raw` `` and the final `` `; ``. Then `delete window.RallyPlan`, remove `#rpl`, `.rpl-add`, `.rpl-q` and
   `.rpl-intro`, and add the code as a blob script. For a phone check, do the same inside a 390px-wide same-origin
   iframe.
4. Open a PR. CI runs `plan` with the unit tests and the full Miniflare suite. Matt merges, and Workers Builds
   deploys.

## Next ideas

- Plan it for me and the intro card in the other 15 languages.
- Move past events to a folded "Past" group in the plan.
- An axe or Lighthouse pass in a real browser, then fix whatever it finds.
- A shareable plan page (`/my-christmas-plan`) as a landing page for share links.
