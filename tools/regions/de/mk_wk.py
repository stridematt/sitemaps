"""Writes worker/src/wk-cities/<key>-de.js for the Delaware state guide (Dec 10 2026, state autopilot;
docs/delaware-regions.md). Run from anywhere: python3 tools/regions/de/mk_wk.py
Delaware has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/delaware-events/{}/best-christmas-activities'
STATE = '/delaware-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-delaware', 'Christmas train rides in Delaware', 'The Wilmington and Western Santa trains and every other Delaware ride')
TODO = 'Between the estates by day and the lights by night, a Delaware weekend still has a few hours to fill. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Delaware', short='Delaware', inName='Delaware', lat=39.15, lng=-75.5, r=1, hub='wilmington-de', metro='wilmington',
   stay22=('39.7391', '-75.5398', 'Wilmington, Delaware'), stayCity='Wilmington, Delaware', todoTerm='Delaware',
   areas=[('Wilmington and Brandywine', 'wilmington, winterthur, new castle, newark, hockessin, claymont, delaware city, greenville, yorklyn, bear'),
          ('Middletown and Odessa', 'middletown, odessa, townsend, smyrna'),
          ('Dover and Kent County', 'dover, camden, wyoming, felton, harrington, cheswold, milford, magnolia'),
          ('Sussex County', 'greenwood, bridgeville, ellendale, seaford, frankford, lewes, rehoboth, georgetown, milton, selbyville')],
   stay={'Wilmington and Brandywine': 'Wilmington, Delaware', 'Middletown and Odessa': 'Middletown, Delaware', 'Dover and Kent County': 'Dover, Delaware', 'Sussex County': 'Rehoboth Beach, Delaware'},
   landmark=('Gift of Lights in Dover', 'gift of lights', 'Nightly to January 3 around Dover Motor Speedway, from 5 pm; one ticket covers the whole carload, so the kids can watch in pajamas'),
   wk=('Yuletide at Winterthur', 'yuletide'),
   demand='gift of lights|yuletide|holiday nights|nemours|hagley|zoo lights|riverbright|holiday lights express|nutcracker|old new castle|donuts with santa',
   skip='santa claus express|santa claus special|jaycees|light up middletown|twinklefest',
   intro=["Delaware's Christmas sits along one highway, and we, Matt and Kelsey, would pick a weekend here by which end of it we want: the du Pont estates, the riverwalk and the railroad around Wilmington, or the speedway lights, farm Santas and small-town parades around Dover. Every event was checked on its host's own page and is listed by area with times and prices.",
          "This weekend, Winterthur keeps Yuletide open both days with Holiday Nights on Saturday, the Santa Claus Express leaves Greenbank Station on Saturday and Sunday, and A Day in Old New Castle fills the old town on Saturday. Downtown Dover has its parade Saturday at 5:30, and Gift of Lights circles the Dover speedway both nights."],
   around='Getting around: Delaware is a short drive end to end. I-95 and US 13 run past Wilmington and Newark, and DE 1 carries you south past Middletown and Odessa to Dover and the beaches. DART buses link Wilmington and Dover, but a car is easier for the estates and farms.',
   stayP='We would stay in Wilmington for Winterthur, Hagley, Nemours, the riverfront and the railroad, or in Dover for the speedway lights, the farm Santas and the Kent County parades.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-de'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Delaware', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across Delaware', 'Our Delaware state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Delaware', 'Our Delaware state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); Delaware has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/delaware-regions.md, docs/state-autopilot.md).
// Written by tools/regions/de/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-DE/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-de-this-weekend-map" }},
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
    state: "-de", stateName: "Delaware",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/de/reg_de.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('delaware', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-de.js'), 'w').write(js(k, c, st))
        print('wrote', k)
