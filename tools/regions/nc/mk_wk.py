"""Writes worker/src/wk-cities/<key>-nc.js for the new North Carolina guides (Dec 9 2026, state autopilot;
docs/north-carolina-regions.md). Run from anywhere: python3 tools/regions/nc/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/north-carolina-events/{}/best-christmas-activities'
STATE = '/north-carolina-events/best-christmas-activities'
CITY = [('raleigh', 'Raleigh'), ('charlotte', 'Charlotte'), ('durham', 'Durham'), ('greensboro', 'Greensboro'), ('winston-salem', 'Winston-Salem')]
REG = [('wake-county', 'Cary and Wake County'), ('concord-lake-norman', 'Concord and Lake Norman')]
TRAIN = ('/blog/christmas-train-ride-north-carolina', 'Christmas train rides in North Carolina', 'The Polar Express in Spencer, Tweetsie, Denton FarmPark and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."

C = {
 'wake-county': dict(seo='Cary', short='Cary', inName='Cary and Wake County', lat=35.72, lng=-78.75, r=0.35, hub='cary-nc', metro='raleigh', near=['raleigh', 'durham'],
   stay22=('35.7915', '-78.7811', 'Cary, Wake County'), stayCity='Cary, North Carolina', todoTerm='Cary, North Carolina', place='region',
   areas=[('Cary, Apex and Morrisville', 'cary, apex, morrisville, new hill'),
          ('Holly Springs and Fuquay-Varina', 'holly springs, fuquay'),
          ('Wake Forest and Knightdale', 'wake forest, knightdale, wendell, rolesville'),
          ('Clayton, Smithfield and Selma', 'clayton, smithfield, selma')],
   landmark=('Cary Christmas Parade', 'cary jaycees christmas parade', 'Saturday, December 12, 2 to 4 pm downtown; roads on the route close at 1 pm'),
   wk=('Holly Springs Holly Days Parade', 'happy holly days parade'),
   demand='parade|santa express|lantern|naylor|nutcracker|umstead|carriage|santa train|neuse',
   skip='lantern festival|skate the square|joyner park',
   intro=[WE + "Cary and the Wake County towns around Raleigh: Cary, Apex, Morrisville, Holly Springs and Fuquay-Varina, Wake Forest and Knightdale, and Clayton and Smithfield down I-40." + CHK,
          "Saturday, December 12 is parade day: Holly Springs and Knightdale in the morning, Clayton at 11 and the Cary Jaycees parade downtown at 2. For two of you, an evening at the NC Chinese Lantern Festival at Koka Booth is the easy pick. With the kids we would add the free Santa's Workshop in Cary between parades."],
   around='Getting around: the Wake County towns are a driving area. I-40 runs from Cary toward Clayton and Smithfield, US 1 links Cary with Apex and Holly Springs, and GoTriangle buses connect Cary with Raleigh.',
   stayP='We would pick a base in Cary, near downtown and the Cary Arts Center. From there Apex and Holly Springs are a short drive south, and Raleigh is just east.'),
 'concord-lake-norman': dict(seo='Concord', short='Concord', inName='Concord and Lake Norman', lat=35.45, lng=-80.75, r=0.35, hub='concord-nc', metro='charlotte', near=['charlotte', 'winston-salem'],
   stay22=('35.4088', '-80.5795', 'Concord, North Carolina'), stayCity='Concord, North Carolina', todoTerm='Concord, North Carolina', place='region',
   areas=[('Concord and Kannapolis', 'concord, kannapolis, harrisburg'),
          ('Huntersville, Cornelius and Mooresville', 'huntersville, cornelius, davidson, mooresville'),
          ('Salisbury, Spencer and China Grove', 'salisbury, spencer, china grove')],
   landmark=('Speedway Christmas Lights', 'speedway christmas', 'Nightly 6 to 10 pm at Charlotte Motor Speedway; Sunday and Thursday nights have the shortest waits'),
   wk=('Kannapolis Christmas Parade', 'kannapolis christmas parade'),
   demand='speedway|celebration of lights|boat parade|birkdale|christmas carol|snowland|model train|nutcracker',
   skip='polar express|lighting of birkdale|christmas in davidson|concord christmas parade',
   intro=[WE + "Concord and Lake Norman, from Concord, Kannapolis and Harrisburg up I-85 to Salisbury, Spencer and China Grove, and along the lake in Huntersville, Cornelius and Mooresville." + CHK,
          "Saturday, December 12 is a Kannapolis day: free cookies with Santa in the morning, the model trains at the Swanee Theatre and the parade at 6, then the Village Park lights. For two of you, Speedway Christmas on a Sunday night is the easy pick. On the lake side we would skate at Birkdale."],
   around='Getting around: this is a driving area. I-85 runs from Concord and Kannapolis to Salisbury and Spencer, and I-77 runs up the east side of Lake Norman through Huntersville, Cornelius and Mooresville.',
   stayP='We would pick a base in Concord, near the speedway. From there Kannapolis is just north and Huntersville is a short drive west on NC 73.'),
 'north-carolina': dict(seo='North Carolina', short='North Carolina', inName='North Carolina', lat=35.55, lng=-79.4, r=1, hub='asheville-nc', metro='raleigh', near=[], place='state',
   stay22=('35.5951', '-82.5515', 'Asheville, North Carolina'), stayCity='Asheville, North Carolina', todoTerm='North Carolina',
   areas=[('Asheville and the mountains', 'asheville, weaverville, fairview, leicester, brevard, chimney rock, blowing rock, boone, lenoir'),
          ('Wilmington and the coast', 'wilmington, leland, kure beach, carolina beach, wrightsville'),
          ('Fayetteville and the east', 'fayetteville, hope mills, rocky mount, greenville, tarboro, nashville, wilson'),
          ('The Triangle', 'raleigh, cary, durham, chapel hill, apex, holly springs, fuquay, clayton, smithfield, wake forest, knightdale, morrisville, hillsborough, carrboro, pittsboro, wendell'),
          ('Charlotte and the Piedmont', 'charlotte, concord, kannapolis, huntersville, cornelius, mooresville, gastonia, mcadenville, matthews, mint hill, waxhaw, spencer, salisbury, china grove'),
          ('The Triad', 'greensboro, winston, high point, burlington, graham, clemmons, kernersville, thomasville, asheboro, archdale, denton, mount airy, jonesville, elkin')],
   landmark=('Biltmore Candlelight', 'candlelight christmas evenings', 'Evenings from November 3 to January 9; every Candlelight ticket includes daytime admission to the estate grounds'),
   wk=('Winter Lights in Asheville', 'winter lights in asheville'),
   demand='candlelight|winter lights|tweetsie|leland in lights|railroad museum|poplar grove|festival of lights|christmas town|speedway|lantern',
   skip='polar express|tanglewood|festibull|pullen park|kersey valley|celebration of lights',
   pool=[f'/christmas-events/{k}-nc' for k, _ in CITY + REG],
   intro=[WE + "all of North Carolina: every Christmas event on our North Carolina guides this weekend, from Asheville and Blowing Rock to Raleigh, Charlotte, the Triad and Wilmington." + CHK,
          "The state is a long drive end to end, so we would pick one area a day. In the mountains, Winter Lights at the NC Arboretum and Biltmore's candlelight evenings run every night. On the coast, Leland in Lights runs its Leland Express on weekend nights, and in the middle of the state the Triangle and Charlotte guides each fill a weekend on their own."],
   around='Getting around: North Carolina is a driving state. I-40 runs from Asheville through Winston-Salem, Greensboro and Raleigh to Wilmington, and I-85 and I-77 meet in Charlotte.',
   stayP='We would pick a base in Asheville for the mountains or in Wilmington for the coast. The Triangle, the Triad and Charlotte each have their own guide with a place to stay.'),
}

def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-nc'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {dict(CITY + REG)[x]}', 'Our city guide'] for x in c['near']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG if x != k]
        links += [[STATE, 'Christmas events across North Carolina', 'Our state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"\n  // the state weekend page and the state guide's counts take in every North Carolina guide's cards (wkPoolMerge); an event on two guides is kept once\n  pool: {json.dumps(c['pool'])}," if c.get('pool') else ''
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/north-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nc/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NC/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-nc-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{c['place']}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-nc", stateName: "North Carolina",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nc/reg_*.py. The guide and the weekend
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
  unit: "area",{pool}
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-nc.js'), 'w').write(js(k, c))
        print('wrote', k)
