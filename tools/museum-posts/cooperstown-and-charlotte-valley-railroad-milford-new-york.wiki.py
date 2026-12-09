# Wikipedia cleanup (Matt, Dec 9 2026): cooperstown-and-charlotte-valley-railroad-milford-new-york (cleanup agent A).
# Reads <slug>.html (the stored body, equal to origin/main), saves it as <slug>.prev-wiki.html, applies the edits below
# (each must match exactly once), checks that no visible Wikipedia is left outside the JSON-LD and the house voice,
# and writes <slug>.html. The publish date stays as it is.
# Run: python3 tools/museum-posts/cooperstown-and-charlotte-valley-railroad-milford-new-york.wiki.py
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'cooperstown-and-charlotte-valley-railroad-milford-new-york'

EDITS = [
 ('<p>For a while the branch grew in both directions. An extension north to Richfield Springs opened in 1869 and lasted until 1941, and another pushed south to the Hemlocks on Charlotte Creek in Davenport. A fire',
  '<p>For a while the branch meant to grow in both directions: the State authorized an extension north to Richfield Springs in 1869 and another, in 1885, to the Hemlocks on Charlotte Creek in Davenport. A fire'),
 ('A group of brothers and local businessmen formed the Cooperstown and Charlotte Valley Railroad because Thomas Cornell of Kingston had, as they saw it, been putting off his promise since 1872 to carry the Ulster and Delaware west from Stamford to Oneonta.',
  'A group of Cooperstown men formed the Cooperstown and Charlotte Valley Railroad because Thomas Cornell of Kingston was, as they saw it, putting off carrying the Ulster and Delaware west from Bloomville to Oneonta.'),
 ('until the Ulster and Delaware finally arrived in 1900 and shared a station',
  'until the Ulster and Delaware, which began building west from Bloomville in March 1899, finally arrived and shared a station'),
 ('A dotted line north to Richfield Springs shows the extension abandoned in 1941. ',
  ''),
 ('<path d="M60 40 V12" stroke="#231c19" stroke-width="3" stroke-dasharray="2 5"/>\n',
  ''),
 ('<text x="76" y="16" text-anchor="start">to Richfield Springs (gone 1941)</text>',
  ''),
 ('Passenger trains between Cooperstown Junction and the Ulster and Delaware ended on August 10, 1905, and the last scheduled passenger train of all ran on June 24, 1934.',
  'The last scheduled passenger train ran on June 24, 1934.'),
 ('<h3 class="amx-h3">Freight, boxcars on a hill and a volunteer rescue</h3>',
  '<h3 class="amx-h3">Freight, stored boxcars and a volunteer rescue</h3>'),
 ('It ran tourist trains too, first behind an ex-Army 0-6-0 steam engine, No. 2, stored at Milford from 1975, then behind an ALCO RS-2 bought from the D&amp;H. Freight barely broke even by the early 1980s, and idle boxcars were stored on Clintonville Hill near milepost 7; vandals once let the brakes off and the cars ran away and derailed at the foot of the grade, and pieces of them still lie between the right of way and the river.',
  'It ran tourist trains too, behind an ex-Virginia and Blue Ridge Railroad 0-6-0 steam engine until 1974 and then behind diesels. By the early 1980s freight had fallen to a few cars a week, and the line was used to store large numbers of idle St. Lawrence Railroad boxcars.'),
 ('3051 wears D&amp;H paint with C&amp;CV lettering since late 2012; 3052 went back to its original CN No. 8223 colors in August 2015.',
  '3051 wears D&amp;H heritage paint; 3052 has gone back to its original CN No. 8223 and Canadian National heritage colors.'),
 ('<li><b>GG1s 4909 and 4917</b><span>Two former Pennsylvania Railroad and Amtrak electrics owned by the chapter; No. 4909 was deeded to it by The Henry Ford in January 2022.</span></li>',
  ''),
 ('<li><b>2022</b><span>GG1 electric No. 4909 is deeded to the chapter by The Henry Ford, joining sister No. 4917.</span></li>',
  ''),
 (', the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker, and Wikipedia&rsquo;s Cooperstown and Charlotte Valley Railroad article with the D&amp;H corporate history it cites; equipment from the railroad&rsquo;s site and the page',
  ' and the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker; equipment from the railroad&rsquo;s <a href="https://www.cooperstowntrain.com/motive-power/" target="_blank" rel="noopener">motive power list<span class="rtt-sr"> (opens in a new tab)</span></a> and equipment pages and the page'),
 ('<li><a href="https://en.wikipedia.org/wiki/Cooperstown_and_Charlotte_Valley_Railroad" target="_blank" rel="noopener">Cooperstown and Charlotte Valley Railroad on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
  '<li><a href="https://www.cooperstowntrain.com/motive-power/" target="_blank" rel="noopener">Cooperstown &amp; Charlotte Valley Railroad: Motive Power<span class="rtt-sr"> (opens in a new tab)</span></a></li>'),
 ('the history from the railroad&rsquo;s own history of the line, the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker and Wikipedia. Checked',
  'the history from the railroad&rsquo;s own history of the line and the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker, and the diesels from its motive power list. Checked')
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
