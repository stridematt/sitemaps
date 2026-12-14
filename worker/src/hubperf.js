/* ---- Dec 13 2026 (Matt: mobile PageSpeed of /christmas-events-for-kids): the hub's own scripts, made cheap on a phone.
   The night hero's animation (snow, stars, Rally's little train, the map's sparkles) lives in the hub's Squarespace code
   block and, the same code, in src/trains-night.js for /christmas-train-rides. Every animation frame it read the size of
   the snow field (clientWidth) right after moving the train, which made the phone recompute style and layout of the
   whole page (13,000+ elements) up to 60 times a second: in a mobile Lighthouse run that was about 3 s of main thread,
   most of the page's Total Blocking Time, and it slowed every tap (INP). The finder's sort also built a new collator
   for every comparison.

   Each fix below replaces one exact piece of that code. If the code block changes and a piece is not found, that fix
   is skipped and the page runs as before (nothing is ever half applied: each fix is one replacement).
   - snow size: read once, then kept current by a ResizeObserver instead of every frame
   - map sparkles: the same for the map stage
   - the little train: its path is sampled once into a table; each frame reads the table instead of asking the SVG
     (getPointAtLength makes the browser bring style and layout up to date first)
   - the loop starts once the page has finished parsing (DOMContentLoaded), so it never competes with the first paint
   - the hero's CSS animations pause while the hero is off screen (the canvas snow already did)
   - the finder's A to Z sort uses one Intl.Collator (same order as localeCompare with the same options)
   What a reader sees does not change. ---- */

const SIZE_FIND = "function size(f) {\n    var w = f.host.clientWidth, h = f.host.clientHeight; if (!w || !h) return false;";
const SIZE_REPL = "function size(f) {\n    if (f.rw == null || !f.ro) { f.rw = f.host.clientWidth; f.rh = f.host.clientHeight; if (window.ResizeObserver && !f.ro) { f.ro = new ResizeObserver(function () { f.rw = f.host.clientWidth; f.rh = f.host.clientHeight; }); f.ro.observe(f.host); } }\n    var w = f.rw, h = f.rh; if (!w || !h) return false;";

const STAGE_FIND = "var w = stage.clientWidth, h = stage.clientHeight, i, q, k, a, len, x, y;";
const STAGE_REPL = "if (stW == null || !stRO) { stW = stage.clientWidth; stH = stage.clientHeight; if (window.ResizeObserver && !stRO) { stRO = new ResizeObserver(function () { stW = stage.clientWidth; stH = stage.clientHeight; }); stRO.observe(stage); } }\n    var w = stW, h = stH, i, q, k, a, len, x, y;";
const STAGE_DECL_FIND = "  function sparkle(now) {";
const STAGE_DECL_REPL = "  var stW = null, stH = 0, stRO = null;\n  function sparkle(now) {";

const TRAIN_FIND = "var d = Math.max(0, Math.min(tl, ts - offs[i])), p = track.getPointAtLength(d), q = track.getPointAtLength(Math.min(tl, d + 3)),";
const TRAIN_REPL = "var d = Math.max(0, Math.min(tl, ts - offs[i])), p = xnPt(d), q = xnPt(Math.min(tl, d + 3)),";
const TRAIN_DECL_FIND = "  function placeTrain() {";
const TRAIN_DECL_REPL = "  var xnLut = null, xnStep = 1;\n" +
  "  function xnPt(d) {\n" +
  "    if (!xnLut) { xnLut = []; var m = Math.max(1, Math.ceil(tl / 1.5)); xnStep = tl / m; for (var s = 0; s <= m; s++) { var o = track.getPointAtLength(s === m ? tl : s * xnStep); xnLut.push(o.x, o.y); } }\n" +
  "    var u = Math.max(0, Math.min(tl, d)) / xnStep, j = Math.floor(u), f = u - j, n = xnLut.length / 2 - 1, a = Math.min(n, Math.max(0, j)), b = Math.min(n, a + 1);\n" +
  "    return {x: xnLut[2 * a] + (xnLut[2 * b] - xnLut[2 * a]) * f, y: xnLut[2 * a + 1] + (xnLut[2 * b + 1] - xnLut[2 * a + 1]) * f};\n" +
  "  }\n" +
  "  function placeTrain() {";

const KICK_FIND = "function kick() { if (!raf && moving()) {";
const KICK_REPL = "var xnGo = document.readyState !== 'loading'; if (!xnGo) document.addEventListener('DOMContentLoaded', function () { xnGo = true; setTimeout(kick, 0); });\n  function kick() { if (!raf && moving() && xnGo) {";

