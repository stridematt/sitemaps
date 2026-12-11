"""Writes worker/src/wk-cities/<key>-ne.js for the Lincoln guide and the Nebraska state guide (Dec 10 2026, state
autopilot; docs/nebraska-regions.md). Copied from tools/regions/ok/mk_wk.py. Run from anywhere: python3 tools/regions/ne/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
ST, SN, FOLDER = 'ne', 'Nebraska', 'nebraska-events'
G = '/' + FOLDER + '/{}/best-christmas-activities'
STATE = '/' + FOLDER + '/best-christmas-activities'
ALL = [('lincoln', 'Lincoln')]
CITY = {'lincoln': ('omaha', 'Omaha')}
CITIES = [('omaha', 'Omaha')]
TRAIN = ('/blog/christmas-train-ride-nebraska', 'Christmas train rides in Nebraska', 'Every Santa train in and near Nebraska, with dates and prices')
TODO = 'A Christmas weekend in Nebraska has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'lincoln': dict(seo='Lincoln', short='Lincoln NE', inName='Lincoln', lat=40.81, lng=-96.70, r=0.4, hub='lincoln-ne', metro='lincoln', fallback='South Lincoln',
   stay22=('40.8136', '-96.7026', 'Downtown Lincoln'), stayCity='Lincoln, Nebraska', todoTerm='Lincoln, Nebraska',
   areas=[('Downtown and the Haymarket', '', '68502 68503 68508'), ('North Lincoln', '', '68504 68505 68507 68521 68524 68528 68529'), ('South Lincoln', 'lincoln', ''), ('Raymond and Hickman', 'raymond|hickman', '')],
   landmark=('Nebraska Christmas Lights Show', 'nebraska christmas lights show', 'A walk-through Christmas village of more than a million lights at the Sandhills Global Event Center, to December 27'),
   wk=('Lincoln Nutcracker', 'nutcracker'),
   demand='nebraska christmas lights show|nutcracker|grinch|santa fun run|soup with santa|cookies with santa|southpointe|robber|candy cane',
   skip='zoo lights',
   intro=["Lincoln is a city where a Christmas weekend can stay inside a few miles, and as Matt and Kelsey we would plan it around one show, one Santa and one set of lights after dark. The Lied Center, the Children's Zoo and the big lights show on North 84th Street are all short drives apart. Every event below was checked on its organizer's own page, with times, prices and the forecast.",
          "This weekend is the busiest of the month: the Lincoln Midwest Ballet Nutcracker at the Lied Center on Saturday at 2 and 7 pm and Sunday at 2, the Santa Fun Run from the Railyard on Saturday morning, Cookies with Santa at Makit Takit that afternoon, and the last weekend of the Grinch at the Lincoln Community Playhouse."],
   around='Getting around: Lincoln is easy by car. The Haymarket and the Lied Center are downtown, the Children&rsquo;s Zoo is on South 27th Street, and the lights show is at the Sandhills Global Event Center off North 84th. StarTran runs city buses.',
   stayP='We would stay downtown near the Haymarket: the Lied Center and the Children&rsquo;s Museum are a walk away, and the zoo and the lights show are short drives.'),
}
SPOOL = ['/christmas-events/omaha-ne', '/christmas-events/lincoln-ne']
S = dict(seo='Nebraska', short='Nebraska', inName='Nebraska', lat=41.0, lng=-98.0, r=1, hub='grand-island-ne', metro='omaha',
   stay22=('40.9264', '-98.3420', 'Grand Island, Nebraska'), stayCity='Grand Island, Nebraska', todoTerm='Nebraska',
   areas=[('Central Nebraska', 'grand island|kearney|hastings'), ('Western Nebraska', 'north platte|scottsbluff|ogallala'),
          ('Lincoln', 'lincoln|raymond|hickman'), ('Omaha and its suburbs', 'omaha|bellevue|papillion|la vista|elkhorn|ralston|gretna|bennington|plattsmouth'),
          ('Eastern Nebraska', 'fremont|nebraska city|norfolk|columbus')],
   landmark=('Stuhr Museum Christmas Past and Present', 'christmas past', 'Friday and Saturday, December 11 and 12, 6 to 9 pm, by lantern through Stuhr Museum&rsquo;s 1890s Railroad Town in Grand Island'),
   wk=('Christmas at the Cody’s in North Platte', 'christmas at the cody'),
   demand='christmas past|cody|yanney|pageant|jolly jamboree|winterpalooza|breakfast with santa|nutcracker|lights show|falconwood|rock n',
   skip='zoo lights|holiday light festival at yanney|holiday lights festival|feztival|zoolightful|nebraska christmas lights show|lincoln midwest ballet',
   intro=["Nebraska's Christmas weekends outside Omaha and Lincoln run along I-80, and as Matt and Kelsey we would pick one town for each night rather than drive the whole state. Grand Island, Kearney and North Platte each keep a big evening of their own. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.",
          "This weekend, Stuhr Museum lights Railroad Town by lantern on Friday and Saturday, Buffalo Bill Cody's mansion opens for Christmas at the Cody's all three evenings, and Cody Park holds its free kids costume parade on Saturday at 4. Fremont has its Jolly Jamboree on Friday and Breakfast with Santa on Saturday, and Nebraska City its Winterpalooza that morning."],
   around='Getting around: Nebraska is a driving state. I-80 runs west from Omaha past Lincoln to Grand Island, Kearney and North Platte, about four and a half hours end to end; Fremont is 40 minutes northwest of Omaha and Nebraska City an hour south.',
   stayP='We would pick a base by the part of the state we are visiting: Grand Island or Kearney for the middle of the state, North Platte for a night out west, and Omaha or Lincoln for the east.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-{ST}'
    if state:
        links = [[guide + '/this-weekend', f'Christmas events this weekend: {SN}', 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend: {n}', f'Our {n} weekend list'] for x, n in CITIES + ALL]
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
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every {SN} event this weekend, so it takes in the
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
