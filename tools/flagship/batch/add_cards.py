"""Insert extra cards + LD nodes into a live flagship's stored html.
usage: add_cards.py live.json extras_key PAGE ST out.html"""
import json, re, sys, os, html as H
src, key, PAGE, ST, out_f = sys.argv[1:6]
j = json.load(open(src)); body = j['item']['body']
i = body.find('<div class="ke-gated"'); e = body.find('\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">')
h = body[i:e] if e > 0 else body[i:]
# Dec 9 2026: RTT_EXTRA and RTT_EVCACHE let parallel state runs keep their own scratch files (defaults unchanged)
X = json.load(open(os.environ.get('RTT_EXTRA', '/home/claude/extra/cards.json')))[key]
EV = os.environ.get('RTT_EVCACHE', '/home/claude/evcache/')
def first_date(card):
    c = re.search(r'data-cal="([^"]*)"', card)
    try: return json.loads(H.unescape(c.group(1)))['d'][0][0]
    except Exception: return '9999'
def sect_end(s, start):
    d = 0
    for m in re.finditer(r'<(/?)section\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return start + m.end() + s[start + m.end():].find('>') + 1
n0 = len(re.findall(r'<section class="rtt-pe-ride', h)); newld = []
for cid, card in X['cards'].items():
    assert f'id="{cid}"' not in h, 'dup ' + cid
    m = X['meta'][cid]
    eh = open(EV + m['slug'] + '.html', encoding='utf-8').read(); ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', eh):
        try: jj = json.loads(b)
        except Exception: continue
        for x in (jj if isinstance(jj, list) else jj.get('@graph', [jj])):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    assert ev, m['slug']
    n = dict(ev); n['@id'] = PAGE + '#event-' + cid[3:]
    n['url'] = 'https://www.rallytakesthetrain.com/christmas-events/' + m['slug']; n['mainEntityOfPage'] = n['url']
    n['name'] = H.unescape(m['n']) + ', ' + m['town'] + ', ' + m['slug'][-2:].upper(); n['alternateName'] = H.unescape(m['n']); n.pop('typicalAgeRange', None)
    fl = (re.search(r'data-xf-fl="([^"]*)"', card) or [None, ''])[1]; is_free = bool(re.search(r'\bfree\b', fl))
    if is_free:
        n['isAccessibleForFree'] = True; o = n.get('offers'); o = (o[0] if isinstance(o, list) and o else o) or {}
        n['offers'] = {**o, '@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}
    newld.append(n); d0 = first_date(card)
    free_sec = h.find('rtt-fp__h--free'); paid = h.find('id="paid-events"')
    lo, hi = (free_sec, paid if paid > 0 else len(h)) if is_free and free_sec > 0 else (paid if paid > 0 else free_sec, len(h))
    at = -1; last = -1
    for mm in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>', h[lo:hi]):
        p = lo + mm.start(); last = p
        if first_date(mm.group(0)) > d0: at = p; break
    if at < 0: at = sect_end(h, last)
    h = h[:at] + '\n\n' + card + '\n\n' + h[at:]
done = [0]
def rep(mm):
    if done[0] or '"BlogPosting"' not in mm.group(2): return mm.group(0)
    jj = json.loads(mm.group(2)); g = jj['@graph']; ids = {x.get('@id') for x in g}
    for n in newld:
        if n['@id'] in ids: g[:] = [x for x in g if x.get('@id') != n['@id']]
        g.append(n)
    for x in g:
        if x.get('@id', '').endswith('#events') and isinstance(x.get('itemListElement'), list):
            L = x['itemListElement']; have = {(li.get('item') or {}).get('@id') for li in L}
            for n in newld:
                if n['@id'] not in have: L.append({'@type': 'ListItem', 'position': len(L) + 1, 'item': {'@id': n['@id']}, 'url': n['url']})
            if 'numberOfItems' in x: x['numberOfItems'] = len(L)
    done[0] = 1
    return mm.group(1) + json.dumps(jj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + mm.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', rep, h)
assert done[0]
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h): json.loads(b)
n1 = len(re.findall(r'<section class="rtt-pe-ride', h)); assert n1 == n0 + len(X['cards'])
open(out_f, 'w').write(h); print(key, 'cards', n0, '->', n1, 'size', round(len(h)/1e6, 2), 'MB', 'id', j['item']['id'])
