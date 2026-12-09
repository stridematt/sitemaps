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
SLUG = 'hesston-steam-museum-la-porte-indiana'
BASE_SHA = 'edb346550388fc899c7b596fd40de61e690cefafaf8a61e967983716f3cda6a5'
# Checked Dec 9 2026 against hesston.org (History, Shay 7, Things to Do, Plan) and the museum's own Instagram post of
# August 25, 2022 (@big.steam.machines). Kept, now on those pages: the whole 1957 to 2019 history, the fire, the German
# engines, the Shay, the four gauges (the Plan page lists the 7.5-inch railroad), the 60-inch sawmill, the courthouse
# light plant, the 1911 Avery, the Browning crane, the traction engines. Cut, found only on Wikipedia (and sites that
# copy it): the sawmill's 1900 Hill-Curtis maker and Skinner Uniflow engine, the power plant's Allis-Chalmers engine,
# the 7.5-inch line passing under a bridge, the 14-inch engines being "steam and gasoline" and built "between the
# 1920s and 1950s", the 2.5 mile loop, and the Tom Thumb's half scale, its builder Rick Weber and "the 66th" show.
# Re-sourced: the Tom Thumb replica (finished and unveiled at the 2022 Labor Day show, built for the 3 foot line), to
# the museum's Instagram post, now in Sources.
IG = 'https://www.instagram.com/p/ChsreC9vUwF/'
EDITS = [
    # 14-inch ride card: the museum's Things to Do page
    ('Quarter-size engines, steam and gasoline, of the kind built mostly for amusement parks and fairs between the 1920s and 1950s; the oldest at Hesston dates from 1922.',
     'Quarter-size engines of the kind built to carry visitors around world&rsquo;s fairs, expositions and amusement parks; the oldest at Hesston dates from 1922.', 1),
    # timeline, history, Don't miss, FAQ and its structured data: the Tom Thumb
    ('<span>A half-scale working Tom Thumb joins the collection.</span>',
     '<span>A working steam replica of the Tom Thumb joins the collection.</span>', 1),
    ('In 2022 Rick Weber finished a half-scale working model of the Tom Thumb, Peter Cooper&rsquo;s 1830 engine and the first working steam locomotive built in America, shown at the 66th Steam and Power Show.',
     'In 2022 the museum finished a working steam replica of the Tom Thumb, Peter Cooper&rsquo;s 1830 engine and the first working steam locomotive built in America, built to run on its 3 foot gauge line and unveiled under steam at that year&rsquo;s Labor Day Steam &amp; Power Show.', 1),
    ("<span>A half-scale working model of America's first working steam locomotive, completed in 2022.</span>",
     "<span>A working steam replica of America's first working steam locomotive, completed in 2022.</span>", 1),
    ('A half-scale working model of the Tom Thumb, Peter Cooper&rsquo;s 1830 locomotive and the first working steam engine built in America. Rick Weber completed it in 2022 and it was shown at the 66th Steam and Power Show.',
     'A working steam replica of the Tom Thumb, Peter Cooper&rsquo;s 1830 locomotive and the first working steam engine built in America, built to run on the museum&rsquo;s 3 foot gauge railroad. The museum finished it in August 2022 and unveiled it under steam at that year&rsquo;s Labor Day Steam and Power Show.', 1),
    ('A half-scale working model of the Tom Thumb, Peter Cooper’s 1830 locomotive and the first working steam engine built in America. Rick Weber completed it in 2022 and it was shown at the 66th Steam and Power Show.',
     'A working steam replica of the Tom Thumb, Peter Cooper’s 1830 locomotive and the first working steam engine built in America, built to run on the museum’s 3 foot gauge railroad. The museum finished it in August 2022 and unveiled it under steam at that year’s Labor Day Steam and Power Show.', 1),
    # the narrow gauge loop: the museum's 2 mile figure only
    ('The museum&rsquo;s exhibits page describes the narrow gauge run as a 2 mile line; older write-ups, including our earlier version of this page, gave about two and a half miles for the loop.',
     'The museum&rsquo;s exhibits page describes the narrow gauge run as a 2 mile line.', 1),
    # the grounds roster: the museum's Things to Do page
    ('<dt><b>Hesston Saw Mill</b><span>Hill-Curtis, 1900</span></dt><dd>A 60-inch insert tooth blade driven by a Skinner Uniflow steam engine, ripping real logs the way country mills once did.</dd>',
     '<dt><b>Hesston Saw Mill</b><span>Steam powered</span></dt><dd>A 60-inch saw blade driven by steam, ripping real logs the way country mills once did.</dd>', 1),
    ('<span>Allis-Chalmers engine</span>', '<span>Stationary steam engine</span>', 1),
    # Don't miss
    ('<b>The 1900 Hesston Saw Mill</b><span>A working mill of the kind that once dotted the countryside, with a 60-inch blade powered by steam.</span>',
     '<b>The Hesston Saw Mill</b><span>A working steam sawmill, typical of the mills once found in towns and villages across the county, with a 60-inch blade.</span>', 1),
    ('<span>Member-built miniature steam trains that run a mile through the woods and under a bridge.</span>',
     '<span>Member-built miniature steam trains that run a mile through the woods.</span>', 1),
    # highlights
    ('<li>1900 Hill-Curtis steam sawmill</li>', '<li>Steam sawmill with a 60-inch blade</li>', 1),
    # Sources: Wikipedia out, the museum's Tom Thumb post in; the note; the BlogPosting citation
    ('<li><a href="https://en.wikipedia.org/wiki/Hesston_Steam_Museum" target="_blank" rel="noopener">Hesston Steam Museum on Wikipedia<span class="rtt-sr">(opens in a new tab)</span></a></li>', '', 1),
    ('Hesston Steam Museum: Shay 7 Logging Locomotive<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
     'Hesston Steam Museum: Shay 7 Logging Locomotive<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
     f'<li><a href="{IG}" target="_blank" rel="noopener">Hesston Steam Museum on Instagram: the Tom Thumb replica (August 25, 2022)<span class="rtt-sr"> (opens in a new tab)</span></a></li>', 1),
    ('History is from the museum&rsquo;s History and Shay 7 pages, with a few details first found on Wikipedia;',
     'History is from the museum&rsquo;s History and Shay 7 pages and its August 25, 2022 Tom Thumb announcement;', 1),
    (', {"@type": "CreativeWork", "name": "Hesston Steam Museum (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Hesston_Steam_Museum"}]', ']', 1),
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
