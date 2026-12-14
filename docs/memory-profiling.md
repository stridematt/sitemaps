# Finding what uses the Worker's memory (Dec 13 2026)

The Worker gets 128 MB per copy (isolate). Going over ends every request that copy is serving, with "Worker exceeded
memory limit" in Workers Logs (dashboard: Workers & Pages, rtt-hreflang, Observability, Invocations, search
`"exceeded memory limit"`). The trigger listed is often not the page that used the memory: look for the slow, big pages
in the same second.

## Measure one page build

1. Save the page as Squarespace sends it (before the Worker):
   `curl -s -A "Mozilla/5.0 rtt-worker-tests" https://rally-takes-the-train-site.squarespace.com/<path> -o page.html`
2. Run the healer on it under a heap cap, and lower the cap until it fails:

```js
// run.mjs: node --max-old-space-size=<MB> run.mjs page.html /christmas-events/<old base>
import { readFileSync } from "node:fs";
const M = await import("<repo>/worker/src/index.js");
const live = JSON.parse(readFileSync("<repo>/tools/truth/live.json", "utf8"));
const [file, path] = process.argv.slice(2);
console.log(M.runHealer("city", readFileSync(file, "utf8"), live, path, M.refToday(), null).length);
```

Node needs about 25 MB for the Worker's own code. A guide that needs more than about 100 MB here is at risk.

3. When it fails, take a heap snapshot near the cap
   (`node --max-old-space-size=<MB> --heapsnapshot-near-heap-limit=1 run.mjs ...`) and list the biggest strings and
   what holds them. Many copies of `<!doctype html>` of slowly falling size mean a loop that rebuilds the page per item.

## Dec 13 2026 results (smallest heap that builds the page, in Node)

| Page (origin size) | Before | After |
|---|---|---|
| Los Angeles guide (2.3 MB) | 256 MB | 96 MB |
| Texas state guide (3.3 MB) | 256 MB | 128 MB |
| Chicago guide (2.7 MB) | 256 MB | 128 MB |
| Dublin city page (3.1 MB) | 400 MB | 128 MB |

The output is byte for byte the same before and after on all four.

## Measure the whole request, not only the heal (Dec 14 2026)

`runHealer` alone misses what a state guide does around the heal: the whole-state count heals every pool guide. To see
it, run the Worker's own `fetch()` in Node with stubbed `caches`, KV and D1 (the D1 stub answers the page moves query
from `WK_CITIES`, so `MOVES.from` knows the guides), and every outside request saved to disk so old and new code read
the same bytes. Freeze `Date` so both builds see the same minute, then `cmp` the two pages. Keep large KV values off the
JavaScript heap (as Buffers) or the harness, not the Worker, sets the heap you need.

Measured that way on Dec 14 2026 (California state guide, a 30 minute old shared count, the normal case in production):

| | Before | After |
|---|---|---|
| Reader of the California guide waits | 10.8 s (19.7 s in a new copy of the Worker) | 1.3 s (1.65 s) |
| Texas, Illinois, Florida, New York readers | 4.0, 3.1, 1.8, 2.5 s | 2.0, 1.5, 1.0, 1.4 s |
| Total CPU (the same recount, run later) | 11.3 s | 11.3 s |
| Rerun on main at 07142fb (after #1243, #1245, #1246; a fresh build): California, Texas, Florida, Hawaii | 10.8, 8.0, 12.7, 1.2 s | 1.2, 1.4, 0.9, 1.1 s |
| Smallest heap for a California visit and its recount (Node, on 07142fb) | 112 MB | 112 MB (memory is not what this changes) |

Same bytes before and after on the California, Texas, Florida, Illinois, New York, Hawaii and Alaska guides and the
California and Texas weekend pages. (A first page in a brand new copy of the Worker can differ in one guarded link,
the guard sweep racing the build, as before; the second build is identical.)

## What is left

The pages themselves are big: Squarespace sends 2.3 to 3.3 MB per guide (about 1 MB of inline scripts, 350 KB of
styles, 250 to 400 KB of inline SVG), and about 18,000 characters outside Latin-1 (curly quotes, emoji) make V8 store
the whole page as two bytes a character, so each copy is 4.5 to 6.8 MB. Fewer, smaller copies (moving inline scripts
and styles out of the Squarespace post into files) is the next step if the errors come back.

Dec 14 2026: the SITE_DIET blocks that can never run on a healed page now leave it as soon as it is read (`originDiet`,
201 K and 7,955 of the 18,000 characters outside Latin-1): 4 to 10% less CPU per build, served pages the same. Making
the page Latin-1 does not help (the heal writes its own ’ ✓ → characters, and the measured heap did not change).
The inventory and the ordered list of what to move or delete in Squarespace: [origin-slimming.md](origin-slimming.md).

## Build time, not only memory (Dec 14 2026)

Profile a build's time with `node --cpu-prof` on the same `run.mjs` and sort the profile by self time. On French city
pages a single regular expression (`mdFrStale`'s sentence rule) was 60% of the heal. Patterns to look for: a rule that
starts with an optional or repeated part (`\s*`, `[^x]{0,400}?`) and runs over the whole page, inline scripts and
styles included. If no match can hold a `<` or `>`, run it only on the stretches that hold a word it needs
(`segReplace`), and prove the output is the same with old and new code on real pages. Details: city-pages.md,
"Build speed".
