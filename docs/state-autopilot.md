# State autopilot: one state, start to finish, without a page-by-page review

Matt's decisions (Dec 9 2026), which replace the "Matt approves each guide" step in
[state-build-guide.md](state-build-guide.md) for any state run under this runbook:

| Question | Decision |
|---|---|
| What releases a guide for indexing | The automatic gate (section 6) passing. No review. |
| Who splits the state into guides | The agent, from data (section 2). The split is written down, not sent for approval. |
| PRs and SQL | **One PR and one SQL file per state**: every guide, the state guide, suburb cards, new event pages and the merge (redirects). Small follow-up PRs for fixes found live. |
| How many events | **Every live, upcoming event in the state is a card on a guide** (Matt, Dec 9 2026). Not a shortlist. The state guide carries its own towns' events; its counts and its weekend page cover the whole state. |
| A live check fails after publishing | Noindex that one page, fix it, follow-up PR, release once the gate passes. Everything else stays live. |
| Overlap between our pages | One head search term per page, plus 80% text uniqueness (section 5). |
| Which state next | Highest search traffic on town pages first (section 1). |
| New event pages | Flagship events missing from the site only, at most 3 per guide, every fact from the host's page, always noindex. |

Matt still merges the PRs and runs the SQL. Everything else is the agent's. The rest of the standing rules hold
(AGENTS.md, docs/AGENTS.md section 2, state-build-guide section 1): voice, no em or en dashes, no exclamation marks,
no "magic", never claim we visited, never name or age the kids, "no price listed" is not free, event pages are never
indexed, FareHarbor links carry `rallytakesthetrain-usd` and open in a new tab, no Search Console indexing requests,
live checks under 50 requests a minute.