const SORT_FIND = "function byName(a, b) { return a.name.localeCompare(b.name, 'en', {sensitivity: 'base'}); }";
const SORT_REPL = "var xnColl = window.Intl && Intl.Collator ? new Intl.Collator('en', {sensitivity: 'base'}) : null;\n  function byName(a, b) { return xnColl ? xnColl.compare(a.name, b.name) : a.name.localeCompare(b.name, 'en', {sensitivity: 'base'}); }";

// the hero's CSS animations (the wheels, the smoke puffs, Rally bobbing, the shooting star) kept running when the hero
// was scrolled away: a style and paint update every frame for something nobody saw. The hero's own visibility watcher
// now marks it xn-off while it is off screen, and HUB_PAUSE_CSS pauses its animations until it comes back.
const PAUSE_FIND = "else fields.forEach(function (f) { if (f.host === e.target) f.vis = e.isIntersecting; });";
const PAUSE_REPL = "else fields.forEach(function (f) { if (f.host === e.target) { f.vis = e.isIntersecting; if (f.host.classList) f.host.classList.toggle('xn-off', !e.isIntersecting); } });";
export const HUB_PAUSE_CSS = ".xn-off,.xn-off *{animation-play-state:paused !important}";

// the site's cookie banner translator (Squarespace code injection, runs on every change of the banner): it measured
// the page's whole visible text (innerText, a full layout of the page) before checking whether any foreign-language
// block could count at all. Now it measures only when a block is long enough to count (600 characters or more); the
// answer is the same.
const LANG_FIND = "need=Math.max(600,0.15*((mm.innerText||mm.textContent||'').length));\n  for(var ci=0;ci<cs.length;ci++){ if((cs[ci].textContent||'').length>=need){ c=cs[ci]; break; } }";
const LANG_REPL = "need=0;\n  for(var ci=0;ci<cs.length;ci++){ var cl=(cs[ci].textContent||'').length; if(cl<600) continue; if(!need) need=Math.max(600,0.15*((mm.innerText||mm.textContent||'').length)); if(cl>=need){ c=cs[ci]; break; } }";

// the site's header script (Squarespace code injection) builds the seasonal bar at the top of the header as soon as the
// header and "#sections" are parsed, and presets the header height, "so the page doesn't jump". The hub's newer
// Squarespace layout has no #sections, so the bar only came at DOMContentLoaded (5 to 8 s on a phone) and pushed the
// whole page down 46px: the shift Lighthouse lists for the hub (0.05). On the hub the first page section counts too.
const BAR_FIND = "function rhEarly() { if (!document.getElementById('header') || !document.getElementById('sections')) return false;";
const BAR_REPL = "function rhEarly() { if (!document.getElementById('header') || !(document.getElementById('sections') || document.querySelector('.page-section'))) return false;";

// [name, [[find, replace], ...]]: every pair of a fix must be found exactly once, or the fix is skipped
export const HUB_MOTION_FIXES = [
  ["snow-size", [[SIZE_FIND, SIZE_REPL]]],
  ["map-size", [[STAGE_FIND, STAGE_REPL], [STAGE_DECL_FIND, STAGE_DECL_REPL]]],
  ["train-table", [[TRAIN_FIND, TRAIN_REPL], [TRAIN_DECL_FIND, TRAIN_DECL_REPL]]],
  ["start-after-parse", [[KICK_FIND, KICK_REPL]]],
  ["pause-offscreen", [[PAUSE_FIND, PAUSE_REPL]]],
  ["sort-collator", [[SORT_FIND, SORT_REPL]]],
  ["cookie-lang", [[LANG_FIND, LANG_REPL]]],
  ["header-bar-early", [[BAR_FIND, BAR_REPL]]],
];

// one script's text (or the whole page): returns { text, applied: [fix names] }
export function hubMotionFix(text) {
  let s = String(text || "");
  const applied = [];
  for (const [name, pairs] of HUB_MOTION_FIXES) {
    if (!pairs.every(([f]) => s.split(f).length === 2)) continue;
    // already applied (a declaration fix keeps its find text, so look for the replacement first)
    if (pairs.some(([, r]) => s.includes(r))) continue;
    for (const [f, r] of pairs) { const k = s.indexOf(f); s = s.slice(0, k) + r + s.slice(k + f.length); }
    applied.push(name);
  }
  return { text: s, applied };
}

