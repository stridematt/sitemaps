# Train museum database

One database of every train museum page (650), for the /train-museums hub and the site search. Before this, the hub read a
list pasted in its own page and the site search read a hand copy of it (`worker/src/museum-index.js`); both missed 20
museums and listed one whose page is gone.

**Nothing on the site reads this yet.** `query.mjs` is the search, ready to move into the Worker.

## Load it (after the merge)

    cd /Users/matt/sitemaps && git checkout main && git pull && gunzip -kc tools/museum-db/out/museums.sql.gz > /tmp/museums.sql && npx wrangler d1 execute rally-events --remote --file /tmp/museums.sql --yes

It creates and replaces only tables that start with `mu_`. Safe to run again.

## Rebuild it

`tools/museum-db/run.sh` reads the live sitemap and pages, rebuilds `out/museums.sql.gz` and runs the tests.

## Tables

| Table | One row per | Holds |
|---|---|---|
| `mu_museums` | museum | name, kind, town, state, region, coordinates (`geo_precision` exact or town), phone, website, status, open days and months, prices, free under age, visit length, ages, depot year, Museum Verified, kids guide, date checked |
| `mu_features` | museum and feature | 100 features (`mu_feature_defs`), `yes`, `limited` or `no`, with the page's own sentence as `evidence` |
| `mu_terms` | museum and term | railroads, builders, wheel arrangements, locomotive models and numbers, model train scales |
| `mu_things` | item | what to see, highlights, equipment cards |
| `mu_events`, `mu_rides` | event, ride | names, dates, price range |
| `mu_faq` | question | every question and answer on the museum pages |
| `mu_facts` | fact | every "at a glance" row, word for word |
| `mu_aliases` | other name | short names, initials |
| `mu_near` | pair | nearby museums |
| `mu_fts`, `mu_faq_fts` | | full text search |

## Rules

- A value comes from the museum's page or stays empty. Nothing is guessed. No email addresses.
- `confirmed = 1`: stated in the fact boxes, highlights, tips or a yes/no answer. Use these for filters and badges.
  `confirmed = 0`: mentioned in the body text. Good for search, not for a badge.
- Confirmed features read by hand on a random sample of 100 were about 96% right. Every dog, stroller and wheelchair
  entry was read by hand; corrections live in `fixes.json`. Show the `evidence` sentence beside anything a family would act on.
- Prices and hours are as of `checked_on`.
