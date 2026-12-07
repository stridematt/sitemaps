# Flagship city build tools (the batch pipeline)

These are the scripts and briefs that built the U.S., Canadian and UK flagship city guides in batches (Dec 2 to 6
2026; docs/city-flagship-playbook.md section 13). Until Dec 7 they lived only in one Claude session's workspace
(`/home/claude/batch`); they are copied here so any agent can pick them up.

- `batch/` : the pipeline (prep, research briefs, generators, checks, assembly, publishing helpers, batch SQL makers).
  - Briefs for research agents: `BRIEF.md`, `BRIEF2.md` (the main one), `BRIEF3.md`, `BRIEF5_ADD.md`, `BRIEF6.md`,
    `BROWSER.md` (browser rules), `VOICE.md` (the Matt and Kelsey voice pass).
  - Prep: `prep_city.py <slug>` (U.S.), `prep_ca.py`, `prep_intl.py`.
  - Build: `build_city.sh <slug> <state>-events <city> <ST> "<City>"` runs `finalize.py`, `apply_fixes.py`,
    `assemble.py`; Canada and UK: `build_ca.sh`, `build_uk.sh`.
  - Checks: `uniq.py` (8-gram overlap with every other city), `vcheck.py` (voice pass gate), `ldcheck.py`, `dups.py`.
  - Repo output: `mk_batch8.py` (latest) writes `tools/moves/batchN.sql` and adds the guide paths. Since Dec 7 the
    guide paths go in `worker/src/flagship-pages.js`, one per line (see the playbook, section 0b), not in index.js.
  - `coll_ids_*.json`: Squarespace collection ids made for batch 6, Canada and the UK.
- `reference/houston/`: the Houston generator (`gen_hou.py`), its input (`hou_cards.json`, `hou_near.json`) and output
  (`hou_sections.json`): the exact shape every city's generator copies (BRIEF2.md "Read first").

**Paths.** The scripts expect the workspace layout they were written in: the repo at
`/home/claude/stridematt/sitemaps`, the pipeline at `/home/claude/batch`, one folder per city at `/home/claude/<slug>/`,
raw posts in `/home/claude/b4raw/`, event page cache in `/home/claude/evcache/`. In a new session:
`mkdir -p /home/claude/batch && cp tools/flagship/batch/* /home/claude/batch/` and
`mkdir -p /home/claude/hou && cp tools/flagship/reference/houston/* /home/claude/hou/`, then follow the playbook.
City data folders (origin.html, cards.json and so on) are not kept: `prep_city.py` rebuilds them from the live post.
