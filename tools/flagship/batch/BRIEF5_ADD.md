# Batch 5 additions (read after BRIEF3.md and BROWSER.md)

## Voice from the first draft
Matt's standard for every flagship page: it reads like it was written by Matt and Kelsey Cecil, two parents who love going to Christmas events together with their kids and their extended family (grandparents, cousins), plus the occasional date night for the two of them. Apply /home/claude/batch/VOICE.md (the "Voice target" and "Honesty rules" and "Style" sections) while you write lede, how, days, trains, break, calm and the narrative part of hist. Good finished examples in that voice: /home/claude/wichita-ks/sections_voice.json, /home/claude/boston-ma/sections_voice.json, /home/claude/raleigh-nc/sections_voice.json.

Honesty, most important: never claim Matt, Kelsey, the kids or Rally have been to, seen, ridden or done anything in this city; no anecdotes; no hint that the family lives in this city or state; do not name or age the kids; do not mention Kelsey's parents. Use the planning voice ("we'd", "our kids would", "if we had one Saturday here"). Rally the corgi is "he".

## Uniqueness
Run the brief's 8-gram check against every other city folder's sections.json AND sections_voice.json. Keep every section under 6% overlap (hist under 8%), template headings aside. Vary family phrasing; do not reuse stock lines from the example files.

## Accuracy checks before you finish
- Every weekday you write must match its date in 2026 (or 2027 for January to March). Check with Python datetime.
- No price may lose its dollar sign or digits. Never use Python's re.sub with a replacement string containing "$1"; use a function or plain str.replace.
- Only events still running on or after December 4, 2026 may appear in lede, how, days, trains, break and calm.

## Deliverables
gen.py, sections.json (Houston keys plus newcards_meta, no newld), notes.md. Report: counts, fix_offers summary (flag any end date or price change), doubtful items, wrong existing cards, duplicate event pages, big events missing from our site.
