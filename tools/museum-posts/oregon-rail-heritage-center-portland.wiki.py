#!/usr/bin/env python3
"""Wikipedia cleanup (Matt, Dec 9 2026) for oregon-rail-heritage-center-portland.

Reads <slug>.html (the stored body), saves it as <slug>.prev-wiki.html, removes every visible
Wikipedia source, re-sources the facts that rest on it or cuts them, and writes <slug>.html.
JSON-LD sameAs links are left alone. Run from anywhere: python3 <this file>
(python3 <this file> served.html out.html applies the same edits to a saved served page, for audit_page.py.)
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'oregon-rail-heritage-center-portland'
SRC = os.path.join(HERE, SLUG + '.html')
PREV = os.path.join(HERE, SLUG + '.prev-wiki.html')

EDITS = []  # (old, new, count in the stored body)


def sub(old, new, count=1):
    EDITS.append((old, new, count))


def li(url, text):
    return ('<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
            % (url, text))


# 1. Sources: drop the Wikipedia link, add the references that now carry its facts.
sub('<li><a href="https://en.wikipedia.org/wiki/Oregon_Rail_Heritage_Center" target="_blank" rel="noopener">'
    'Oregon Rail Heritage Center on Wikipedia<span class="rtt-sr">(opens in a new tab)</span></a></li>', '')
sub('ORHC blog: the SP&amp;S 700&rsquo;s 1990 revival<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    'ORHC blog: the SP&amp;S 700&rsquo;s 1990 revival<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    + li('https://orhf.org/exhibits/outdoor-exhibits/', 'ORHC: Outdoor exhibits and the Brooklyn Turntable')
    + li('https://orhf.org/blog/celebrating-the-enginehouses-initiators/', 'ORHC blog: building the enginehouse, 2011 and 2012')
    + li('https://orhf.org/blog/enginehouse-update-early-july/', 'ORHC blog: moving day, June 26, 2012')
    + li('https://orhf.org/blog/mount-emily-shay-1-a-timber-trailblaizer/', 'ORHC blog: Mount Emily Shay No. 1')
    + li('https://www.ohs.org/about-us/news-and-press/upload/Mount-Emily-Shay-Press-Release.pdf',
         'Oregon Historical Society: Mount Emily Shay transfer and the center&rsquo;s opening date')
    + li('https://npgallery.nps.gov/GetAsset/d4b86b86-004e-4411-b83c-c5bc392f73b0',
         'National Register of Historic Places nomination: SP&amp;S 700'))
sub('History from the museum&rsquo;s Locomotives and About pages, with dates from Wikipedia; first written October 19, 2026.',
    'History from the museum&rsquo;s Locomotives, About and Outdoor Exhibits pages and its blog, with the opening date '
    'from the Oregon Historical Society and the 700&rsquo;s listing from its National Register nomination; first written '
    'October 19, 2026.')

# 2. History text: cut what rested on Wikipedia only, keep what the museum, OHS or the NPS support.
sub('the Brooklyn Roundhouse, a 1941 building in Union Pacific&rsquo;s Brooklyn Rail Yard',
    'the Brooklyn Roundhouse in Union Pacific&rsquo;s Brooklyn Rail Yard')
sub('the groups caring for the engines, rail fan organizations and the city&rsquo;s parks bureau formed the Oregon Rail '
    'Heritage Foundation. It reached a lease in 2009 for a site of about three acres near OMSI and broke ground in '
    'October 2011.</p>',
    'the Oregon Rail Heritage Foundation was created to give the engines a permanent home. Construction of its '
    'enginehouse near OMSI began in the fall of 2011.</p>')
sub('The engines rolled to the new site on June 26, 2012 and moved indoors that July, and the Oregon Rail Heritage Center '
    'opened on September 22, 2012. It was paid for mostly with donations, plus a $1 million loan from the city. ',
    'The engines rolled to the new site on June 26, 2012, and the Oregon Rail Heritage Center opened on September 22, '
    '2012. ')
sub('restored after a major fundraising push and set into a new pit at the center.',
    'restored after a major fundraising push and reinstalled at the center.')

# 3. Timeline.
sub('The 700 moves into the 1941 Brooklyn Roundhouse,', 'The 700 moves into the Brooklyn Roundhouse,')
sub('<div><dt><b>2009</b><span>A new site</span></dt><dd>With the roundhouse in the way of Union Pacific&rsquo;s yard '
    'plans, the Oregon Rail Heritage Foundation signs a lease for about three acres near OMSI.</dd></div>', '')
sub('Construction of the enginehouse begins in October.', 'Construction of the enginehouse begins in the fall.')
sub('The engines roll to the new site on June 26, go indoors in July, and the center opens on September 22.',
    'The engines roll to the new site on June 26, and the center opens on September 22.')
sub('Mount Emily Lumber Company Shay No. 1 moves into the center in October to begin restoration.',
    'Mount Emily Lumber Company Shay No. 1 arrives at the center to begin restoration.')

# 4. Shay card and the opening FAQ (visible answer and its FAQPage copy).
sub('and moved inside the Center in October 2024 to begin restoration.',
    'and brought to the Center in 2024 to begin restoration.')
sub('Ground was broken in October 2011 and the engines moved in that summer.',
    'Construction began in the fall of 2011 and the engines moved in that summer.', count=2)



def apply(text, strict=True):
    for old, new, count in EDITS:
        n = text.count(old)
        if strict:
            assert n == count, (n, count, old[:90])
        elif n == 0:
            print('not in this page (the Worker serves it differently):', old[:70])
        text = text.replace(old, new)
    return text


if len(sys.argv) == 3:  # check helper: apply the same edits to a saved served page
    page = open(sys.argv[1], encoding='utf-8').read()
    open(sys.argv[2], 'w', encoding='utf-8').write(apply(page, strict=False))
    sys.exit()

if not os.path.exists(PREV):
    shutil.copyfile(SRC, PREV)
orig = open(PREV, encoding='utf-8').read()
html = apply(orig)
NEW_TEXTS = [new for _, new, _ in EDITS]

# Checks.
assert html != orig
visible = re.sub(r'<script[^>]*application/ld\+json[^>]*>.*?</script>', '', html, flags=re.S)
assert 'wikipedia' not in visible.lower(), 'visible Wikipedia left'
assert html.count('"sameAs"') == orig.count('"sameAs"')
for t in NEW_TEXTS:
    assert not re.search('[–—!]', t), t
    assert not re.search(r'(?i)\b(magical|magic|unforgettable|nestled|boasts|in the heart of)\b', t), t
for bad in ['three acres', '1 million', 'October 2011', 'indoors', '1941 building', 'new pit', 'October 2024']:
    assert bad not in html, bad
open(SRC, 'w', encoding='utf-8').write(html)
print('ok', SLUG, len(orig), len(html))
