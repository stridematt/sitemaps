"""Writes worker/src/wk-cities/<key>-fl.js for the Florida finish guides (Dec 10 2026, state autopilot: three region guides and
the state guide; pass 1's generator is mk_wk.py). Run: python3 tools/regions/fl/mk_wk_fin.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/florida-events/{}/best-christmas-activities'
STATE = '/christmas-events/florida'
ALL = [('fort-lauderdale', 'Fort Lauderdale and Broward County'), ('lakeland', 'Lakeland and Polk County'), ('spring-hill', 'Spring Hill and the Nature Coast')]
STATEG = '/florida-events/best-christmas-activities'
CITY = {'broward': ('miami', 'Miami'), 'polk-county': ('tampa', 'Tampa'), 'nature-coast': ('tampa', 'Tampa'), 'florida': ('orlando', 'Orlando')}
TRAIN = ('/blog/christmas-train-ride-florida', 'Christmas train rides in Florida', 'The North Pole Express in Parrish, the Santa Express in Sebring and more')

C = {}
# per-guide settings: wk_conf.py
from wk_conf_fin import C

def js(k, c):
    guide = STATEG if k == 'florida' else G.format(c.get('path', k)); base = f'/christmas-events/{k}-fl'   # the path differs from the key (a key is never a town slug)
    cs, cn = CITY[k]
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    links += c.get('links') or ([[G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
              + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != c.get('path', k)][:3]
              + [[STATEG, 'Christmas events across Florida', 'Our Florida guide, with every city and region guide']])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in (c2.split(',') if ',' in c2 else c2.split()))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026, Florida finish; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk_fin.py. A region or state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-fl-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{c.get('placeWord', 'region')}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-fl", stateName: "Florida",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{c.get('pool_js', '')}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    for k, c in C.items():
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-fl.js'), 'w').write(js(k, c))
        print('wrote', k)
