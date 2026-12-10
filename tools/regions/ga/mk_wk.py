"""Writes worker/src/wk-cities/<key>-ga.js for the Georgia region and state guides (Dec 10 2026, state autopilot;
docs/georgia-regions.md; adapted from tools/regions/az/mk_wk.py). Run from anywhere: python3 tools/regions/ga/mk_wk.py
`state` in each file is the old state page (/christmas-events/georgia), never the state guide (Missouri lesson)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/georgia-events/{}/best-christmas-activities'
STATE = '/georgia-events/best-christmas-activities'
ALL = [('north-metro', 'Roswell, Alpharetta and Cumming'), ('northwest-metro', 'Marietta, Kennesaw and Canton'),
       ('middle-georgia', 'Macon, Warner Robins and Middle Georgia')]
CITY = {'north-metro': ('atlanta', 'Atlanta'), 'northwest-metro': ('atlanta', 'Atlanta'), 'middle-georgia': ('atlanta', 'Atlanta')}
CITIES = [('atlanta', 'Atlanta'), ('savannah', 'Savannah'), ('athens', 'Athens')]
TRAIN = ('/blog/christmas-train-ride-georgia', 'Christmas train rides in Georgia', 'The Blue Ridge Holiday Express, Stone Mountain and the SAM Shortline')
TODO = 'A Georgia Christmas weekend leaves plenty of daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'north-metro': dict(seo='Roswell', short='Roswell', inName='Roswell, Alpharetta and Cumming', lat=34.03, lng=-84.25, r=0.3, hub='roswell-ga', metro='atlanta',
   stay22=('34.0754', '-84.2941', 'Alpharetta, North Metro Atlanta'), stayCity='Alpharetta, Georgia', todoTerm='Alpharetta, Georgia',
   areas=[('Roswell and Milton', 'roswell, milton'), ('Alpharetta and Johns Creek', 'alpharetta, johns creek'), ('Cumming', 'cumming'),
          ('Gwinnett and Dunwoody', 'duluth, norcross, lilburn, peachtree corners, sugar hill, dunwoody, lawrenceville')],
   landmark=('Alpharetta Winter Parade', 'alpharetta winter parade', 'Saturday, December 12 at 5:30 pm on Canton Street, from Innovation Academy to the Alpharetta Community Center'),
   wk=('Cumming Christmas Parade', 'city of cumming christmas parade'),
   demand='parade|deck the square|christkindl|christmas train experience|carriage|jingle jog|santa at avalon|pancake breakfast|nutcracker|holiday celebration|holiday glow',
   skip='dunwoody holiday lights|avalon on ice|holly jolly holiday market|santa and mrs\\.? santa arrive|sparkle sandy springs',
   intro=["North of the Perimeter, Christmas weekends here run on parades and town squares, and we, Matt and Kelsey, would pick one side of GA 400 per evening rather than cross it at rush hour. Roswell keeps its trees and its market going all month, Alpharetta and Cumming hold their parades, and Gwinnett has the trains and carriage rides. Every event below was checked on its host's own page, set out by area with times, prices and the forecast.",
          "On Saturday, December 12, Lilburn's parade starts the day at 10 am on Main Street, Cumming's parade runs from 5 to 7 pm, and Alpharetta's comes down Canton Street at 5:30. Milton's fire station serves pancakes with Santa from 8, and the Norcross train layouts open their first public weekend that Saturday and Sunday."],
   around='Getting around: the north suburbs are a driving area. GA 400 runs from Sandy Springs up through Roswell, Alpharetta and Milton to Cumming, and Peachtree Industrial Boulevard and I-85 reach Norcross, Duluth and Lilburn; MARTA rail ends at North Springs.',
   stayP='We would pick a base near Avalon or downtown Alpharetta. Roswell is ten minutes south, Cumming is up GA 400, and Norcross and Duluth are about 25 minutes east.'),
 'northwest-metro': dict(seo='Marietta', short='Marietta', inName='Marietta, Kennesaw and Canton', lat=33.98, lng=-84.62, r=0.35, hub='marietta-ga', metro='atlanta',
   stay22=('33.9526', '-84.5499', 'Marietta, Northwest Suburbs'), stayCity='Marietta, Georgia', todoTerm='Marietta, Georgia',
   areas=[('Marietta and Kennesaw', 'marietta, kennesaw'), ('Canton', 'canton'), ('Hiram and Villa Rica', 'hiram, villa rica')],
   landmark=('Lights of Life in Marietta', 'lights of life', 'Nightly through December 31 at Life University; $15 a car, with places to park and walk to the train rides and petting zoo'),
   wk=('Canton Christmas Parade', 'canton christmas parade'),
   demand='lights of life|parade|drone show|southern museum|rink on the river|christmas in canton|mistletoe|community christmas party|breakfast with santa|santa storytime',
   skip='garden lights|holiday in the park|six flags|avalon',
   intro=["Northwest of Atlanta, a Christmas weekend can be a drive through campus lights, a train museum and a small-town parade, and we, Matt and Kelsey, would split it by town: Marietta and Kennesaw one day, Canton the next. Every event below was checked on its host's own page, laid out by area with start times, prices and the forecast.",
          "This weekend, Christmas in Canton fills Cannon Park on Friday night, the Merry Market and the 6 pm parade follow on Saturday, and the Southern Museum in Kennesaw holds its holiday train day the same Saturday. On Sunday night, Glimmer and Glee sends drones over Depot Park at 7:30, and Lights of Life glows in Marietta every night."],
   around='Getting around: the northwest suburbs are a driving area. I-75 links Marietta and Kennesaw, I-575 runs north to Canton, and US 278 and I-20 head west to Hiram and Villa Rica; CobbLinc buses cover parts of Cobb County.',
   stayP='We would pick a base near Marietta Square or Town Center in Kennesaw. Canton is about half an hour north, and Hiram and Villa Rica are about half an hour west.'),
 'middle-georgia': dict(seo='Macon', short='Macon', inName='Macon, Warner Robins and Middle Georgia', lat=32.75, lng=-83.55, r=0.6, hub='macon-ga', metro='atlanta',
   stay22=('32.8407', '-83.6324', 'Macon, Middle Georgia'), stayCity='Macon, Georgia', todoTerm='Macon, Georgia',
   areas=[('Macon', 'macon, forsyth'), ('Warner Robins and Perry', 'warner robins, robins afb, perry, centerville, hawkinsville'),
          ('Milledgeville and Eatonton', 'milledgeville, eatonton'), ('Dublin', 'dublin')],
   landmark=('Macon Christmas Light Extravaganza', 'macon christmas light extravaganza', 'Free and nightly into January downtown; shows start on the hour at 6, 7, 8 and 9 pm'),
   wk=('Macon Christmas Market', 'macon christmas market'),
   demand='light extravaganza|christmas market|lockerly|festival of trees|nutcracker|ice skating|eatonton|buzzard drop|christmas at the creek|elf jr',
   skip='planes and trains|model railroad',
   intro=["Middle Georgia's December weekends start under the lights in downtown Macon and spread out to the courthouse towns around it, and for us, Matt and Kelsey, that means one free evening downtown and one trip out to Milledgeville, Eatonton or Dublin. Every event below was checked on its host's own page and laid out by area with times, prices and the forecast.",
          "This weekend is the last of Marche de Noel, Macon's Christmas market on Cherry Street, and the Nutcracker of Middle Georgia plays the Grand Opera House on Saturday and Sunday. Eatonton's parade steps off at 6 pm on Saturday, Dublin's Nutcracker has three shows, and Lockerly in Lights is open Friday and Saturday night."],
   around='Getting around: Middle Georgia is a driving area. I-75 runs south from Macon to Warner Robins and Perry, I-16 heads southeast to Dublin, and US 441 runs east of Macon through Milledgeville to Eatonton.',
   stayP='We would pick a base in downtown Macon, close to the lights. Warner Robins and Perry are 20 to 30 minutes south, and Milledgeville is about 45 minutes east.'),
}
SPOOL = [f'/christmas-events/{k}-ga' for k, _ in CITIES] + [f'/christmas-events/{k}-ga' for k, _ in ALL]
S = dict(seo='Georgia', short='Georgia', inName='Georgia', lat=32.9, lng=-83.4, r=1, hub='columbus-ga', metro='atlanta',
   stay22=('32.4609', '-84.9877', 'Columbus, Georgia'), stayCity='Macon, Georgia', todoTerm='Georgia',
   areas=[('Augusta', 'augusta, hephzibah'), ('Columbus', 'columbus, buena vista, cusseta'), ('Middle Georgia', 'macon, milledgeville, robins afb, warner robins, perry, dublin, eatonton, forsyth, hawkinsville'),
          ('South Georgia', 'valdosta, hahira'), ('Savannah and the coast', 'savannah, pooler, tybee, richmond hill, garden city, kingsland, brunswick'),
          ('Athens and the northeast', 'athens, bogart, lexington, watkinsville, commerce, gainesville, helen'),
          ('The Atlanta suburbs', 'newnan, mcdonough, hampton, stockbridge, conyers, cumming, roswell, alpharetta, milton, johns creek, dunwoody, duluth, norcross, lilburn, peachtree corners, sugar hill, canton, marietta, kennesaw, hiram, villa rica, decatur, sandy springs, stone mountain, austell, buford, college park, lawrenceville')],
   fallback='Around Georgia',
   landmark=('Wild Adventures Christmas in Valdosta', 'wild adventures christmas', 'Select dates through December 31 at the Valdosta theme park, with Santa&rsquo;s Outpost and a tree lighting every night'),
   wk=('Newnan Christmas Parade', 'newnan christmas parade'),
   demand='gingerbread village|henry county christmas festival|festival of trees|morris|cirque musica|grinch|sing-along|braindeer|santa at the library',
   skip='a christmas carol|holiday market at the marina|magic forest|light extravaganza|lights of life|cumming christmas parade|deck the square|christkindl|canton christmas parade|glimmer|lockerly|garden lights|savannah|athens|winter wonderlights',
   intro=["Georgia's Christmas weekends stretch from the Savannah River in Augusta to the Florida line in Valdosta, and we, Matt and Kelsey, would keep each day to one corner of the state. Atlanta keeps its own weekend list, linked at the bottom. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.",
          "This weekend, Newnan's parade rolls through downtown at 6 pm on Saturday, December 12, while Henry County's Christmas Festival at Nash Farm Park ends with a drone show at 7:45. Augusta's Morris Museum holds a free family afternoon on Sunday, the Columbus Gingerbread Village is open on weekdays, and Wild Adventures runs its Christmas nights in Valdosta."],
   around='Getting around: Georgia is a driving state. I-75 runs from Atlanta through Macon to Valdosta, I-20 heads east to Augusta, I-185 goes south to Columbus, and I-85 passes Newnan on the way to Alabama.',
   stayP='We would pick a base by the part of the state we are visiting: Augusta or Columbus for a weekend on the state line, Macon for the middle, and Valdosta for the south.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-ga'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Georgia', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('atlanta') + '/this-weekend', 'Christmas events this weekend: Atlanta', 'Our Atlanta weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Georgia', 'Our Georgia state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Georgia event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Atlanta's own weekend pages rank (the old address 1,401 impressions, 35 clicks;
  // the guide's 698, 23 at 9.6) while this page is new, so Atlanta's events stay on its weekend page, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/atlanta-ga"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/georgia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ga/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-GA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ga-this-weekend-map" }},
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
    state: "-ga", stateName: "Georgia",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ga/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c.get('fallback', c['areas'][0][0]))}; }},
  order: {json.dumps([n for n, _ in c['areas']] + ([c['fallback']] if c.get('fallback') else []))},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n in [n for n, _ in c['areas']] + ([c['fallback']] if c.get('fallback') else [])})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('georgia', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ga.js'), 'w').write(js(k, c, st))
        print('wrote', k)
