# Christmas Eve services database (D1 `rally-events`, tables `ce_*`)

One place for every church, service time, source and livestream, so pages, schema, counts and sitemaps all read the
same rows and a city can be rebuilt from data instead of hand-edited HTML.

| File | What it is |
|---|---|
| `schema.sql` | The tables and two views (`ce_city_counts`, `ce_church_schedule`). Run once. |
| `extract.py` | Reads every `/churches/*` page (via Squarespace's own host) into `data/churches.json`. |
| `extract_guides.py` | Reads each flagship city guide into `data/guides.json` (the churches and times that have no page of their own). |
| `flagship.json` | The flagship cities (the Worker's `EXT_PAGES`) with their time zone, plus the Chico pilot. |
| `data/overlays/` | Hand-verified facts: Chico (`chico-ca.json`), Mountain Life Wolcott, and the YouTube channels (`watch.json`). |
| `build_sql.py` | Turns the above into idempotent SQL, one file per city in `out/`. `--check` loads everything into SQLite and checks it. |

## Run it

```
npx wrangler d1 execute rally-events --remote --file tools/ce/schema.sql
for f in tools/ce/out/*.sql; do npx wrangler d1 execute rally-events --remote --file "$f"; done
```

Every file can be re-run: churches and services are upserted, and a church's 2026 service rows are replaced as a whole.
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
