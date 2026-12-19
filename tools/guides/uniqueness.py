#!/usr/bin/env python3
"""How unique is a city guide's wording against the other guides? (target: 85% or more, Matt, Dec 19 2026)

    python3 tools/guides/uniqueness.py PAGE.html OTHER1.html OTHER2.html ... [--n 8] [--show 20]

Each file is a stored guide as the admin origin serves it
(curl -s -o x.html "https://rally-takes-the-train-site.squarespace.com/<guide path>?nc=$RANDOM").
Reads the visible text of the post (div.rtt-post, without scripts, styles, the gate, the book promo, the corgi and
"earn its spot" boxes, which the Worker hides), splits it into overlapping N-word phrases (default 8) and reports the
share of the guide's phrases that appear in none of the other guides. Prints the most repeated shared sentences so they
can be rewritten in the city's own words. Event names and addresses are naturally unique; shared section intros and
template sentences are what pull the number down."""
import argparse, html as H, re
from collections import Counter

DROP = [r'<section class="rtt-ul\b.*?</section>', r'<section class="rtt-s1"[^>]*id="rtt-look-inside".*?</section>',
        r'<(script|style|noscript|svg)\b[^>]*>.*?</\1>']

def cut_class(h, cls):
    """remove every element whose class attribute starts with cls, with its whole subtree"""
    out, i = [], 0
    rx = re.compile(r'<([a-z0-9]+)\b[^>]*class="' + re.escape(cls) + r'[^"]*"[^>]*>')
    while True:
        m = rx.search(h, i)
        if not m: out.append(h[i:]); break
        tag = m.group(1); out.append(h[i:m.start()])
        if m.group(0).endswith("/>"): i = m.end(); continue
        t = re.compile(r"<" + tag + r"\b|</" + tag + r">"); d, j = 0, m.start()
        for x in t.finditer(h, m.start()):
            d += 1 if x.group(0)[1] != "/" else -1
            if d == 0: j = x.end(); break
        else: j = m.end()
        i = j
    return " ".join(out)

def words(path):
    h = open(path, encoding="utf8").read()
    i = h.find('<div class="rtt-post"'); h = h[i:] if i >= 0 else h
    j = h.find("<footer"); h = h[:j] if j > 0 else h
    for d in DROP: h = re.sub(d, " ", h, flags=re.S)
    # template UI shared by every guide (Dec 19 2026): card fact lists (Host, Address, Confirmed), share buttons,
    # the Rally Shop box and the email gate. These are labels and data, not the guide's writing.
    # Also the site navigation every guide carries (Dec 19, Sacramento): the per-card weekly email box (rtt-alc),
    # the nearby-cities nav (rtt-nb), the "More for Christmas week at home" links and the area towns line (rb-n).
    h = re.sub(r"<dl\b.*?</dl>", " ", h, flags=re.S)
    for cls in ("rtt-shc", "rtt-gift", "rtt-fq", "rtt-ul", "rtt-xb", "rtt-alc", "rtt-nb", "rtt-more-links", "rb-n"):
        h = cut_class(h, cls)
    t = H.unescape(re.sub(r"<[^>]+>", " ", h)).lower().replace("’", "'")
    return re.findall(r"[a-z0-9']+", t), t

def shingles(w, n): return [" ".join(w[k:k + n]) for k in range(len(w) - n + 1)]

ap = argparse.ArgumentParser(); ap.add_argument("page"); ap.add_argument("others", nargs="+")
ap.add_argument("--n", type=int, default=8); ap.add_argument("--show", type=int, default=20)
a = ap.parse_args()
w, text = words(a.page); mine = shingles(w, a.n)
seen = Counter()
for o in a.others:
    for s in set(shingles(words(o)[0], a.n)): seen[s] += 1
shared = [s for s in mine if s in seen]
pct = 100 * (1 - len(shared) / max(1, len(mine)))
print(f"{a.page}: {len(w)} words, {len(mine)} phrases, {pct:.1f}% unique against {len(a.others)} guides")
# group shared phrases back into sentences for rewriting
sents = re.split(r"(?<=[.?!])\s+", re.sub(r"\s+", " ", text))
hits = Counter()
sh = set(shared)
for s in sents:
    ws = re.findall(r"[a-z0-9']+", s)
    k = sum(1 for x in shingles(ws, a.n) if x in sh)
    if k: hits[s.strip()[:200]] = k
for s, k in hits.most_common(a.show): print(f"  {k:4d}  {s}")