The how (code, file layouts, scripts) is in state-build-guide.md. This file is the order, the decisions, the gate,
and what each state taught us (section 9). Massachusetts (Dec 9 2026, PRs #942, #944, #948, #953) is the worked
example; every script named here lives in `tools/regions/ma/` unless another folder is given.

---

## The whole run on one page

Each step links to its section. Tick them off in the claim file as you go.

| # | Step | Output | Who |
|---|---|---|---|
| 1 | Rank states, claim the next one | claim file | agent |
| 2 | Split the state from data | `docs/<state>-regions.md` split table | agent |
| 3 | Host checks and hand-built cards for the lead events | `ev_<st>_all.py`, `<st>-notes.md` | agent |
| 4 | **Every remaining live event as a card** (import, browser recheck) | `events_import.json`, `recheck.json` | agent |
| 5 | Region settings, prose, SEO table (Supermetrics) | `reg_<key>.py`, head-term table | agent |
| 6 | Build every guide, city flagship cards, weekend settings, merge map, SQL | `pages/`, `wk-cities/`, `<st>-all.sql` | agent |
| 7 | Gate (everything but phone) | gate output in the PR body | agent |
| 8 | Guides created as **drafts** | `drafts.json` | agent |
| 9 | One PR: merge `origin/main`, tests, `mergeable_state` clean | PR link + one SQL command | agent, then Matt merges and runs SQL |
| 10 | `publishAll` the drafts, save city flagship cards | public status 200 for each | agent |
| 11 | Live check: guides, weekend pages (twice), redirects, state counts | results | agent |
| 12 | Phone check at 390px on every guide and weekend page | `phone.json`, gate 11 of 11 | agent |
| 13 | Report links to Matt; update docs and claim; book the one-week overlap check | message, docs PR | agent |

Rough time for a state of about 90 town pages: research and cards half a day, import and recheck about an hour,
build and gate an hour, live and phone checks about 45 minutes.

---

## 0. Tooling (built Dec 9 2026)

1. **Guarded merge redirects** (`worker/src/index.js`: `guardMerge`, `RTT_GUARDED`, `guideLive`). With one PR the
   Worker deploys the redirects before the guides are published. A state registered with
   `guardMerge("ma", { "<guide path>": ["<town>", ...] }, "massachusetts", "<state guide path>")` 301s a town page (and
   rewrites links to it) only once its guide answers 200, checked at most every 5 minutes; until then the town page
   keeps serving. `guideLive` asks the Squarespace site domain (`rally-takes-the-train-site.squarespace.com`) first,
   with the user-agent `rtt-guard/1`, then www (#948: the own-zone check with no user-agent never saw a 200, and the
   town pages answered 410 for about an hour). Add the state to `GUIDE_STATE_RE` for breadcrumbs and its guides to
   `VA_GUIDE_NAMES`. Tests: `worker/test/guardmerge.test.mjs`, `<st>redirects.test.mjs`.
2. **Draft publishing** (`tools/regions/squarespace-publish.js`): `createGuide({..., draft: true})` and
   `createEvent({..., draft: true})` create the post unpublished and return `{ cid, id, publicStatus }` (a draft
   answers 404 to the public). Save every result to `tools/regions/<st>/drafts.json`: the text-posts list endpoint
   answers 405, so those ids are the only handle. After the SQL runs, `RRP.publishAll(drafts)` flips them live and
   reports each page's public status.
3. **The gate**, `python3 tools/regions/gate.py <st>` with `tools/regions/<st>/gate.json` (format at the top of the
   script). It exits non-zero on any failure; paste its output in the PR body. See section 6.
4. **Every-event import** (Dec 9 2026): `ev_import.py` turns the state's live event pages that have no card into cards;
   `recheck.json` records the browser recheck of each host; `ev_<st>_all.py` loads both; `boston_all.py` does the same
   for a city flagship's leftovers. See section 3b.
5. **Per-card checked date**: `build_region.py` takes `e['checked']` (default: the region's `checked`), so a card
   built from an event page shows the day it was really checked. Virginia and Alabama build byte-identical.

## 1. Pick the state

Rank states by Search Console impressions on their live town pages (the pages the merge will redirect), last 28 days:
Supermetrics `GW`, `sc-domain:rallytakesthetrain.com`, `STANDARD`, fields `page,impressions,clicks`, filter
`page =~ /christmas-events/[a-z-]+-[a-z]{2}/?$`, joined with the live `kind='city'` rows in D1. Skip states already
merged (Virginia, Alabama, Massachusetts) and states with an open claim in `docs/agents/claims/`.

Ranking on Dec 9 2026 (impressions, clicks, live town pages):

| State | Impressions | Clicks | Town pages |
|---|---|---|---|
| California | 35,707 | 1,110 | 244 |
| Texas | 18,843 | 548 | 128 |
| Massachusetts (done Dec 9) | 16,531 | 583 | 88 |
| Illinois | 15,261 | 503 | 108 |
| Florida | 15,004 | 465 | 135 |
| Washington | 12,247 | 429 | 56 |
| Ohio | 11,467 | 318 | 69 |
| Wisconsin | 11,382 | 392 | 42 |
| Colorado | 11,206 | 393 | 45 |
| New York | 9,103 | 338 | 62 |

(Top 5,000 pages by impressions; town pages below that cut count as zero.) A state with more than about 100 town pages
(California, Texas, Florida, Illinois) runs as two or three autopilot passes by part of the state, each its own PR
and SQL, so one PR stays reviewable. Rerun the ranking before each state; traffic moves fast in December.

Claim it: `docs/agents/claims/<date>-<state>.md`, status updated at every section below.

## 2. Split the state (from data)

List the live town pages with their stored events (state-build-guide section 3 query). Count **upcoming** events, not
live pages: `ended_at IS NULL` in D1 does not mean upcoming (Massachusetts had 323 live event pages with no `ended_at`;
114 of them were already over by their own dates). Read the dates off the event pages (section 3b) before sizing guides.

- **City flagships stay.** A state's existing city guides (`/<state>-events/<city>/best-christmas-activities`) keep
  their address. Towns within about 30 minutes of one are **suburbs**: their upcoming events become cards on that
  city guide and their pages 301 there. Watch the guide's size: Boston went from 0.87 MB (40 cards) to 1.04 MB (56).
  Keep a city guide under about 1.5 MB; past that, give the outer suburbs to a region.
- **Region guides** for clusters with no flagship: at least 15 upcoming events across the cluster and at least one
  town with search demand (Search Console impressions on its town page or its name in queries). Name the region the
  way people search it: the biggest town first ("Salem and the North Shore", "Lowell and the Merrimack Valley").
- **The state guide** takes every other town (Worcester, Springfield, the Berkshires, the Cape in Massachusetts),
  plus a few of the biggest events from every guide in the state as its lead cards.
- Every live town page lands in exactly one guide. No region under 15 events; fold it into the state guide instead.

Write the split to `docs/<state>-regions.md` (table: guide, address, towns it takes in, why) and carry on.

## 3. Research and cards

### 3a. The lead events, checked by hand

Per guide, as state-build-guide sections 4 to 9: ledger, host checks, the card list (`ev_<st>_all.py`, one `dict` per
event with `g` = the guide key), `reg_<key>.py`. These are the events the guide leads with, the ones in its picks, day
plans and FAQ. Record every host check in `<st>-notes.md`, including what was left out and why (sold out, not on the
host's page, retail page with no dates). Those exclusions carry into 3b.

- New event pages (8.2): only a flagship event missing from the site, at most 3 per guide, numbered from the next free
  `RTT-` id (in `<state>-regions.md`), always in `RTT_NOINDEX`.
- Before adding a card, check the guide does not already list the event under another name (Vestavia Hills' breakfast
  in Alabama; the Hanover Theatre's A Christmas Carol was filed under both Auburn and Worcester in Massachusetts).

### 3b. Every other live event (do not skip)

The counts in every title, H1, description and weekend page are read from the cards (`wkGuideCounts`, `mdAgendaData`),
not from D1. An event with no card is missing from every count, and once its town page redirects it is on no indexed
page. Massachusetts first shipped with 71 cards for about 200 upcoming events; the state H1 said 70. After this step it
said 180 and the state weekend page went from 56 to 109 events.

1. **Pull the list.** D1: `SELECT slug, path, city_path, title FROM pages WHERE kind='event' AND status='live' AND
   ended_at IS NULL AND city_path LIKE '/<state>-events/%'` (after the merge SQL has run, `city_path` is the guide).
   Before the SQL, map each event's town page to its guide with the split.
2. **Download each event page** from the Squarespace site domain with curl (the shell cannot reach www, but it can reach
   `rally-takes-the-train-site.squarespace.com`), about one a second, into a scratch folder. Also download each guide's
   `?format=json` to see which event pages already have a card (`data-rtt-evp`).
3. **`python3 ev_import.py <html dir> <rows.json> <guides dir>`.** It reads the event page's own parts: the date list
   (`ul.rvx-dl`), the facts (when, where, cost, ages in `ul.rvx-facts`), the pills (tag; Free only from a "Free" pill or
   a cost that starts with Free), the about paragraphs, the parent tip (`.rvx-tip`), the host (`.rvx-by` and the Event's
   `sameAs`), and the day it was checked. It adds nothing the event page does not say. It leaves out: events already
   over by their own dates, Christmas Eve services (their own directory), duplicates of a card already on a guide (same
   host URL and first date, or same name), pages with no host link, and the `SKIP` list copied from the 3a exclusions.
   It fixes the voice on the way (dashes, `!`, "magic" outside a proper name) and writes `events_import.json` and
   `events_left.json` (each left-out page and why).
4. **Recheck every imported host page in a browser** (the built-in browser's `browser_repl`, in its own tab; never a
   tab Matt is using). For each event: open the host URL, read `document.body.innerText`, look for each upcoming date
   (`December 12`, `Dec 12`, `Dec. 12`, `12/12`, `Dec 12th`, `DEC12`), and for "sold out", "cancelled", "postponed" and
   "free". Then sort every event into `recheck.json`:
   - **dropped**: the host contradicts the event page (sold out, a different date, page gone, or the "host" link is a
     news story). Massachusetts: 8 of 120.
   - **no_free**: the host page loaded but no longer says free. The card says "No price listed by the host". (3.)
   - **carried**: the script could not read the page (403, a security check, a booking widget that draws its dates
     later). The card keeps its event page's checked date, shown honestly; the gate allows up to 30 days for these. (21.)
   - everything else is **verified** and checked today. (About 88.)
   Read the context of each "cancelled" hit before dropping: a library calendar page lists other programs (Worcester's
   page said CANCELLED for a video game hour, not our event), and Eventbrite pages say "Sales end soon".
5. `ev_<st>_all.py` appends the imported events (through `recheck()`) to the card list for the region and state
   guides. A city flagship's leftovers go on with `boston_all.py` (the `suburb_cards.py` layout, each card keeping its
   checked date) and `tools/flagship/batch/add_cards.py` (copy the event pages to `/home/claude/evcache/` first; it
   reads their JSON-LD).

### 3c. The state guide

Last (state-build-guide section 12): `pool` (every guide's base, the city flagships included), whole-state counts,
region finder. It carries cards for its own towns' events plus a few lead events from the other guides; its title, H1,
description and weekend page count every guide through `pool`. Its weekend page lists every event in the state on
today and the weekend.

- Merge: `<ST>_GUIDES` through `guardMerge`, guide names, `GUIDE_STATE_RE`, merge SQL, nearby strips pointing at guides.
- The state weekend page lists at most `poolTop` (50) events, but its title, H1, description, summary and FAQ count the
  whole state this weekend (every pool guide, `wkLeave` ones too; `serveWeekend` passes the uncapped merge, Dec 10 2026).
- **No hold lists.** The guides and weekend pages go into neither `RTT_NOINDEX` nor `FLAGSHIP_HOLD`; the gate is the
  hold. Event pages go into `RTT_NOINDEX`, as always.

## 4. Weekend settings

`mk_wk.py` writes `worker/src/wk-cities/<key>-<st>.js` for every guide (register it last in `wk-cities/index.js`, add
the guide to `flagship-pages.js`). What `wkcity.test.mjs` requires, learned the hard way:

- a test file and a `docs/weekend-cities/<key>-<st>.md` per city;
- `intro[1]` between 200 and 700 characters;
- `short` 14 characters or fewer ("South Shore", "Attleboro", not "Southeastern Massachusetts");
- the weekend description leads with an event name that has no " and " in it (a name like "Breakfast with Santa and
  the Grinch" is skipped and the lead falls to the next event; rename the card or pick another `wkLandmark`).

## 5. Titles, H1s and descriptions (Supermetrics), and no cannibalizing

The aim is the most clicks this weekend. For every page in the state (each guide, each weekend page, the state guide
and its weekend page, plus the existing city flagships and event pages that already rank):

1. Pull queries for the area (state-build-guide section 7: by query, and by page for the names that already rank),
   last 28 days and last 7 days. The 7-day pull weights what people search this week.
2. **Assign one head term per page** in a table in `<state>-regions.md`: page, head term, its impressions, the page
   that wins it today. Rules:
   - No two pages share a head term. The guide takes the area term ("christmas events salem"); its weekend page
     takes the time term ("christmas events this weekend salem"); the state guide takes the state term and leads with
     no event a region guide leads with.
   - A query an existing page already wins at position 8 or better, with clicks, stays with that page: no new page
     leads with it (`guideSkip`). An event page that ranks with no clicks (position 9 or worse) may be led by a guide.
   - The title uses the place name people type ("Salem", "Lowell", "Attleboro", not "North Shore" or "Southeastern
     Massachusetts"), the year, and the words that click best site-wide (events, activities, things to do, kids, free,
     and parade or lights only when that intent is 14% or more of the area's impressions and still to come).
   - The H1 differs from the title and from every other H1 in the state in its first five words. The guide and its
     weekend page lead with different events (`landmark` and `wkLandmark`).
   - Description: 140 to 158 characters, the headline event and a date, the count of free events, no event that
     another page owns.
3. The gate checks the table against what each page actually serves.

**Text uniqueness:** every guide and weekend page is at least 80% unique (5-word phrases) against every other guide
and weekend page in the state, the neighboring states' guides, and the city flagships it borders. Cards are left out
of the measure (the state guide reuses region cards by design). Template lines repeat across guides, so vary the
`HOW`, `LEDE` and `BIG_P` lines and the train FAQs per guide from the start; Massachusetts failed at 74% until they
were rewritten.

**A week later:** pull query by page for the state. Any query where two of our pages both get impressions is logged in
`<state>-regions.md` and fixed on the weaker page (title, H1, or `guideSkip`) in a small PR.

## 6. The gate (replaces Matt's review)

`gate.py` must pass every line before the PR opens, except the phone check, which runs on the live pages after
publishing. Each line is a check Matt used to do by eye.

| Check | Passes when |
|---|---|
| Host facts | every card has a host URL and a checked date within 7 days (30 for slugs on the state's `recheck.json` carried list, `"recheck"` in `gate.json`) |
| No past events | no card ends before the first publish day (`publish_day` in `gate.json`) |
| No leaks | no other state's name, abbreviation (`, VA`), slug suffix (`-va`) or city in copy, links or data |
| Voice | no em or en dash, no `!`, no "magic"/"magical" outside a proper name (`allow_magic` in `gate.json`: an event name, and the host's own company name if the card names it), no "we went/visited/saw", no kids' names or ages |
| Data | every JSON-LD block parses; at least one Event per card; BreadcrumbList present |
| FareHarbor | every FareHarbor link carries `rallytakesthetrain-usd` |
| Uniqueness | every pair of guides at least 80% (section 5) |
| SEO table | each page serves its assigned title and H1; no shared head term; lengths in range |
| Indexing | event pages in `RTT_NOINDEX`; guides and weekend pages in no hold list |
| Merge map | every live town page is in exactly one guide |
| Phone | `phone.json` from the 390px check (section 7 step 6) |

Also before the PR: the SQL dry run (`dryrun_sql.py`), and the Worker tests (the state's redirect test, `guardmerge`,
`varedirects`, `alredirects`, `wkcity`). Tests that also fail on `main` (bell, evmove, heal, moves, pageswr, sqsp,
viator, lightframe on Dec 9) are not yours; say so in the PR.

## 7. PR, then after Matt merges

1. **Drafts first.** Create every guide and new event page as a draft (`createGuide`/`createEvent` with `draft: true`)
   from the admin tab, loading `squarespace-publish.js` from GitHub raw at the branch's SHA. Save `drafts.json`.
2. **One PR** for the state: everything above, the gate output in the body, the claim file updated. Merge
   `origin/main`, rerun the tests, confirm `mergeable_state` is `clean` (or explain `unstable`: checks still running
   or failing on main too), then send Matt the link and the one SQL command:
   `cd ~/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/regions/<st>/<st>-all.sql --yes`
3. **When Matt says the SQL ran:** confirm it landed (D1: no live town pages left for the state, every guide row live),
   then `RRP.publishAll(drafts)` and check each `publicStatus` is 200. Then the city flagship cards: fetch the post
   through the content API, check the stored block equals the file at the last saved SHA, back it up to IndexedDB
   (`rtt-sqsp-sync`, store `backups`), save the new block, and commit the new file in a small PR.
4. **Check the Worker deployed.** GitHub's `worker.yml` runs are tests only and get cancelled when merges pile up;
   Workers Builds deploys on its own. Proof of a deploy is behavior: the state's weekend pages serving its own
   settings, the redirects answering 301.
5. **Live check** (state-build-guide 11.3) on every guide and weekend page, from a tab on www. Open each weekend page
   twice. Check the redirects (a few towns from each guide, the state's `/christmas-events/<state>` page): each should
   land on its guide. A 410 means `guideLive` did not see the guide (section 0.1). Check the state guide's H1 and its
   weekend page count the whole state (compare with the guides' own counts).
   - Pages are cached at the edge by build, day and the counts version (`healed()`): a saved guide can serve the old copy
     for up to about 20 minutes, until a deploy or the counts version moves. Wait; do not chase it.
   - In Chrome, a long loop of fetches stalls `javascript_tool` (45 s limit): start it as a background promise that
     writes to `window`, then read the result in later calls.
6. **Phone check** (state-build-guide 11.3b) on every guide and weekend page at 390px: CLS under 0.1, nothing wider than
   the screen, no text under 12px. Run it as a background promise too, and scroll with `setTimeout`, not
   `requestAnimationFrame` (a background tab throttles animation frames; one page took 4 minutes). Write `phone.json`
   and rerun the gate.
7. **Anything that fails:** add that page to `RTT_NOINDEX`, fix it, run the gate, follow-up PR, release once it passes.
   Nothing else waits on it.
8. **Report to Matt:** the result and every URL first (each guide and its `/this-weekend`), then what changed, what was
   checked live, anything held and why.

## 8. After the state

Update `<state>-regions.md` (status table), the `docs/weekend-cities/` files, the claim file (status: done), and this
runbook or state-build-guide with anything new. Book the one-week Search Console overlap check (section 5) as a
scheduled task.

## 9. Learnings (Massachusetts, Dec 9 2026)

What went wrong or took longer than it should, and the rule that came out of it. Each is already written into the
sections above.

| What happened | Rule now |
|---|---|
| The guides went live with 71 hand-picked cards; the state H1 said 70 events while the site had about 200 upcoming in the state. Matt caught it. | Every live, upcoming event is a card on a guide (3b). Check the state H1 against D1 before calling a state done. |
| 114 of the 323 "live, not ended" event pages were already over. | Count upcoming by the event page's own dates, never by `ended_at IS NULL` (2, 3b). |
| After the SQL ran, the town pages answered 410 for about an hour: the guarded redirect's check of the guide (own-zone fetch, no user-agent) never got a 200. | `guideLive` asks the Squarespace domain with `rtt-guard/1` first (#948). The live check tries real town URLs right after publishing (7.5). |
| Event pages imported from the database had been checked on their hosts two to three weeks earlier; 8 of 120 had since sold out, moved or vanished. | Recheck every imported host page in a browser; drop, carry or mark no-free in `recheck.json` (3b.4). |
| A host-check script's "cancelled" hits were mostly other events on the same calendar page. | Read the hit's context before dropping. |
| The built-in browser's script limit is about 50 seconds; slow pages and denied sites stopped loops halfway. | Mark each item before opening it, keep a 25 to 30 second budget per call, and rerun the same loop until it is done. |
| `wkcity.test.mjs` failed on `short`, `intro[1]` length and an " and " in the lead event's name. | Section 4 checklist. |
| Uniqueness failed at 74% because the guides shared template lines. | Vary `HOW`, `LEDE`, `BIG_P` and the train FAQs per guide from the start (5). |
| Saved guides kept serving old cards for about 20 minutes. | The edge cache key changes with a deploy or the counts version; wait before the live check (7.5). |
| GitHub showed the state PR's Worker run as cancelled. | That run is tests; Workers Builds deploys. Prove the deploy by behavior (7.4). |
| The phone check crawled in a background tab. | Scroll with `setTimeout` (7.6). |
| Pages kept their own "magic" proper names (Making Magic Holiday Party, Making Magic Character Performers). | Add the exact names to `allow_magic`; never reword a proper name. |
| A Hingham card's "host" link was a news story. | Only the organizer's own page counts as the host; a news story means drop or find the host. |

Open after Massachusetts (Dec 9): the Boston guide measured CLS 0.10 on the phone check (one 0.06 shift about 3,700px
down), and the state guide shows an 11px `rtt-wkx__k` label. Both are small follow-ups.

### California pass 1 (Dec 9 2026)

- **Put the merge SQL before the region SQL in the state's one file.** A region guide that reuses a town's place
  (Long Beach, Chula Vista: the town page `/christmas-events/long-beach-ca` and the guide share `US-CA/long-beach`) is
  skipped by `INSERT OR IGNORE` while the town page is still live, because `pg_one_live_city` allows one live city page
  per place. The guide then has no `pages` row and its weekend page answers 404. Merge first (town gone), then insert the
  guide row. Check after the SQL: `SELECT slug FROM pages WHERE path LIKE '/<state>-events/%' AND status='live'` should
  list every guide.
- **`createGuide({draft: true})` did not keep drafts.** The posts came out published, and PUTs back to draft were
  reverted to published within a minute or two. Create guide posts after the merge and SQL, published.
- **A stale `window.RRP`** from an earlier load in the same tab keeps the old functions. Load the helper fresh
  (`delete window.RRP`) at the commit you are publishing from.

## 10. Learnings (Washington, Dec 9 2026)

| What happened | Rule now |
|---|---|
| `-wa` is both Washington State and Western Australia (`perth-wa`, `mandurah-wa`, `bunbury-wa`, place `AU-WA`); `rfLiveCities` matched by suffix only, so Washington guides would have offered Perth's Christmas Live videos. | Select a state's town pages by `place_id LIKE 'US-<ST>/%'`, not by slug suffix; `rfLiveCities` leaves Western Australia out of `-wa`; the redirect test checks foreign look-alikes stay put (`waredirects.test.mjs`). |
| The importer's duplicate rule (same host link and first date) dropped Leavenworth's Village of Lights as a copy of Christmastown at the Festhalle, a different event on the same Chamber page. | Read `events_left.json` for "already on a guide" and restore real events by hand (`wa/ev_extra.py`). |
| The voice filter turned the band "Magical Strings" into "Festive Strings". | Restore proper names after import and list them in `allow_magic`. |
| A city guide already carried a suburb's headline events (Seattle had Snowflake Lane and Garden d'Lights), so the importer skipped them and the new region had no lead. | Reuse those cards on the region guide too; the weekend pool keeps each event once. |
| An event page carried only its first night (Garden d'Lights). | Build that card from the host's page. |
| A street name with a state in it (E Indiana Ave) failed the leak check. | `gate.py` ignores a state name followed by a street word. |
| Downloading 287 event pages at the shared 8-a-minute budget took about 40 minutes. | Start the download first and do the Search Console and split work while it runs. |

## 11. Learnings (Illinois pass 1, Dec 9 2026)

| What happened | Rule now |
|---|---|
| The session's permission check refused a bulk download of 531 event bodies at one a second and in a background loop; Matt approved it at about 10 a minute, run in the foreground in chunks of about 85. | Ask before a bulk download, run it in the foreground at about 10 a minute, and do the split and Search Console work first. If a fetch is refused at that pace, stop and report. |
| 123 of 271 host pages could not be read by a plain fetch (403s, park district booking systems, calendars, PDFs). | `il/host_fetch.py` records each page's status, the upcoming dates it prints and the context of "sold out" and "cancel" hits in `host_checks.json`; a browser pass covers the lead events and the pages that loaded without the dates. The rest are carried. |
| A play title ("Yes, Virginia, There Is a Santa Claus"), a park (Maine Park) and a school (Washington Elementary) failed the leak check. | `gate.json` `allow_names`: exact proper names removed before the state-name check (`gate.py`). |
| A host's own "in the heart of" phrase came through in a card body. | A small `_FIX` list in the state's `ev_<st>_all.py` rewrites the sentence; the gate's voice check catches it. |
| Chicago's stored guide was 1.66 MB before any suburb cards. | Check each city guide's stored size first (`?format=json` body); a guide past 1.5 MB takes no suburbs. |

## 12. Learnings (Tennessee, Dec 9 2026)

| What happened | Rule now |
|---|---|
| A planned region (Murfreesboro and Lebanon) had 15 upcoming events before the host recheck and 14 after it (a host page was gone). | Size regions after the recheck, not before; a cluster that falls under the floor goes to its nearest city guide or the state guide. |
| Three states share the 60-a-minute site limit, so the downloads ran at one every 12 seconds (118 pages in about 26 minutes). | Start the download first and do the Search Console pulls and the split while it runs. |
| WA and IL shipped no D1 card fixes, and `mk_fix_region.py` writes `lat=None` for imported cards with no coordinates. | For imported cards, write only the free-flag SQL from `recheck.json` (`no_free` to NULL, a host's "Free" to 1), as Pennsylvania did. |
| A Chattanooga card is a Georgia venue (Rock City on Lookout Mountain). | A card can carry its own `st`; `build_region.py` uses it for the address and the Event's `addressRegion`. |
| Two event pages for one parade (Oak Ridge) slipped past the importer's duplicate rule (different host link and slug). | Compare new cards with the city guide's card ids by name words before building (`tools/regions/tn` notes). |
| `recheck_hosts.py` slept 1.5 s between hosts. | `RTT_HOST_SLEEP=3` when several states run at once. |
## 13. Learnings (Michigan pass 1, Dec 9 2026)

| What happened | Rule now |
|---|---|
| `gate.py` wrote its Search Console harness to one shared `/tmp/gate_seo.mjs`, and another state's agent had just written it with its own worktree's paths, so a gate could judge one state's titles with another branch's Worker. | The harness is `/tmp/gate_seo_<st>.mjs`, one per state. |
| A guide's description named a minor event instead of its landmark: the builder tries the long "in and near" lead first, a long landmark name ("The Big, Bright Light Show in Rochester") did not fit beside it, and a shorter name won the tie. | Keep `landmark.name` short, the way people search it ("Rochester Light Show"), and check the description with the `guideSeo` harness before the gate. |
| One county had 7 upcoming events after the recheck. | Fold it into its neighbor's region (Macomb into Oakland) rather than waiting for the state guide, when the two are one drive. |
| A town page (`dearborn-heights-mi`) had no `place_id`. | List town pages by path suffix too, then check each against the state. |
| Two cards D1 stored as free listed no price or a $0 to $5 ticket. | Compare every non-free card with `editions.is_free` and NULL the flag in the state SQL, not only the recheck's `no_free` list. |
## 14. Learnings (Colorado, Dec 9 2026)

| What happened | Rule now |
|---|---|
| "-co" is both Colorado and Colombia (`/christmas-events/navidad-es-cultura-bogota-co`). | Select a state's pages by `place_id LIKE 'US-<ST>/%'` plus the named town pages; `rfLiveCities` leaves Colombian cities out of "-co"; the redirect test checks Colombian pages stay put (`coredirects.test.mjs`). |
| Two town pages (Colorado Springs, Woodland Park) had no `place_id`, so a `place_id` query missed the state's most searched town page. | List town pages by path too (`/christmas-events/%-<st>` minus the foreign look-alikes) and compare the two lists. |
| The importer dropped the Longmont parade (its event page had no about text) and two events that share a host page and first date with another card. | Read `events_left.json` for "missing town, text or host link" and "already on a guide", and restore real events in `ev_extra.py` (write the text from the host). |
| The same event had two event pages (the town's and the chamber's). | Scan the cards for the same town, first date and name words before building (`_DUP` in `ev_co_all.py`). |
| A card's host link was a FareHarbor booking page without the affiliate code. | `ev_co_all.py` adds the code to every FareHarbor host link; the gate's FareHarbor check catches the rest. |

## 15. Learnings (Wisconsin pass 1, Dec 10 2026)

| What happened | Rule now |
|---|---|
| The live guides counted two more free events than the build: the free fix set `editions.is_free` only, and the Worker reads `page_detail.is_free` (the `events` view). | A no_free card needs `UPDATE page_detail SET is_free=NULL ...` as well as the editions line (Pennsylvania's file has both). |
| A weekend `short` of "Madison" failed the North Alabama test: Madison, Alabama is in that page's FAQ. | Run every `wk-city-*` test before the PR, and pick a `short` no other weekend page uses as a town ("Madison area"). |
| The built-in browser's script context and tabs are shared with other agents: a tab variable and the helper were replaced mid-run. | Open your own tab, use prefixed variable names, and reload the helper in your tab before each write. |

## 16. Learnings (Maryland, Dec 10 2026)

| What happened | Rule now |
|---|---|
| "-md" is also Moldova. | `rfLiveCities` leaves Moldovan hubs out of "-md" (`MD_MOL`); `mdredirects.test.mjs` checks it. |
| The Baltimore city guide already carried the suburbs' headline events (Merriweather, the Eastport parade, the Timonium lights), so the importer skipped them and two regions had no lead. | Import those cards again with an empty guides folder (`events_extra.json`) and reuse them, as Washington did. |
| `ev_import_state.py` names its left-out file by replacing "events_import" in `--out`: an `--out` without that word overwrote the output with the left-out list. | Always pass an `--out` path ending in `events_import.json` (a scratch folder for extra runs). |
| Event pages cut their first sentence at an abbreviation (Dr. Seuss, Mr. and Mrs. Claus, Robert E. Parilla), and builders cut FAQ tips at "Mrs.". | Scan bodies for a lowercase or mid-sentence start and tips whose first sentence ends in an abbreviation (`_FIRST` in `ev_md_all.py`). |
| A weekend `seo` name of two places ("Bethesda and Rockville") made the title drop its count; a two-word landmark built from a generic name ("Kahler Hall Brunch with Santa") lost its place words in the description. | One place in `seo`; check every weekend test before the gate. |
## 17. Learnings (Missouri, Dec 10 2026)

| What happened | Rule now |
|---|---|
| The state guide's description said "All 144 Christmas events in this city" and its weekend breadcrumb said "this city": the post title was "Missouri Christmas Events for Kids ...", and the Worker (`mdCity`) reads the place from "Christmas Events in <place> ...". | A state guide's post title starts "Christmas Events in <State> for Kids, Families and Couples (2026)" (as Virginia and Alabama). |
| The state guide showed "More on this weekend in Lee's Summit": `wkCallout` puts a weekend box on the page a wk-cities file names as `state`, and both Missouri files named the state guide. | `state` in wk-cities is the old state page (`/christmas-events/<state>`), never the state guide. Massachusetts has the same setting. |

## 18. Learnings (Ohio, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Two planned regions (Dayton, Toledo) passed the 15-event floor on the import count but not by the weekend: six Dayton cards were library hours ending December 10 or 11. | Size a region by the events still to come on the first weekend after publishing, not on the import day. |
| A host link was a Santa sign-up page, not the event's own page (Woodland Lights), so the free check found no "free". | Read what the host link actually is before marking no_free; a page about another part of the event is carried. |
| A reused lead event's page carried only its first date (WinterFest at Kings Island), so the importer called it over. | Leave such a page off the state guide rather than guess its dates; fix the event page in its own pass. |
| City guides filed every new suburb card under "Beyond Cleveland" on the weekend page. | Add areas for the suburbs to the city's `wk-cities` file (before the fallback, appended to `order`) and rerun its test. |
| Pass 2 moved towns from the live state guide to two new region guides; with plain `guardMerge` their town pages would have answered 410 between the deploy and the publish. | `RTT_GUARD_FALLBACK[newGuide] = oldGuide` in `worker/src/index.js`: a guarded town goes to the old guide until the new one answers 200 (`ohredirects.test.mjs`). |

## 19. Learnings (Minnesota, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Four live event pages, Bentleyville among them (2,331 impressions, the state's most searched event page), had `city_path` NULL, so the town-page query missed them. | Also list live, not-ended event pages by slug suffix (`%-<st>`) with `city_path` NULL or outside the state; add them to `rows.json` under the town they belong to, and point them at their guide in the SQL. |
| The Saint Paul weekend test requires the fallback area ("Beyond Saint Paul") to stay last. | New suburb areas go into `order` before the fallback, not after it. |
| The importer renamed "Magic of Lights" to "Wonder of Lights". | Restore the proper name in `ev_<st>_all.py` and add it to `allow_magic`. |

## 20. Learnings (Indiana, Dec 10 2026)

| What happened | Rule now |
|---|---|
| "-in" is also India (`mumbai-in`, `new-delhi-in`, place `IN/...`). | List towns by `place_id LIKE 'US-IN/%'`; `rfLiveCities` leaves Indian cities out of "-in" (`IN_IND`); `inredirects.test.mjs` checks Indian pages stay put. |
| A region name of 44 characters ("Clarksville, New Albany and Southern Indiana") made the guide heading fall back to the old form (`mdCity` reads at most about 40). | Keep a region's `name`/`inName` to 40 characters or fewer ("Clarksville and Southern Indiana"). |
| Two landmarks never reached the description: "Wild Lights at the Fort Wayne Zoo" did not fit beside the long "in and near" lead, and "Carmel Christkindlmarkt" is on the Indianapolis weekend FAQ (leak check). | Check the description with the `guideSeo` harness; use a short searched form ("Fort Wayne Zoo Wild Lights", "Carmel’s Christkindlmarkt"). |
| `build_region.py ... | head -1` killed the build by SIGPIPE before it wrote the page; the gate then judged stale pages. | Never pipe the build into `head`; log to a file and read it. |
| A state with two time zones (Northwest Indiana and Evansville on Central). | A card can carry its own `tz` and `off` (`build_region.py`); other states build byte-identical. |
| Derby Dinner Playhouse shows were on the Louisville guide and on event pages, all sold out. | Read the recheck's "sold out" context for every reused card too, not only the imported ones. |

## 21. Learnings (Wisconsin pass 2, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Five pass 1 town pages were marked live again in D1 hours after the merge SQL ran (no events on them). | Before a later pass, list the state's live town pages again and set any that came back to gone in that pass's SQL. |
| `gate.py` compared a later pass's guide with itself when its folder was in `compare_dirs`. | `gate.py` skips the pages it is gating when it walks `compare_dirs`, so a pass can compare with the state's earlier guides in the same folder. |
| A state guide's reused region cards had been carried (not read) in pass 1, so they failed the 7-day check a day later. | Recheck the reused cards' hosts in the state pass too and date only those. |

## 22. Learnings (Texas finish, Dec 10 2026)

| What happened | Rule now |
|---|---|
| A guide named "New Braunfels, San Marcos and the Hill Country" (46 characters) lost its H1 and title pattern: `mdCity` reads the place from "Christmas Events in <place> ..." up to 40 characters. | Keep a guide's name at 40 characters or fewer; the `wk-city` test's "guide heading" check catches it. |
| A Santa event as `landmark` never led the description: `mdTopPicks` keeps one event per kind (one Santa, one parade, one Nutcracker), and a higher-scoring Santa card took the slot. | Pick a landmark that is the only one of its kind on the guide, or accept the description's lead (check with the gate's `guideSeo` harness). |
| A weekend lead whose card name has "&" ("Sights &amp; Sounds") was cut at the ampersand ("not Sounds"), like the " and " rule in section 4. | Pick a `wkLandmark` whose card name has no "&" and no " and ". |
| Range-only event pages (no date list) whose Event data carried only the first days were read as over (Concho Christmas Celebration, Christmas Around the World). | Read `events_left.json` "over" rows against D1 `page_detail.end_date`; restore them from the facts line (`tx/fin/ev_extra.py`). |
| Pass 1's SQL left three town pages live in D1 (Ennis, Sachse, University Park) though the Worker already redirected them. | Before a state's last pass, list live town pages by path and close any stragglers in its merge SQL. |

## 23. Learnings (Georgia, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Two region names over 40 characters ("Roswell, Alpharetta and North Metro Atlanta") made the guide's main heading fall back to "Christmas Events for Kids in ..." (`mdCity` reads at most 40 characters); the weekend test caught it. | Keep a guide's `name` (and `inName`) at 40 characters or fewer: three towns ("Roswell, Alpharetta and Cumming") rather than a long area name. |
| The guide description names one event of each kind (one parade, one Nutcracker): the Cumming parade landmark lost the parade slot to Alpharetta's higher-scoring parade, so neither the landmark nor its rival led. | When two parades share a guide, make the higher-scoring one the guide's `landmark` and give the other to the weekend page (`wkLandmark`); check with the `guideSeo` harness. |
| Two no_free cards still said "free to watch" in their body text. | After the recheck, scan no_free cards' bodies and tips for "free" and fix them in `ev_<st>_all.py`. |
## 23. Learnings (Pennsylvania pass 2, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Two town pages pass 1 had set `gone` (Abington, Havertown) were `live` again in D1 the next day (seen_at 20:17 UTC), set by something other than our SQL. | List the live town pages again before the next pass and set any such row gone again in that pass's SQL; the `guardMerge` block still 301s them. |
| A flagship missing from the site (Hershey Sweet Lights) no longer exists: its operator closed it and sold the displays. | Before adding a new event page, confirm the event runs this year on its operator's page; a news or social result that says it closed ends it. |
| Parallel states picked new event numbers from the same "next free" line. | Use a block of your own above the highest in D1 (`SELECT max(event_id) FROM events_v3 WHERE event_id LIKE 'RTT-0099%'`) and the numbers in the other worktrees, and record it in `<state>-regions.md`. |


## 24. Learnings (Michigan pass 2, Dec 10 2026)

| What happened | Rule now |
|---|---|
| A town page's events sat in two places: `byron-mi` is Byron in Shiawassee County (near Flint), but it also listed an event in Byron Center, a Grand Rapids suburb. | Check each town page's ZIP before mapping it to a guide, and point a stray event at its own guide in the SQL. |
| Eight pass 1 town pages were 'gone' after the SQL and live again the next day (`seen_at` 20:17 UTC), with no events on them. | Before a later pass, list the state's live town pages again, including the earlier passes' towns; set any that came back to 'gone' in the new SQL. |
| A pass adds its own recheck file; the gate read one. | `gate.json` `recheck` takes a list of files (`["recheck.json", "p2/recheck.json"]`). |
| The state guide's description named two small events instead of its landmark: "Christmas at Crossroads Village" with the "across Michigan" lead left no room for a second name. | Use the searched short form ("Crossroads Village Christmas") and check with the `guideSeo` harness. |

## 24. Learnings (Illinois pass 2, Dec 10 2026)

| What happened | Rule now |
|---|---|
| 15 live event pages with Chicagoland slugs had `city_path` NULL; ten of them answered 404 on Squarespace (D1 rows with no post). | Download the orphans before counting them: a 404 is not an event; only the ones that load become cards (on their region guide). |
| "-il" is also Israel (Nazareth, Jerusalem, Haifa event pages). | `rfLiveCities` leaves Israeli cities out of "-il" (`IL_ISR`); `ilredirects.test.mjs` checks it. |
| Library programs that print no price still said "It is free" in their imported text. | A no_free card drops its "is free" sentence (`_FREE_SENT` in `il/ev_il_all.py`). |
| Rebuilding a pass 1 guide for a few added cards brought back cards that were already over, and their pass 1 carried checks. | Filter a rebuilt guide's cards by the publish day, and gate with the union of both passes' carried lists (`recheck_gate.json`). |

## 25. Learnings (Louisiana, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Many event pages' about text continued the page's own opening line ("Seven stickers fills the activity card", "It runs on Saturdays"), so cards began mid-thought. | Read each event page's `rvx-sub` (save it, `la/subs.json`) and put it back in front of the body when the body does not start with it (`ev_la_all.py`). |
| A host page answered 403 to the plain fetch, and the tourism listing read through Firecrawl showed the lead event had moved a week (Twinkle on the Tchefuncte, December 12 to 19). | Read the 403 hosts of every lead and weekend-lead event another way (browser or one Firecrawl scrape each) before writing day plans; fix the card, D1 dates and the prose. |
| `host_fetch.py` keeps only the first three "free" hits on a page, all of them site navigation ("Free Visitor's Guide") on a long calendar page; the event's own "Free to attend" came later. | Before marking a calendar-page card no_free, search the page for the event's own line. |
| A region lost its last free card to the recheck, and `build_region.py` stops with no free card. | Keep at least one host-verified free card per region guide, or change the builder for a guide with none. |
| "Entry is free" on a parade page meant free for floats, not spectators. | Read what "free" refers to; a parade with no spectator price is "No price listed". |

## 26. Learnings (Connecticut, Dec 10 2026)

| What happened | Rule now |
|---|---|
| Nine event pages (Mystic, Hartford, the Shore Line Trolley Museum, Winterfair New Haven, the Holiday Wish Express) gave the same CTvisit article about Mystic as their "host"; the recheck read that article and found nothing. | Group `host_checks.json` by host URL: one URL shared by unrelated events is a bad link. Find each organizer's own page (`_FIX` in `ct/ev_ct_all.py`) or drop the card. |
| Eight Connecticut event pages (Mystic, Stonington, Groton) were filed under a Rhode Island town page (`westerly-ri`), so the town-page query missed them. | Also list live event pages by slug suffix whose `city_path` is another state's page; move them to the guide in the state SQL. |
| The importer's duplicate rule (same host link and first date) dropped two Shops at Yale events that share one holiday page with a third. | Rerun the importer for each such slug alone (a one-row `rows.json`, empty guides folder) and add it to `events_extra.json`. |
| A card name with a parenthesis ("The Nutcracker (New Haven Ballet)") lost the part in brackets in the weekend description, so the lead test failed. | Name cards without brackets ("The Nutcracker by New Haven Ballet") when they lead a page. |

