"""Dec 9 2026 (lead, Wikipedia cleanup): drop structured data `citation` entries that name Wikipedia (a citation declares
a source; `sameAs` entity links stay). Run: python3 _wiki_citations.py <slug> [...]; edits <slug>.html in place, each
entry must be found exactly once, every JSON-LD block must still parse."""
import json, re, sys, os, hashlib
here = os.path.dirname(os.path.abspath(__file__))
for slug in sys.argv[1:]:
    p = os.path.join(here, slug + '.html'); s = open(p).read()
    items = re.findall(r'(?:, )?\{"@type": "CreativeWork", "name": "[^"]*\(Wikipedia\)", "url": "https://en\.wikipedia\.org/[^"]*"\}(?:, )?', s)
    assert len(items) == 1, (slug, items)
    it = items[0]
    keep = ', ' if it.startswith(', ') and it.endswith(', ') else ''
    s = s.replace(it, keep, 1)
    for m in re.finditer(r'<script type="application/ld\+json">([\s\S]*?)</script>', s): json.loads(m.group(1))
    ld = ' '.join(re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', s))
    assert not re.search(r'"citation"[^\]]*wikipedia', ld, re.I), slug
    open(p, 'w').write(s); print(slug, hashlib.sha256(s.encode()).hexdigest())
