# Christmas Eve services, Christmas 2026

Saved on Dec 30 2026, before Matt took the whole Christmas Eve services section down with a 410.

What is here:

- `db/`: every row of the services tables in D1 (`ce_churches` 1,192, `ce_services` 1,096 service times, `ce_cities`,
  `ce_sources`, `ce_streams`, `ce_videos`, `ce_profiles`, `ce_changes`, `ce_runs`), as JSON. The tables also stay in D1.
- `index.csv`: all 6,778 pages: the services hub, the add and update forms, every country's services collection
  (US, Canada, UK, Ireland, Australia, New Zealand, Germany, Switzerland, Austria, France, Quebec, Spain, Mexico,
  Italy, Poland, Romania, Brazil, Japan) and every church page collection, with title and status.
- `pages-structured.jsonl.gz`: one line per page with its title and every JSON-LD block (churches, addresses, service
  times as Events), as the public saw it.
- `live_services.json`: the last counts (churches and times per city, guide and country).

The full pages (each page twice: as Squarespace stores it, and as the public saw it with the times the Worker added;
page content and structured data, without site chrome) are too big for git (135 MB). They are in
`christmas-eve-services-pages-2026.jsonl.gz`, which Matt keeps outside the repo (sent to him on Dec 30 2026).

## Other languages (added Dec 30 2026)

Every other country's church and Christmas Eve collection, 14,640 pages: France (`eglises-france`), Germany
(`kirchen-in-deutschland`), Sweden, Norway, Denmark, Finland, Belgium, the Netherlands, Switzerland, Austria, Czechia,
Poland, Quebec, Japan, Spain, Italy and Romania. `index-other-languages.csv` lists them; `pages-structured-other-languages.jsonl.gz`
has each page's title and JSON-LD. The full page copies are in `churches-other-languages-pages-2026.jsonl.gz`, kept outside
git like the first file.
