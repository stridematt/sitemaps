"""Writes worker/src/wk-cities/<key>-mi.js for the Michigan pass 1 region guides (Dec 9 2026, state autopilot, metro Detroit;
docs/michigan-regions.md). The writer (js) is the Illinois one (tools/regions/il/mk_wk.py) with Michigan's names; the settings
below are Michigan's own. Run from anywhere: python3 tools/regions/mi/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/michigan-events/{}/best-christmas-activities'
STATE = '/christmas-events/michigan'
CITY = [('detroit', 'Detroit'), ('grand-rapids', 'Grand Rapids'), ('lansing', 'Lansing')]
REG = [('oakland-macomb', 'Oakland and Macomb Counties'), ('wayne-county', 'Dearborn and Wayne County')]
TRAIN = ('/blog/christmas-train-ride-michigan', 'Christmas train rides in Michigan', 'Christmas at Crossroads in Flint, the North Pole Express in Owosso and more')
# Dec 9 2026 (Matt, PR #984): every event page is noindex, so guides lead with the events people search by name; guideSkip
# only keeps out the Christmas train rides (they have their own ride pages).
SKIP = 'north pole express|santa train|santa express'

C = {
 'oakland-macomb': dict(seo='Oakland County', short='Oakland-Macomb', inName='Oakland and Macomb Counties', lat=42.62, lng=-83.15, r=0.35, hub='royal-oak-mi', metro='detroit', near=['detroit', 'lansing'],
   stay22=('42.6806', '-83.1338', 'Rochester, Oakland County'), stayCity='Rochester, Michigan', todoTerm='Royal Oak, Michigan', place='region',
   areas=[('Royal Oak, Birmingham and Troy', 'royal oak, birmingham, troy, madison heights, hazel park, ferndale, bloomfield, southfield, farmington, novi, wixom'),
          ('Rochester, Auburn Hills and Lake Orion', 'rochester, auburn hills, lake orion, oxford, waterford, clarkston, pontiac'),
          ('Holly, Milford and the lakes', 'holly, milford, commerce, highland, south lyon, ortonville, lapeer'),
          ('Macomb County', 'clinton, mount clemens, sterling heights, warren, utica, armada, romeo, shelby, macomb, roseville, fraser, chesterfield, new baltimore')],
   landmark=('Rochester Light Show', 'big,? bright light show', 'Every night to January 17, 5 pm to midnight, along Main Street; the host lists no admission price'),
   wk=('HollyDazzle in Holly', 'hollydazzle'),
   demand='big,? bright|wild lights|winter wonder lights|hollydazzle|dickens|bright lights|santa house|glenlore|holiday stroll|blake|tree garden|light parade|polar party|meadow brook',
   intro=["Oakland and Macomb Counties light up a little differently from Detroit: whole downtowns instead of one big park. Rochester strings its Main Street every night, Royal Oak has Santa and a new tree garden, Holly turns Victorian for the Dickens festival, and Mount Clemens holds a light parade. Matt and Kelsey here, and these are the ones we would pick this weekend, sorted by area with times, prices and the forecast. Each was checked on its organizer's page.",
          "On Saturday, December 12 we would start with story time and Santa at the Caboose in Royal Oak, then the free Polar Party in Troy at 5, or the Mount Clemens light parade at 7 if you are on the Macomb side. Sunday is the last weekend of the Holly Dickens Festival, and Meadow Brook Hall runs a Family Night at Winter Wonder Lights that evening."],
   around="Getting around: this is driving country along I-75, I-696, M-59 and Woodward Avenue. SMART buses run up Woodward to Royal Oak and Birmingham, but for the light shows in Rochester, Holly and Milford a car is the practical choice.",
   stayP='We would pick a base in Rochester, near Main Street and the light show. From there Royal Oak is 25 minutes south, Holly about 35 minutes northwest and Mount Clemens 30 minutes east.'),
 'wayne-county': dict(seo='Wayne County', short='Wayne County', inName='Dearborn and Wayne County', lat=42.28, lng=-83.30, r=0.35, hub='dearborn-mi', metro='detroit', near=['detroit', 'lansing'],
   stay22=('42.3223', '-83.1763', 'Dearborn, Wayne County'), stayCity='Dearborn, Michigan', todoTerm='Dearborn, Michigan', place='region',
   areas=[('Dearborn, Westland and Livonia', 'dearborn, westland, livonia, garden city, redford, inkster'),
          ('Northville, Plymouth and Belleville', 'northville, plymouth, canton, belleville'),
          ('Downriver', 'lincoln park, taylor, wyandotte, trenton, brownstown, flat rock, woodhaven, southgate, romulus'),
          ('The Grosse Pointes', 'grosse pointe')],
   landmark=('Wayne County LightFest', 'lightfest', 'Wednesday to Sunday, 6 to 10 pm, to December 24 (plus December 21 and 22); $5 a car along Hines Park'),
   wk=('Fantasyland in Lincoln Park', 'fantasyland'),
   demand='lightfest|fantasyland|greenfield village|holiday nights|light &amp; joy|light & joy|ford house|noel nights|walk of trees|winterfest|maybury|three cedars|jingle bell',
   intro=["Wayne County outside the city keeps its Christmas close to home: a $5 drive through Hines Park, a $2 North Pole in Lincoln Park that has opened every year since 1964, farm Santas in Northville and Holiday Nights in Greenfield Village in Dearborn. Matt and Kelsey here, picking the weekend the way we would for our own family, by area, with times, prices and the forecast. Each event was checked on its organizer's page.",
          "On Saturday, December 12 we would go Downriver: Noel Nights in Trenton from noon for free train rides, Fantasyland in Lincoln Park in the afternoon and LightFest from 6. Sunday we would see Santa at Maybury Farm in Northville in the morning and save the evening for Holiday Nights in Greenfield Village."],
   around="Getting around: Wayne County is a driving area along I-94, I-96, I-275 and Michigan Avenue. SMART and DDOT buses reach Dearborn, but LightFest is drive-through only and the farms in Northville need a car.",
   stayP='We would pick a base in Dearborn, near The Henry Ford. From there Hines Park and LightFest are 15 minutes west, Lincoln Park 15 minutes south and Northville about 25 minutes.'),
}
for _c in C.values(): _c['skip'] = SKIP


def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-mi'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {dict(CITY + REG)[x]}', 'Our city guide'] for x in c['near']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG if x != k]
        links += [[STATE, 'Christmas events across Michigan', 'Our Michigan page']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"\n  // the state weekend page and the state guide's counts take in every Michigan guide's cards (wkPoolMerge); an event on two guides is kept once\n  pool: {json.dumps(c['pool'])}," if c.get('pool') else ''
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/michigan-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mi/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MI/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-mi-this-weekend-map" }},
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
    state: "-mi", stateName: "Michigan",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mi/reg_*.py. The guide and the weekend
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-mi.js'), 'w').write(js(k, c))
        print('wrote', k)
