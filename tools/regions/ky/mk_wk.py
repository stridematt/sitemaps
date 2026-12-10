"""Writes worker/src/wk-cities/<key>-ky.js for the Kentucky region and state guides (Dec 10 2026, state autopilot;
docs/kentucky-regions.md). Copied from tools/regions/in/mk_wk.py: a region's base key (lexington-area) differs from its
address (/kentucky-events/lexington/...), so each region carries its address slug. Run: python3 tools/regions/ky/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/kentucky-events/{}/best-christmas-activities'
STATE = '/kentucky-events/best-christmas-activities'
ALL = [('lexington', 'Lexington and the Bluegrass')]
CITY = {'lexington-area': ('louisville', 'Louisville')}
CITIES = [('louisville', 'Louisville')]
TRAIN = ('/blog/christmas-train-ride-kentucky', 'Christmas train rides in Kentucky', 'The Polar Express at Stearns, the Kentucky Railway Museum in New Haven and the Bluegrass Railroad Museum')
TODO = 'A Kentucky Christmas weekend often means a drive between towns, so a booked stop or two helps. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'lexington-area': dict(slug='lexington', seo='Lexington', short='Lexington', inName='Lexington and the Bluegrass', lat=38.1, lng=-84.6, r=0.35, hub='lexington-ky', metro='louisville',
   stay22=('38.0464', '-84.4970', 'Downtown Lexington'), stayCity='Lexington, Kentucky', todoTerm='Lexington, Kentucky',
   areas=[('Lexington', 'lexington'), ('Nicholasville', 'nicholasville, wilmore'), ('Georgetown', 'georgetown'),
          ('Frankfort, Versailles and Lawrenceburg', 'frankfort, versailles, lawrenceburg, midway'), ('Danville', 'danville, harrodsburg')],
   landmark=('Southern Lights in Lexington', 'southern lights', 'Nightly through December 31, closed Christmas Day, 5:30 to 10 pm; $35 a carload'),
   wk=('Lexington Ballet Nutcracker', 'nutcracker by lexington ballet'),
   demand='southern lights|nutcracker|liberty hall|fayette mall|flannel|lawrenceburg christmas market|hippopotamus|fireside reads|bird count|hootenanny',
   skip='lights under louisville|kentucky kingdom|christmas in the park|christmas parade',
   intro=["Around Lexington, December is horse country with the lights on, and for us, Matt and Kelsey, that means one big night at the Kentucky Horse Park and a handful of small outings in the towns around it. Frankfort, Georgetown, Nicholasville and Lawrenceburg each add something of their own. Every event below was checked on its host's own page and is listed by town with times, prices and the forecast.",
          "Saturday, December 12 is the busy one: Lexington Ballet opens The Nutcracker at the Opera House at 7, Liberty Hall in Frankfort pours its holiday tea at 12:30, and the Lawrenceburg Christmas Market runs 11 to 5. Sunday brings two Nutcracker shows, at 2 and 7, and Southern Lights is on at the Horse Park both nights from 5:30."],
   around='Getting around: the Bluegrass is a driving area. New Circle Road rings Lexington, US 27 runs south to Nicholasville, I-75 north to Georgetown, and I-64 and US 60 west to Frankfort and Versailles. The Kentucky Horse Park is off Iron Works Pike just inside I-75, and parking is free at most stops.',
   stayP='We would pick a base in downtown Lexington. The Opera House is a walk away, the Horse Park about fifteen minutes north, and Frankfort and Georgetown each about half an hour.'),
}
SPOOL = ['/christmas-events/louisville-ky', '/christmas-events/lexington-area-ky']
S = dict(seo='Kentucky', short='Kentucky', inName='Kentucky', lat=37.8, lng=-85.7, r=1, hub='bowling-green-ky', metro='louisville',
   stay22=('37.6939', '-85.8591', 'Elizabethtown, Kentucky'), stayCity='Elizabethtown, Kentucky', todoTerm='Kentucky',
   areas=[('Louisville and its suburbs', 'louisville, jeffersontown, st. matthews, saint matthews, crestwood, la grange, goshen, pewee valley, simpsonville, shelbyville, taylorsville, shepherdsville, mount washington, shively'),
          ('Lexington and the Bluegrass', 'lexington, nicholasville, georgetown, frankfort, versailles, lawrenceburg, midway, danville'),
          ('Elizabethtown, Fort Knox and Bardstown', 'elizabethtown, radcliff, fort knox, bardstown, new haven'),
          ('Bowling Green', 'bowling green'),
          ('Western Kentucky', 'owensboro, henderson, hopkinsville, paducah')],
   landmark=('An Old Kentucky Christmas Carol', 'old kentucky christmas carol', 'Fridays and Saturdays at 6 pm, December 11, 12, 18 and 19, in the mansion at My Old Kentucky Home State Park'),
   wk=('SoKY Ice Rink in Bowling Green', '^soky ice rink'),
   demand='old kentucky christmas carol|soky|trees of christmas|holly jolly|community christmas|orchestra kentucky|nutcracker|brown-pusey|grinch|santa sundays|alhambra',
   skip='christmas in the park|lights under louisville|southern lights|kentucky kingdom|nutcracker by lexington ballet|christmas parade',
   intro=["Kentucky's Christmas weekends are spread over a long state, and we, Matt and Kelsey, would keep each day to one corner of it: Bowling Green's rink and trees, Elizabethtown's lake lights, a Christmas Carol in Bardstown, or a free festival in Paducah. Louisville and Lexington keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.",
          "This weekend, Paducah's Community Christmas fills Bob's Drive-In from 11 to 7 on Saturday, Hopkinsville's nighttime parade steps off at 5:15, and Orchestra Kentucky plays SKyPAC in Bowling Green. Elizabethtown runs its Holly Jolly shuttle to Santa Friday and Saturday, and Fort Knox serves brunch with Santa on Sunday."],
   around='Getting around: Kentucky is a driving state. I-65 runs from Louisville past Elizabethtown to Bowling Green, the Bluegrass Parkway links Elizabethtown, Bardstown and Lexington, and the Western Kentucky Parkway and I-69 reach Owensboro, Hopkinsville and Paducah, which keep Central Time, an hour behind Louisville.',
   stayP='We would pick a base by the part of the state we are visiting: Elizabethtown for Bardstown and Fort Knox, Bowling Green for south central Kentucky, and Paducah or Owensboro for the west.')

def js(k, c, state=False):
    guide = STATE if state else G.format(c['slug']); base = f'/christmas-events/{k}-ky'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Kentucky', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('louisville') + '/this-weekend', 'Christmas events this weekend: Louisville', 'Our Louisville weekend list'],
                 [G.format('lexington') + '/this-weekend', 'Christmas events this weekend: Lexington', 'Our Lexington weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != c['slug']][:3]
        links += [[STATE, 'Christmas events across Kentucky', 'Our Kentucky state guide']] + c.get('extra', [])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Kentucky event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Louisville's own weekend pages rank (the guide's 628 impressions, 35 clicks at 8.3,
  // and the old address's 1,011, 23 clicks), so Louisville's events stay on that page, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/louisville-ky"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/kentucky-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ky/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KY/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ky-this-weekend-map" }},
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
    state: "-ky", stateName: "Kentucky",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ky/reg_*.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/kentucky",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('kentucky', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ky.js'), 'w').write(js(k, c, st))
        print('wrote', k)
