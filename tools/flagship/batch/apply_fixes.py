"""Apply sections.json fix_offers to an old stored page.
fix_offers formats: {cid: {"cost":..,"when":..,"d":[...],"price"/"lowPrice"/"highPrice":..}} or {cid: [[old,new],...]}
usage: apply_fixes.py in.html sections.json out.html PAGE"""
import json, re, sys, html as H
src, sec, out, PAGE = sys.argv[1:5]
h = open(src, encoding='utf-8').read(); F = json.load(open(sec)).get('fix_offers') or {}
def span(h, cid):
    m = re.search(r'<section class="rtt-pe-ride[^"]*" id="' + re.escape(cid) + '"', h)
    if not m: return None
    d = 0
    for t in re.finditer(r'<(/?)section\b', h[m.start():]):
        d += -1 if t.group(1) else 1
        if d == 0: return m.start(), h.index('>', m.start() + t.start()) + 1
def li_set(card, key, val):
    i = card.find(f'<span class="rtt-xc__sr">{key}: </span>')
    if i < 0: return card, False
    j = card.find('<span class="rtt-xc__v">', i); k = card.find('</li>', j)
    return card[:j] + '<span class="rtt-xc__v">' + H.escape(val, quote=False) + '</span>' + card[k:], True
log = []; ldfix = {}
for cid, fx in F.items():
    sp = span(h, cid)
    if not sp: log.append('NOCARD ' + cid); continue
    c = h[sp[0]:sp[1]]
    if isinstance(fx, list):
        for a, b in fx:
            n = c.count(a); c = c.replace(a, b); log.append(f'{cid[:30]} repl {n}')
    else:
        for k in ('cost', 'when'):
            if k in fx: c, ok = li_set(c, k.capitalize(), fx[k]); log.append(f'{cid[:30]} {k} {ok}')
        if 'd' in fx:
            m = re.search(r'data-cal="([^"]*)"', c); cal = json.loads(H.unescape(m.group(1))); cal['d'] = fx['d']
            c = c[:m.start(1)] + H.escape(json.dumps(cal, ensure_ascii=False, separators=(',', ':')), quote=True) + c[m.end(1):]; log.append(f'{cid[:30]} d')
        o = {k: fx[k] for k in ('price', 'lowPrice', 'highPrice') if k in fx}
        if o or 'd' in fx: ldfix[cid] = (o, fx.get('d'))
    h = h[:sp[0]] + c + h[sp[1]:]
def fixld(m):
    try: j = json.loads(m.group(2))
    except Exception: return m.group(0)
    if not isinstance(j, dict) or '@graph' not in j: return m.group(0)
    for x in j['@graph']:
        cid = 'ev-' + x.get('@id', '').split('#event-')[-1] if '#event-' in x.get('@id', '') else None
        if cid in ldfix:
            o, d = ldfix[cid]
            if o:
                off = x.get('offers'); off = off[0] if isinstance(off, list) and off else (off or {})
                off = dict(off)
                if 'price' in o: off.update({'@type': 'Offer', 'price': o['price']}); off.pop('lowPrice', None); off.pop('highPrice', None)
                else: off.update({'@type': 'AggregateOffer', 'lowPrice': o.get('lowPrice'), 'highPrice': o.get('highPrice')}); off.pop('price', None)
                off.setdefault('priceCurrency', 'USD'); x['offers'] = off
            if d:
                last = max((r[3] or r[0]) for r in d); x['endDate'] = last if 'T' not in str(x.get('endDate', '')) or d[-1][3] else x.get('endDate')
                if d[0][1] and len(d) == 1 and not d[0][3]: x['startDate'] = d[0][0] + 'T' + d[0][1] + ':00' + (x.get('startDate', '')[-6:] if 'T' in str(x.get('startDate', '')) else '')
            log.append('ld ' + cid[:30])
    return m.group(1) + json.dumps(j, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + m.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', fixld, h)
open(out, 'w', encoding='utf-8').write(h); print('; '.join(log))
