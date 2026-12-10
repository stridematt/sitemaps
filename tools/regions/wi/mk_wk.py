"""Writes worker/src/wk-cities/<key>-wi.js for the new Wisconsin region guides (Dec 9 2026, state autopilot pass 1;
docs/wisconsin-regions.md). Run from anywhere: python3 tools/regions/wi/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/wisconsin-events/{}/best-christmas-activities'
STATE = '/christmas-events/wisconsin'
CITY = [('milwaukee', 'Milwaukee')]
REG = [('madison', 'Madison and Dane County'), ('green-bay', 'Green Bay and the Fox Cities'), ('janesville', 'Janesville, Beloit and Lake Geneva')]
TRAIN = ('/blog/christmas-train-ride-wisconsin', 'Christmas train rides in Wisconsin', 'The Polar Express in Green Bay, the East Troy trains and more')
CHK = " We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."
# Dec 9 2026: every event page is noindex, so guides lead with the events people search by name; guideSkip only keeps out
# events that are over (parades, tree lightings, markets already held) or are train rides (those have their own ride pages).

C = {
 'madison': dict(seo='Madison', short='Madison area', inName='Madison and Dane County', lat=43.07, lng=-89.40, r=0.35, hub='madison-wi', metro='milwaukee', near=['milwaukee'],
   stay22=('43.0747', '-89.3841', 'Capitol Square, Madison'), stayCity='Madison, Wisconsin', todoTerm='Madison, Wisconsin', place='region',
   areas=[('Madison and Monona', 'madison, monona, mcfarland'),
          ('Middleton, Waunakee and Sun Prairie', 'middleton, cross plains, waunakee, deforest, sun prairie, cottage grove, windsor'),
          ('Fitchburg, Verona and the southwest', 'fitchburg, verona, oregon, stoughton, mount horeb, blue mounds, new glarus, spring green')],
   landmark=('Vilas Zoo Lights', 'henry vilas zoo lights', 'Weekend evenings, 4:30 to 8 pm, $12 with the carousel included; Santa is there every night'),
   wk=('Olbrich Holiday Express', 'holiday express model train'),
   demand='zoo lights|holiday express|santa on state|nutcracker|christmas carol|christkindlmarket|cave of lights|rotary lights|trollidays|adventsfenster|cabela|pigeon|hilldale',
   skip='polar express|christmas parade|tree lighting|christkindli market|light the night|edgewater',
   intro=["Madison's December happens between two lakes and around the Capitol, and as Matt and Kelsey we built this list the way we would plan a weekend there with our own kids: the zoo after dark, a theater matinee downtown, and one drive out to Waunakee, Verona or Mount Horeb." + CHK,
          "On Saturday, December 12 we would take the trains at Olbrich in the morning, skate with Santa in Monona after lunch and finish at Zoo Lights. Sunday is the Christkindlmarket in Verona, with Cave of Lights in Blue Mounds on the way. For two of you, the ballet's Nutcracker at Overture Hall is the easy pick."],
   around="Getting around: downtown Madison, State Street and the Overture Center are walkable, and Madison Metro buses reach the zoo and Olbrich. Waunakee, Verona, Mount Horeb and Blue Mounds are a drive of 20 to 30 minutes.",
   stayP='We would pick a base near the Capitol Square. From there State Street, Overture and the zoo are close, and Verona and Mount Horeb are a short drive west.'),
 'green-bay': dict(seo='Green Bay', short='Green Bay', inName='Green Bay and the Fox Cities', lat=44.27, lng=-88.30, r=0.45, hub='green-bay-wi', metro='milwaukee', near=['milwaukee'],
   stay22=('44.5133', '-88.0133', 'Green Bay'), stayCity='Green Bay, Wisconsin', todoTerm='Green Bay, Wisconsin', place='region',
   areas=[('Green Bay, De Pere and Suamico', 'green bay, de pere, suamico, howard, ashwaubenon, allouez'),
          ('Appleton, Neenah and Menasha', 'appleton, neenah, menasha, kaukauna, kimberly, little chute, grand chute'),
          ('Oshkosh and the lakeshore', 'oshkosh, manitowoc, two rivers, fond du lac')],
   landmark=('Green Bay Garden of Lights', 'garden of lights in green bay', 'Select nights to December 19, 4:30 to 9 pm; walking tickets $17 for adults and $10 for ages 3 to 12'),
   wk=('Timber Rattlers Holiday Lights', 'timber rattlers holiday lights'),
   demand='garden of lights|timber rattlers|canopy lights|voyageur|nutcracker in the castle|hearthstone|children only shop|bruce the spruce|skyway to santa|cool city|living windows',
   skip='polar express|holiday parade|very neenah|tree lighting|holidays on the rails',
   intro=["Green Bay and the Fox Cities do Christmas with lights you walk through and an old department store's traditions at the Neville. As Matt and Kelsey we picked this weekend the way we would with our own kids: one museum stop by day, one set of lights after dark, and short drives between Green Bay, Appleton and Oshkosh." + CHK,
          "On Saturday the Neville's Children Only Shop and Bruce the Spruce run noon to 3, De Pere's downtown hosts a free kids' shopping day, and the Garden of Lights and the Timber Rattlers ballpark both light up after dark. In Oshkosh the Paine's Nutcracker in the Castle and the co-op's Skyway to Santa fill a day; for two of you, Hearthstone's Victorian evenings in Appleton are the pick."],
   around="Getting around: this is a driving area along I-41, with Green Bay, Appleton and Oshkosh about 30 minutes apart. Green Bay Metro and Valley Transit run local buses in Green Bay and the Fox Cities.",
   stayP='We would pick a base in Appleton, in the middle. From there Green Bay is 30 minutes north and Oshkosh 25 minutes south.'),
 'janesville': dict(seo='Janesville', short='Janesville', inName='Janesville, Beloit and Lake Geneva', lat=42.68, lng=-88.83, r=0.35, hub='janesville-wi', metro='milwaukee', near=['milwaukee'],
   stay22=('42.6828', '-89.0187', 'Janesville'), stayCity='Janesville, Wisconsin', todoTerm='Lake Geneva, Wisconsin', place='region',
   areas=[('Janesville, Milton and Edgerton', 'janesville, milton, edgerton'),
          ('Beloit', 'beloit, south beloit'),
          ('Whitewater and Lake Geneva', 'whitewater, lake geneva, east troy, delavan, elkhorn, williams bay, fontana')],
   landmark=('Rotary Gardens Lights', 'rotary botanical gardens holiday light', 'Select nights to January 2, 4:30 to 8:30 pm; $18 adults, $5 kids 3 to 12'),
   wk=('Home Run Holiday Lights', 'home run holiday lights'),
   demand='rotary botanical|home run holiday|cravath|central park|milton house|lincoln-tallman|grand geneva|timber ridge|reindeer|swim with santa|big countdown',
   skip='polar express|christmas parade|electric christmas parade|holiday parade|tree lighting|christmas trains',
   intro=["South of Madison, Rock County and the lakes keep a small-town Christmas built around two light shows, the botanical gardens in Janesville and the ballpark in Beloit. As Matt and Kelsey we planned this weekend the way we would with our own kids: something in a historic house by day and lights after dark." + CHK,
          "On Saturday, December 12 we would start at Morning with Santa at Rotary Botanical Gardens, hear Santa's Stories at the Lincoln-Tallman House, then take the Milton House twilight tour. Sunday has Santa breakfast at Timber Ridge Lodge in Lake Geneva and Santa pictures in Edgerton; for two of you, the gingerbread walk at Grand Geneva is the easy pick."],
   around="Getting around: Janesville, Milton, Edgerton and Beloit are close together along I-39 and I-90, and Whitewater and Lake Geneva are about 40 minutes east. This is a driving area; Janesville and Beloit run local buses.",
   stayP='We would pick a base in Janesville. From there Beloit is 15 minutes south, and Lake Geneva is the drive east for a day at the lake.'),
}

def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-wi'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {dict(CITY + REG)[x]}', 'Our city guide'] for x in c['near']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG if x != k]
        links += [[STATE, 'Christmas events across Wisconsin', 'Our Wisconsin page']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"\n  // the state weekend page and the state guide's counts take in every Wisconsin guide's cards (wkPoolMerge); an event on two guides is kept once\n  pool: {json.dumps(c['pool'])}," if c.get('pool') else ''
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/wisconsin-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wi/mk_wk.py. A {c['place']} guide: its base is the old town page /christmas-events/{k}-wi (gone once the
// merge SQL runs; the D1 move row joins it to the guide by place_id US-WI/{k}, as for a city guide), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-wi-this-weekend-map" }},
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
    state: "-wi", stateName: "Wisconsin",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-wi.js'), 'w').write(js(k, c))
        print('wrote', k)
