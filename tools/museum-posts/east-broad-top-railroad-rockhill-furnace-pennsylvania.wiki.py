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
# Museum Verified page: the kids section (Rally's Train Explorer) is not touched. Checked Dec 9 2026 against the
# railroad's History page (eastbroadtop.com/about/history, Firecrawl) and its National Historic Landmark nomination
# (NPGallery NRIS 66000666, the 1974 form). Cut, found only on Wikipedia: "more than 60 miles of track" (the nomination
# gives about forty miles with the spurs; the 33 mile main line stays), the extension to Woodvale (the nomination names
# only Alvan), the brick plants changing over to oil and gas, and "a rich little railroad from the 1880s into the
# 1940s". Re-sourced: the reason for the 1956 shutdown (the railroad: "the coal business having dwindled to almost
# nothing"; the nomination: other fuels supplanting coal after World War II) and the railroad's prosperity (the
# nomination: it "prospered especially as the tonnage of coal hauled increased").
EDITS = [
    ('after the coal trade faded and the brick plants it served changed over to oil and gas,',
     'after the coal business dwindled to almost nothing as other fuels took its place,', 1),
    ('The EBT had been a rich little railroad from the 1880s into the 1940s, and it spent that money modernizing:',
     'The EBT prospered for decades as the coal it hauled grew, and it spent that money modernizing:', 1),
    ('At its peak it ran more than 60 miles of track, about 33 of them main line from Mount Union through Orbisonia to Robertsdale, with later extensions to Woodvale and Alvan.',
     'Its main line ran about 33 miles from Mount Union through Orbisonia to Robertsdale, and was later extended south to Alvan.', 1),
    # FAQ and its structured data
    ('At its peak the EBT had more than 60 miles of track, about 33 of them main line from Mount Union to Robertsdale.',
     'The main line ran about 33 miles, from Mount Union through Robertsdale to Alvan.', 2),
    # Sources, the note and the BlogPosting citation
    ('<li><a href="https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company" target="_blank" rel="noopener">Wikipedia: East Broad Top Railroad and Coal Company<span class="rtt-sr"> (opens in a new tab)</span></a></li>', '', 1),
    ('history from the railroad&rsquo;s history and roster pages, its National Historic Landmark nomination and Wikipedia.',
     'history from the railroad&rsquo;s history and roster pages and its National Historic Landmark nomination.', 1),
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
