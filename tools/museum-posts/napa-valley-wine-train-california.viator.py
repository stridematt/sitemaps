# Napa Valley Wine Train guide: book its three Viator packages (Dec 9 2026, Matt: "put the viator links").
# Links are Viator's partner format, as the partner dashboard's link tool builds them for account P00336553:
#   <product URL>?pid=P00336553&mcid=42383&medium=link&campaign=museum-napa-wine-train
# Products checked live on viator.com Dec 9 2026 (none "unavailable"); titles and lengths from Viator's listings.
# Input: <slug>.prev-viator.html (the stored body, sha checked before publishing). Output: <slug>.html.
import hashlib, os, re
here = os.path.dirname(os.path.abspath(__file__)); slug = "napa-valley-wine-train-california"
src = open(os.path.join(here, slug + ".prev-viator.html")).read(); s = src
Q = "?pid=P00336553&amp;mcid=42383&amp;medium=link&amp;campaign=museum-napa-wine-train"
P = [
  ("Wine Train to St. Helena with Gourmet Lunch", "About 3 hours. A multi-course lunch in a restored dining car on the round trip from Napa to St. Helena.",
   "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train/d914-5850TRAIN"),
  ("Vista Dome Lunch Car", "About 3 hours. The same lunch run, with your table in the Wine Train&rsquo;s Vista Dome car.",
   "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train-Vista-Dome-Car/d914-5850P11"),
  ("Wine Train Ride with Gourmet Dinner", "About 2 hours 30 minutes. An evening run with a gourmet dinner served on board.",
   "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train/d914-5850DINNERTRAIN"),
]
arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>'
items = "".join(
  f'<li class="rtt-vb__i"><h3>{t}</h3><p>{d}</p><a class="rtt-post__btn" href="{u}{Q}" target="_blank" rel="sponsored noopener" '
  f'data-partner="viator" data-place="museum-book">See dates and prices on Viator {arrow}<span class="rtt-sr">(opens in a new tab)</span></a></li>'
  for t, d, u in P)
sec = ('<section class="rtt-mp-sec rtt-vb" id="book" aria-labelledby="book-h"><h2 id="book-h">Book the Napa Valley Wine Train on Viator</h2>'
       '<p>Viator sells three Wine Train packages, each with its own calendar and live prices. All of them leave from the Wine Train&rsquo;s station in downtown Napa.</p>'
       f'<ul class="rtt-vb__l" role="list">{items}</ul>'
       '<p class="rtt-vb__d">The buttons open Viator in a new tab, and Rally may earn a commission at no cost to you. Viator and the railroad set the prices and the dates on sale.</p>'
       '<style>.rtt-vb__l{list-style:none;margin:16px 0;padding:0;display:grid;gap:14px}.rtt-vb__i{border:1px solid #e4dccb;border-radius:14px;padding:16px 18px;background:#fff}'
       '.rtt-vb__i h3{margin:0 0 6px;font-size:1.08rem}.rtt-vb__i p{margin:0 0 12px}.rtt-vb__d{font-size:.92rem;color:#4a4a4a}'
       '.rtt-vb .rtt-post__btn{min-height:44px}</style></section>\n')
a = '<section class="rtt-mp-sec rtt-rv" aria-labelledby="kids">'
assert s.count(a) == 1; s = s.replace(a, sec + a)
t = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
assert s.count(t) == 1; s = s.replace(t, t + '<li><a href="#book">Book on Viator</a></li>')
assert s.count("pid=P00336553") == 3 and "id=\"book\"" in s
vis = re.sub(r"<[^>]+>", " ", sec)
for bad in ["—", "–", "!", "magical", "Magical"]: assert bad not in vis, bad
open(os.path.join(here, slug + ".html"), "w").write(s)
print("prev", hashlib.sha256(src.encode()).hexdigest()); print("new ", hashlib.sha256(s.encode()).hexdigest())
