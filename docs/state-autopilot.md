# State autopilot: one state, start to finish, without a page-by-page review

Matt's decisions (Dec 9 2026), which replace the "Matt approves each guide" step in
[state-build-guide.md](state-build-guide.md) for any state run under this runbook:

| Question | Decision |
|---|---|
| What releases a guide for indexing | The automatic gate (section 5) passing. No review. |
| Who splits the state into guides | The agent, from data (section 2). The split is written down, not sent for approval. |
| PRs and SQL | **One PR and one SQL file per state**: every guide, the state guide, suburb cards, new event pages and the merge (redirects). |
| A live check fails after publishing | Noindex that one page, fix it, follow-up PR, release once the gate passes. Everything else stays live. |
| Overlap between our pages | One head search term per page, plus 80% text uniqueness (section 4). |
| Which state next | Highest search traffic on town pages first (section 1). |
| New event pages | Flagship events missing from the site only, at most 3 per guide, every fact from the host's page, always noindex. |

Matt still merges the PR and runs the SQL. Everything else is the agent's. The rest of the standing rules hold
(AGENTS.md, docs/AGENTS.md section 2, state-build-guide section 1): voice, no em or en dashes, no exclamation marks,
no "magic", never claim we visited, never name or age the kids, "no price listed" is not free, event pages are never
indexed, FareHarbor links carry `rallytakesthetrain-usd` and open in a new tab, no Search Console indexing requests,
live checks under 50 requests a minute.

The how (code, file layouts, scripts) is in state-build-guide.md. This file is the order, the decisions and the gate.

---

## 0. Tooling (built Dec 9 2026)

1. **Guarded merge redirects** (`worker/src/index.js`: `guardMerge`, `RTT_GUARDED`, `guideLive`). With one PR the
   Worker deploys the redirects before the guides are published. A state registered with
   `guardMerge("ma", { "<guide path>": ["<town>", ...] }, "massachusetts", "<state guide path>")` 301s a town page (and
   rewrites links to it) only once its guide answers 200 from Squarespace, checked at most every 5 minutes; until then
   the town page keeps serving. Add the state to `GUIDE_STATE_RE` for breadcrumbs and its guides to `VA_GUIDE_NAMES`.
   Test: `worker/test/guardmerge.test.mjs`.
2. **Draft publishing** (`tools/regions/squarespace-publish.js`): `createGuide({..., draft: true})` and
   `createEvent({..., draft: true})` create the post unpublished and return `{ cid, id, publicStatus }` (a draft
   answers 404 to the public). Save every result to `tools/regions/<st>/drafts.json`: the text-posts list endpoint
   answers 405, so those ids are the only handle. After the SQL runs, `RRP.publishAll(drafts)` flips them live and
   reports each page's public status. Republishing an existing post (city flagship cards) stays `republish` or the
   whole-region save in state-build-guide section 13, done after the SQL.
3. **The gate**, `python3 tools/regions/gate.py <st>` with `tools/regions/<st>/gate.json` (format at the top of the
   script): voice, leaks, past events, host facts, data, FareHarbor code, 80% uniqueness of each guide's prose (event
   cards are left out: the state guide reuses region cards by design), the SEO table (head terms, served titles from
   `guideSeo`, H1s), indexing, the merge map, and the phone check (`phone.json`: measured on the drafts where the logged-in admin can open them; otherwise
   the gate runs without it before the PR, and the phone check runs again right after `publishAll`). It exits non-zero on any failure; paste its output in the PR body.

## 1. Pick the state

Rank states by Search Console impressions on their live town pages (the pages the merge will redirect), last 28 days:
Supermetrics `GW`, `sc-domain:rallytakesthetrain.com`, `STANDARD`, fields `page,impressions,clicks`, filter
`page =~ /christmas-events/[a-z-]+-[a-z]{2}/?$`, joined with the live `kind='city'` rows in D1. Skip states already
merged (Virginia, Alabama) and states with an open claim in `docs/agents/claims/`.

Ranking on Dec 9 2026 (impressions, clicks, live town pages):

| State | Impressions | Clicks | Town pages |
|---|---|---|---|
| California | 35,707 | 1,110 | 244 |
| Texas | 18,843 | 548 | 128 |
| Massachusetts | 16,531 | 583 | 88 |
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

Claim it: `docs/agents/claims/<date>-<state>-regions.md`, status updated at every section below.

## 2. Split the state (from data)

List the live town pages with their stored events (state-build-guide section 3 query). Then:

- **City flagships stay.** A state's existing city guides (`/<state>-events/<city>/best-christmas-activities`) keep
  their address. Towns within about 30 minutes of one, with fewer than 8 upcoming events, are **suburbs**: their
  upcoming events become cards on that city guide (section 3) and their pages 301 there.
- **Region guides** for clusters with no flagship: at least 15 upcoming events across the cluster and at least one
  town with search demand (Search Console impressions on its town page or its name in queries). Name the region the
  way people search it: the biggest town first ("Huntsville and North Alabama", "Mobile and the Gulf Coast").
- **The state guide** takes every other town, plus the biggest events from every guide in the state.
- Every live town page lands in exactly one guide. No region under 15 events; fold it into the state guide instead.

Write the split to `docs/<state>-regions.md` (table: guide, address, towns it takes in, why) and carry on.

## 3. Research and build

Per guide, exactly as state-build-guide sections 4 to 9: ledger, host checks, `ev_<key>.py`, `reg_<key>.py`, build,
wk-cities file. Then:

- New event pages (8.2): only a flagship event missing from the site, at most 3 per guide, numbered from the next free
  `RTT-` id (in `<state>-regions.md`), always in `RTT_NOINDEX`.
