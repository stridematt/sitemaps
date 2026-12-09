"""Take one card (and its Event data) out of a city guide's stored block. Florida pass 1, Dec 9 2026: the City of Sanford
canceled its Parade of Lights (flooding at Lake Monroe), and the Orlando guide carried it.
Usage: python3 drop_card.py <gated html> <card id>"""
import sys, re, json
f, cid = sys.argv[1:3]; h = open(f).read()
i = h.find(f'id="{cid}"'); i = h.rfind('<section', 0, i); d = 0
for m in re.finditer(r'<(/?)section\b', h[i:]):
    d += -1 if m.group(1) else 1
    if d == 0: j = i + m.end() + h[i + m.end():].find('>') + 1; break
h = h[:i].rstrip() + '\n\n' + h[j:].lstrip()
eid = '#event-' + cid[3:]
def rep(mm):
    if eid not in mm.group(2): return mm.group(0)
    jj = json.loads(mm.group(2)); g = jj.get('@graph', [])
    g[:] = [x for x in g if not str(x.get('@id', '')).endswith(eid)]
    for x in g:
        L = x.get('itemListElement')
        if isinstance(L, list) and x.get('@id', '').endswith('#events'):
            L[:] = [li for li in L if not str((li.get('item') or {}).get('@id', '')).endswith(eid)]
            for k, li in enumerate(L): li['position'] = k + 1
            if 'numberOfItems' in x: x['numberOfItems'] = len(L)
    return mm.group(1) + json.dumps(jj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + mm.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', rep, h)
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h): json.loads(b)
open(f, 'w').write(h); print('dropped', cid, 'left', h.count(cid[3:]))
