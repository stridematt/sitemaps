"""Spec checks before publishing: picks, references, house voice. python3 tools/decor/check.py"""
import json, glob, os, re, sys
bad = 0
for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'specs', '*.json'))):
    s = json.load(open(p)); n = os.path.basename(p)
    asins = [i['asin'] for i in s['items']]
    errs = []
    if not 12 <= len(asins) <= 15: errs.append(f'{len(asins)} picks')
    if len(set(asins)) != len(asins): errs.append('duplicate pick')
    for q in s['quick']:
        if q['asin'] not in asins: errs.append('quick ' + q['asin'])
    for r in s.get('table', []):
        for a in r['asins']:
            if a not in asins: errs.append('table ' + a)
    t = json.dumps(s, ensure_ascii=False)
    for w in ['—', '–', '!', 'magical', 'magic', 'Black Friday', 'Cyber']:
        if w in t: errs.append('voice: ' + w)
    if errs: bad += 1; print(n, errs)
print('ok' if not bad else f'{bad} specs need fixes'); sys.exit(1 if bad else 0)
