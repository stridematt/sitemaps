"""Writes worker/src/wk-cities/<key>-nh.js for the New Hampshire state guide (Dec 10 2026, state autopilot;
docs/new-hampshire-regions.md). Run from anywhere: python3 tools/regions/nh/mk_wk.py
New Hampshire has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/new-hampshire-events/{}/best-christmas-activities'
STATE = '/new-hampshire-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-new-hampshire', 'Christmas train rides in New Hampshire', 'Santa trains from North Conway and Lincoln, with dates and prices')
TODO = 'The light shows here open at dusk, so a New Hampshire weekend leaves the daylight hours to fill. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='New Hampshire', short='New Hampshire', inName='New Hampshire', lat=43.2, lng=-71.5, r=1, hub='manchester-nh', metro='manchester',
   stay22=('42.9956', '-71.4548', 'Manchester, New Hampshire'), stayCity='Manchester, New Hampshire', todoTerm='New Hampshire',
   areas=[('Merrimack Valley', 'manchester, hooksett, bedford, concord, loudon, goffstown, bow'),
          ('Nashua and Derry', 'nashua, derry, merrimack, hudson, salem, londonderry, windham'),
          ('Seacoast', 'portsmouth, rochester, dover, lee, durham, exeter, hampton'),
          ('White Mountains', 'north conway, conway, jackson, lincoln, bartlett, intervale, madison, glen')],
   landmark=('Gift of Lights in Loudon', 'gift of lights', 'Nightly to January 3 at New Hampshire Motor Speedway in Loudon, from 4:30 pm; admission is by the car, and the kids stay warm the whole 2.5 miles'),
   wk=('Astronaut Santa Day', 'astronaut santa'),
   demand='gift of lights|astronaut santa|cookie tour|cocoa and cookies|polar express|breakfast with santa|gingerbread|tavares',
   skip='labelle|jingle bell chocolate|illuminated holiday parade|winter stroll|holiday stroll',
   intro=["New Hampshire at Christmas is a state of short drives and early dark, and we, Matt and Kelsey, would plan a weekend here around one evening of lights and one daytime outing. The speedway lights in Loudon and the winery path in Derry sit half an hour apart, the libraries fill the mornings, and the White Mountains are their own trip north. Every event was checked on its host's own page and is listed by area with times and prices.",
          "This weekend, Astronaut Santa lands at the Discovery Center in Concord on Sunday, the Jackson inns hand out cookies on Saturday and Sunday while the chocolate sleighs run on Main Street, and the Manchester library has its Polar Express party on Saturday morning. Gift of Lights in Loudon and LaBelle Lights in Derry are open both evenings."],
   stay={'Merrimack Valley': 'Manchester, New Hampshire', 'Nashua and Derry': 'Nashua, New Hampshire', 'Seacoast': 'Portsmouth, New Hampshire', 'White Mountains': 'North Conway, New Hampshire'},
   around='Getting around: New Hampshire is a driving state. I-93 runs north from the Massachusetts line through Derry, Manchester and Concord to Lincoln, and Route 16 climbs from the Seacoast to North Conway and Jackson. Check the forecast before a mountain trip; the Jackson sleighs stop on icy roads.',
   stayP='We would base ourselves in Manchester for the lights in Loudon and Derry and the Concord museum, or book a night in North Conway or Jackson for the sleighs, the inns and the Cranmore summit.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-nh'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: New Hampshire', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across New Hampshire', 'Our New Hampshire state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across New Hampshire', 'Our New Hampshire state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); New Hampshire has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/new-hampshire-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nh/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NH/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-nh-this-weekend-map" }},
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
    state: "-nh", stateName: "New Hampshire",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/nh/reg_nh.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('new-hampshire', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-nh.js'), 'w').write(js(k, c, st))
        print('wrote', k)
