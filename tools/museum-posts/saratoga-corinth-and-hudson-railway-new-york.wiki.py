#!/usr/bin/env python3
"""Wikipedia cleanup (Matt, Dec 9 2026) for saratoga-corinth-and-hudson-railway-new-york.

Reads <slug>.html (the stored body), saves it as <slug>.prev-wiki.html, removes every visible
Wikipedia source, re-sources the facts that rest on it or cuts them, and writes <slug>.html.
JSON-LD sameAs links are left alone. Run from anywhere: python3 <this file>
(python3 <this file> served.html out.html applies the same edits to a saved served page, for audit_page.py.)
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'saratoga-corinth-and-hudson-railway-new-york'
SRC = os.path.join(HERE, SLUG + '.html')
PREV = os.path.join(HERE, SLUG + '.prev-wiki.html')

EDITS = []  # (old, new, count in the stored body)


def sub(old, new, count=1):
    EDITS.append((old, new, count))


def li(url, text):
    return ('<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
            % (url, text))


# 1. Sources: drop the Wikipedia link, add the Surface Transportation Board notices that now carry the ownership dates.
sub('<li><a href="https://en.wikipedia.org/wiki/Saratoga_Corinth_and_Hudson_Railway" target="_blank" rel="noopener">'
    'Saratoga Corinth and Hudson Railway on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>', '')
sub('Railpace Newsmagazine, February 2022 start-up report<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    'Railpace Newsmagazine, February 2022 start-up report<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    + li('https://www.federalregister.gov/documents/2011/06/01/2011-13493/saratoga-and-north-creek-railway-llc-acquisition-and-operation-exemption-delaware-and-hudson-railway',
         'Surface Transportation Board: Saratoga and North Creek Railway on the Town of Corinth line (Federal Register, June 1, 2011)')
    + li('https://www.federalregister.gov/documents/2011/06/01/2011-13484/saratoga-and-north-creek-railway-llc-operation-exemption-warren-county-ny',
         'Surface Transportation Board: Saratoga and North Creek Railway on the Warren County line (Federal Register, June 1, 2011)'))
sub('ownership dates from Wikipedia and Railpace;',
    'ownership dates from Surface Transportation Board notices in the Federal Register (76 FR 31678 and 31679, June 1, '
    '2011) and Railpace;')

# 2. Story: keep what the North Creek Depot Museum, the STB notices and Railpace support, cut the rest.
sub('Ownership then split: Warren County bought its stretch in 1996 and the Town of Corinth bought the southern end in '
    '2006. Two tourist railroads came and went first, the Upper Hudson River Railroad from 1998 to 2010 and the Saratoga '
    '&amp; North Creek Railway from 2011 to 2018.</p>',
    'Ownership then split: Warren County came to own the stretch from Corinth to North Creek, and the Town of Corinth '
    'bought the southern end in 2006. The Saratoga &amp; North Creek Railway began running trains over both in 2011, '
    'and has since left the line.</p>')

# 3. Timeline.
sub('; Wikipedia gives the building years as 1865 to 1871.</span>',
    '; the North Creek Depot Museum gives the building years as 1866 to 1871.</span>')
sub('<li><b>1996</b><span>Warren County buys the part of the line inside its borders.</span></li>', '')
sub('<li><b>1998</b><span>The Upper Hudson River Railroad starts the first tourist trains on the branch, running until '
    '2010.</span></li>', '')
sub('The Saratoga &amp; North Creek Railway begins service; it shuts down in 2018.',
    'The Saratoga &amp; North Creek Railway begins service.')

BAD = ['1996', 'Upper Hudson', '2018', '1865', 'came and went']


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
for bad in BAD:
    assert bad not in html, bad
open(SRC, 'w', encoding='utf-8').write(html)
print('ok', SLUG, len(orig), len(html))
