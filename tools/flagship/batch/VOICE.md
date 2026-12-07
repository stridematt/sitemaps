# Voice pass: Matt and Kelsey Cecil (rallytakesthetrain.com)

Matt asked: every flagship city page must read like it was written by Matt and Kelsey, two parents who love going to Christmas events together with their kids and their extended family (grandparents, cousins). The pages are accurate and unique already; your job is ONLY the voice of the seven hand-written sections.

## Input and output
- Input: `/home/claude/<city>/sections.json`, keys `lede, how, days, trains, break, calm, hist` (HTML strings).
- Output: `/home/claude/<city>/sections_voice.json` with exactly those 7 keys, each the rewritten HTML.
- Gate: `python3 /home/claude/batch/vcheck.py <city>` must print OK. It rejects any change to numbers, dates, prices, times, links, ids, classes, data/aria attributes or tag structure, banned words, dashes, new proper names, possible first-hand claims, and 8-gram overlap above 8% with other cities. Fix and rerun until OK.

## What to change
Edit the text inside existing elements only. You may rephrase sentences and add sentences inside existing elements. Do not add, remove or reorder elements. Keep each section within about 0.9x to 1.3x of its current word count.

Voice target, section by section:
- **lede**: warm, first person plural, why this city's Christmas is a joy for a family like ours. Keep every fact it already has.
- **how** ("How we'd plan..."): already in our voice; make it sound like two parents talking, not a manual.
- **days** (our perfect day, three ways): intro and every stop note should read as our plan: why we'd go at that hour, what our kids would make of it, where the grandparents would sit down, where the two of us would linger on the date night.
- **trains**: why train rides matter so much to our family (Rally Takes the Train), and a parent's note on a few rides.
- **break** (Dec 26 to 30): the intro is about the week when our kids are home, the cousins are in town, and everyone needs to get out of the house; add a short family-minded nudge to several items.
- **calm** (sensory-friendly): caring, never clinical: families we love need Christmas quieter sometimes.
- **hist**: only the narrative part (lede paragraph, the timeline headings' paragraphs, the kid line). Add a line or two about why a story is fun to tell kids. Do NOT touch anything from `<details class="rtt-faqbox"` to the end of the section (it mirrors the FAQ schema; the checker requires it byte-identical).

## Honesty rules (most important)
- Never claim Matt, Kelsey or the kids have been to, seen, ridden, attended or done anything in this city or at any listed event. No anecdotes, no "last year we", no "when we went". Use the conditional and the planning voice: "we'd", "our kids would", "if we had one Saturday here", "the stop we'd save for last", "what we look for".
- No new facts of any kind: no new event names, places, prices, hours, distances, ages, weather numbers, history. Opinions and parent judgment are fine ("worth the drive", "an easy win with toddlers") when they follow from facts already on the page.
- Do not name or age the kids, do not mention Kelsey's parents, do not mention the site dedication.
- Keep every claim already there; do not soften a fact into vagueness.

## Style
- Plain, warm, concrete; short sentences; American English.
- No dashes of any kind (use commas or periods), no exclamation marks, no "magical", "unforgettable", "nestled", "whimsical", "must-see", "bustling", "vibrant", "gem", "delve", "in the heart of", "fun for the whole family", "memories that last".
- Vary the family phrasing city to city. Do not reuse stock lines across your cities ("our kids would love", "the grandparents" in the same pattern every time). Every city should sound like its own letter. The 8-gram check compares against every other city, including other agents' new files, so write freshly.
- Use "we", "our kids", "Kelsey", "Matt" naturally. Aim for at least 3 first-person touches in the lede, and several in each of how, days, trains, break and calm; a handful in hist.

## Report
For each city: vcheck output summary (first-person counts per section), and any sentence you were unsure about. Do not publish anything; do not touch other files.
