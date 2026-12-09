"""Writes worker/src/wk-cities/<key>-fl.js for the Florida region guides (Dec 9 2026, state autopilot pass 1, Orlando and
Central Florida; copied from tools/regions/ca/mk_wk.py). Run from the repo root: python3 tools/regions/fl/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/florida-events/{}/best-christmas-activities'
STATE = '/christmas-events/florida'
ALL = [('sanford', 'Sanford and Seminole County'), ('lake-county', 'Clermont and Lake County'), ('space-coast', 'Melbourne and the Space Coast')]
CITY = {'seminole-county': ('orlando', 'Orlando'), 'lake-county': ('orlando', 'Orlando'), 'space-coast': ('orlando', 'Orlando')}
TRAIN = ('/blog/christmas-train-ride-florida', 'Christmas train rides in Florida', 'The North Pole Express in Parrish, the Santa Express in Sebring and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."

C = {}
# per-guide settings: wk_conf.py
from wk_conf import C

def js(k, c):
    guide = G.format(c.get('path', k)); base = f'/christmas-events/{k}-fl'   # path differs from the key for Sanford (seminole-county)
    cs, cn = CITY[k]
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
             [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
    links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != c.get('path', k)][:4]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in (c2.split(',') if ',' in c2 else c2.split()))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-fl-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "region",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-fl", stateName: "Florida",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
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
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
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
