/* Dec 13 2026 (PageSpeed, mobile, /california-events/los-angeles/best-christmas-activities): the snow and train header
   at the top of the Christmas events posts (the "xn" header script in the Squarespace page, script with id xn-track in
   its SVG) asked the page for the header's size on every animation frame (top.clientWidth in paint) right after moving
   the train cars (setAttribute transform in place), and read the track's geometry between car moves. Each read after a
   write made the browser lay out the whole 1 MB guide again: 2.9 s of forced layout in 6 s on a phone at 4x CPU slowdown
   (Playwright, long animation frames), every frame the header is on screen.
   Same animation, no layout per frame: the size is read once and again only after a resize, and the cars' positions are
   all read before any car is moved. Exact strings only: a page whose header script differs is left as it is. */
var HERO_PAINT_OLD = "function paint(dt, now) {\n    if (!size()) return;";
// the header's size is read again whenever it changes (ResizeObserver: after the browser's own layout, never forcing one)
var HERO_PAINT_NEW = "function paint(dt, now) {\n    if (!paint.ro && window.ResizeObserver) { paint.ro = new ResizeObserver(function () { paint.ok = 0; }); paint.ro.observe(top); }\n    if (!(paint.ok && W && H)) { if (!size()) return; paint.ok = 1; }";
var HERO_RESIZE_OLD = "var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { span(false);";
var HERO_RESIZE_NEW = "var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { paint.ok = 0; span(false);";
var HERO_PLACE_OLD = "function place() { for (var i = 0; i < cars.length; i++) { var d = Math.max(0, Math.min(tl, ts - offs[i])), p1 = track.getPointAtLength(d), q = track.getPointAtLength(Math.min(tl, d + 3)), an = d >= tl - 3 ? 0 : Math.atan2(q.y - p1.y, q.x - p1.x) * 57.2958; cars[i].setAttribute('transform', 'translate(' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) + ') rotate(' + an.toFixed(1) + ') scale(' + sc + ')'); } }";
// the track is read once, into a table of points every 4 units (getPointAtLength), and each frame looks its points up in
// the table (straight-line between two points), so a frame moves the cars without asking the page anything
var HERO_PLACE_NEW = "var ptT = null; function ptAt(d) { if (!ptT) { ptT = []; for (var x = 0; x < tl + 4; x += 4) { var pp = track.getPointAtLength(Math.min(tl, x)); ptT.push(pp.x, pp.y); } } var u = Math.max(0, Math.min(tl, d)) / 4, j = Math.min(ptT.length / 2 - 2, Math.floor(u)), f = Math.min(1, u - j); if (j < 0) return { x: ptT[0], y: ptT[1] }; return { x: ptT[2 * j] + (ptT[2 * j + 2] - ptT[2 * j]) * f, y: ptT[2 * j + 1] + (ptT[2 * j + 3] - ptT[2 * j + 1]) * f }; }\n  function place() { for (var i = 0; i < cars.length; i++) { var d = Math.max(0, Math.min(tl, ts - offs[i])), p1 = ptAt(d), q = ptAt(Math.min(tl, d + 3)), an = d >= tl - 3 ? 0 : Math.atan2(q.y - p1.y, q.x - p1.x) * 57.2958; cars[i].setAttribute('transform', 'translate(' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) + ') rotate(' + an.toFixed(1) + ') scale(' + sc + ')'); } }";
function once(s, a) { const i = s.indexOf(a); return i >= 0 && s.indexOf(a, i + 1) < 0; }
export function heroLean(html) {
  if (!html || html.indexOf("xn-track") < 0) return html;
  if (!once(html, HERO_PAINT_OLD) || !once(html, HERO_RESIZE_OLD)) return html;
  let out = html.replace(HERO_PAINT_OLD, () => HERO_PAINT_NEW).replace(HERO_RESIZE_OLD, () => HERO_RESIZE_NEW);
  if (once(out, HERO_PLACE_OLD)) out = out.replace(HERO_PLACE_OLD, () => HERO_PLACE_NEW);
  return out;
}
export { HERO_PAINT_OLD, HERO_PAINT_NEW, HERO_PLACE_OLD, HERO_PLACE_NEW, HERO_RESIZE_OLD, HERO_RESIZE_NEW };

/* Dec 13 2026 (same measurement): a flagship guide carries 80 to 100 event cards (Los Angeles 87), and a phone laid out
   and styled every one of them on load and again on each change to the page, though only the first few are on screen:
   5.6 s of style and layout and 11 s of blocking time at 4x CPU slowdown. Now a card is laid out only when it comes near
   the screen (content-visibility:auto), with a placeholder the height of a card measured on the live page (Los Angeles
   at 412, 800 and 1280 px: 88, 100 and 81 px on average), so the page is as long as before and the scroll bar does not
   jump. Each card's text, links and structured data stay in the HTML, for search and for find in page. The explorer had
   turned the site-wide rule (mdPerf, a 1000 px placeholder) off for its rows because rows of about 80 px drew as blank
   boxes behind 1000 px placeholders; with placeholders the size of a row that does not happen, so this rule (":root"
   to outrank ".ex-on") turns it back on for the flagship guides.
   Jump links land where they did: with the measured placeholders the page is exactly as long as before (32,652 px at
   412 px, with and without this), and jumps to #free-events, #paid-events, #past-events and the cards land on the same
   spot as before in Playwright. */
var CARDS_LEAN_CSS = '<style id="rtt-cards-lean">:root main section.rtt-pe-ride{content-visibility:auto;contain-intrinsic-size:auto 81px}@media (max-width:640px){:root main section.rtt-pe-ride{contain-intrinsic-size:auto 88px}}@media (min-width:641px) and (max-width:1023px){:root main section.rtt-pe-ride{contain-intrinsic-size:auto 100px}}@media print{:root main section.rtt-pe-ride{content-visibility:visible}}</style>';
export function cardsLean(html) {
  if (!html || html.indexOf('id="rtt-cards-lean"') >= 0) return html;
  if ((html.match(/<section class="rtt-pe-ride\b/g) || []).length < 12) return html;   // a short page gains nothing
  const h = html.indexOf("</head>"), b = html.lastIndexOf("</body>");
  if (h < 0 || b < h) return html;
  return html.slice(0, h) + CARDS_LEAN_CSS + html.slice(h, b) + html.slice(b);
}
export { CARDS_LEAN_CSS };
