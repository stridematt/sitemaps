"""Writes worker/src/wk-cities/<key>-nv.js for the Nevada state guide (Dec 10 2026, state autopilot;
docs/nevada-regions.md). Run from anywhere: python3 tools/regions/ut/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/nevada-events/{}/best-christmas-activities'
STATE = '/nevada-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = [('las-vegas', 'Las Vegas'), ('reno', 'Reno')]
TRAIN = ('/blog/christmas-train-ride-nevada', 'Christmas train rides in Nevada', 'The Carson City Santa Train, the Polar Express and every other Nevada ride')
TODO = 'A Christmas weekend in the desert leaves daylight to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = [f'/christmas-events/{k}-nv' for k, _ in CITIES] + [f'/christmas-events/{k}-nv' for k, _ in ALL]
S = dict(seo='Nevada', short='Nevada', inName='Nevada', lat=37.6, lng=-116.6, r=1, hub='henderson-nv', metro='las-vegas',
   stay22=('36.0395', '-114.9817', 'Henderson, Nevada'), stayCity='Henderson, Nevada', todoTerm='Nevada',
   areas=[('Henderson and Boulder City', 'henderson, boulder city'),
          ('Las Vegas Valley', 'north las vegas, las vegas, summerlin, spring valley, paradise'),
          ('Mesquite and Moapa Valley', 'mesquite, logandale, overton, moapa'),
          ('Pahrump', 'pahrump'),
          ('Northern Nevada', 'carson city, reno, sparks, virginia city, incline village, minden, gardnerville, ely, elko')],
   landmark=('Ethel M Cactus Garden Lights', 'cactus garden', 'Lit nightly to January 3 for $3 a person at Ethel M Chocolates in Henderson; Santa is there from 5 pm through December 23, and his line cuts off at 9 pm'),
   wk=('Moapa Valley Christmas at the Farm', 'christmas at the farm'),
   demand='cactus garden|christmas at the farm|elf hunt|cowboy christmas|jingle jam|karaoke christmas|wonder slam|santa train|muppet',
   skip='galleria|electric night parade|north pole express|glittering|enchant|summerlin|great santa run|train o.? lights|sparks hometowne|polar express|magical forest|nutcracker',
   intro=["Nevada beyond the Strip and downtown Reno is a string of small-town Christmases, and we, Matt and Kelsey, would pick the one nearest our hotel and make a night of it: a cactus garden in Henderson, a farm in Moapa Valley, a library story time in North Las Vegas. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast; Las Vegas and Reno keep their own weekend lists, linked below.",
          "This weekend, the Ethel M cactus garden in Henderson is lit every night with Santa from 5 pm, Christmas at the Farm opens Friday and Saturday at the Moapa Valley Corn Maze, and Santa is at the Village at Lake Las Vegas on Saturday afternoon. Up north, the Carson City Santa Train leaves every 30 minutes on Saturday and Sunday."],
   around='Getting around: Nevada is a driving state. I-15 runs from Las Vegas northeast to Logandale and Mesquite, I-11 and US 93 reach Henderson and Boulder City, NV 160 heads west to Pahrump, and US 95 is the long road north to Carson City and Reno; check mountain passes for snow up north.',
   stayP='We would pick a base by the end of the state we are visiting: Henderson for the cactus garden and Lake Las Vegas, Mesquite for Moapa Valley, and Carson City or Reno for the railroad museums up north.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-nv'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Nevada', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('las-vegas') + '/this-weekend', 'Christmas events this weekend: Las Vegas', 'Our Las Vegas weekend list'],
                 [G.format('reno') + '/this-weekend', 'Christmas events this weekend: Reno', 'Our Reno weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Nevada', 'Our Nevada state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Nevada event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): the Las Vegas weekend page (693 impressions, 10 clicks) and Reno's (86, 1) keep
  // their own events while this page is new; they are linked in the footer
  wkLeave: {{ bases: ["/christmas-events/las-vegas-nv", "/christmas-events/reno-nv"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/nevada-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NV/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-nv-this-weekend-map" }},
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
    state: "-nv", stateName: "Nevada",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ut/reg_ut.py. The guide and the weekend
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
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('nevada', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-nv.js'), 'w').write(js(k, c, st))
        print('wrote', k)
