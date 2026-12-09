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
SLUG = 'granite-state-railway-lincoln-new-hampshire'
BASE_SHA = '1541d82192ae2767623913d7e9e66433e3d0d5ce151f6e0f87b490a9cea77f1f'
# The page credited Wikipedia only in its Sources note ("Earlier notes from Wikipedia and travel guides"). The facts the
# old Wikipedia article supplied are all on authoritative pages: the opening date, the 1991 lake railroad, the 2024
# Patriot Rail name and the rail bikes on the railroad's own history page (gsscenic.com/our-history, read Dec 9 2026);
# the Plymouth & Lincoln name ("the Plymouth and Lincoln (Hobo) Railroad") and the 1869 Ashland station in the
# New Hampshire DOT Historic Context Statement already in Sources. Nothing is cut; the note now names those sources.
EDITS = [
    ('The Pemigewasset Valley branch and Lincoln&rsquo;s logging history come from the New Hampshire Department of Transportation&rsquo;s railroad history and the Upper Pemigewasset Historical Society.',
     'The Pemigewasset Valley branch, the Plymouth and Lincoln name, the 1869 Ashland station and Lincoln&rsquo;s logging history come from the New Hampshire Department of Transportation&rsquo;s railroad history and the Upper Pemigewasset Historical Society.', 1),
    ('Earlier notes from Wikipedia and travel guides, first checked October 19, 2026.',
     'Earlier notes from travel guides, first checked October 19, 2026.', 1),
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
