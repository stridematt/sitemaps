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

## Re-audit: Dec 10 2026, 2:55 pm Pacific (after 1adc7e0)

Since the first review, bab95f6 (Near you shows 12, then "See all N near you"), d3d4b77 (folded the city directory and the FAQ) and 1adc7e0 (email box) are live.

**Better**

| | Before | Now |
|---|---|---|
| Page height at 390px | 33,548px | 21,619px |
| Near you | 10,686px | 4,942px, then a 48px "See all 25 near you" button |
| City directory | 5,971px | 669px (folded) |
| FAQ | 1,815px | 627px |
| HTML | 896KB | 834KB |

**New: a layout shift on the first visit (CLS 0.108, over the 0.1 line).** `div.rx-find` (the Show experiences near me button) moves up 28px once Fraunces arrives. The hero H1 is `Fraunces, Georgia, serif`, and Georgia is about 7.5% wider, so the hero wraps onto one more line until the font loads. Cached visits score 0.012. The weekend pages had the same problem. The fix shipped there (#956) is a size-adjusted fallback face measured against Fraunces 600:

```css
@font-face{font-family:"Fraunces Fallback";src:local("Georgia");font-weight:100 900;size-adjust:92.6%}
/* hero and section headings */ font-family:"Fraunces","Fraunces Fallback",Georgia,serif;
```

**Still open**
- **Our picks is 6,108px** (about 7 screens). The "show 12, then See all" pattern from Near you would cut it to about a third.
- **The train band is still 1,038px**, above every experience. Matt's decision.
- **Text under 12px:** `.rx-k` 11.5px (48), `dl.rx-why dt` 11.5px (24), filter labels `#rx-fl-w`/`#rx-fl-a` 11.5px, and `li > small` 11.2px (the "Campo · about 40 miles away" lines and the directory counts, 154).
- **Small taps:** `a.rx-city` 16px (29), `ul.rx-tlist a` 22px (5), breadcrumb 18px. The directory links are 19px (152), but only once the fold is opened.

## Third check: Dec 10 2026, 3:05 pm Pacific (after d6dd09b)

**Fixed.**
- **Length:** the page is 17,260px (from 33,548px).
- **Train bar:** now 196px (from 1,038px). Its ride cards swipe sideways, and its links are 46px or taller.
- **Our picks:** shows 3, then "See all 8 picks" (2,560px).
- **Text:** none under 12px. **Taps:** no link or button under 24px.
- **See all buttons:** both work. Near you goes from 12 to 25, picks from 3 to 8, the button goes away, and there are no script errors.
- **Already fine:** no overflow, valid schema, all 113 images loaded with alt text, copy rules.

**One item left: the first visit still shifts (CLS 0.104).** `div.rx-find` moves up 28px when Fraunces loads. The H1 is still `Fraunces, Georgia, serif`. Cached visits score 0.010. The fix is the size-adjusted fallback in the re-audit section above (`"Fraunces Fallback"`, local Georgia at 92.6%), applied to every Fraunces heading in the hero.

**Worth a look:** the HTML is 857KB (Google reads the first 2 MB, so this is fine for indexing). On phones over cellular it's still the heaviest part of the page.

## Fourth check: Dec 10 2026, 3:25 pm Pacific (after 1ed092c)

**Still good:** no text under 12px, no tap target under 24px, no overflow, valid schema, 60 images (57 lazy) all loaded with alt text, copy rules. Cached visits score CLS 0.010. The page is 17,041px. The HTML is 923KB (up from 857KB).

**First visit got worse: CLS 0.216 (was 0.104).** The hero's Show experiences near me box (`div.rx-find`) moves down 34px, up 33 and down 33 as fonts arrive. The cause is the new fallback face:

```css
@font-face{font-family:"Fraunces RX";src:local("Georgia");size-adjust:97%;...}
```

`local("Georgia")` is Georgia **regular**, which is 0.931x as wide as Fraunces 600. At 97% it renders at 0.904x, so the H1 fits on 2 lines in the fallback and 3 in Fraunces. (The review's earlier suggestion had the same mistake: it was measured against Georgia Bold but declared regular Georgia. Sorry.) Measured in Chrome on the H1 and 50 state headlines at 3 widths:

| Fallback for Fraunces 600 | Width vs Fraunces | Line-count mismatches (of 153) |
|---|---|---|
| `local("Georgia")` 97% ("Fraunces RX" now) | 0.904 | 61 |
| `local("Georgia")` 92.6% (weekend pages until this PR) | 0.862 | 88 |
| **`local("Georgia Bold"),local("Georgia-Bold")` 92.3%, weight 600 900** | 1.000 | **1** |

**Fix:**

```css
@font-face{font-family:"Fraunces RX";src:local("Georgia Bold"),local("Georgia-Bold");font-weight:600 900;size-adjust:92.3%;ascent-override:96%;descent-override:25%;line-gap-override:0%}
```

Keep a separate regular-weight face if any Fraunces text on the page is under 600. "Nunito RX" (Arial at 101.8%) is within 1.5% of Nunito 400, and the 800 labels match. It's fine.

## Fifth check: Dec 10 2026, 5:05 pm Pacific (after 5c94fe0, desktop conversion; 81ecafc, hotel bar)

**Still good:** no text under 12px on phone or desktop, no tap target under 24px, no overflow, valid schema, 62 images all loaded, copy rules. The robots meta is now `index, follow, max-image-preview:large`. The HTML is 922KB.

### 1. Phone: the hero still jumps (CLS 0.216 on 2 of 3 fresh loads)
The Show experiences near me box (`div.rx-find`) moves down 34px, up 33px and down 33px. Each step is one line of the 33.6px H1: it's 2 lines in "Fraunces RX" and 3 lines in Fraunces. The up-and-down pair comes 20ms apart, when the second Fraunces stylesheet (the Google Fonts css2 link) re-declares the family and the H1 briefly drops back to the fallback. It's the same root cause as the fourth check: `local("Georgia")` is the regular face. Use the face given there (`local("Georgia Bold"),local("Georgia-Bold")`, weight 600 900, 92.3%). With a fallback that wraps like Fraunces, all three moves go away, whichever stylesheet wins.

### 2. Phone: the hotel bar is hidden under the plan bar
`aside.rx-hotel` (fixed, bottom 8px, z-index 40, 776 to 836px at 844px tall) sits under the planner's `div.rpl-bar` (772 to 830px, z-index 2147482000). Once a visitor has anything in their plan, only a 6px green edge of the hotel bar shows. Its text and its Find a hotel button are covered. Also, nothing in `.rx-hotel` reads `--rtt-anch`, so with a Google bottom anchor ad showing, it will sit on or under the ad. Options:
- Lift it above the plan bar when `.rpl-bar` is showing (`bottom: calc(8px + 58px + 8px)`), and add `var(--rtt-anch,0px)` as the bell and plan bar do.
- Or don't show it while the plan bar is up, since the plan bar is the stronger action for someone already planning.

### 3. Desktop (1280 x 800): CLS 0.207
- **0.166:** the hero grows from 538px to 638px when the near-you column (`aside.rx-hnear`, filled from `section#near` after load) arrives. The hero's left column is vertically centered, so the H1 deck, stat line, `div.rx-find` and the chips all slide down 55px. Fix: render the column's box at its final size from the start (`min-height` on `.rx-hero.has-near`, or a server-rendered placeholder list of the same height), and `align-items:start` on the hero grid so the left column never moves.
- **0.035:** Squarespace's announcement bar (`div.header-announcement-bar-wrapper`, 52px) arrives after first paint and pushes everything down 43px. The headnav pages avoid this by keeping the bar's space; this page could do the same with a top padding equal to the bar's height on desktop.
- The sticky filter bar `div.rx-filt` is 157px tall on desktop (111 to 268px), so with the header the top third of an 800px screen stays covered while scrolling. Worth a slimmer one-row version when stuck.
