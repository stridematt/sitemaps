# Shared helper for the <slug>.wiki.py builders (Dec 9 2026: Wikipedia removed as a source from museum guides).
# Each builder copies <slug>.html to <slug>.prev-wiki.html once (the stored body it edits from), then rebuilds
# <slug>.html from that copy with exact find-and-replace edits, so a rerun gives the same result.
import os, re, shutil

BANNED = ['—', '–', '&mdash;', '&ndash;', 'magical', 'magic', 'unforgettable', 'nestled', 'boasts',
          'in the heart of']


def run(here, slug, edits):
    cur = os.path.join(here, slug + '.html')
    prev = os.path.join(here, slug + '.prev-wiki.html')
    if not os.path.exists(prev):
        shutil.copyfile(cur, prev)
    base = open(prev, encoding='utf-8').read()
    s = base
    for old, new in edits:
        n = s.count(old)
        assert n == 1, (n, old[:160])
        for w in BANNED + ['!']:
            assert new.lower().count(w) <= old.lower().count(w), ('voice', w, new[:160])
        s = s.replace(old, new)
    visible = re.sub(r'<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
    assert 'wikipedia' not in visible.lower(), 'visible Wikipedia left'
    for w in BANNED + ['!']:
        assert s.lower().count(w) <= base.lower().count(w), ('voice', w)
    open(cur, 'w', encoding='utf-8').write(s)
    return s
