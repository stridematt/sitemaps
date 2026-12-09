# Wikipedia cleanup (Matt, Dec 9 2026): danbury-railway-museum-connecticut (cleanup agent A).
# Reads <slug>.html (the stored body, equal to origin/main), saves it as <slug>.prev-wiki.html, applies the edits below
# (each must match exactly once), checks that no visible Wikipedia is left outside the JSON-LD and the house voice,
# and writes <slug>.html. The publish date stays as it is.
# Run: python3 tools/museum-posts/danbury-railway-museum-connecticut.wiki.py
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'danbury-railway-museum-connecticut'

EDITS = [
 ('a loop track tied the lines together in 1896, and the city pushed for one proper depot.</p>',
  'a loop track tied the lines together in 1896, and the New Haven brought its passenger service together in one new depot.</p>'),
 ('A. Malkin designed it in buff and brown brick, Richardsonian Romanesque in its bones with Colonial Revival windows, in an L shape',
  'It went up in buff and brown brick, an eclectic design with Richardsonian and Colonial Revival touches, in an L shape'),
 ('The slide came after World War II, as highways took the freight and cars, planes and hatless heads took the riders.',
  'The slide came after World War II, as highways took the freight and cars took the riders.'),
 ('The last intercity train left for Pittsfield in 1972, and Metro-North closed the building in 1993.</p>',
  'The last train on the Pittsfield run left in 1972, and most of the station stood empty after it.</p>'),
 ('<li><b>1993</b><span>Metro-North closes the station.</span></li>\n',
  ''),
 ('About a thousand people came to the station&rsquo;s rededication in late 1995.',
  'The restored station was rededicated on October 29, 1995.'),
 ('<p>Out back is a 15-track, 10-acre yard',
  '<p>Out back is a 10-acre yard'),
 ('in the early 2000s; older accounts date the start of that work to 1998. It was listed',
  'in the early 2000s. It was listed'),
 ('the restored station was rededicated in late 1995 before about a thousand people, and the museum moved in during April 1996.</p>',
  'the restored station was rededicated in late 1995, and the museum moved in during April 1996.</p>'),
 ('the restored station was rededicated in late 1995 before about a thousand people, and the museum moved in during April 1996."',
  'the restored station was rededicated in late 1995, and the museum moved in during April 1996."'),
 ('with a 10-acre, 15-track railyard of more than 70 pieces',
  'with a 10-acre railyard of more than 70 pieces'),
 ('<li><a href="https://en.wikipedia.org/wiki/Danbury_Railway_Museum" target="_blank" rel="noopener">Danbury Railway Museum on Wikipedia<span class="rtt-sr">(opens in a new tab)</span></a></li>',
  ''),
 ('History is from the museum&rsquo;s About, Union Station, Turntable and Pumphouse pages and the turntable&rsquo;s National Register nomination, with some details first found on Wikipedia.',
  'History is from the museum&rsquo;s About, Union Station, Turntable, Pumphouse and electrics pages and the National Register nominations for Union Station and the turntable.'),
 ('{"@type": "CreativeWork", "name": "Danbury Railway Museum (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Danbury_Railway_Museum"}',
  '{"@type": "CreativeWork", "name": "National Register of Historic Places: Union Station, Danbury, nomination (1986)", "url": "https://npgallery.nps.gov/NRHP/GetAsset/NRHP/86002750_text"}'),
 ('National Register of Historic Places: New Haven Railroad Danbury Turntable, nomination (2005)<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>',
  'National Register of Historic Places: New Haven Railroad Danbury Turntable, nomination (2005)<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://npgallery.nps.gov/NRHP/GetAsset/NRHP/86002750_text" target="_blank" rel="noopener">National Register of Historic Places: Union Station, Danbury, nomination (1986)<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>')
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
