"""Build the six hub specs from the 20 decoration guide specs plus each hub's own copy (Dec 14 2026).

Room hubs show each guide's first choice as a card; the main hub (best-christmas-decorations) shows the guide's second
pick, so the two hubs do not repeat one another. Shop tiles carry the next four picks. Copy below is written per hub,
so no sentence is shared with the guide it points to.

  python3 tools/decor/build_hubs.py
"""
import glob, json, os

D = os.path.dirname(os.path.abspath(__file__))
SPEC = lambda s: json.load(open(os.path.join(D, 'specs', s + '.json')))

GUIDE = {
    'trees': ('best-artificial-christmas-trees', 'Trees', 'artificial trees'),
    'lights': ('best-christmas-tree-lights', 'Tree lights', 'tree lights'),
    'ornaments': ('best-christmas-ornaments', 'Ornaments', 'ornaments'),
    'tree-toppers': ('best-christmas-tree-toppers', 'Toppers', 'tree toppers'),
    'tree-skirts': ('best-christmas-tree-skirts-and-collars', 'Skirts and collars', 'skirts and collars'),
    'ribbon': ('best-christmas-ribbon-and-bows', 'Ribbon and bows', 'ribbons and bows'),
    'outdoor-lights': ('best-outdoor-christmas-lights', 'Outdoor lights', 'outdoor lights'),
    'wreaths': ('best-christmas-wreaths', 'Wreaths', 'wreaths and hangers'),
    'outdoor': ('best-outdoor-christmas-decorations', 'Yard decorations', 'outdoor decorations'),
    'garlands': ('best-christmas-garlands', 'Garlands', 'garlands'),
    'stockings': ('best-christmas-stockings', 'Stockings', 'stockings'),
    'pillows': ('best-christmas-pillows-and-blankets', 'Pillows and throws', 'pillows and blankets'),
    'candles': ('best-christmas-window-candles', 'Window candles', 'window candles'),
    'nutcrackers': ('best-christmas-nutcrackers', 'Nutcrackers', 'nutcrackers'),
    'nativity': ('best-nativity-sets', 'Nativity sets', 'nativity sets'),
    'villages': ('best-christmas-village-sets', 'Villages', 'village pieces'),
    'table': ('best-christmas-table-decorations', 'Table', 'table decorations'),
    'trains': ('best-christmas-train-sets', 'Train sets', 'train sets'),
    'advent': ('best-advent-calendars', 'Advent calendars', 'advent calendars'),
    'kids': ('best-christmas-decorations-for-kids', 'For kids', 'decorations for kids'),
}
# Dec 15 2026: the 16 new guides carry their own hub label and copy (spec['hub'])
for _p in sorted(glob.glob(os.path.join(D, 'specs', '*.json'))):
    _s = json.load(open(_p))
    if 'hub' in _s: GUIDE[_s['hub']['id']] = (_s['slug'], _s['hub']['label'], _s['hub']['plural'])

COMMON_FAQ_LAST = {"q": "How were the picks in this guide chosen?", "a": "Every product passes Amazon’s above 4 star filter and ranks well in Amazon’s sales ranking, so each rating is backed by many buyers. Each section links to a full guide with up to 15 picks."}

HUBS = json.load(open(os.path.join(D, 'hubcopy.json')))

def section(sid, copy, which):
    slug, label, plural = GUIDE[sid]
    g = SPEC(slug)
    first = next(i for i in g['items'] if i['asin'] == g['quick'][0]['asin'])
    rest = [i for i in g['items'] if i['asin'] != first['asin']]
    pick = first if which == 0 else rest[0]
    shop = [i for i in g['items'] if i['asin'] != pick['asin']][:4] if which == 0 else [i for i in rest[1:] if True][:4]
    return {
        'slug': slug, 'label': label, 'plural': plural, 'count': len(g['items']), 'p': copy['p'], 'h3': g.get('hub', {}).get('h3'),
        'card': {'asin': pick['asin'], 'name': pick['name'], 'bestFor': copy['best'], 'line': copy['line']},
        'shop': [{'asin': i['asin'], 'short': i.get('short', i['name'])} for i in shop],
    }

for slug, h in HUBS.items():
    which = 1 if slug == 'best-christmas-decorations' else 0
    secs = {sid: section(sid, c, which) for sid, c in h['sections'].items()}
    count = sum(1 + len(s['shop']) for s in secs.values())
    quick = []
    for sid, label in h['quick']:
        c = secs[sid]['card']
        quick.append({'label': label, 'asin': c['asin'], 'short': c['name'] if len(c['name']) < 44 else secs[sid]['label'] + ' pick'})
    out = {k: v for k, v in h.items() if k not in ('sections', 'quick')}
    out.update({'slug': slug, 'sections': secs, 'quick': quick, 'count': count})
    json.dump(out, open(os.path.join(D, 'hubs', slug + '.json'), 'w'), indent=1, ensure_ascii=False)
    print(slug, len(secs), 'sections,', count, 'products')
