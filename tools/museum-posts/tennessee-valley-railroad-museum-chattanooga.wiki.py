#!/usr/bin/env python3
"""Wikipedia cleanup (Matt, Dec 9 2026) for tennessee-valley-railroad-museum-chattanooga.

Reads <slug>.html (the stored body), saves it as <slug>.prev-wiki.html, removes every visible
Wikipedia source, re-sources the facts that rest on it or cuts them, and writes <slug>.html.
JSON-LD sameAs links are left alone. Run from anywhere: python3 <this file>
(python3 <this file> served.html out.html applies the same edits to a saved served page, for audit_page.py.)
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'tennessee-valley-railroad-museum-chattanooga'
SRC = os.path.join(HERE, SLUG + '.html')
PREV = os.path.join(HERE, SLUG + '.prev-wiki.html')

EDITS = []  # (old, new, count in the stored body)


def sub(old, new, count=1):
    EDITS.append((old, new, count))


def li(url, text):
    return ('<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
            % (url, text))


# 1. Sources: drop the Wikipedia link, add the museum's own history and the National Register nomination.
sub('<li><a href="https://en.wikipedia.org/wiki/Tennessee_Valley_Railroad_Museum" target="_blank" rel="noopener">'
    'Tennessee Valley Railroad Museum on Wikipedia<span class="rtt-sr">(opens in a new tab)</span></a></li>', '')
sub('Tennessee Valley Railroad Museum: Exhibit Admission<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    'Tennessee Valley Railroad Museum: Exhibit Admission<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    + li('https://www.tvrail.com/wp-content/uploads/sites/4651/2021/04/1QTR-SC-2017-WEB.pdf',
         'Smoke &amp; Cinders, first quarter 2017: The First 55 Years (TVRM timeline)')
    + li('https://www.tvrail.com/equipment/southern-4501/', 'Tennessee Valley Railroad Museum: Southern 4501')
    + li('https://www.tvrail.com/2021/10/08/tennessee-valley-railroad-museum-celebrates-60-years-of-preserving-railroad-history/',
         'Tennessee Valley Railroad Museum news: 60 years and the new exhibit building (October 2021)')
    + li('https://npgallery.nps.gov/GetAsset/b58a1eb1-3639-45bd-8d0b-1659967646fa',
         'National Register of Historic Places nomination: Tennessee Valley Railroad Museum Rolling Stock (1980)'))
sub('and the facts on our earlier version of this page.',
    'the National Register nomination for the museum&rsquo;s rolling stock (entered August 6, 1980), the museum&rsquo;s '
    'Smoke &amp; Cinders timeline of its first 55 years (2017) and its news posts, read December 9, 2026.')

# 2. Story: founders and first years as the museum's own timeline gives them.
sub('data-teaser="In 1964 a founder paid $5,000 of his own money for Southern 4501, and its excursions helped pay for the '
    'museum."',
    'data-teaser="In 1964 a founder bought Southern 4501 with his own money, and its excursions helped pay for the '
    'museum."')
sub('a group of local rail preservationists, first organized as a chapter of the National Railway Historical Society, '
    'decided to keep some.</p>',
    'a group of local rail preservationists decided to keep some.</p>')
sub('<p>On August 11, 1961, two of them, DuPont electronic engineer Paul H. Merriman and General Railway Signal Company '
    'field man Robert M. Soule, Jr., founded the Tennessee Valley Railroad Museum. Its first equipment sat in a Western '
    'Union pole yard beside Southern Railway&rsquo;s East Chattanooga yard.',
    '<p>In August 1961 the group, among them Paul H. Merriman, the museum&rsquo;s first president, and Robert M. Soule, '
    'Jr., founded the Tennessee Valley Railroad Museum. Its first equipment was kept on space it leased from Western '
    'Union.')
sub('in Stearns, Kentucky, paying $5,000 of his own money. Restored over two years at Lucey Boiler Company with many '
    'volunteer hours from members,',
    'in Stearns, Kentucky, with his own money. Refurbished and leased to the Southern in 1966,')

# 3. Timeline.
sub('<span>August 11: Merriman and Soule found the museum.</span>',
    '<span>August: Merriman, Soule and fellow rail enthusiasts found the museum.</span>')
sub('<span>Merriman buys Southern 4501 for $5,000.</span>', '<span>Merriman buys Southern 4501 with his own money.</span>')
sub('<li><b>1969</b><span>Southern Railway donates East Chattanooga land with the tunnel and about a mile and a half of '
    'abandoned line, part of the old ETV&amp;G roadbed.</span></li>',
    '<li><b>1968</b><span>Southern Railway donates the museum&rsquo;s East Chattanooga property.</span></li>')
sub('<span>May 7: after volunteers build a yard and relay track through the tunnel, the site opens to the public.</span>',
    '<span>May: on track laid by volunteers, steam-powered Local service begins at East Chattanooga.</span>')
sub('<span>A bridge over Tunnel Boulevard and a rebuilt 1920s-style depot are finished.</span>',
    '<span>May: the new bridge over Tunnel Boulevard is dedicated.</span>')
sub('<span>August 6: the museum is listed on the National Register of Historic Places.</span>',
    '<span>August 6: the museum&rsquo;s rolling stock is listed on the National Register of Historic Places.</span>')
sub('the museum marks fifty years over Labor Day weekend.', 'the museum marks fifty years with Railfest in September.')
sub('<span>September: volunteers and shop crews finish the 4501&rsquo;s second restoration.</span>',
    '<span>The 4501 completes its second restoration, under Norfolk Southern&rsquo;s 21st Century Steam program.</span>')

# 4. Collection cards, hero line, founder FAQ (visible and FAQPage) and the page description in structured data.
sub('completed its second restoration in September 2014,', 'completed its second restoration in 2014,')
sub('<dd>A Ks-1 class Consolidation modernized', '<dd>A Class K Consolidation modernized')
sub('The Ks-1 class 2-8-0 returned', 'The Class K 2-8-0 returned')
sub('<li>Founded August 11, 1961</li>', '<li>Founded in August 1961</li>')
sub('Paul H. Merriman, a DuPont electronic engineer, and Robert M. Soule, Jr., a General Railway Signal Company field '
    'man, on August 11, 1961, growing out of a local National Railway Historical Society chapter. The East Chattanooga '
    'site opened May 7, 1972.',
    'A group of Chattanooga rail enthusiasts, among them Paul H. Merriman, the first president of the museum, and Robert '
    'M. Soule, Jr., in August 1961. Steam-powered Local service began at the East Chattanooga site in May 1972.',
    count=2)
sub('founded in Chattanooga on August 11, 1961,', 'founded in Chattanooga in August 1961,')

BAD = ['August 11', 'DuPont electronic', 'General Railway Signal', '$5,000', 'Lucey', 'Ks-1', 'Labor Day',
       'September 2014', 'Restored over two years', 'mile and a half', 'May 7', 'pole yard', 'chapter of the National']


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
