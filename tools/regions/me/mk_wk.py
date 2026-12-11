"""Writes worker/src/wk-cities/<key>-me.js for the Maine state guide (Dec 10 2026, state autopilot;
docs/maine-regions.md). Run from anywhere: python3 tools/regions/me/mk_wk.py
Maine has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/maine-events/{}/best-christmas-activities'
STATE = '/maine-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-maine', 'Christmas train rides in Maine', 'The Polar Express in Portland and every other Maine ride')
TODO = 'Dark comes early on the Maine coast in December, so the daytime hours of a weekend here go fast. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Maine', short='Maine', inName='Maine', lat=44.3, lng=-69.8, r=1, hub='portland-me', metro='portland',
   stay22=('43.6591', '-70.2568', 'Portland, Maine'), stayCity='Portland, Maine', todoTerm='Maine',
   areas=[('Portland and the south coast', 'portland, south portland, kennebunkport, kennebunk, kittery, york, ogunquit, scarborough, falmouth, freeport, biddeford, saco'),
          ('Midcoast', 'boothbay harbor, boothbay, edgecomb, wiscasset, damariscotta, alna, bath, camden, rockland'),
          ('Central and northern Maine', 'bangor, augusta, waterville, unity, brewer, orono')],
   stay={'Portland and the south coast': 'Portland, Maine', 'Midcoast': 'Boothbay Harbor, Maine', 'Central and northern Maine': 'Bangor, Maine'},
   landmark=('Gardens Aglow in Boothbay', 'gardens aglow', 'Thursday to Sunday evenings to January 2 at Coastal Maine Botanical Gardens; tickets are timed and sold ahead only, so book before the drive'),
   wk=('Gingerbread Spectacular', 'gingerbread spectacular'),
   demand='gardens aglow|gingerbread spectacular|north pole express|pigeon|prelude|lantern walk|jingle bell jubilee|storytime',
   skip='polar express|villages of light|lobster boat|lighted boat parade',
   intro=["Maine's coast does Christmas in small harbor towns, and we, Matt and Kelsey, would spend a weekend here on one stretch of it: Portland, Kennebunkport and Kittery in the south, or Boothbay and its harbor an hour up Route 1. Every event here was checked on its host's own page and is listed by area with times and prices.",
          "This weekend, the Gingerbread Spectacular fills the Boothbay Harbor Opera House from Friday night to Sunday, the North Pole Express runs at Boothbay Railway Village on Saturday and Sunday, and Santa reads at the Boothbay Harbor library on Saturday at 2. Kennebunkport holds its Prelude street festival on Friday evening, and Gardens Aglow is open all three nights."],
   around='Getting around: I-95 and US 1 run up the coast from Kittery through Kennebunkport to Portland; Route 1 carries on to Wiscasset and Route 27 down to Boothbay Harbor. The Amtrak Downeaster links Portland with Boston, but a car is easier for the Midcoast.',
   stayP='We would stay in Portland for the Polar Express and the theatre, or book a night in Boothbay Harbor for Gardens Aglow, the Santa train and the gingerbread show.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-me'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Maine', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across Maine', 'Our Maine state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Maine', 'Our Maine state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); Maine has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/maine-regions.md, docs/state-autopilot.md).
// Written by tools/regions/me/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-ME/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-me-this-weekend-map" }},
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
    state: "-me", stateName: "Maine",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/me/reg_me.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('maine', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-me.js'), 'w').write(js(k, c, st))
        print('wrote', k)
