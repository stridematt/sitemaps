"""Add the new cards' JSON-LD (built from their event pages) to a city's sections.json -> sections_final.json.
usage: python3 finalize.py <city-dir> <PAGE url> <ST> [fixes.json]"""
import json, re, sys, html as H
cdir, PAGE, ST = sys.argv[1], sys.argv[2], sys.argv[3]
fixes = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
S = json.load(open(f'{cdir}/sections.json'))
EV = '/home/claude/evcache/'
out, free = [], {}
for cid, m in S['newcards_meta'].items():
    h = open(EV + m['slug'] + '.html', encoding='utf-8').read()
    ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', h):
        try: j = json.loads(b)
        except Exception: continue
        for x in (j if isinstance(j, list) else j.get('@graph', [j])):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    assert ev, m['slug']
    n = dict(ev)
    n['@id'] = PAGE + '#event-' + cid[3:]
    n['url'] = 'https://www.rallytakesthetrain.com/christmas-events/' + m['slug']; n['mainEntityOfPage'] = n['url']
    n['name'] = H.unescape(m['n']) + ', ' + m['town'] + ', ' + (m['slug'][-2:].upper() if re.search(r'-[a-z]{2}$', m['slug']) else ST); n['alternateName'] = H.unescape(m['n'])
    n.pop('typicalAgeRange', None)
    card = S['newcards'][cid]
    fl = (re.search(r'data-xf-fl="([^"]*)"', card) or [None, ''])[1]
    free[cid] = bool(re.search(r'\bfree\b', fl))
    if free[cid]:
        n['isAccessibleForFree'] = True
        o = n.get('offers'); o = (o[0] if isinstance(o, list) and o else o) or {}
        n['offers'] = {**o, '@type': 'Offer', 'price': 0, 'priceCurrency': 'GBP' if ST=='UK' else ('CAD' if ST in ('ON','BC','AB','QC','MB','SK','NS','NB','NL','PE') else 'USD')}
    for k, v in fixes.get(cid, {}).items():
        if k == 'desc_replace':
            for a, b in v: n['description'] = n.get('description', '').replace(a, b)
        else: n[k] = v
    out.append(n)
S['newld'] = out
S['newcards_free'] = free
assert '<' not in json.dumps(out, ensure_ascii=False)
json.dump(S, open(f'{cdir}/sections_final.json', 'w'), ensure_ascii=False)
print(PAGE.split('/')[-2], 'newld', len(out), 'free', free)
for n in out: print(' ', n['@id'].split('#')[1], '|', (n.get('description') or '')[:110])
