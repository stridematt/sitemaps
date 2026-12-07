# Christmas Eve services database (D1 `rally-events`, tables `ce_*`)

**Start here:** [docs/christmas-eve-services-system.md](../../docs/christmas-eve-services-system.md) explains the whole flow
(hub, country, state, city, church), how to add a city, a church page or videos, and how to audit the result
(`tools/ce/audit/flow_audit.js`). This file is the reference for the tables and the build scripts.

One place for every church, service time, source and livestream, so pages, schema, counts and sitemaps all read the
same rows and a city can be rebuilt from data instead of hand-edited HTML.

| File | What it is |
|---|---|
| `schema.sql` | The tables and two views (`ce_city_counts`, `ce_church_schedule`). Run once. |
| `extract.py` | Reads every `/churches/*` page (via Squarespace's own host) into `data/churches.json`. |
| `extract_guides.py` | Reads each flagship city guide into `data/guides.json` (the churches and times that have no page of their own). |
| `flagship.json` | The flagship cities (the Worker's `EXT_PAGES`) with their time zone, plus the Chico pilot. |
| `data/overlays/` | Hand-verified facts: Chico (`chico-ca.json`), Mountain Life Wolcott, the YouTube channels (`watch.json`), and city overlays (`new-york-ny.json`, `bronx-ny.json`, format `city-overlay`). A city overlay entry can add a church with no page (`"new": true` plus `"church"` facts) and a service language (`"lang"`); a 12:00 AM Mass is date `2026-12-25`, time `00:00`. Recipes: `docs/agents/christmas-eve-handoff.md`. |
| `data/videos.json` + `videos_sql.py` | YouTube channels and videos per church (every field read from YouTube) -> `out/videos.sql` (`ce_streams`, `ce_videos`). |
| `migrations/` | One-off SQL for a live database that predates a schema change. Run once, in date order. |
| `audit/` (Dec 7) | Local audit: `compose_nyc.sh` composes every NYC page as the Worker serves it; `axe.mjs`, `overflow.mjs`, `shot.mjs`. See `audit/README.md`. |
| `audit/flow_audit.js` | Paste into the browser console on the live site: checks one hub > country > state > city > church flow. |
| `build_sql.py` | Turns the above into idempotent SQL, one file per city in `out/`. `--check` loads everything into SQLite and checks it. |

## Run it

```
npx wrangler d1 execute rally-events --remote --file tools/ce/schema.sql
for f in tools/ce/out/*.sql; do npx wrangler d1 execute rally-events --remote --file "$f"; done
```

Every file can be re-run: churches and services are upserted, and a church's 2026 service rows are replaced as a whole.
A church on the database-built page keeps `design = 'edge1'` when its city file is re-run.
Refresh the data first with `python3 tools/ce/extract.py && python3 tools/ce/extract_guides.py && python3 tools/ce/build_sql.py --check`.

## What is trusted

* `verified = 1` only when a person read the time on the church's own page or calendar this season (the overlays). Only
  these count in `ce_city_counts` as verified services.
* Everything else is imported from what the site already shows and stored `verified = 0`.
* Church facts (name, address, geo, phone, website) are what the page's own JSON-LD says. Denomination comes from the
  guide's own description ("Presbyterian church") or the church's name, never guessed. Nothing is inferred: missing is `NULL`.
* Times are local wall-clock (`HH:MM`) with the IANA zone, never an offset, so daylight saving can't break a row.

## Scaling to the next city

1. Add it to `flagship.json` (or run it as a non-flagship: the builder only needs the city id and zone).
2. `extract_guides.py` + `extract.py`, then `build_sql.py --city <id>`.
3. Research its churches' own pages and add an overlay (or, later, write straight to `ce_services` with `verified = 1`,
   the source in `ce_sources` and a row in `ce_changes`).
4. Render the pages from `ce_church_schedule` / `ce_city_counts`.

## Church pages built from the database (Dec 4 2026)

`/churches/<slug>` can be rendered by the Worker from D1, so a church page is rows, not a hand-built HTML block:

- Facts: `ce_churches`, `ce_services`, `ce_sources`, `ce_streams`. Editorial content: `ce_profiles` (one row per church, plus `city:<city_id>` for what a whole city shares: trains to ride, hub links, default events). Profiles live in `tools/ce/page/profiles/<church_id>.json` and `tools/ce/page/city_profiles/<city_id>.json`; `python3 tools/ce/profiles_sql.py` turns them into `out/profiles.sql`.
- Renderer: `worker/src/church-page.js` (template, JSON-LD, shared CSS and JS) and `worker/src/church-edge.js` (D1 loader, asset publishing, the swap into the Squarespace page). CSS and JS are two files named by content (`/rtt/s/<hash>.css|js`, KV, cached a year), so a church's HTML holds only its content and its schema.
- Preview locally, built the way the Worker builds it: `node --no-warnings tools/ce/page/preview.mjs <church_id>` writes `tools/ce/page/out/<church_id>.html`.
- Turn it on per church: `UPDATE ce_churches SET design='edge1' WHERE church_id='...';`. Check first on the live site with `?rtt-edge=1` on the church URL (served noindex). Turn it off with `UPDATE ... SET design=NULL`. If anything fails, the Squarespace page is served unchanged.
- Run once: `npx wrangler d1 execute rally-events --remote --file tools/ce/schema.sql --yes` (adds `ce_profiles`), then `--file tools/ce/out/profiles.sql`.

## SEO plan for church pages (Dec 4 2026)

What Search Console and GA4 show about how people find `/churches/*` pages, and the ordered list of changes that follow
from it, are in [docs/church-pages-playbook.md](../../docs/church-pages-playbook.md). In order:

1. Title with city, description with times first (renderer: `titleText` and `descText` in `worker/src/church-page.js`). Built Dec 4; deploy by about Dec 10.
2. First screen on a phone answers the time question before any story or ad.
3. A town hub for every town with two or more church pages, linked both ways. Start with Los Altos, Winston-Salem, Franklin TN, Folsom, Colorado Springs, Minneapolis, Atlanta.
4. "What else happens here this Christmas" in `ce_profiles` for churches that already get impressions, only from the church's own page.
5. Index only churches with a confirmed time and a source; noindex the rest.
6. Re-pull the same Search Console and GA4 views weekly and log them in the playbook.
