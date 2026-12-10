"""Writes worker/src/wk-cities/<key>-ny.js for the New York pass 1 region guides (Dec 10 2026, state autopilot;
docs/new-york-regions.md). Run from anywhere: python3 tools/regions/ny/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/new-york-events/{}/best-christmas-activities'
NYC = G.format('new-york-city')
STATE = '/christmas-events/new-york'   # pass 2 builds the state guide
ALL = [('nyc-boroughs', 'Brooklyn, Queens, the Bronx and Staten Island'), ('long-island', 'Long Island'), ('westchester-hudson-valley', 'Westchester and the Hudson Valley')]
PATH = lambda k: G.format(k)
TRAIN = ('/blog/christmas-train-ride-new-york', 'Christmas train rides in New York', 'The Polar Express, the Holiday Nostalgia Train and more')

C = {
 'nyc-boroughs': dict(seo='Brooklyn and Queens', short='NYC boroughs', inName='Brooklyn, Queens, Bronx, Staten Island', lat=40.68, lng=-73.92, r=0.25, hub='brooklyn-ny', metro='new-york-city',
   stay22=('40.6782', '-73.9442', 'Brooklyn'), stayCity='Brooklyn, New York', todoTerm='Brooklyn, New York',
   areas=[('Brooklyn', 'brooklyn'), ('Queens', 'queens|flushing|elmhurst|astoria|jamaica|bayside|ridgewood'), ('The Bronx', 'bronx'), ('Staten Island', 'staten island')],
   landmark=('Bronx Zoo Holiday Lights', 'holiday lights at the bronx zoo', 'Select nights to January 3, including December 10 to 13 and 17 to 23; timed tickets'),
   wk=('Winter Lantern Festival', 'winter lantern festival at snug harbor'),
   demand='bronx zoo|lightscape|lantern|illuminate the farm|nutcracker|candlelight|christmas show|santa',
   skip='holiday train show|menorah|staten island mall|dyker',
   intro=["Getting around the boroughs at Christmas is mostly about picking one and staying put: the zoo and the Bronx Museum pair up nicely, Brooklyn's evenings are Lightscape and BAM, and Staten Island is a ferry ride to Snug Harbor's lanterns. Matt and Kelsey here; this is every event on our guide for these four boroughs that falls on this weekend, each checked against the host's own page, with times, prices and the forecast.",
          "Saturday, December 12 is the big one: the Bronx Museum's free Winter Wonderland family day from 1 pm, Holidaytopia at City Point, the Conference House holiday tour on Staten Island and The Brooklyn Nutcracker at 7. The lanterns at Snug Harbor and the Bronx Zoo lights are both open that night."],
   around='Getting around: the 2 and 5 trains reach the Bronx Zoo, the 2 and 3 stop near the Brooklyn Botanic Garden, the 7 runs to Flushing, and the free Staten Island Ferry leaves Whitehall for St. George.',
   stayP='We would stay in Downtown Brooklyn, near the subway. From there the Botanic Garden is a few stops, BAM is a walk, and the Bronx Zoo is one long ride on the 2 train.'),
 'long-island': dict(seo='Long Island', short='Long Island', inName='Long Island', lat=40.78, lng=-73.25, r=0.6, hub='mineola-ny', metro='new-york-city',
   stay22=('40.7490', '-73.6407', 'Mineola'), stayCity='Garden City, New York', todoTerm='Long Island, New York',
   areas=[('Nassau County', 'wantagh|uniondale|east meadow|old bethpage|old westbury|westbury|mineola|garden city|hempstead|long beach|freeport|rockville centre|hicksville|sands point|levittown'),
          ('Suffolk County', 'deer park|port jefferson|calverton|riverhead|greenport|east islip|west islip|huntington|stony brook|smithtown')],
   landmark=('Jones Beach Magic of Lights', 'magic of lights', 'Nightly to January 3, 5 to 10 pm (to 11 on Fridays and Saturdays); priced by the car'),
   wk=('Nassau Coliseum Light Show', 'nassau county holiday light show'),
   demand='jones beach|nassau county holiday light|candlelight evenings|westbury house|christmasland|riverhead holiday light|christmas carol|festival of trees|santa',
   skip='polar express|luminocity',
   intro=["Long Island's December mostly happens after dark and from the car, with drive-through lights at Jones Beach, Nassau Coliseum and Calverton, so a weekend here is easy to plan around nap times. Matt and Kelsey here, and this is every event on our Long Island guide for Saturday and Sunday, from Mineola and Wantagh out to Port Jefferson and Greenport, each one checked on its host's page and sorted by county with times, prices and the forecast.",
          "Saturday, December 12 has the Mineola Village Holiday Festival from 3 pm, the Children's Christmas Party at Old Westbury Gardens and Santa arriving in Greenport on the Greenport Scoot. Sunday, December 13 is brunch with Santa in Wantagh and at the Long Island Aquarium, then the lights."],
   around='Getting around: the Long Island Rail Road reaches Mineola, Wantagh, Port Jefferson and Riverhead, but the light shows are drive-throughs, so a car is the way to do this weekend.',
   stayP='We would base ourselves in Garden City or Mineola, near the Long Island Rail Road. From there Jones Beach and the Coliseum are a short drive, and Port Jefferson and Riverhead are an easy day out east.'),
 'westchester-hudson-valley': dict(seo='Westchester', short='Westchester', inName='Westchester and the Hudson Valley', lat=41.10, lng=-73.90, r=0.45, hub='yonkers-ny', metro='new-york-city',
   stay22=('41.0762', '-73.8587', 'Tarrytown'), stayCity='Tarrytown, New York', todoTerm='Hudson Valley, New York',
   areas=[('Yonkers and the Sound Shore', 'yonkers|new rochelle|mamaroneck|white plains'), ('Tarrytown and northern Westchester', 'tarrytown|sleepy hollow|chappaqua|katonah|pleasantville|yorktown'),
          ('Rockland and Orange County', 'orangeburg|monroe|goshen|suffern|middletown')],
   landmark=('LEGOLAND Holiday Bricktacular', 'holiday bricktacular', 'November 27 to January 2 on park days; the park is closed December 25'),
   wk=('Sleepy Hollow Winter Stroll', 'tarrytown and sleepy hollow winter stroll'),
   demand='bricktacular|winter stroll|christmas carol|sunnyside|train show|santa claus experience|parade|holiday market',
   skip='ridge hill|watt christmas|untermyer|muscoot',
   intro=["Westchester and the river towns do Christmas at a gentler pace than the city to the south: historic houses with Saint Nicholas, model trains in a glasshouse and a free garden full of lights. Matt and Kelsey here, and this page is every event on our Westchester and Hudson Valley guide this weekend, from Yonkers and New Rochelle up to Katonah and across to Goshen, checked on each host's page and grouped by area with times, prices and the forecast.",
          "Saturday, December 12 is full: the Winter Stroll in Tarrytown and Sleepy Hollow from 1 pm with its free trolleys, Dickens's Christmas Carol in the Old Dutch Church at 2, the Santa Claus Experience in Mamaroneck from 5 and the Orangeburg Holiday Parade at 6. Untermyer Gardens is lit both nights, free."],
   around="Getting around: Metro-North's Hudson Line stops at Yonkers and Tarrytown, the Harlem Line at Chappaqua and Katonah, and the New Haven Line at New Rochelle and Mamaroneck. Orangeburg, Monroe and Goshen are easiest by car.",
   stayP='We would stay in Tarrytown, by the Metro-North station. From there Sleepy Hollow is next door, Yonkers is a short drive south, and LEGOLAND in Goshen is across the river.'),
}

def js(k, c):
    guide = PATH(k)
    base = f'/christmas-events/{k}-ny'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName'][0].upper() + c['inName'][1:]}", 'Saturday and Sunday by area, with times and the forecast']]
    links += [[PATH(x), f"Christmas events {'on' if x == 'long-island' else 'in'} {n}", 'Our region guide'] for x, n in ALL if x != k]
    links.append([NYC, 'Christmas events in New York City', 'Our Manhattan guide, from Rockefeller Center to Bryant Park'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'new-york':
        state_extra = ('  // Dec 9 2026 (state autopilot): the state weekend page counts every New York event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide\'s own weekend page\n'
                       '  poolTop: 50,\n'
                       '  pool: [' + ', '.join(f'"/christmas-events/{x}-ny"' for x, _ in ALL) + '],\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    kind = 'state' if k == 'new-york' else 'region'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/new-york-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ny/mk_wk.py. A {kind} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NY/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ny-this-weekend-map" }},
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
    state: "-ny", stateName: "New York",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][-1][0] if k == 'new-york' else c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{state_extra}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/new-york",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ny.js'), 'w').write(js(k, c))
        print('wrote', k)
