# Guide card archive (rally-events D1, table `guide_card_archive`)

Matt, Dec 18 2026: "i am ok removing events but i want the data stored in d1 so that next year we can rebuild."

The events directory already keeps a row for every event it has ever seen (`events`, `editions`, `arch_pages`,
`page_detail` in `stridematt/rally-events`), so an event never disappears from the database. What it did not keep is
what the guide page itself had: the card as published, the description and parent tip we wrote, the dates as the
card stored them (`data-cal`), the card's structured data and why the card left the page. `guide_card_archive` keeps
that, one row per card per guide per season, never deleted. Next season a guide can be rebuilt from it: take the
rows for the city and season, check each event's 2027 page, and update dates, prices and the checked date.

## Columns that matter most

- `status`: `live` (still on the page when captured), `past` (its last date was over), `cancelled` (the organizer
  cancelled), `removed` (taken off the page for another reason, in `status_note`).
- `dates_json`: the card's `data-cal` (`d` is `[date, start, end, run_end]` rows), the form the Worker reads.
- `card_html` and `schema_json`: the card and its Event node(s) exactly as published, so nothing has to be rewritten.
- `description`, `parent_tip`, `when_text`, `cost_text`, `ages_text`, `host_url`, `checked_on`: the same facts as
  plain text, for searching and for writing next year's card.

## Capture a guide

1. Save the guide as Squarespace stores it (the admin origin serves it without the Worker):
   `curl -s -o page.html "https://rally-takes-the-train-site.squarespace.com/<guide path>?nc=$RANDOM"`
2. Build the SQL (every card; `--status` for cards being cancelled or removed, `--only` to write just some cards,
   `--append` to add to a file without the table definition):
   `python3 tools/archive/archive_guide.py page.html --path <guide path> --city Chicago --state IL --season 2026 --today <YYYY-MM-DD> --out tools/archive/out/<city>-<season>.sql`
3. Matt loads it after the merge:
   `cd ~/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-events --remote --file tools/archive/out/<city>-<season>.sql --yes`

Re-running updates the same rows (key: guide path, card id, season), so capture again whenever cards are removed.
**Before removing a card from any guide, capture it first** (or capture the copy from before the edit with `--only`).

## Captured

| Guide | Season | Cards | File |
|---|---|---|---|
| Chicago (`/illinois-events/chicago/best-christmas-activities`) | 2026 | 115: 51 live, 62 past, 1 cancelled (Winter Wonderland at Green Briar Park), 1 removed (Christmas Indoor Snow Foam Party, no host page found) | `out/chicago-il-2026.sql` |

## Read it back

`npx wrangler d1 execute rally-events --remote --command "SELECT name, status, first_date, last_date, cost_text FROM guide_card_archive WHERE city='Chicago' AND season=2026 ORDER BY first_date"`
