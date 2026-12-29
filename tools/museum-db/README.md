# Train museum database

One database of every train museum page (650), for the /train-museums hub and the site search. Before this, the hub read a
list pasted in its own page and the site search read a hand copy of it (`worker/src/museum-index.js`); both missed 20
museums and listed one whose page is gone.

The search is `worker/src/museum-search.js`, used by the site search (`worker/src/sitesearch.js`).

## Load it (after the merge)

    cd /Users/matt/sitemaps && git checkout main && git pull && gunzip -kc tools/museum-db/out/museums.sql.gz > /tmp/museums.sql && npx wrangler d1 execute rally-events --remote --file /tmp/museums.sql --yes

It creates and replaces only tables that start with `mu_`. Safe to run again.

## Rebuild it

`tools/museum-db/run.sh` reads the live sitemap and pages, builds, checks and tests. `python3 tools/museum-db/diff.py old.sql.gz new.sql.gz` lists what changed.

## What keeps it right

1. **The gate** (`validate.py`). No load file is written if a pin is outside its state, a ZIP does not fit, a price is odd, a closed
   railroad still offers something, two facts disagree, a correction no longer matches a page, or anything shrank more than a little.
2. **Corrections by hand** (`fixes.json`). Read against the page's own words and applied on every rebuild. Fix the page too, then remove the entry.
3. **The search tests** (`query.test.mjs`, `searches.txt`). Real searches from the site's log, answers a family would act on, 1,500
   hostile inputs, D1's limit of 100 bound values, and proof that the file touches only `mu_` tables.
4. **The weekly check** (`.github/workflows/museum-db.yml`). Rebuilds from the live pages every Monday. When something changed, or a check
   failed, it opens one issue with the list and puts the new file on the branch `museums/refresh`. It never loads the database itself.

`mu_meta` holds `built_at`, the counts and a `content` fingerprint of what is loaded.

## Tables

| Table | One row per | Holds |
|---|---|---|
| `mu_museums` | museum | name, kind, town, state, region, coordinates (`geo_precision` exact or town), phone, website, status, open days and months, prices and `price_for` (admission, or a ride or event), free under age, visit length, ages, depot year, Museum Verified, kids guide, date checked |
| `mu_features` | museum and feature | 101 features (`mu_feature_defs`), `yes`, `limited` or `no`, with the page's own sentence as `evidence` |
| `mu_terms` | museum and term | railroads, builders, wheel arrangements, locomotive models and numbers, model train scales |
| `mu_things` | item | what to see, highlights, equipment cards |
| `mu_events`, `mu_rides` | event, ride | names, dates, price range |
| `mu_faq` | question | every question and answer on the museum pages |
| `mu_facts` | fact | every "at a glance" row, word for word |
| `mu_aliases` | other name | short names, initials |
| `mu_near` | pair | nearby museums |
| `mu_words`, `mu_meta` | | words for spelling help, build stamp |
| `mu_fts`, `mu_faq_fts` | | full text search |

## Rules

- A value comes from the museum's page or stays empty. Nothing is guessed. No email addresses.
- `confirmed = 1`: stated in the fact boxes, highlights, tips or a yes/no answer. Use these for filters and badges.
  `confirmed = 0`: mentioned in the body text. Good for search, not for a badge.
- Read by hand on Dec 29 2026: every dog, stroller, wheelchair, price and "no" entry, and the ride, season, kids and comfort features that
  come from fact boxes and tips. The other features (equipment, history) were read on random samples, about 96% right.
  Show the `evidence` sentence beside anything a family would act on.
- `santa_train` is a train you ride. `christmas_event` is any Christmas event, a story hour included.
- Prices and hours are as of `checked_on`.
