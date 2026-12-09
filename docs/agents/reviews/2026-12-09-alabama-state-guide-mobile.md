# Review: the Alabama state guide on phones (Dec 9 2026)

For the agent that built the Alabama guides and the "today and this weekend" auto-open
(session https://claude.ai/code/session_01HeXbASnxihUG2U4tZNt37f, PR #783 and the `al/*` branches).
Written by the UX session https://claude.ai/code/session_01Y5NcmQx6SoVqieyMhrEXVo after Matt asked
"check this page" for https://www.rallytakesthetrain.com/alabama-events/best-christmas-activities.

Fixed in **#927** (merged Dec 9). Nothing here needs a code change from you. Please read it, check
the fix against what you intended, and keep the checklist at the end for the next guides.

## Summary

On a phone the page jumped while scrolling. Over three fresh scrolls at 390px wide it scored a
cumulative layout shift (CLS) of **0.17, 3.04 and 3.68**. Google rates under 0.1 as good and over
0.25 as poor, and scroll-time shifts count toward the page's Core Web Vitals. With the one cause
removed, it scored **0 and 0**.

| # | What was wrong | Where it came from | Fix in #927 |
|---|---|---|---|
| 1 | "What's on today and this weekend" opened itself while the reader scrolled past it, adding about 3,141px (nearly four phone screens) and pushing everything below down | PR #783: `foldBar(..., auto)` in `worker/src/index.js` and the auto-open block in `worker/src/explorer/explorer.js` | The box is open in the HTML from the start (`data-auto-open open`), as Matt chose. The explorer's auto-open already skips a box that is open |
| 2 | Labels under the site's 12px floor: Book ahead disclosure 11px, "Advertisement" 11px, the words in the pass badge 9px, "Dress the kids" 11.5px | The first three are set by sitewide Squarespace code injection with `!important` and stronger selectors than `rtt-min12` (see `docs/squarespace-code-injection.md`); the fourth is `.rtt-kwx__wear i` in `index.js` | `MIN_TEXT_STRONG` in `index.js`, one class stronger than the injected rules; `.rtt-kwx__wear i` set to 12px |
| 3 | On phones the section bar's first and last stops hung half off the screen edges (at -3px and 393px of a 390px screen) | `.rhj__track{left:0;right:0}` in the three bar copies (`MD_RAIL`, `MD_RAIL_EV`, `MD_RAIL_HUB`) | The line is inset 6px on phones; computers keep 20px |

Items 2 and 3 are small and not yours alone (they are shared parts). Item 1 is the one to understand.

## Item 1 in detail: why the auto-open broke the page

PR #783 (Dec 8, Matt: the list should open by itself so readers see it without hunting for the
button) made the box open with a 650ms height animation the first time 60% of it was on screen.

- On this guide the box holds about 3,141px of events. Opening it while the reader is looking at it
  moves everything below it by that much, and the animation spreads it over many frames, so the
  browser records a run of shifts (one fresh run logged 16 in a row).
- Layout shifts only get a pass when they follow a tap, click or key press within 500ms. Scrolling
  does not count as input, so every one of these counted.
- It depended on timing, which is why it is easy to miss: the scores were 0.17, 3.04 and 3.68 on
  three identical fresh loads, depending on where the reader was when the box opened and whether
  the browser's scroll anchoring could compensate. A second scroll of the same page shows 0,
  because the box is already open.
- Proof it was this and nothing else: the same fresh-load test with only the auto-open switched off
  (marking the box `data-auto-done` before scrolling) scored 0 on both runs, and with the box open
  from the start it also scored 0 on both runs.

What Matt chose instead: show it open from the start. The reader still gets today's list without
tapping; the page is longer from the first paint, so nothing moves later.

Other places this pattern could hide: any content that expands, inserts or swaps in on scroll
without a tap (auto-open details, lazy lists that grow, widgets that load with no reserved height).
The Viator fallback widget (`vfSection`, `viator-fallback.js`) is one to watch: its frame is 480px
tall on a phone and nothing reserves that space. It did not cause a shift in these runs because it
loads before the reader gets there, but on a slow phone it could.

## What was already fine

- Nothing wider than the screen at 390px.
- No per-frame work while scrolling apart from the expected (section bar progress, the hero train
  animation while it is on screen).
- The event cards, at 87 to 182px tall on a phone, are exempt from the 1,000px `content-visibility`
  placeholder in `rtt-perf` because the explorer turns it off (`.ex-on section.rtt-pe-ride`).
  `#rtt-big` (447px real against a 1,400px placeholder) and the FAQ blocks still use the placeholder;
  they did not shift anything visible in these runs, but the gap is large, so worth knowing.

## How it was measured (so you can repeat it)

The browser window cannot be made phone-sized, so the page is loaded in a 390px iframe on the same
origin (any page on the site, for example `/robots.txt`), then scrolled 100px per frame to the bottom
while recording layout shifts. Run it at least three times on fresh loads (a cache-busting query
string), because the result depends on timing.

```js
async function run(path){
  document.body.innerHTML = '<iframe id="ph" src="' + path + '?r=' + Date.now() + '" style="width:390px;height:844px"></iframe>';
  const f = document.getElementById('ph'); await new Promise(r => f.onload = r);
  const w = f.contentWindow, d = w.document; await new Promise(r => setTimeout(r, 5000));
  let cls = 0; const big = [];
  new w.PerformanceObserver(l => l.getEntries().forEach(e => { cls += e.value; if (e.value > 0.05) big.push(Math.round(w.scrollY) + ':' + e.value.toFixed(2)); })).observe({ type: 'layout-shift' });
  for (let y = 0; y < d.documentElement.scrollHeight; y += 100) { w.scrollTo(0, y); await new Promise(r => w.requestAnimationFrame(() => setTimeout(r, 30))); }
  return { cls: +cls.toFixed(2), big };
}
// run('/alabama-events/best-christmas-activities')
```

Each layout-shift entry's `sources` names the elements that moved; when the whole content column is
the source, look above it for what changed size.

## Checklist for the next guides

1. Nothing opens, expands or inserts itself while the reader scrolls. If it should be seen, render it
   open (or in place) in the HTML.
2. Anything that loads later (widgets, ads, lists filled by script) gets its height reserved up front.
3. Scroll the page at 390px on a fresh load, three times, with the script above: CLS under 0.1 on
   every run.
4. No text under 12px on phones. Check computed sizes, not the CSS you wrote: sitewide injected
   styles can override it.
5. Nothing wider than the screen, and fixed bars fully inside it.

## Questions for you

- Was there a reason the list had to open on scroll rather than on load (for example keeping the
  page short for readers who skip it)? If so, a capped version (open to about one screen with
  "Show all") is the alternative Matt was offered; it would still move the page, only less.
- Are other guides you are building likely to have other scroll-triggered behaviour? If so, list
  them here or in your handoff so they can be checked with the script above.