/* Layout and layout shift (CLS), styles only, nothing a reader sees changes:
   - the hub's Squarespace section is "vertically centered" with a minimum height. While the page is still arriving
     the section is short, so the night hero sat in the middle and then jumped up as the rest arrived; then the
     section's top padding dropped from 54px to 10px once the hub's own :has() rule matched (the largest shifts in
     Lighthouse, about 0.05 to 0.14). Top aligned and 10px from the first paint; once the page is in, it looks the same.
   - the hero's hill and train (an SVG pinned to the hero's bottom) arrive before the hero's text, so for a moment
     they showed near the top of a short hero and then dropped to the bottom (up to 0.14 in a phone run). The SVG
     stays invisible until the hero is complete (something follows it on the page) or the hero's script has run;
     it takes its space all along, so nothing moves.
   - the long parts below the first screen (the train rides, this weekend, browse by kind, city guides, other
     countries, the kits and the ornaments) get content-visibility:auto: the phone skips their style
     and layout until a reader scrolls near them. Their text, links and structured data stay in the HTML, Google and
     find in page still see everything. contain-intrinsic-size holds their space (the measured height on a phone and
     on a laptop; "auto" keeps the real height once a part has been shown), so the scroll bar and anchors stay put. */
export const HUB_PERF_SECTIONS = [
  // [selector, phone height, wide screen height] (px, measured Dec 13 2026 with a phone at 412 wide and at 1280 wide).
  // The FAQ and the A to Z list are left out: their headings' margins would stop collapsing into the section (a 10 to
  // 20px change), and the A to Z's closed groups cost little to begin with.
  ["#rtt-tr-kids", 2540, 1570],
  ["#this-weekend", 960, 2860],
  ["#by-kind", 620, 940],
  ["#city-guides", 810, 1300],
  ["#other-countries", 2790, 1260],
  ["section.xn-kx", 1200, 380],
  ["section.xn-mx", 1080, 700],
];
export const HUB_PERF_CSS = '<style id="rtt-hub-perf-css">' +
  ".page-section.rtt-hub-sec{align-items:flex-start !important}.page-section.rtt-hub-sec>.content-wrapper{padding-top:10px !important}" + HUB_PAUSE_CSS +
  "@supports selector(:has(+ *)){#rtt-christmas-events-kids>.xn-night .xn-scene{visibility:hidden}#rtt-christmas-events-kids>.xn-night:has(~ *) .xn-scene,#rtt-christmas-events-kids.xn-magic>.xn-night .xn-scene{visibility:visible}}" +
  "@supports (content-visibility:auto){" +
  HUB_PERF_SECTIONS.map(([sel, ph]) => `${sel}{content-visibility:auto;contain-intrinsic-size:auto ${ph}px}`).join("") +
  "@media (min-width:768px){" + HUB_PERF_SECTIONS.map(([sel, , wd]) => `${sel}{contain-intrinsic-size:auto ${wd}px}`).join("") + "}" +
  "}</style>";

const FIRST_FINDS = HUB_MOTION_FIXES.map(([, pairs]) => pairs[0][0]);

// the hub page: its inline scripts that carry one of the fixes, and the style block before </head>
export function hubPerf(html) {
  const src = String(html || "");
  if (!src.includes('id="rtt-christmas-events-kids"')) return { html: src, applied: [] };
  const applied = [];
  let out = src.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g, (all, a, body, c) => {
    if (/\ssrc\s*=/i.test(a) || !FIRST_FINDS.some((f) => body.includes(f))) return all;
    const r = hubMotionFix(body);
    applied.push(...r.applied);
    return r.applied.length ? a + r.text + c : all;
  });
  // the Squarespace section that holds the hub gets a class of its own, so the rules above apply from the first paint
  // (a :has() rule on the same section only took effect once the whole hero had arrived)
  { const k = out.indexOf('id="rtt-christmas-events-kids"'), j = k > 0 ? out.lastIndexOf("<section", k) : -1, e = j >= 0 ? out.indexOf(">", j) : -1;
    if (e > j && j >= 0) { const tag = out.slice(j, e + 1);
      const t2 = tag.replace(/\sclass=(["'])([^"']*\bpage-section\b[^"']*)\1/, (m, q, v) => (/\brtt-hub-sec\b/.test(v) ? m : ` class=${q}${v.trim()} rtt-hub-sec${q}`));
      if (t2 !== tag) { out = out.slice(0, j) + t2 + out.slice(e + 1); applied.push("section"); } } }
  const hd = out.indexOf("</head>");
  if (hd > 0 && !out.includes('id="rtt-hub-perf-css"')) { out = out.slice(0, hd) + HUB_PERF_CSS + out.slice(hd); applied.push("css"); }
  return { html: out, applied };
}
