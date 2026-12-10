"""Writes worker/src/wk-cities/<key>-nj.js for the New Jersey region and state guides (Dec 9 2026, state autopilot;
docs/new-jersey-regions.md). Run from the repo root: python3 tools/regions/nj/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/new-jersey-events/{}/best-christmas-activities'
STATE = '/new-jersey-events/best-christmas-activities'
ALL = [('north-jersey', 'North Jersey'), ('jersey-shore', 'the Jersey Shore'), ('south-jersey', 'South Jersey')]
PATH = lambda k: STATE if k == 'new-jersey' else G.format(k)
TRAIN = ('/blog/christmas-train-ride-new-jersey', 'Christmas train rides in New Jersey', 'The Polar Express, the Santa Express and more')
NORTH = 'newark, jersey city, hoboken, secaucus, kearny, harrison, bayonne, union city, weehawken, elizabeth, union, rahway, westfield, linden, roselle, cranford, west orange, nutley, montclair, glen ridge, verona, morristown, chatham, whippany, randolph, roseland, paramus, bergenfield, hackensack, clifton, hawthorne, wayne, mahwah, lyndhurst, maywood, wallington, hasbrouck heights'
SHORE = 'atlantic city, smithville, galloway, egg harbor, beach haven, manahawkin, ship bottom, barnegat, toms river, brick, point pleasant, freehold, holmdel, lincroft, middletown, red bank, long branch, wall'
SOUTH = 'camden, gloucester city, cherry hill, collingswood, haddon, voorhees, mount laurel, moorestown, medford, marlton, clementon, blackwood, sewell, pitman, glassboro, mullica hill, swedesboro, hammonton, vineland, bridgeton, willingboro, burlington'

C = {
 'north-jersey': dict(seo='North Jersey', short='North Jersey', inName='North Jersey', lat=40.80, lng=-74.25, r=0.35, hub='newark-nj', metro='new-york-city',
   stay22=('40.7357', '-74.1724', 'Newark'), stayCity='Newark, New Jersey', todoTerm='Newark, New Jersey',
   areas=[('Newark, Jersey City and Hoboken', 'newark, jersey city, hoboken, secaucus, kearny, harrison, bayonne, union city, weehawken'),
          ('Union County', 'elizabeth, union, rahway, westfield, linden, roselle, cranford'),
          ('West Orange and Morris County', 'west orange, nutley, montclair, glen ridge, verona, morristown, chatham, whippany, randolph, roseland'),
          ('Bergen and Passaic', 'paramus, bergenfield, hackensack, clifton, hawthorne, wayne, mahwah, lyndhurst, maywood, wallington, hasbrouck heights')],
   landmark=('Turtle Back Zoo Holiday Lights', 'holiday lights at turtle back zoo', 'Nightly to December 31 (closed December 24 and 25), 5 to 9 pm; free, no reservation'),
   wk=('Morristown Green Christmas Festival', 'christmas festival at the morristown green'),
   demand='turtle back|pajama party|winter wonderland|snow village|nutcracker|kwanzaa|holiday market|santa',
   skip='polar express|whippany|tree lighting|caroling',
   intro=["North Jersey is the easiest part of the state to do without a long drive: the PATH links Newark, Jersey City and Hoboken, and West Orange, Morristown and Paramus are each a short hop off the parkways. We're Matt and Kelsey, and this list is every Christmas event on our North Jersey guide this weekend, checked on its host's own page and laid out by area with start times, prices and the forecast.",
          "Saturday, December 12 is the busy one: a free Winter Wonderland day at the Newark Museum of Art, the Christmas Festival on the Morristown Green with its miniature train, and the Turtle Back Zoo lights from 5, with Santa in the gazebo. For two of you, the New Jersey Symphony's Nutcracker at Mayo Performing Arts Center is the pick."],
   around='Getting around: PATH trains link Newark, Jersey City and Hoboken, and NJ Transit runs from Newark to Morristown and the Oranges. West Orange, Paramus and Chatham are easiest by car.',
   stayP='We would pick a base in Newark or Jersey City, near the PATH. From there the zoo in West Orange is 20 minutes by car and Morristown about 40.'),
 'jersey-shore': dict(seo='Jersey Shore', short='Jersey Shore', inName='the Jersey Shore', lat=39.90, lng=-74.25, r=0.6, hub='atlantic-city-nj', metro='new-york-city',
   stay22=('39.3643', '-74.4229', 'Atlantic City'), stayCity='Atlantic City, New Jersey', todoTerm='Atlantic City, New Jersey',
   areas=[('Monmouth County', 'freehold, holmdel, lincroft, middletown, red bank, long branch, wall, asbury park'),
          ('Ocean County and LBI', 'toms river, brick, point pleasant, manahawkin, ship bottom, barnegat, beach haven'),
          ('Atlantic City and Smithville', 'atlantic city, smithville, galloway, egg harbor, ocean city')],
   landmark=('Smithville Light Show', 'holiday light show on the lake', 'Nightly to January 6, 5:30 to 8:30 pm, on the lake in Historic Smithville'),
   wk=('Manahawkin Christmas Market', 'holiday wonderland and christmas market'),
   demand='storybook|vintner|parade|nutcracker|longstreet|trolley|surflight|cirque|santa',
   skip='pine creek|ship bottom|ocean city|tree lighting',
   intro=["The shore in December is a different place from the summer one, with lit-up villages, farms and theaters instead of the boardwalk crowds. We're Matt and Kelsey, and this is every Christmas event on our Jersey Shore guide this weekend, from Red Bank and Freehold down to Atlantic City, each one checked on its host's own page and sorted by area with start times, prices and the forecast.",
          "Saturday, December 12 has the most: Santa at Historic Longstreet Farm in Holmdel, the Jolly Trolley in downtown Freehold, the Manahawkin Christmas market and the Atlantic City Holiday Parade at 4 pm. For the two of you, the Nutcracker at the Count Basie Center in Red Bank has shows all weekend."],
   around='Getting around: the shore is a driving trip. The Garden State Parkway runs the whole length, from Red Bank and Freehold through Toms River to Atlantic City, about 90 minutes end to end.',
   stayP='We would pick a base in Toms River, halfway down the Parkway. From there Red Bank is 40 minutes north and Smithville and Atlantic City about 45 minutes south.'),
 'south-jersey': dict(seo='South Jersey', short='South Jersey', inName='South Jersey', lat=39.80, lng=-75.05, r=0.45, hub='cherry-hill-nj', metro='philadelphia',
   stay22=('39.9348', '-75.0307', 'Cherry Hill'), stayCity='Cherry Hill, New Jersey', todoTerm='Cherry Hill, New Jersey',
   areas=[('Camden and Cherry Hill', 'camden, gloucester city, cherry hill, collingswood, haddon, voorhees, mount laurel, moorestown, marlton, medford, willingboro, burlington'),
          ('Gloucester County', 'clementon, blackwood, sewell, pitman, glassboro, mullica hill, swedesboro'),
          ('Hammonton and Cumberland County', 'hammonton, vineland, bridgeton')],
   landmark=('Adventure Aquarium Christmas', 'christmas underwater', 'Through Christmas Eve on the Camden waterfront; included with general admission'),
   wk=('North Pole at Harbaugh Village', 'north pole at harbaugh village'),
   demand='harbaugh|holiday express|grinch|santa|christmas village|winter wonderland|olde stone house',
   skip='collingswood.*parade|vineland|dickens|boro in lights|creamy acres|tree lighting',
   intro=["South Jersey does Christmas close to home, at farm markets, fire stations and a small-town theater, with the Camden waterfront a bridge away from Philadelphia. We're Matt and Kelsey, and this is every Christmas event on our South Jersey guide this weekend, each one checked on its host's own page and sorted by area with start times, prices and the forecast.",
          "Saturday, December 12 is full: Christmas villages at Duffield's in Sewell and at Veterans Park in Clementon, free Santa visits in Collingswood, the Bridgeton parade at noon and the Olde Stone House evening in Sewell. Harbaugh Village's North Pole and DiDonato's lights train in Hammonton are on both nights."],
   around='Getting around: the PATCO train links Philadelphia with Camden, Collingswood and Voorhees, and NJ Transit buses cover Camden County. Gloucester County and Hammonton are easiest by car on Route 55 and the Atlantic City Expressway.',
   stayP='We would pick a base in Cherry Hill. From there Camden is 15 minutes, Mullica Hill and Pitman about 30, and Hammonton 35 down the Expressway.'),
 'new-jersey': dict(seo='New Jersey', short='New Jersey', inName='New Jersey', lat=40.30, lng=-74.50, r=1, hub='princeton-nj', metro='new-york-city',
   stay22=('40.3573', '-74.6672', 'Princeton, New Jersey'), stayCity='Princeton, New Jersey', todoTerm='New Jersey',
   areas=[('Newark and the north', NORTH), ('Princeton and New Brunswick', 'princeton, new brunswick, edison, woodbridge, bridgewater, warren, north plainfield, somerville, flemington'),
          ('The shore', SHORE), ('Camden and the south', SOUTH)],
   landmark=('McCarter Christmas Carol', 'christmas carol', 'December 8 to 27 at McCarter Theatre; recommended for ages 5 and up'),
   wk=('Woodbridge Model Train Show', 'bac holiday model train show'),
   demand='christmas carol|nutcracker|model train|winter wonders|santa|holidays around the world',
   skip='turtle back|morristown green|pajama party|bergen county|holiday light show|smithville|christmas fantasy|storybook|vintner|christmas underwater|adventure aquarium|harbaugh|didonato|manahawkin|polar express|santa express|tree lighting',
   intro=["New Jersey is small enough that a Christmas weekend can take in Princeton, the shore and a zoo full of lights, if you plan it by area. We're Matt and Kelsey, and this is our pick of the biggest Christmas events on our New Jersey guides this weekend (each guide's full weekend list is linked at the bottom), every one checked on its host's own page and sorted by area with start times, prices and the forecast.",
          "In Central Jersey, the Barron Arts Center's model train show in Woodbridge is free on Saturday and Sunday from 2 to 4, and McCarter's A Christmas Carol runs in Princeton through December 27. Farther afield, the Turtle Back Zoo lights, the Smithville lake and Harbaugh Village's North Pole are open both nights."],
   around='Getting around: New Jersey is a driving state with good trains. NJ Transit runs from Newark through New Brunswick and Princeton Junction toward Trenton, the Garden State Parkway follows the shore, and the Turnpike ties it all together.',
   stayP='We would pick a base in Princeton, in the middle of the state. From there New Brunswick is 25 minutes, Newark an hour north, and the shore about an hour east.'),
}

def js(k, c):
    guide = PATH(k)
    base = f'/christmas-events/{k}-nj'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName'][0].upper() + c['inName'][1:]}", 'Saturday and Sunday by area, with times and the forecast']]
    links += [[PATH(x), f"Christmas events {'on' if x == 'jersey-shore' else 'in'} {n}", 'Our region guide'] for x, n in ALL if x != k]
    if k != 'new-jersey': links.append([STATE, 'Christmas events across New Jersey', 'Our state guide, with Princeton and Central Jersey'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'new-jersey':
        state_extra = ('  // Dec 9 2026 (state autopilot): the state weekend page counts every New Jersey event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide\'s own weekend page\n'
                       '  poolTop: 50,\n'
                       '  pool: [' + ', '.join(f'"/christmas-events/{x}-nj"' for x, _ in ALL) + '],\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    kind = 'state' if k == 'new-jersey' else 'region'
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/new-jersey-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nj/mk_wk.py. A {kind} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NJ/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-nj-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{kind}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-nj", stateName: "New Jersey",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nj/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][-1][0] if k == 'new-jersey' else c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{state_extra}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-nj.js'), 'w').write(js(k, c))
        print('wrote', k)
