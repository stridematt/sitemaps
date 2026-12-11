"""Writes worker/src/wk-cities/<key>-wv.js for the West Virginia state guide (Dec 10 2026, state autopilot;
docs/west-virginia-regions.md). Run from anywhere: python3 tools/regions/wv/mk_wk.py
West Virginia has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/west-virginia-events/{}/best-christmas-activities'
STATE = '/west-virginia-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-west-virginia', 'Christmas train rides in West Virginia', 'The North Pole Express from Romney, Christmas at Cass and more')
TODO = 'The light shows in West Virginia start at dusk, so a weekend here has daylight to fill first. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='West Virginia', short='West Virginia', inName='West Virginia', lat=38.6, lng=-80.6, r=1, hub='charleston-wv', metro='charleston',
   stay22=('38.3498', '-81.6326', 'Charleston, West Virginia'), stayCity='Charleston, West Virginia', todoTerm='West Virginia',
   areas=[('Kanawha Valley', 'charleston, st\\.? albans, saint albans, hurricane, belle, south charleston, dunbar, nitro, cross lanes, huntington'),
          ('Northern Panhandle', 'wheeling, oglebay, moundsville, weirton, wellsburg, triadelphia'),
          ('Southern West Virginia', 'princeton, bluefield, beckley, lewisburg, athens'),
          ('Eastern Panhandle', 'martinsburg, shepherdstown, harpers ferry, charles town, romney, berkeley springs')],
   stay={'Kanawha Valley': 'Charleston, West Virginia', 'Northern Panhandle': 'Wheeling, West Virginia', 'Southern West Virginia': 'Princeton, West Virginia', 'Eastern Panhandle': 'Martinsburg, West Virginia'},
   landmark=('Oglebay Festival of Lights', 'oglebay', 'Nightly to January 3, dusk to midnight; Oglebay says Monday to Wednesday and arriving between 5 and 6 pm mean the shortest line of cars'),
   wk=('St. Albans Festival of Lights', 'st\\.? albans festival of lights'),
   demand='oglebay|st\\.? albans|nutcracker|cirque dreams|christmas express|santa saturday|santa house|wonderlabs|hurricane christmas parade',
   skip='polar express|north pole express|christmas at cass|charleston christmas parade',
   intro=["West Virginia's December plays out in its river valleys, so we, Matt and Kelsey, would pick one valley for a weekend rather than try the whole state: the Kanawha around Charleston and St. Albans, or Wheeling and Oglebay up the Ohio. Every event here was checked on its host's own page and is listed by area with times and prices.",
          "This weekend, the Clay Center has Santa on Saturday at noon and The Nutcracker with the symphony on Friday and Saturday, Hurricane holds its Christmas parade Saturday at noon, and Princeton's railroad museum runs its Christmas Express on Saturday morning. The St. Albans lights and Oglebay's Festival of Lights are on both nights."],
   around='Getting around: West Virginia is a driving state. I-64 links Huntington, Hurricane, St. Albans and Charleston, I-77 runs south to Princeton, and I-70 crosses the Northern Panhandle at Wheeling. Mountain roads can ice over quickly in December, so check the forecast before a long drive.',
   stayP='We would base ourselves in Charleston for the Clay Center and the St. Albans lights, or book a night in Wheeling to see Oglebay after dark without the drive home.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-wv'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: West Virginia', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across West Virginia', 'Our West Virginia state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across West Virginia', 'Our West Virginia state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); West Virginia has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/west-virginia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wv/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WV/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-wv-this-weekend-map" }},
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
    state: "-wv", stateName: "West Virginia",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/wv/reg_wv.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('west-virginia', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-wv.js'), 'w').write(js(k, c, st))
        print('wrote', k)
