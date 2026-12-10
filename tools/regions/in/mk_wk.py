"""Writes worker/src/wk-cities/<key>-in.js for the Indiana region and state guides (Dec 10 2026, state autopilot;
docs/indiana-regions.md). Adapted from tools/regions/az/mk_wk.py: a region's base key (fort-wayne-area) can differ from
its address (/indiana-events/fort-wayne/...), so each region carries its address slug. Run: python3 tools/regions/in/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/indiana-events/{}/best-christmas-activities'
STATE = '/indiana-events/best-christmas-activities'
ALL = [('hamilton-county', 'Carmel, Fishers and Hamilton County'), ('fort-wayne', 'Fort Wayne and Northeast Indiana'), ('southern-indiana', 'Clarksville and Southern Indiana')]
CITY = {'hamilton-county': ('indianapolis', 'Indianapolis'), 'fort-wayne-area': ('indianapolis', 'Indianapolis'), 'southern-indiana': ('indianapolis', 'Indianapolis')}
CITIES = [('indianapolis', 'Indianapolis'), ('south-bend', 'South Bend')]
TRAIN = ('/blog/christmas-train-ride-indiana', 'Christmas train rides in Indiana', 'The Polar Express in French Lick, the Reindeer Express in Noblesville and the Indiana Christmas Train')
TODO = 'An Indiana Christmas weekend has short days and long drives between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'hamilton-county': dict(slug='hamilton-county', seo='Fishers', short='Fishers', inName='Carmel, Fishers and Hamilton County', lat=40.0, lng=-86.07, r=0.25, hub='carmel-in', metro='indianapolis',
   stay22=('39.9784', '-86.1180', 'Carmel, Indiana'), stayCity='Carmel, Indiana', todoTerm='Carmel, Indiana',
   areas=[('Carmel', 'carmel'), ('Fishers and McCordsville', 'fishers, mccordsville'), ('Noblesville and Westfield', 'noblesville, westfield, cicero'),
          ('Zionsville and Whitestown', 'zionsville, whitestown')],
   landmark=('Carmel’s Christkindlmarkt', 'carmel christkindlmarkt', 'Free to walk in at Carter Green through December 24; Friday and Saturday hours run noon to 9 pm'),
   wk=('Forest of Lights in Noblesville', 'forest of lights'),
   demand='christkindlmarkt|forest of lights|ice ribbon|santa house|seminary|conner prairie|nutcracker|sensory santa|whitestown',
   skip='reindeer express|nickel plate|christmas at the zoo|circle of lights|winterlights|jingle rails',
   intro=["Hamilton County keeps its Christmas close to home, on courthouse squares and new plazas a few minutes north of Indianapolis, and for us, Matt and Kelsey, that makes it an easy place to fit a lot into one weekend without long drives. Carmel has its German market, Westfield its skating ribbon and Noblesville its Santa House and two free light walks. Every event below was checked on its host's own page and is laid out by town with times, prices and the forecast.",
          "Saturday, December 12 has Santa in three places: Sensory Santa in Westfield from 10 to noon, the Whitestown workshop from noon to 2 and the Santa House on the Noblesville square from noon to 5. Conner Prairie serves breakfast with Santa both mornings, and the Forest of Lights in Forest Park is free every night from 5 to 9."],
   around='Getting around: Hamilton County is a driving area. US 31 and Keystone Parkway run north through Carmel to Westfield, I-69 serves Fishers and Noblesville, and Zionsville and Whitestown sit west of US 421. Parking is free at most stops, and the Monon Trail links Carmel and Westfield on foot.',
   stayP='We would pick a base in Carmel near the Arts and Design District. The Christkindlmarkt is a walk away, Westfield is ten minutes north and Noblesville about twenty.'),
 'fort-wayne-area': dict(slug='fort-wayne', seo='Fort Wayne', short='Fort Wayne', inName='Fort Wayne and Northeast Indiana', lat=41.08, lng=-85.14, r=0.35, hub='fort-wayne-in', metro='indianapolis',
   stay22=('41.0793', '-85.1394', 'Downtown Fort Wayne'), stayCity='Fort Wayne, Indiana', todoTerm='Fort Wayne, Indiana',
   areas=[('Fort Wayne', 'fort wayne'), ('New Haven and Monroeville', 'new haven, monroeville'), ('North of Fort Wayne', 'pleasant lake, huntertown')],
   landmark=('Fort Wayne Zoo Wild Lights', 'wild lights', 'Select nights to January 3, 2027, 5:30 to 9 pm; in December it is open Wednesday to Sunday through December 13, then nightly from December 16 except Christmas Eve and Christmas Day'),
   wk=('Festival of Gingerbread', 'festival of gingerbread'),
   demand='wild lights|gingerbread|santa saturdays|winter wonderlab|night light display|nutcracker|christmas carol|holiday pops|christmas train|boar',
   skip='fantasy of lights|blue jacket|holiday promenade|festival of trees|night of lights',
   intro=["Fort Wayne puts most of its Christmas within a short drive of downtown, from the zoo and Franke Park on the north side to the museums by the river, and we, Matt and Kelsey, think that makes it one of the easiest December weekends in Indiana for a family with small children. Every event below was checked on its host's own page and is set out by area with start times, prices and the forecast.",
          "On Saturday, December 12, Santa sits in the Botanical Conservatory from noon to 4, the Festival of Gingerbread fills the Shields Room at The History Center, and Wild Lights opens the zoo at 5:30. The Fort Wayne Ballet's Nutcracker plays its last weekend at the Arts United Center, and the Indiana Christmas Train leaves Pleasant Lake both days."],
   around='Getting around: Fort Wayne is a driving city. I-69 and I-469 circle it, Coliseum Boulevard links the north side with the zoo and Franke Park, and downtown parking is easy on weekends. Pleasant Lake is about 40 minutes north on I-69, and New Haven is ten minutes east.',
   stayP='We would pick a base downtown near Promenade Park. The History Center, Science Central and the conservatory are close, and the zoo is about fifteen minutes north.'),
 'southern-indiana': dict(slug='southern-indiana', seo='Clarksville', short='Clarksville', inName='Clarksville and Southern Indiana', lat=38.33, lng=-85.8, r=0.3, hub='clarksville-in', metro='louisville',
   stay22=('38.2775', '-85.7372', 'Jeffersonville, Indiana'), stayCity='Jeffersonville, Indiana', todoTerm='Jeffersonville, Indiana',
   areas=[('Clarksville and Jeffersonville', 'clarksville, jeffersonville, sellersburg, henryville'), ('New Albany', 'new albany, georgetown'),
          ('Charlestown', 'charlestown'), ('Corydon', 'corydon, palmyra')],
   landmark=('Charlestown Christmas City', 'christmas in charlestown', "The City Square light show runs nightly 6 to 10 pm through January 1, and the Family Activities Park, with free Santa visits, is open Thursdays to Sundays through December 20"),
   wk=('White Christmas in Jeffersonville', 'white christmas'),
   demand='christmas in charlestown|white christmas|bass pro|fire museum|gingerbread|hayrides|pageant|polar express party|lapping park',
   skip='light up clarksville|light up new albany|light up corydon|derby dinner|christmas story the musical|candyland',
   intro=["The Indiana side of the Ohio River has a December of its own, and we, Matt and Kelsey, like it for how much of it is free: a Christmas City in Charlestown, Santa photos at Bass Pro and library parties in Clarksville and New Albany. Louisville is ten minutes across the bridges and has its own list. Every event below was checked on its host's own page and is laid out by town with times, prices and the forecast.",
          "Saturday, December 12 starts early: Santa rolls up to the Vintage Fire Museum in Jeffersonville on a fire truck at 10, the New Albany library's Gingerbread Extraveganza runs until noon, and Clarksville's breakfast with Santa is at Lapping Park. Sunday is the last day of White Christmas at the Clark County museum, and Charlestown's square lights up every night."],
   around='Getting around: Southern Indiana is a driving area. I-65 runs north from the Kennedy and Lincoln bridges through Clarksville and Sellersburg, IN 62 heads east to Charlestown, and I-64 runs west from New Albany to Corydon. The Big Four pedestrian bridge links Jeffersonville with downtown Louisville.',
   stayP='We would pick a base in Jeffersonville near the riverfront. Clarksville and New Albany are minutes away, Charlestown about 20 minutes north, and downtown Louisville just over the bridge.',
   extra=[['/kentucky-events/louisville/best-christmas-activities', 'Christmas events in Louisville', 'Our Louisville guide, across the river']]),
}
SPOOL = [f'/christmas-events/{k}-in' for k, _ in CITIES] + [f'/christmas-events/{k}-in' for k in C]
S = dict(seo='Indiana', short='Indiana', inName='Indiana', lat=39.9, lng=-86.3, r=1, hub='evansville-in', metro='indianapolis',
   stay22=('40.4864', '-86.1336', 'Kokomo, Indiana'), stayCity='Indianapolis, Indiana', todoTerm='Indiana',
   areas=[('Central Indiana', 'anderson, muncie, bloomington, terre haute, greensburg, nashville, indianapolis, carmel, fishers, noblesville, westfield, zionsville, whitestown, mccordsville, greenwood, avon, plainfield, brownsburg, danville, greenfield, franklin, martinsville, shelbyville, lebanon, beech grove, lawrence, new palestine'),
          ('Lafayette and Kokomo', 'lafayette, west lafayette, battle ground, delphi, kokomo'),
          ('Northwest Indiana', 'crown point, valparaiso, hammond, gary, merrillville, lowell, michigan city, hobart, chesterton'),
          ('Northern Indiana', 'fort wayne, new haven, monroeville, pleasant lake, south bend, mishawaka, notre dame, elkhart, goshen'),
          ('Southern Indiana', 'evansville, new harmony, clarksville, new albany, jeffersonville, charlestown, corydon, sellersburg')],
   landmark=('Nights of Lights at Mounds State Park', 'nights of lights', 'Friday to Sunday evenings, 6 to 9 pm, through December 27; $10 a vehicle'),
   wk=('Skate with Santa in Bloomington', 'skate with santa in bloomington'),
   demand='seiberling|kirkendall|prophetstown|nutcracker|skate with santa|santa land|terre haute|grinch|thunderbolts',
   skip='fantasy of lights|festival of lights|city of lights|christmas story|living nativity|christmas parade|lighted parade|wild lights|gingerbread|christkindlmarkt|forest of lights|christmas in charlestown|white christmas|christmas at the zoo|holiday lights on the diamond',
   intro=["Indiana's Christmas weekends spread from the Ohio River to Lake Michigan, and we, Matt and Kelsey, would keep each day to one part of the state rather than chase it all. Indianapolis and South Bend keep their own weekend lists, and Hamilton County, Fort Wayne and Southern Indiana have theirs too, linked at the bottom. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.",
          "This weekend, Kokomo has Christmas at Kirkendall on Saturday evening and the Seiberling Mansion's trees all weekend, Bloomington skates with Santa on Saturday, and Evansville's Santa Land hands out free photos and cocoa both afternoons. Nights of Lights at Mounds State Park near Anderson runs Friday to Sunday, and Ballet Indiana dances The Nutcracker in Evansville."],
   around='Getting around: Indiana is a driving state. I-65 runs from Northwest Indiana through Lafayette and Indianapolis to the Louisville bridges, I-69 links Evansville, Bloomington, Indianapolis and Fort Wayne, and Northwest Indiana and Evansville keep Central Time, an hour behind the rest.',
   stayP='We would pick a base by the part of the state we are visiting: Evansville for the southwest, Lafayette or Kokomo for the north central towns, and Crown Point or Valparaiso for Northwest Indiana.')

def js(k, c, state=False):
    guide = STATE if state else G.format(c['slug']); base = f'/christmas-events/{k}-in'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Indiana', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('indianapolis') + '/this-weekend', 'Christmas events this weekend: Indianapolis', 'Our Indianapolis weekend list'],
                 [G.format('south-bend') + '/this-weekend', 'Christmas events this weekend: South Bend', 'Our South Bend weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != c['slug']][:3]
        links += [[STATE, 'Christmas events across Indiana', 'Our Indiana state guide']] + c.get('extra', [])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Indiana event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Indianapolis's own weekend page ranks (1,159 impressions, 52 clicks at 8.1) and so
  // does South Bend's (204, 11 at 10.5), so their events stay on those pages, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/indianapolis-in", "/christmas-events/south-bend-in"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/indiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/in/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IN/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-in-this-weekend-map" }},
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
    state: "-in", stateName: "Indiana",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_*.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('indiana', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-in.js'), 'w').write(js(k, c, st))
        print('wrote', k)
