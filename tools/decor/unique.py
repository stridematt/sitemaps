"""How much of each decoration guide's own text is unique against the other guides (Dec 14 2026).

Matt's bar: 80% unique. Text counted is what the spec puts on the page (quick answer, intro, Kelsey's note, card
copy, list and tips text, FAQ). Score = share of a page's 5-word shingles that appear in no other spec.

  python3 tools/decor/unique.py            # every spec in tools/decor/specs
"""
import json, re, glob, os, sys, collections

def text(spec):
    parts = [spec['qa'], spec['kelsey'], spec.get('listP', '')] + spec['intro'] + spec['tips']
    for sec in spec.get('sections', {}).values():
        parts += [sec['p'], sec['card']['bestFor'], sec['card']['line']]
    for it in spec.get('items', []):
        parts += [it.get('bestFor', ''), it.get('desc', ''), it.get('take', ''), it.get('worth', '')]
    for f in spec['faq']:
        parts += [f['q'], f['a']]
    t = re.sub(r'<[^>]+>', ' ', ' '.join(parts)).lower()
    return re.findall(r"[a-z0-9$']+", t)

def shingles(words, n=5):
    return {' '.join(words[i:i + n]) for i in range(len(words) - n + 1)}

def main(paths):
    specs = {os.path.basename(p)[:-5]: json.load(open(p)) for p in paths}
    sh = {k: shingles(text(v)) for k, v in specs.items()}
    count = collections.Counter(s for v in sh.values() for s in v)
    worst = 1.0
    for k, v in sorted(sh.items()):
        u = sum(1 for s in v if count[s] == 1) / max(1, len(v))
        worst = min(worst, u)
        words = len(text(specs[k]))
        print(f'{u:6.1%}  {words:5d} words  {k}')
    return worst

if __name__ == '__main__':
    w = main(sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'specs', '*.json')) + glob.glob(os.path.join(os.path.dirname(__file__), 'hubs', '*.json'))))
    sys.exit(0 if w >= 0.8 else 1)
