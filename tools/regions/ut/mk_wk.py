"""Writes worker/src/wk-cities/<key>-ut.js for the Utah state guide (Dec 10 2026, state autopilot;
docs/utah-regions.md). Run from anywhere: python3 tools/regions/ut/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/utah-events/{}/best-christmas-activities'
STATE = '/utah-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = [('salt-lake-city', 'Salt Lake City')]
TRAIN = ('/blog/christmas-train-ride-utah', 'Christmas train rides in Utah', 'The North Pole Express from Heber City and every other Utah ride')
TODO = 'A Utah Christmas weekend leaves daylight to fill between the evening lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = [f'/christmas-events/{k}-ut' for k, _ in CITIES] + [f'/christmas-events/{k}-ut' for k, _ in ALL]
S = dict(seo='Utah', short='Utah', inName='Utah', lat=39.3, lng=-111.7, r=1, hub='saint-george-ut', metro='salt-lake-city',
   stay22=('37.0965', '-113.5684', 'St. George, Utah'), stayCity='St. George, Utah', todoTerm='Utah',
   areas=[('Southern Utah', 'st\\.? george, saint george, ivins, hurricane, washington, santa clara, cedar city, kanab, springdale'),
          ('Cache Valley', 'logan, wellsville, hyrum, providence, smithfield, north logan'),
          ('Ogden and Davis County', 'north ogden, ogden, layton, clearfield, syracuse, centerville, kaysville, farmington, bountiful'),
          ('Utah County', 'provo, springville, pleasant grove, american fork, orem, lehi, spanish fork'),
          ('Salt Lake and Tooele', 'salt lake, murray, draper, sandy, herriman, west jordan, south jordan, holladay, taylorsville, kearns, millcreek, bluffdale, riverton, tooele')],
   landmark=('Red Hills Desert Garden Lights', 'red hills desert garden', 'Free and open nightly until 10 pm to December 31 at the Red Hills Desert Garden in St. George; an easy after-dinner walk with a stroller'),
   wk=('Zoo Lights at Zootah', 'zootah'),
   demand='red hills|zootah|pioneer christmas|staheli|sleigh|spirit of christmas|tree festival|union station',
   skip='tuacahn|gingerbread homes|barker park|ogden christmas village|hogle|zoolights|luminaria|lantern festival|tracy aviary|temple square',
   intro=["Utah outside Salt Lake City is two different Christmas weekends, and we, Matt and Kelsey, would choose between them before choosing events: red rock afternoons and garden lights around St. George, or cold nights, farm wagons and zoo lights up north in Logan and Ogden. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast; Salt Lake City keeps its own weekend list, linked below.",
          "This weekend, Zootah in Logan lights its paths Thursday to Sunday from 4:30 pm with Santa on Saturday, the American West Heritage Center runs its holiday rides in Wellsville on Saturday, and Ogden starts Saturday with Breakfast with Santa at Union Station. Provo's Pioneer Christmas is free Friday and Saturday evenings, and the Red Hills garden in St. George is lit every night."],
   around='Getting around: Utah is a driving state. I-15 runs the length of it, from Logan and Ogden through Salt Lake City and Provo down to St. George, about four hours south of Salt Lake; FrontRunner trains link Ogden, Salt Lake City and Provo. Check canyon and mountain roads for snow before you go.',
   stayP='We would pick a base by the end of the state we are visiting: St. George for the red rock and the Tuacahn amphitheatre, Logan for Cache Valley, and Ogden or Provo for the Wasatch Front outside Salt Lake City.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-ut'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Utah', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('salt-lake-city') + '/this-weekend', 'Christmas events this weekend: Salt Lake City', 'Our Salt Lake City weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Utah', 'Our Utah state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Utah event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Salt Lake City's own weekend page (1,393 impressions, 23 clicks) ranks while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/salt-lake-city-ut"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/utah-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-UT/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ut-this-weekend-map" }},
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
    state: "-ut", stateName: "Utah",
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('utah', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ut.js'), 'w').write(js(k, c, st))
        print('wrote', k)
