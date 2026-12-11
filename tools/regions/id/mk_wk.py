"""Writes worker/src/wk-cities/<key>-id.js for the Idaho state guide (Dec 10 2026, state autopilot;
docs/idaho-regions.md). Run from anywhere: python3 tools/regions/ut/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/idaho-events/{}/best-christmas-activities'
STATE = '/idaho-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-idaho', 'Christmas train rides in Idaho', 'Santa trains in and near Idaho, with dates and prices')
TODO = 'An Idaho Christmas weekend leaves short winter days to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = [f'/christmas-events/{k}-id' for k, _ in CITIES] + [f'/christmas-events/{k}-id' for k, _ in ALL]
S = dict(seo='Idaho', short='Idaho', inName='Idaho', lat=44.2, lng=-114.6, r=1, hub='boise-id', metro='boise',
   stay22=('43.6150', '-116.2023', 'Boise, Idaho'), stayCity='Boise, Idaho', todoTerm='Boise, Idaho',
   areas=[('Boise and the Treasure Valley', 'boise, meridian, nampa, caldwell, kuna, eagle, star'),
          ('North Idaho', "coeur d.alene, post falls, hayden, sandpoint"),
          ('Eastern Idaho', 'pocatello, chubbuck, lava hot springs, blackfoot, idaho falls, rexburg')],
   landmark=('Winter Garden aGlow in Boise', 'winter garden aglow', 'Timed evening tickets at the Idaho Botanical Garden, $20 for adults and $16 for youth, less on Wednesday and Sunday discount days; dress for the cold'),
   wk=("Coeur d'Alene North Pole Cruise", 'journey to the north pole'),
   demand='winter garden aglow|north pole|holidays on the grove|ice ribbon|lava lights|wild workshop|winterland|mannheim|nutcracker|white christmas|gem drop',
   skip='village at meridian|village rink|festival of trees|parade',
   intro=["Idaho's Christmas weekends happen in three places at once, and we, Matt and Kelsey, would stay in one of them rather than drive between: the Treasure Valley around Boise, the lake at Coeur d'Alene, or the east side from Pocatello to Idaho Falls. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast. Times in North Idaho are Pacific, an hour behind Boise.",
          "This weekend, Meridian's Children's Winterland Festival is free on Saturday from 10 to 2, Holidays on the Grove fills Boise's Grove Plaza Friday and Saturday evenings with Santa on Saturday, and Winter Garden aGlow is open both nights. Lava Hot Springs has Lava Lights on Saturday, and the Coeur d'Alene North Pole cruises sail every evening."],
   around="Getting around: Idaho is a driving state. I-84 links Boise, Meridian, Nampa and Caldwell, I-15 runs north from Pocatello to Idaho Falls past the Lava Hot Springs turnoff, and Coeur d'Alene sits on I-90 near Spokane, a long drive north of Boise on US 95; check mountain roads for snow before you go.",
   stayP="We would pick a base in the corner of the state we are visiting: downtown Boise for the Treasure Valley, the Coeur d'Alene lakefront for the cruises, or Pocatello for Lava Hot Springs and Idaho Falls.")

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-id'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Idaho', 'Saturday and Sunday by area, with times and the forecast'],
                 [guide, 'Christmas events across Idaho', 'Our Idaho state guide, every event we checked']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Idaho', 'Our Idaho state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Idaho event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): the Las Vegas weekend page (693 impressions, 10 clicks) and Reno's (86, 1) keep
  // their own events while this page is new; they are linked in the footer
  wkLeave: {{ bases: ["/christmas-events/las-vegas-id", "/christmas-events/reno-id"] }},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/idaho-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-ID/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-id-this-weekend-map" }},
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
    state: "-id", stateName: "Idaho",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ut/reg_ut.py. The guide and the weekend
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
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('idaho', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-id.js'), 'w').write(js(k, c, st))
        print('wrote', k)
