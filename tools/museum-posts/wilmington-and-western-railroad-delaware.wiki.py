#!/usr/bin/env python3
"""Wikipedia cleanup (Matt, Dec 9 2026) for wilmington-and-western-railroad-delaware.

Reads <slug>.html (the stored body), saves it as <slug>.prev-wiki.html, removes every visible
Wikipedia source, re-sources the facts that rest on it or cuts them, and writes <slug>.html.
Every early-history fact on the page is on the railroad's history page or in the National Register
nomination (both already cited), so only the Wikipedia link and the note change.
JSON-LD sameAs links are left alone. Run from anywhere: python3 <this file>
(python3 <this file> served.html out.html applies the same edits to a saved served page, for audit_page.py.)
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'wilmington-and-western-railroad-delaware'
SRC = os.path.join(HERE, SLUG + '.html')
PREV = os.path.join(HERE, SLUG + '.prev-wiki.html')

EDITS = []  # (old, new, count in the stored body)


def sub(old, new, count=1):
    EDITS.append((old, new, count))


# 1. Sources: drop the Wikipedia link and the note that leaned on it.
sub('<li><a href="https://en.wikipedia.org/wiki/Wilmington_and_Western_Railroad" target="_blank" rel="noopener">'
    'Wikipedia: Wilmington and Western Railroad<span class="rtt-sr"> (opens in a new tab)</span></a></li>', '')
sub('Early history from the railroad&rsquo;s history page and the National Register nomination, read December 9, 2026, '
    'and from Wikipedia, first checked October 19, 2026.',
    'Early history from the railroad&rsquo;s history page and the National Register nomination, read December 9, 2026.')

BAD = []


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
