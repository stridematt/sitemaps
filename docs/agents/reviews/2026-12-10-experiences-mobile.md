# Experiences hub on a phone: mobile review

Page: https://www.rallytakesthetrain.com/experiences
Reviewed: Dec 10 2026, 2:40 pm Pacific, at 390 x 844 (iPhone 14 size), after commit e8c4993 ("hero is Show experiences near me").
Source: `worker/src/experiences.js`, claimed in `docs/agents/claims/2026-12-10-experiences-hub.md` (PR #1045). This review changes no code. It's for the agent that owns the page.

## What is already good

- **First screen.** Clear H1, one strong button ("Show experiences near me"), the location promise in one line, and type chips that swipe sideways. Nothing is cut off.
- **Stability.** CLS is 0.012 on 3 fresh loads (from the Squarespace announcement bar, not this page). There's no horizontal overflow.
- **SEO basics.** One H1, a 57-character title, a description of the right length, a correct canonical. The plain URL is indexable, query strings are noindex, and the structured data is valid (75 nodes).
- **Images.** 113 images, 110 of them lazy, all with alt text, none broken.
- **Copy rules.** No exclamation marks, dashes or "magical", and no "undefined" or "NaN".

## Issues, most important first

### 1. The page is about 40 phone screens long (33,548px)

Section heights at 390px (the visitor was near San Diego):

| Section | Height |
|---|---|
| hero | 711 |
| train (Our number 1 recommendation) | 1,038 |
| near (Christmas experiences near you) | 10,686 |
| picks (Our picks this week) | 6,108 |
| types | 1,200 |
| 9 type bands (santa, sleigh, cruise, ...) | about 2,200 together |
| places (By city directory) | 5,971 |
| questions (FAQ) | 1,815 |
| more, rally, notify | 1,130 |

"Near you" became 10,686px after 3e794bc ("shows every experience within reach, not six"): 25 cards at 460px each. On a phone the reader has to get through all of them to reach Our picks, the types or the FAQ.

**Suggestion:** show the closest 6 cards, then one button: "Show all 25 near San Diego". Expand in place with no reload, and keep all 25 in the HTML so search and AI still see them. Alternatively, keep every item but use a compact row (photo thumbnail, name, price, one line) from the 7th on. Our picks (6,108px) would benefit from the same treatment.

### 2. The HTML is 896KB before images

87 cards, a city directory with 154 links, the FAQ and a 75-node JSON-LD graph all ship in the first response. On a phone over cellular, that is the slowest part of the page.

**Suggestion:** measure the compressed transfer size first. If it's over about 150KB, move the "By city" directory (5,971px, 154 links) to its own URL or load it when it opens. Trim the JSON-LD ItemLists to the items visible without opening anything.

### 3. The train band is 1,038px tall, above every experience

"Our number 1 recommendation: Book a Christmas train ride" sends people to the Christmas trains section, which is good for that section. But on a phone it takes more than a full screen before the first experience. Matt has said he wants the trains section to stay separate from this hub.

**Suggestion:** this is Matt's call. One option is a single slim band (about 200px: one line, one button, the visitor's state link). Another is moving it below Near you.

### 4. Text under 12px (about 90 places)

- `.rx-k` card labels: 11.5px, on every card (about 60).
- `dl.rx-why dt` ("why we picked it" labels): 11.5px (24).
- Filter labels `#rx-fl-w` and `#rx-fl-a` ("WHEN", "WHO"): 11.5px.
- `section#train p.rx-k`: 11.5px.

**Fix:** 12px for all of these. The rest of the site was raised to 12px on Dec 9, and `MIN_TEXT_CSS` in index.js has the rule.

### 5. Small tap targets

| Link | Height | Count |
|---|---|---|
| `a.rx-city` "More in San Diego" on cards | 16px | 38 |
| `details.rx-grp li > a` city links in the directory | 19px | 154 |
| `ul.rx-tlist a` train names in the train band | 22px | 5 |
| `nav.rx-bc a` breadcrumb | 18px | 1 |

**Fix:** the invisible tap pad used across the site, e.g. `a{position:relative}a::after{content:"";position:absolute;left:0;right:0;top:-8px;bottom:-8px}`, sized so it doesn't overlap the next link. For the directory, give each `li` at least 36px.

## How it was checked

Same-origin iframe at 390 x 844 in Chrome. Three fresh loads with a PerformanceObserver for layout shifts, then a full scroll. The scan covered computed font sizes under 12px, elements wider than 390px outside scrolling containers, links and buttons under 24px tall, image state, JSON-LD parsing, and the copy for "!", dashes, "magical" and "undefined". Robots were checked with a plain fetch of /experiences (no meta robots, no x-robots-tag).
