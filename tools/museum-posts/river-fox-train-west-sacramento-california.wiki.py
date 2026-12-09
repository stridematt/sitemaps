#!/usr/bin/env python3
"""Wikipedia cleanup (Matt, Dec 9 2026) for river-fox-train-west-sacramento-california.

Reads <slug>.html (the stored body), saves it as <slug>.prev-wiki.html, removes every visible
Wikipedia source, re-sources the facts that rest on it or cuts them, and writes <slug>.html.
The 2020 "cut off from the rail network" lines rested on Wikipedia only: the Federal Register
notice (85 FR 19791) shows only the March 2020 abandonment petition, so they now say just that.
JSON-LD sameAs links are left alone. Run from anywhere: python3 <this file>
(python3 <this file> served.html out.html applies the same edits to a saved served page, for audit_page.py.)
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'river-fox-train-west-sacramento-california'
SRC = os.path.join(HERE, SLUG + '.html')
PREV = os.path.join(HERE, SLUG + '.prev-wiki.html')

EDITS = []  # (old, new, count in the stored body)


def sub(old, new, count=1):
    EDITS.append((old, new, count))


# 1. Sources: drop the Wikipedia link and the note that leaned on it.
sub('<li><a href="https://en.wikipedia.org/wiki/Sierra_Northern_Railway" target="_blank" rel="noopener">Wikipedia: '
    'Sierra Northern Railway<span class="rtt-sr"> (opens in a new tab)</span></a> (2003 merger, Mendocino Railway, '
    '2020 end of freight on the Woodland branch)</li>', '')
sub(', and the company history checked against Wikipedia.',
    '. The 1911, 1941 and 2003 history and the Mendocino Railway link are from River Fox Train&rsquo;s Train info page.')

# 2. Story: the heading, map and text now say only what the railroad and the Federal Register notice support.
sub('<h2 id="rfx-story-h">Built for electric cars, cut off by a weir</h2>',
    '<h2 id="rfx-story-h">Built for electric cars, kept rolling by excursions</h2>')
sub('To the south the branch once continued into West Sacramento, but that end was cut in 2020 when the weir it crossed '
    'was widened, so the line no longer connects to the rest of the railroad network.</desc>',
    'To the south, about 0.7 mile of the branch crossed the Sacramento Weir; in 2020 the railroad asked to abandon that '
    'stretch so the weir could be widened.</desc>')
sub('<text x="430" y="186" text-anchor="end">cut 2020</text>',
    '<text x="430" y="186" text-anchor="end">Sacramento Weir</text>')
sub('The branch was left cut off from the rest of the rail network, a railroad with no way out. It survived on people '
    'instead of boxcars: excursion trains and Railbikes now keep the remaining miles in use, round trips',
    'Today excursion trains and Railbikes keep the line in use, with round trips')

# 3. FAQ answers (visible and their FAQPage copies).
sub(' The southern end of the branch was cut in 2020, so trains never reach downtown West Sacramento.', '', count=2)
sub('Freight ended in 2020 when the branch was cut at a West Sacramento weir.',
    'In 2020 the railroad asked to abandon the 0.7 mile of the branch on top of the Sacramento Weir so the weir could '
    'be widened.', count=2)

BAD = ['cut off', 'cut in 2020', 'cut 2020', 'no way out', 'Freight ended', 'never reach', 'railroad network',
       'rail network']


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
