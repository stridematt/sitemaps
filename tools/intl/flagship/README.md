# International flagship build (Paris, Dec 4 2026)

How the English and French Paris flagships were built. Paths in the scripts point at the cloud workspace
(`/home/claude/...`); copy them and change the paths for the next city.

1. `prep_city.py` (batch tools) on both old pages gives `cards.json` for each language.
2. Pair the two card lists (same host link and first date), find the events only one language has.
3. `en_new.py` / `new_events.py`: the English text for French-only events and the brand-new events (in both languages).
4. `cardgen.py`: cards in each page's own live card markup. `mk_en.py`, `mk_frc.py` write the new cards.
5. `enbuild.sh`: English event pages through the sa/ pipeline (`city2/parse.py`, `conv_intl.py`, `enrich_listed.py`, `build_intl.py`).
6. `frbuild.sh` + `frjson.py` + `frpost.py`: French event pages, from the same builder fed French content, then the
   template strings translated to match the live French event pages.
7. `gen_en.py`, `gen_fr.py`: the flagship sections (lede, how, days, trains, break, calm, history, FAQ, sources, plan LD).
8. `assemble_paris.py`: both stored posts (cancelled cards out, date fixes, sections in, new cards in date order, paths
   rewritten, Event nodes added, FAQ and dates updated).

Addresses: English `/france-events/paris/best-christmas-activities` (collection France Events), French
`/noel-avec-les-enfants/paris` (collection "Noël avec les enfants", urlId `noel-avec-les-enfants`). Squarespace refused
the URL slug `fr` ("Invalid URL"), so the French collection uses its keyword as the folder; German will use
`/weihnachten-mit-kindern/<city>`.
