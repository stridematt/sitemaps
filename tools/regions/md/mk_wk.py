"""Writes worker/src/wk-cities/<key>-md.js for the Maryland region and state guides (Dec 10 2026, state autopilot;
docs/maryland-regions.md). Run from the repo root: python3 tools/regions/md/mk_wk.py (copied from tools/regions/nj/mk_wk.py)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/maryland-events/{}/best-christmas-activities'
STATE = '/maryland-events/best-christmas-activities'
BALT = G.format('baltimore')
ALL = [('dc-suburbs', 'Bethesda, Rockville and the DC Suburbs'), ('annapolis-columbia', 'Annapolis and Columbia')]
PATH = lambda k: STATE if k == 'maryland' else G.format(k)
TRAIN = ('/blog/christmas-train-ride-maryland', 'Christmas train rides in Maryland', 'The Polar Express, Santa trains and trolleys')
MONT = 'bethesda, chevy chase, rockville, gaithersburg, germantown, damascus, boyds, kensington, silver spring, wheaton, colesville, potomac'
PG = 'college park, hyattsville, riverdale, bowie, glenn dale, laurel, greenbelt, upper marlboro, national harbor, oxon hill'
AA = 'annapolis, crownsville, severna park, severn, glen burnie, hanover, gambrills, odenton, crofton, pasadena, stevensville'
HOW = 'columbia, savage, ellicott city, elkridge, clarksville'
WEST = 'frederick, walkersville, brunswick, ijamsville, hagerstown, fairplay, cumberland, frostburg'
BAY = 'bel air, havre de grace, aberdeen, north east, elkton'

C = {
 'dc-suburbs': dict(seo='Bethesda', short='DC Suburbs', inName='Bethesda, Rockville and the DC Suburbs', lat=39.0, lng=-76.95, r=0.35, hub='bethesda-md', metro='washington-dc',
   stay22=('38.9847', '-77.0947', 'Bethesda'), stayCity='Bethesda, Maryland', todoTerm='Bethesda, Maryland',
   areas=[('Bethesda, Rockville and Gaithersburg', 'bethesda, chevy chase, rockville, gaithersburg, germantown, damascus, boyds, potomac'),
          ('Silver Spring, Wheaton and Kensington', 'kensington, silver spring, wheaton, colesville'),
          ('College Park, Hyattsville and Laurel', 'college park, hyattsville, riverdale, laurel, greenbelt'),
          ('Bowie and National Harbor', 'bowie, glenn dale, upper marlboro, national harbor, oxon hill')],
   landmark=('Brookside Garden of Lights', 'garden of lights at brookside', 'Most nights to January 3 from 5 pm; timed tickets online only, $13.99 Sunday to Thursday and $16.99 Friday and Saturday'),
   wk=('Gaylord National ICE', 'christmas at gaylord national'),
   demand='gaylord|garden of lights|festival of lights|winter lights|fireworks|trains and planes|elf hunt|cookie crawl|nutcracker|santa',
   skip='garden railway|maryland youth ballet|rockville civic ballet|winter jubilee|butler|trolley|polar express|tree lighting',
   intro=["The Maryland suburbs do Christmas by light, and the three big shows sit within half an hour of each other: Brookside Gardens in Wheaton, the temple grounds in Kensington and Seneca Creek State Park in Gaithersburg. Matt and Kelsey here, and this is every Christmas event on our Bethesda, Rockville and DC suburbs guide this weekend, each checked on its host's own page and sorted by area with start times, prices and the forecast.",
          "Saturday, December 12 is a full one: free model trains at the College Park Aviation Museum, an elf hunt at Belair Mansion in Bowie, the Hyattsville cookie crawl, and the waterfront tree and fireworks at National Harbor at 5:30. On Sunday, Butler's Orchard has Santa for the last time this year, and the Rockville Civic Ballet closes its Nutcracker with a 2 pm matinee."],
   around='Getting around: Metro\'s Red Line runs from Bethesda and Rockville through Silver Spring and Wheaton, and the Green Line reaches College Park and Hyattsville. Brookside, Seneca Creek, Bowie and National Harbor are easiest by car, and the Beltway is slow on December weekends.',
   stayP='We would pick a base in Bethesda or Rockville, near the Red Line. From there Brookside and Kensington are 15 minutes, Seneca Creek 25, and National Harbor about 40 around the Beltway.'),
 'annapolis-columbia': dict(seo='Annapolis', short='Annapolis', inName='Annapolis and Columbia', lat=39.10, lng=-76.68, r=0.3, hub='annapolis-md', metro='baltimore',
   stay22=('38.9784', '-76.4922', 'Annapolis'), stayCity='Annapolis, Maryland', todoTerm='Annapolis, Maryland',
   areas=[('Annapolis and the Broadneck', 'annapolis, crownsville, stevensville'),
          ('Severna Park and Glen Burnie', 'severna park, severn, glen burnie, hanover, gambrills, odenton, crofton, pasadena'),
          ('Columbia and Ellicott City', 'columbia, savage, ellicott city, elkridge, clarksville')],
   landmark=('Frosty Follies in Gambrills', 'frosty follies', 'The Talent Machine, December 17 to 20 at Arundel High School; $20, and the Sunday 11 am show suits little ones best'),
   wk=('Savage Mill Yuletide', 'yuletide at savage mill'),
   demand='yuletide|savage mill|frosty follies|saturday with santa|cookies|gingerbread|climbing with santa|swim with santa|breakfast|santa',
   skip='eastport|lights parade|merriweather|north pole lights walk|train garden|midnight madness|tree lighting',
   intro=["Around Annapolis, December happens on the water, and around Columbia it happens in the village centers; the two are half an hour apart on Route 32. Matt and Kelsey here with every Christmas event on our Annapolis and Columbia guide this weekend, from Severna Park and Glen Burnie to Savage and Ellicott City, each checked on its host's own page and sorted by area with start times, prices and the forecast.",
          "Saturday, December 12 is parade day: the Eastport Yacht Club's lit boats circle Annapolis Harbor from 6 pm, and earlier there is a timed Santa morning at St. Stephen's in Crownsville and Brunch with Santa at Kahler Hall in Columbia. Savage Mill has Santa and Mrs. Claus both days, and the Merriweather lights are on every night."],
   around='Getting around: this is driving country. Route 32 links Columbia with Annapolis in about 30 minutes, Route 2 runs from Glen Burnie through Severna Park to Annapolis, and on parade night the downtown Annapolis garages fill early.',
   stayP='We would pick a base in Annapolis for parade weekend, or Columbia for the rest of December. The two are about 30 minutes apart, and Savage Mill sits between Columbia and the Baltimore Washington Parkway.'),
 'maryland': dict(seo='Maryland', short='Maryland', inName='Maryland', lat=39.30, lng=-76.80, r=1, hub='frederick-md', metro='baltimore',
   stay22=('39.4143', '-77.4105', 'Frederick, Maryland'), stayCity='Frederick, Maryland', todoTerm='Maryland',
   areas=[('Baltimore and nearby', 'baltimore, towson, timonium, lutherville, catonsville, arbutus, owings mills, white marsh, perry hall, upperco'),
          ('Montgomery and Prince George\'s', MONT + ', ' + PG), ('Annapolis and Columbia', AA + ', ' + HOW),
          ('Bel Air and the Upper Bay', BAY), ('Frederick and Western Maryland', WEST)],
   landmark=('Carroll Creek Boats in Frederick', 'sailing through the winter solstice', 'Lit boats on Carroll Creek in Frederick, November 21 into March; free to watch'),
   wk=('Frederick Museums by Candlelight', 'museums by candlelight'),
   demand='christmas carol|charlie brown|storytellers|carriage|santa',
   skip='garden of lights|gaylord|festival of lights|eastport|lights parade|merriweather|yuletide|savage mill|light spectacular|polar express|santa train|tree lighting|kris kringle',
   intro=["Maryland is a small state with a long reach, from the mountain towns in the west to the old ports at the top of the Bay, and its Christmas is a string of downtowns rather than one big show. Matt and Kelsey here, with our pick of the biggest Christmas events on every Maryland guide this weekend (each guide's full weekend list is linked at the bottom), checked on its host's own page and sorted by area with times, prices and the forecast.",
          "In Frederick, Saturday, December 12 brings Museums by Candlelight, free from noon to 7, carolers downtown and the lit boats on Carroll Creek after dark; A Christmas Carol plays the Weinberg Center both days. Up the Bay, Bel Air runs its free Winter Wonderland Express in Old Fields Park on Saturday night, and Havre de Grace has carriage rides from 4."],
   around='Getting around: Maryland is a driving state with a few good trains. MARC runs from Baltimore and Washington to Frederick and up to Perryville, near Havre de Grace, and I-70, I-95 and I-270 tie the rest together.',
   stayP='We would pick a base in Frederick for the west and the creek boats, or in Bel Air for the Upper Bay. Frederick is about an hour from Baltimore, and Cumberland two hours further west.'),
}

def js(k, c):
    guide = PATH(k)
    base = f'/christmas-events/{k}-md'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName'][0].upper() + c['inName'][1:]}", 'Saturday and Sunday by area, with times and the forecast']]
    links += [[PATH(x), f"Christmas events in {n}", 'Our region guide'] for x, n in ALL if x != k]
    links.append([BALT, 'Christmas events in Baltimore', 'Our Baltimore guide, with Towson and Catonsville'])
    if k != 'maryland': links.append([STATE, 'Christmas events across Maryland', 'Our state guide, with Frederick, Hagerstown and Bel Air'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'maryland':
        state_extra = ('  // Dec 10 2026 (state autopilot): the state weekend page counts every Maryland event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  // Dec 10 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide\'s own weekend page\n'
                       '  poolTop: 50,\n'
                       '  pool: ["/christmas-events/baltimore-md", ' + ', '.join(f'"/christmas-events/{x}-md"' for x, _ in ALL) + '],\n'
                       '  // Dec 10 2026 (Search Console): Baltimore\'s own weekend pages rank (1,316 and 819 impressions in 28 days), so the state\n'
                       '  // page leaves Baltimore\'s events to them, as Virginia does for Richmond\n'
                       '  wkLeave: { bases: ["/christmas-events/baltimore-md"], ids: /^ev-(?:baltimore|timonium|towson|lutherville)-/ },\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    kind = 'state' if k == 'maryland' else 'region'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/maryland-regions.md, docs/state-autopilot.md).
// Written by tools/regions/md/mk_wk.py. A {kind} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MD/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-md-this-weekend-map" }},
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
    state: "-md", stateName: "Maryland",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/md/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][-1][0] if k == 'maryland' else c['areas'][0][0])}; }},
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-md.js'), 'w').write(js(k, c))
        print('wrote', k)
