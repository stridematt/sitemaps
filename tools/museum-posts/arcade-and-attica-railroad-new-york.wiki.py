# Wikipedia cleanup (Matt, Dec 9 2026): arcade-and-attica-railroad-new-york (cleanup agent A).
# Reads <slug>.html (the stored body, equal to origin/main), saves it as <slug>.prev-wiki.html, applies the edits below
# (each must match exactly once), checks that no visible Wikipedia is left outside the JSON-LD and the house voice,
# and writes <slug>.html. The publish date stays as it is.
# Run: python3 tools/museum-posts/arcade-and-attica-railroad-new-york.wiki.py
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'arcade-and-attica-railroad-new-york'

EDITS = [
 ('<li><a href="https://en.wikipedia.org/wiki/Arcade_and_Attica_Railroad" target="_blank" rel="noopener">Wikipedia: Arcade and Attica Railroad<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
  ''),
 ('history from the railroad&rsquo;s history and news pages and Wikipedia. The Arcade &amp; Attica Railroad reviewed this guide',
  'history from the railroad&rsquo;s history and news pages. The Arcade &amp; Attica Railroad reviewed this guide')
]

def apply(s, strict=True):
    for old, new in EDITS:
        n = s.count(old)
        if strict:
            assert n == 1, (n, old[:140])
        s = s.replace(old, new)
    return s

def checks(s):
    vis = re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', '', s)
    assert not re.search(r'wikipedia', vis, re.I), 'visible Wikipedia left'
    for ld in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', s):
        rest = re.sub(r'"sameAs": (\[[^\]]*\]|"[^"]*")', '', ld)
        assert not re.search(r'wikipedia', rest, re.I), 'Wikipedia outside sameAs in JSON-LD'
    for _, new in EDITS:
        t = re.sub(r'<[^>]+>', ' ', new)
        assert '—' not in t and '–' not in t and '&mdash;' not in t and '&ndash;' not in t, 'dash: ' + t[:80]
        assert '!' not in t, 'exclamation: ' + t[:80]
        for w in ('magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of'):
            assert w not in t.lower(), w

if __name__ == '__main__':
    base = open(os.path.join(here, slug + '.html')).read()
    prev = os.path.join(here, slug + '.prev-wiki.html')
    if not os.path.exists(prev):
        open(prev, 'w').write(base)
    src = open(prev).read()
    out = apply(src)
    checks(out)
    open(os.path.join(here, slug + '.html'), 'w').write(out)
    print('ok', slug, len(src), '->', len(out))
