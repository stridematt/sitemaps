# D1 rows read: what was expensive and what changed (Dec 6 2026)

The `rally-events` D1 database read about 6 billion rows a day (35 billion in the 30 days to Dec 6), past the 25 billion
a month the Workers Paid plan includes. Cloudflare's query table (D1 → rally-events → Overview → Queries, sorted by
rows read) showed most of it came from a few queries run on every page view. Rows read were measured on the live
database through the D1 query API, which reports `rows_read` for each query.

## Changes in the `rtt-hreflang` Worker (this repo)

| Query | Before | After | Change |
|---|---|---|---|
| Event card lookup, `lookupCards` in `src/index.js` (`events WHERE slug IN (...)`) | ~31,700 rows a call, ~640M a day | ~3 rows per slug | `ORDER BY slug`. Without it SQLite walked every event page through `pg_kind_place`. |
| Moved event cards (`rtt_slug_fix` joined to `events`) | ~95,000 rows a call | ~2 rows per slug | Two small lookups instead of one join; same rows handed on. |
| Train departures and train tables, `trDb` in `src/trains.js` | ~60,000 calls, 770M rows a day | about 300 refreshes a day | One shared copy in KV (`src/dbcache.js`), refreshed every 5 minutes. |
| Moved city pages, `loadMoves` in `src/index.js` | ~83,000 calls, 380M rows a day | about 600 refreshes a day | Same KV copy, refreshed every 2.5 minutes. |
| "Make a day of it" events near a ride (`TR_DAYOUT_SQL`) | ~66,000 rows a call | ~8,500 | Starts from the places inside the map box (`CROSS JOIN`). Same rows; where more than 300 match (Chicago), which 300 come back was already arbitrary. |

`src/dbcache.js` (`sharedRows`): every copy of the Worker keeps its own copy in memory as before, and on refresh reads
the shared copy from KV (`RTT_ASSETS`, keys `dbc:v1:*`) before asking D1. A failed query is never shared; with no KV
binding (tests) or KV failing, the query simply runs as before. Sold-out flags and city moves can now take up to
about 15 minutes (trains) and 7.5 minutes (moves) to show, against 10 and 5 before.

## Changes in the `rally-social` Worker (dashboard-edited, Dec 6 2026, 14:44 UTC)

Christmas Live's `/api/globe` (cities, the posts/countries/accounts counter, latest videos) and `/api/live` (feeds by
city, hub or organizer) re-ran their queries in every copy of the Worker every 1 to 2 minutes: about 2.2 billion rows a
day. Each answer is now kept once in D1, table `api_cache(k, body, exp)`, for every copy of the Worker: a cached
answer is 1 row read; working it out again (once per 2 minutes for the globe, once a minute per feed) reads ~20,000
and writes 1 row. The globe's key ignores the query string (its answer does not depend on it). Each copy still keeps
its own copy in memory (`MEM`) until the shared one expires. Rows older than a day are deleted now and then. If the
table were missing, the Worker works exactly as before.

- New `rally-social` version: `7d143f8b-f89d-41fa-92e5-f5b659a38fb7`. Previous: `32faeee2-2a66-44f3-827b-9f7cd5fa6dcf`
  (Workers & Pages → rally-social → Deployments → Rollback). `api_cache` can be dropped after a rollback.

## Not code

The `live_thanks` email-matching report (organizer domains against their websites, `LIKE '%...%'`) was run 12 times by
hand on Dec 5-6 and read 445 million rows. Run it once and keep the result rather than re-running it.

## Backups and how to roll back

Taken before any change on Dec 6 2026 (14:30 UTC):

- Git: branch `backup/pre-d1-rows-2026-12-06`, a copy of `main` (commit `07f5819`).
- `rtt-hreflang` live version before this change: `4b378aa1-eb1c-4f5d-a99b-ec60dc0fb163` (deployed Dec 5 22:42 UTC).
  Roll back: Workers & Pages → rtt-hreflang → Deployments → that version → Rollback. Or revert the PR on GitHub.
- `rally-social` live version: `32faeee2-2a66-44f3-827b-9f7cd5fa6dcf` (deployed Dec 5 19:03 UTC).
- D1 `rally-events` Time Travel bookmark: `00000688-00000844-00005139-9cbce46396bc0b281685000fd38572d2`. These
  changes do not touch the database's data or schema; the bookmark is a restore point only.
- The KV copies can be ignored or deleted at any time (keys starting `dbc:v1:`); they expire on their own.

## Database changes (Dec 6 2026, ~15:00 UTC)

- **Planner statistics.** `sqlite_stat1` was empty, so SQLite guessed `pages.kind='event'` (index `pg_kind_place`) was
  selective and walked every event page for lookups through the `events` view. Ran `PRAGMA optimize=0x10002` once
  (stats for 161 indexes); the `rally-events` Worker now runs `PRAGMA optimize` every 6 hours (rally-events PR #14).
  Measured on the live database, before → after: slug lookups 31,708 → 21 rows; `url_norm` lookups 62,847 → 2,327;
  `cc`/`city_slug` lookups 64,522 → 5,594; Christmas Live feeds by hub or organizer ~14,900 → 4–8. No query got worse.
- **Index `pl_latlng ON places(lat, lng)`.** Events near a train ride (`TR_DAYOUT_SQL`): 66,000 → ~1,100 rows
  (1,700 for Chicago). Drop with `DROP INDEX pl_latlng` if ever needed.
- **View `live_thanks_org_report`.** The organizer email-matching report, rewritten to look up each event's own
  organizer URLs instead of comparing every queued email with every URL: 12.7 million → ~1,200 rows a run, same
  numbers. Use `SELECT * FROM live_thanks_org_report` instead of the old WITH c AS ... query.
- **Table `api_cache`** (see rally-social above).
- D1 Time Travel bookmark taken just before the planner statistics and index:
  `00000688-00001778-00005139-ae14330f95466a30820a103af384c0f6`.

Left as is: the hub counts query (~156,000 rows, already shared network-wide every 10 minutes via `rtt_counts_cache`)
and the today/weekend events query (~11,500 rows, ~600 calls a day): about 35 million rows a day together.