- Suburb cards on city flagships: `tools/regions/al/suburb_cards.py` pattern (state-build-guide section 13). First check
  the guide doesn't already list the event under another name.
- State guide last (section 12): `pool`, whole-state counts, region finder.
- **Every live event goes on a guide** (Matt, Dec 9 2026, after Massachusetts shipped with 71 of about 200 upcoming
  events). The counts in every title, H1 and weekend page are read from the cards, so an event without a card is missing
  from all of them, and once its town page redirects it is on no indexed page. After the hand-checked cards, run
  `tools/regions/ma/ev_import.py` (cards from the state's live event pages that have no card yet), recheck each host
  page in a browser and record it in `recheck.json` (dropped, carried, no_free), then rebuild. A city flagship gets its
  area's leftovers through `boston_all.py` and `add_cards.py`. The state guide carries cards for its own towns only; its
  counts and its weekend page pool every guide.
- Merge: `<ST>_GUIDES`, guide names, `GUIDE_STATE_RE`, merge SQL, nearby strips pointing at guides.
- **No hold lists.** The guides and weekend pages go into neither `RTT_NOINDEX` nor `FLAGSHIP_HOLD`; the gate is the
  hold. Event pages go into `RTT_NOINDEX`, as always.

## 4. Titles, H1s and descriptions (Supermetrics), and no cannibalizing

The aim is the most clicks this weekend. For every page in the state (each guide, each weekend page, the state guide
and its weekend page, plus the existing city flagships and event pages that already rank):

1. Pull queries for the area (state-build-guide section 7: by query, and by page for the names that already rank),
   last 28 days and last 7 days. The 7-day pull weights what people search this week.
2. **Assign one head term per page** in a table in `<state>-regions.md`: page, head term, its impressions, the page
   that wins it today. Rules:
   - No two pages share a head term. The guide takes the area term ("christmas events huntsville"); its weekend page
     takes the time term ("christmas events this weekend huntsville", "things to do this weekend near me"); the state
     guide takes the state term and leads with no event a region guide leads with.
   - A query an existing page already wins at position 8 or better, with clicks, stays with that page: no new page
     leads with it (`guideSkip`). An event page that ranks with no clicks (position 9 or worse) may be led by a guide.
   - The title uses the place name people type ("Huntsville", not "North Alabama"), the year, and the words that click
     best site-wide (events, activities, things to do, kids, free, and parade or lights only when that intent is 14% or
     more of the area's impressions and still to come).
   - The H1 differs from the title and from every other H1 in the state in its first five words. The guide and its
     weekend page lead with different events (`landmark` and `wkLandmark`).
   - Description: 140 to 158 characters, the headline event and a date, the count of free events, no event that
     another page owns.
3. The gate checks the table against what each page actually serves (state-build-guide 8.3 script, run on the built
   pages).

**Text uniqueness:** every guide and weekend page is at least 80% unique (5-word phrases, the measure
`wkcity.test.mjs` uses) against every other guide and weekend page in the state, the neighboring states' guides, and
the city flagships it borders. Template headings are left out of the measure.

**A week later:** pull query by page for the state. Any query where two of our pages both get impressions is logged in
`<state>-regions.md` and fixed on the weaker page (title, H1, or `guideSkip`) in a small PR.

## 5. The gate (replaces Matt's review)

`gate.py` must pass every line before the PR opens. Each line is a check Matt used to do by eye.

| Check | Passes when |
|---|---|
| Host facts | every card has a host URL, a checked date this week, and its date, time and cost match the ledger; "free" only where the host says free |
| No past events | no card, lede, plan or FAQ names an event that ends before the first publish day |
| No leaks | no other state's name, abbreviation (`, VA`), slug suffix (`-va`) or city in copy, links or data |
| Voice | no em or en dash, no `!`, no "magic"/"magical" outside a proper name, no "we went/visited/saw", no kids' names or ages |
| Template leftovers | no skeleton city, hashtag, placeholder or share caption from another page |
| SEO table | each page serves its assigned title, H1 and description; no shared head term; lengths in range |
| Uniqueness | every pair at least 80% (section 4) |
| Data | every JSON-LD block parses; Event count equals card count; BreadcrumbList is right |
| Links | every internal link answers 200 or is a planned redirect; every FareHarbor link carries `rallytakesthetrain-usd` |
| Indexing | event pages in `RTT_NOINDEX`; guides and weekend pages in no hold list |
| Phone (on the drafts) | at 390px: layout shift 0, no horizontal overflow, no text under 12px (state-build-guide 11.3b) |
| SQL | the dry run passes (`dryrun_sql.py`) and every live town page is in exactly one guide |
| Worker tests | the new and Virginia/Alabama redirect tests pass; no test fails that passes on `main` |

## 6. PR, then after Matt merges

1. One PR for the state: everything above, the gate output in the body, the claim file updated. Merge `origin/main`,
   rerun the tests, confirm `mergeable_state` is `clean`, then send Matt the link and the one SQL command.
2. When Matt says the SQL ran: `publishAll` the drafts (event pages, guides, then city flagship card updates).
3. Wait about 20 minutes (`MOVES` reloads at the edge), then the live check (state-build-guide 11.3 and 11.3b) on every
   guide and weekend page. Open each weekend page twice. Check the redirects (section 13 script).
4. Anything that fails: add that page to `RTT_NOINDEX`, fix it, run the gate, follow-up PR, release once it passes.
   Nothing else waits on it.
5. Report to Matt: the result and links first, then what changed, what was checked live, anything held and why.

## 7. After the state

Update `<state>-regions.md`, the `docs/weekend-cities/` files, and this runbook or state-build-guide with anything
new. Book the one-week Search Console overlap check (section 4) as a scheduled task.
