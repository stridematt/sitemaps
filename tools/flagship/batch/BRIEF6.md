# Batch 6 (Dec 3 2026, evening): two cities per agent

Read in order: /home/claude/batch/BRIEF3.md, /home/claude/batch/BROWSER.md, /home/claude/batch/BRIEF5_ADD.md,
/home/claude/batch/VOICE.md. Newest finished models: /home/claude/tampa-fl, /home/claude/miami-fl,
/home/claude/akron-oh (gen.py, sections.json, notes.md).

Today is Thursday December 3, 2026. Only events still running on or after December 4, 2026 may appear in lede, how,
days, trains, break and calm.

Do your two cities one after the other (finish city 1 completely, then city 2). Your city folders already exist with
origin.html, old_stored.html, cards.json and near.json (near.json is empty for these: use the towns the page itself
links in origin.html, check each guide returns 200 with curl).

Browser: use your own variable prefix (given below). Open ONE tab, reuse it, close it when done. Five agents share
the browser.

Write in Matt and Kelsey's voice from the start (VOICE.md honesty rules: planning voice only, no visits claimed, no
anecdotes, do not name or age the kids, Rally is "he"). Keep 8-gram overlap with every other city folder under 6%
per section (hist 8%): run `python3 /home/claude/batch/uniq.py <folder>` if it applies, or your own check over
/home/claude/*/sections*.json.

Deliverables per city: gen.py, sections.json (Houston keys plus newcards_meta; no newld), notes.md.
Final report, per city: counts (new cards, FAQ questions, sources), fix_offers summary (flag every end date or price
change), doubtful items, wrong existing cards, duplicate event pages, big events missing from our site.
Never touch Squarespace, GitHub, Chrome or the person's computer.
