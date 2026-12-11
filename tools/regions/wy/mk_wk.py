"""Writes worker/src/wk-cities/wyoming-wy.js for the Wyoming state guide (Dec 10 2026, state
autopilot; docs/wyoming-regions.md). Copied from tools/regions/ok/mk_wk.py. Run from anywhere: python3 tools/regions/wy/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
ST, SN, FOLDER = 'wy', 'Wyoming', 'wyoming-events'
G = '/' + FOLDER + '/{}/best-christmas-activities'
STATE = '/' + FOLDER + '/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
NEAR = [('/colorado-events/best-christmas-activities', 'Christmas events in Colorado', 'Our Colorado state guide'), ('/colorado-events/northern-colorado/best-christmas-activities', 'Christmas events in Northern Colorado', 'Fort Collins and Greeley, 45 minutes from Cheyenne')]
TRAIN = ('/blog/christmas-train-ride-wyoming', 'Christmas train rides near Wyoming', 'The holiday trains nearest the state, with dates and prices')
TODO = 'A Christmas weekend in Wyoming has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Wyoming', short='Wyoming', inName='Wyoming', lat=42.9, lng=-107.5, r=1, hub='cheyenne-wy', metro='cheyenne',
   stay22=('41.1400', '-104.8202', 'Cheyenne, Wyoming'), stayCity='Cheyenne, Wyoming', todoTerm='Wyoming',
   areas=[('Cheyenne and Laramie County', 'cheyenne|burns|pine bluffs'), ('Casper', 'casper|mills|evansville'), ('Laramie', 'laramie'), ('Rock Springs', 'rock springs|green river')],
   landmark=('Once Upon A Skate in Casper', 'once upon a skate', 'Free, Saturday, December 19, 4:30 to 6 pm at the Casper Ice Arena, skating with princesses'),
   wk=('Skate with Santa', 'skate with santa'),
   demand='santa send-off|skate with santa|nutcracker|kringle|whipple|letter writing|christmas in the park|homestead|once upon a skate|mannheim|santa saturdays|nicolaysen',
   skip='holiday on the homestead|christmas in the park at bunning|whipple house|rising star|kringle ranch|letter writing|santa saturdays|christmas parade',
   intro=["Wyoming's Christmas runs on December Saturdays, and as Matt and Kelsey we would pick one town and give it the whole day: Cheyenne's Old West Holiday trail, a skate with Santa in Casper, or Santa at the gazebo in Rock Springs. The towns are hours apart, so one is plenty. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.",
          "This Saturday, Cheyenne's Old West Holiday trail has Santa's horses at Kringle Ranch, Mr. and Mrs. Claus at the Whipple House and the Pony Express collecting letters to Santa downtown. Casper skates with Santa at David Street Station from 1 to 3 and has its Rising Star Nutcracker at 1:30 and 7, and Laramie's ice center has Santa on the ice from 11."],
   around='Getting around: Wyoming is a driving state, and winter wind closes roads. I-80 runs west from Cheyenne past Laramie to Rock Springs, about four hours, and I-25 runs north from Cheyenne to Casper, about three. Check the state road report before a long drive.',
   stayP='We would stay in the town we came for: downtown Cheyenne for the Old West Holiday stops, Casper for the rinks and the Nutcracker, or Rock Springs for Bunning Park.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-{ST}'
    if state:
        links = [[guide + '/this-weekend', f'Christmas events this weekend: {SN}', 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend: {n}', f'Our {n} weekend list'] for x, n in CITIES + ALL]
        links += [list(x) for x in NEAR]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[STATE, f'Christmas events across {SN}', f'Our {SN} state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join((f"    if ({json.dumps(a[2].split())}.includes(z)) return {json.dumps(a[0])};" if len(a) > 2 and a[2] else f"    if (/{a[1]}/.test(l)) return {json.dumps(a[0])};") for a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = '' if not SPOOL else f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every {SN} event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once.
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state else ''
    kind = 'A state guide' if state else 'A city guide'
    basenote = 'its base is a placeholder address that never had a page' if state else f'its base is the old town page /christmas-events/{k}-{ST} (gone once the merge SQL runs; the Wisconsin model)'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/{SN.lower().replace(' ', '-')}-regions.md, docs/state-autopilot.md).
// Written by tools/regions/{ST}/mk_wk.py. {kind}: {basenote} (the D1
// move row joins it to the guide by place_id US-{ST.upper()}/{k}), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/{SN.lower().replace(' ', '-')}), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-{ST}-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{'state' if state else 'city'}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-{ST}", stateName: "{SN}",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/{ST}/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
{areas_js}
    return {json.dumps(c.get('fallback', c['areas'][0][0]))}; }},
  order: {json.dumps([a[0] for a in c['areas']])},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/{SN.lower().replace(' ', '-')}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({a[0]: c['stayCity'] for a in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [(SN.lower().replace(' ', '-'), S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-{ST}.js'), 'w').write(js(k, c, st))
        print('wrote', k)
