# Ride stories

One file per state (`<state-slug>.json`), keyed by ride id from `trains.json`. Each story is written by hand from the
railroad's own pages (listed in `sources`) and checked on `checked`:

- `lede`: two or three sentences that open the ride page
- `sections`: the writer's own headings and paragraphs (equipment, the line's history, how to do it well)
- `qa`: questions people ask about this ride, answered from the sources
- `teaser`: two sentences for the ride's card on the state guide (the ride page keeps the full story)

`python3 tools/trains/merge_stories.py` merges these files into `trains.json` (the full build does the same).
House rules: no long dashes, no exclamation marks, no claims the sources do not support.
