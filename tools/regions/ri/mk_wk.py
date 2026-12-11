"""Writes worker/src/wk-cities/<key>-ri.js for the Rhode Island state guide (Dec 10 2026, state autopilot;
docs/rhode-island-regions.md). Run from anywhere: python3 tools/regions/ri/mk_wk.py
Rhode Island has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/rhode-island-events/{}/best-christmas-activities'
STATE = '/rhode-island-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-rhode-island', 'Christmas train rides in Rhode Island', 'The Polar Express from Woonsocket and every other ride nearby')
TODO = 'A Rhode Island weekend is short drives between the bay towns, with time left over between the mansions and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Rhode Island', short='Rhode Island', inName='Rhode Island', lat=41.7, lng=-71.5, r=1, hub='providence-ri', metro='providence',
   stay22=('41.8240', '-71.4128', 'Providence, Rhode Island'), stayCity='Providence, Rhode Island', todoTerm='Rhode Island',
   areas=[('Providence and the north', 'providence, pawtucket, east providence, lincoln, cranston, woonsocket, cumberland, north providence, johnston'),
          ('Warwick and Kent County', 'warwick, west warwick, coventry, east greenwich, north kingstown'),
          ('Newport and the bay', 'newport, middletown, portsmouth, bristol, warren, barrington, jamestown'),
          ('South County', 'westerly, south kingstown, narragansett, wakefield, charlestown, kingston')],
   stay={'Providence and the north': 'Providence, Rhode Island', 'Warwick and Kent County': 'Warwick, Rhode Island', 'Newport and the bay': 'Newport, Rhode Island', 'South County': 'Westerly, Rhode Island'},
   landmark=('Newport Mansions at Christmas', 'newport mansions', 'The Breakers and Marble House are dressed for the holidays every day to January 3; book The Breakers for a set entry time, and Marble House needs none'),
   wk=('Roger Williams Park Zoo Lights', 'holiday lights spectacular'),
   demand='newport mansions|blithewold|holiday lights spectacular|lewis family|visit with santa|christmas pops|diamond jubilee',
   skip='apponaug|garden city|rhode island christmas festival|polar express',
   intro=["Rhode Island is small enough that we, Matt and Kelsey, would plan a Christmas weekend here as one loop around the bay: Providence and Pawtucket for the zoo lights and a library Santa, then down to Bristol and Newport for the mansions dressed for the season. Every event was checked on its host's own page and is listed by area with times and prices.",
          "This weekend, Pawtucket's library has Santa reading a story on Saturday afternoon, the Warwick Symphony plays its Diamond Jubilee concert in North Kingstown on Sunday, and The Breakers and Marble House are open both days. Roger Williams Park Zoo's lights and the Lewis family's show in Warwick run both evenings, and Blithewold lights up from 4 pm."],
   around='Getting around: I-95 runs from Westerly through Warwick and Providence to Pawtucket, and Route 114 and Route 138 take you down the bay to Bristol and Newport over the bridges. RIPTA buses link Providence and Newport, but a car is easier for the evening light shows.',
   stayP='We would stay in Providence for the zoo lights and the library events, or in Newport for the mansions, with Bristol and Blithewold halfway between.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-ri'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Rhode Island', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across Rhode Island', 'Our Rhode Island state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Rhode Island', 'Our Rhode Island state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); Rhode Island has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/rhode-island-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ri/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-RI/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ri-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{'state' if state else 'region'}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-ri", stateName: "Rhode Island",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ri/reg_ri.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps(c.get('stay') or {n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('rhode-island', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ri.js'), 'w').write(js(k, c, st))
        print('wrote', k)
