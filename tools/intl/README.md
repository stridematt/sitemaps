# International tools

Used for every country batch (see [../../docs/international.md](../../docs/international.md) for the routine).

| File | What it does |
| --- | --- |
| `fetch_raw.sh` | Saves the raw Squarespace copy of a page (before the Worker) to `$RAW`. `cat paths.txt \| xargs -P 8 -n 1 bash tools/intl/fetch_raw.sh` |
| `render_audit.mjs` | Runs the Worker locally on raw copies and audits the result. `PAGES=pages.json RAW=/tmp/intl/raw OUT=/tmp/intl/out LANG_RE='^pt-PT$' node tools/intl/render_audit.mjs 2026-12-01`. `pages.json` is a list of `{p, n}` (path, events). Prints `N md N bad 0` when clean, then lists added text that looks English. Writes the rendered pages and `report.json` to `$OUT`. |
| `live_list.py` | Lists every international page the Worker formats, with whether it has a today page, for the live sweep. |
| `live_sweep.js` | Browser snippet: fetches every live page from `window.LIST` and checks status, format, `lang`, weather, JSON-LD, hreflang and stale phrases. |
| `eu_pages_remaining.json` | The 466 English-slug EU pages (`<city>-<cc>`) with event counts, found Dec 1 2026. IE and LU are done; the other 15 countries are the next work. |
| `newlang/` | The generator that cloned the Spanish layer into Portuguese (below). |

## `newlang/`: cloning a language layer

Set `WORK` to a scratch folder and run from the repo root.

1. Save the Worker before and after the model language's PR:
   `git show <before>:worker/src/index.js > $WORK/old.js`, `git show <after>:worker/src/index.js > $WORK/new.js`.
2. `python3 tools/intl/newlang/ins.py` → `$WORK/ops.json` (every inserted line or piece of a line).
3. Write the new language's phrase table in `tr.py` (the file holds Spanish → Portuguese as the example) and adapt
   the identifier renames in `ids.py` (`MD_ES` → `MD_PT`, prefixes, locale, hub URL).
4. Write `$WORK/lists.json` (`{"port": [all pages], "on": [pages with events], "nowk": [1-3 events]}`), then
   `python3 tools/intl/newlang/apply.py` → `$WORK/out.js`. It prints missing pieces and unused dictionary entries.
   Two pieces are hand-written inside `apply.py`: the page-list block and the city-name regex.
5. `python3 tools/intl/newlang/fixF.py` fixes `F()` arguments the dictionary missed.
6. Copy `out.js` to `worker/src/index.js`, fix the `F()` definition to take the new argument if needed, and check
   `node --check worker/src/index.js`.
7. Build the page scripts: adapt `client.py` (phrase table from the model language's client) → `worker/src/<lang>-client.js`,
   and inject any helper the browser summary calls (`ptA`, `itA`) next to `mdSumText<Lang>`.
8. Scan the inserted code for words of the model language, run `render_audit.mjs`, and run the browser summary in a
   Node `vm` to make sure it doesn't throw.
