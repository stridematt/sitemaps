# Flagship city rebuild brief (Rally Takes the Train)

You are rebuilding one US city page on rallytakesthetrain.com to the flagship standard. Houston, San Antonio, Austin and Dallas were just done this way;
copy its method exactly. You only RESEARCH and WRITE files in the cloud workspace. You never touch Squarespace,
Chrome, GitHub, the directory, Firecrawl, or the person's computer. The lead (me) reviews your output and publishes.

## Read first
- `/home/claude/stridematt/sitemaps/docs/city-flagship-playbook.md` (sections 3, 3.5, 4, the Houston notes, and 9).
- `/home/claude/hou/gen_hou.py`: the Houston generator. Your generator is a copy of it with your city's content.
- `/home/claude/hou/hou_sections.json`: Houston's output, the exact shape your output must have.
- Your city folder `/home/claude/<city>/`:
  - `origin.html`: the current page as Squarespace serves it (the stored post is inside it).
  - `cards.json`: every card on the page (id, slug, name `n`, place `l`, host url `u`, dates `d`, facts When/Cost/Ages).
  - `near.json`: nearby towns that have their own guide: `[miles, name, slug, events]`.
- Train data: `/home/claude/stridematt/sitemaps/tools/trains/trains.json` (rides by state, `page` is our page, `sold_out`, `few_left`).

## Output (in `/home/claude/<city>/`)
1. `gen.py`: your generator (run it; it must finish without errors).
2. `sections.json` with the same keys as Houston's: `lede`, `how`, `days`, `trains`, `break`, `calm`, `hist`,
   `histfaq_ld`, `near_links`, `src`, `newcards`, `newcards_first`, `planld`, `fix_offers`. Add `newcards_meta`:
   `{card_id: {"slug": event-page slug, "town": town, "n": card name}}` for every new card. Do NOT write `newld`;
   the lead builds the new cards' JSON-LD from their event pages.
3. `notes.md`: every fact you added that is not already on a card, with its source URL; every card price you changed
   (old, new, source); anything doubtful; cards you think do not belong on this page (too far away, past, duplicate).

## Page address and ids
- PAGE = `https://www.rallytakesthetrain.com/<state>-events/<city-slug>/best-christmas-activities` (given in your task).
- Event `@id` = `PAGE#event-<card id without the "ev-" prefix>`. `href="#ev-..."` links must point at card ids that exist
  on the page (existing cards or your new ones).
- Before naming a new card, search `origin.html` for an existing `href="#ev-...` that already points at it and use that
  exact id.

## Content rules (strict)
- Sections like Houston's: own lede (`<p class="rtt-post__lede" data-own>`), the "How we’d plan a <City> Christmas"
  box (`rtt-how rtt-how--own data-own`), three planned days (kids / whole family / just the two of us, one part of town
  each), trains (in the city / under an hour / worth the drive, plus railroad museum pages on our site (`/museums/...`, check each
  link returns 200) and the state train guide (`/blog/christmas-train-ride-<state>` if it exists; check it)), Christmas break Dec 26 to 30, 2026, sensory-friendly and calmer,
  history timeline + FAQ (about 15 to 20 questions), sources, planning JSON-LD (3 TouristTrip + 3 ItemList).
- Every date, time, price, age rule or place you write must match the card it links to, or come from an official
  source you opened (host, venue, city, museum). Check each stop against its card's facts. Never stretch: if a price
  is not published, say nothing about price. "No price listed" is not "free".
- Past events (before Dec 3, 2026) never go in the days, break or calm lists.
- The old history in `origin.html` (`<div class="rtt-soon">...`) has researched facts: keep the good ones (with their
  sources) and build the new timeline around them. Keep the old FAQ questions that are still true and evergreen.
- Voice: Matt and Kelsey, two parents. Short, concrete sentences with real names. No exclamation marks, no dashes as
  punctuation (no em or en dash, no " - "), no "magical", "unforgettable", "in the heart of", "for the whole family",
  "something for everyone", "nestled", "boasts". US English.
- New cards: up to 6 region classics that ALREADY have an event page on our site (`/christmas-events/<slug>`) in a
  nearby town from `near.json`, open after Dec 3, 2026. Find them by reading the nearby towns' guides
  (`https://rally-takes-the-train-site.squarespace.com/christmas-events/<town-slug>`) with curl, then read the event page itself
  for the card's facts. Build each card with Houston's `card_html()` (template `/home/claude/hou/tpl_card_hou.html`;
  keep the Houston template, it only borrows icons and the tail; swap every Houston string that leaks into the tail).
- Research with WebSearch plus the built-in browser as described in /home/claude/batch/BROWSER.md. NEVER call WebFetch. Prefer official pages. Keep the total to what the sections need.
- Sources list: only pages you actually used.

## Before you finish
- Run your generator. Then check: every `href="#ev-..."` in your sections is a card id in `cards.json` or a new card;
  every `/christmas-events/` link is a real slug; no `<` inside JSON-LD; no banned words or dashes; the lede and the
  how box mention only events that are still ahead.
- Report back briefly: file paths, counts (new cards, FAQ questions, sources), and the doubtful items from notes.md.


## Batch 3 notes (overnight, the person is asleep)
- READ /home/claude/batch/BROWSER.md FIRST. Never call WebFetch: it needs an approval nobody can give tonight.
- Models: /home/claude/dallas-tx/gen.py + sections_final.json, and /home/claude/philadelphia-pa/gen.py + sections.json
  (the newest). Mirror the New York flagship anatomy (playbook section 3.5).
- Nearby towns: near.json is thin for some cities. You may also use towns the page already links in its own
  "Christmas events near <City>" section or its town list in origin.html (check each guide returns 200 with curl).
  Up to 8 new cards from existing event pages within about 60 miles, open after Dec 3, 2026.
- UNIQUE: every page must read as its own. Before finishing, compare your lede, how box, days, break, calm and history
  text against the other cities' sections.json files in /home/claude/*/ (word 8-gram overlap); rewrite anything that
  shares phrasing beyond the fixed template headings. Use the city's real neighborhoods, landmarks, weather and history.
- Write the days for the city's real December climate.
- In notes.md, list big well-known events in or near the city that have NO event page on our site
  (name, dates, official URL), and any card on the page that looks wrong (past, duplicate, too far, wrong price).
- Today is December 3, 2026. Past events are anything before Dec 3.
