# Wikipedia cleanup (Matt, Dec 9 2026, 10:21: cut Wikipedia as a source from every museum guide; board
# /home/claude/museum-wiki/board.md, cleanup agent B). Every edit is a find and replace on the stored post body as it
# was published (<slug>.prev-wiki.html, equal to the public ?format=json item.body stored part on Dec 9 2026) and must
# match exactly as many times as given. Structured data sameAs links to Wikipedia stay (entity links, not sources).
# The publish date stays as it is.
# Run: python3 tools/museum-posts/<slug>.wiki.py            (writes <slug>.html beside it)
#      python3 tools/museum-posts/<slug>.wiki.py IN OUT     (applies the same edits, every occurrence, to a saved
#                                                            served page, for audit_page.py)
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
SLUG = 'east-broad-top-railroad-rockhill-furnace-pennsylvania'
BASE_SHA = '694faf8988cbb5e1c4f3023630c3e83d6f60233e654317355c3e19e71e795549'
# Museum Verified page: the kids section (Rally's Train Explorer) is not touched. Lead's rule (Dec 9): the railroad's
# own review counts as a source, so every fact it reviewed stays unless eastbroadtop.com contradicts it; only the
# Wikipedia credits, link and JSON-LD citation entry come out (sameAs kept). Checked against the railroad's site:
# its 2026 onboard magazine (eastbroadtop.com/wp-content/uploads/2026/02/Full-Steam-Ahead-EBT-Onboard-Magazine-
# 2026_compressed.pdf, "How long is the railroad?") gives 33 miles of main line from Mount Union to Alvan, through
# Robertsdale and Woodvale, and "a total of over 50 miles of track" with the branches. So the page's "more than 60
# miles" becomes "more than 50 miles" (the site wins), Woodvale stays, and the magazine is added to Sources. The
# brick plants' change to oil and gas and the 1880s to 1940s prosperity are reviewed facts the site does not
# contradict: unchanged.
MAG = 'https://eastbroadtop.com/wp-content/uploads/2026/02/Full-Steam-Ahead-EBT-Onboard-Magazine-2026_compressed.pdf'
EDITS = [
    ('At its peak it ran more than 60 miles of track, about 33 of them main line from Mount Union through Orbisonia to Robertsdale, with later extensions to Woodvale and Alvan.',
     'At its peak it ran more than 50 miles of track: about 33 miles of main line from Mount Union through Orbisonia and Robertsdale to Woodvale and Alvan, and branches to Shade Gap and other mining towns.', 1),
    # FAQ and its structured data
    ('At its peak the EBT had more than 60 miles of track, about 33 of them main line from Mount Union to Robertsdale.',
     'At its peak the EBT had more than 50 miles of track, about 33 of them main line from Mount Union through Robertsdale and Woodvale to Alvan.', 2),
    # Sources, the note and the BlogPosting citation
    ('<li><a href="https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company" target="_blank" rel="noopener">Wikipedia: East Broad Top Railroad and Coal Company<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
     f'<li><a href="{MAG}" target="_blank" rel="noopener">East Broad Top Railroad: Full Steam Ahead, the 2026 onboard magazine<span class="rtt-sr"> (opens in a new tab)</span></a></li>', 1),
    ('history from the railroad&rsquo;s history and roster pages, its National Historic Landmark nomination and Wikipedia.',
     'history from the railroad&rsquo;s history and roster pages, its 2026 onboard magazine and its National Historic Landmark nomination.', 1),
    ('{"@type": "CreativeWork", "name": "East Broad Top Railroad and Coal Company (Wikipedia)", "url": "https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company"}, ', '', 1),
]

BANNED = ['—', '–', '!', 'magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']

def visible(x):
    x = re.sub(r'<script\b[^>]*application/ld\+json[^>]*>[\s\S]*?</script>', ' ', x)
    return x

if len(sys.argv) > 2:   # served-page mode: replace every occurrence, report misses
    t = open(sys.argv[1], encoding='utf-8').read()
    for old, new, n in EDITS:
        c = t.count(old)
        if c == 0: print('not in served page:', old[:90])
        t = t.replace(old, new)
    open(sys.argv[2], 'w', encoding='utf-8').write(t)
    sys.exit(0)

prev = os.path.join(here, SLUG + '.prev-wiki.html')
out = os.path.join(here, SLUG + '.html')
if not os.path.exists(prev):
    base = open(out, encoding='utf-8').read()
    assert hashlib.sha256(base.encode()).hexdigest() == BASE_SHA, 'stored body changed: stop'
    open(prev, 'w', encoding='utf-8').write(base)
s = open(prev, encoding='utf-8').read()
assert hashlib.sha256(s.encode()).hexdigest() == BASE_SHA, 'prev-wiki is not the stored body'
for old, new, n in EDITS:
    c = s.count(old)
    assert c == n, (c, n, old[:120])
    for w in BANNED:
        assert w not in new.lower(), ('voice', w, new[:120])
    s = s.replace(old, new)
v = visible(s)
assert 'wikipedia' not in v.lower(), 'a visible Wikipedia mention is left'
assert 'en.wikipedia.org' not in re.sub(r'"sameAs":\s*\[[^\]]*\]', '', s), 'Wikipedia outside sameAs'
open(out, 'w', encoding='utf-8').write(s)
print(SLUG, 'prev-wiki', BASE_SHA)
print(SLUG, 'new      ', hashlib.sha256(s.encode()).hexdigest())
