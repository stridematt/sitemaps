"""Writes worker/src/wk-cities/<key>-ct.js for the Connecticut region and state guides (Dec 10 2026, state autopilot;
docs/connecticut-regions.md). Run from the repo root: python3 tools/regions/ct/mk_wk.py (copied from tools/regions/md/mk_wk.py;
`state` is the old state page, /christmas-events/connecticut, never the state guide: docs/state-autopilot.md section 17)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/connecticut-events/{}/best-christmas-activities'
STATE = '/connecticut-events/best-christmas-activities'
HART = G.format('hartford')
ALL = [('fairfield-county', 'Stamford and Fairfield County'), ('new-haven-shoreline', 'New Haven and the Shoreline')]
PATH = lambda k: STATE if k == 'connecticut' else G.format(k)
TRAIN = ('/blog/christmas-train-ride-connecticut', 'Christmas train rides in Connecticut', 'The North Pole Express, Santa trains and trolleys')
FC = 'stamford, greenwich, old greenwich, darien, norwalk, westport, rowayton, fairfield, bridgeport, shelton, stratford, milford, danbury, newtown, ridgefield, bethel'
NH = 'new haven, east haven, west haven, hamden, wallingford, essex, branford, madison, guilford'
HT = 'hartford, west hartford, east hartford, manchester, newington, glastonbury, somers, windsor, east windsor, farmington, simsbury, cromwell, burlington'

C = {
 'fairfield-county': dict(seo='Stamford', short='Stamford', inName='Stamford and Fairfield County', lat=41.2, lng=-73.3, r=0.4, hub='stamford-ct', metro='stamford-ct',
   stay22=('41.0534', '-73.5387', 'Stamford'), stayCity='Stamford, Connecticut', todoTerm='Stamford, Connecticut',
   areas=[('Stamford and Greenwich', 'stamford, greenwich, old greenwich, darien'),
          ('Norwalk and Westport', 'norwalk, westport, rowayton'),
          ('Fairfield and Bridgeport', 'fairfield, bridgeport, shelton, stratford, milford'),
          ('Danbury and Newtown', 'danbury, newtown, ridgefield, bethel')],
   landmark=('Beardsley Zoo GLOW Wild', 'glow wild', 'Thursday to Sunday evenings to December 20, 5:30 to 9:30 pm; timed tickets, $25 for ages 12 to 64 and $23 for ages 3 to 11'),
   wk=('Greenwich Reindeer Festival', 'greenwich reindeer festival'),
   demand='glow wild|reindeer|nutcracker|christmas carol|shark diving santa|holiday market|grinchmas|breakfast with santa|santa',
   skip='holiday wish|santa trains|first gift express|christmas express|heights and lights|tree lighting|polar express',
   intro=["Fairfield County at Christmas is a train line of towns, Greenwich to Bridgeport along the shore and Danbury up Route 7, and each one does its own thing: live reindeer at a Greenwich nursery, Santa in the shark tank at Norwalk's aquarium, a zoo lit after dark in Bridgeport. Matt and Kelsey here with every Christmas event on our Stamford and Fairfield County guide this weekend, checked on its organizer's page and sorted by area, with start times, prices and the forecast.",
          "Saturday, December 12 starts early with breakfast with Santa at Stew Leonard's in Danbury, then a Grinch party at Bridgeport's North Branch Library and GLOW Wild at the Beardsley Zoo from 5:30. On Sunday, Santa dives at the Maritime Aquarium at 10:30 and 12:30, Mill River Park holds its holiday market, and Connecticut Ballet closes its Nutcracker at the Palace Theatre."],
   around='Getting around: Metro-North\'s New Haven Line stops in Greenwich, Stamford, Norwalk, Westport, Fairfield and Bridgeport, and the Danbury branch runs up from Norwalk. The zoo, the nursery in Greenwich and Newtown are easiest by car, and I-95 is slow on December Saturdays.',
   stayP='We would pick a base in Stamford, near the train. From there Greenwich is 15 minutes, Norwalk 20, the Beardsley Zoo about 35, and Danbury 45 up Route 7.'),
 'new-haven-shoreline': dict(seo='New Haven', short='New Haven', inName='New Haven and the Shoreline', lat=41.32, lng=-72.85, r=0.35, hub='new-haven-ct', metro='new-haven-ct',
   stay22=('41.3083', '-72.9279', 'New Haven'), stayCity='New Haven, Connecticut', todoTerm='New Haven, Connecticut',
   areas=[('Downtown New Haven', 'new haven'),
          ('East Haven and the Shoreline', 'east haven, branford, madison, guilford, essex'),
          ('West Haven, Hamden and Wallingford', 'west haven, hamden, wallingford, shelton')],
   landmark=('New Haven Symphony Holiday Extravaganza', 'symphony orchestra holiday extravaganza', 'Sunday, December 20 at 3 pm at Woolsey Hall, a holiday matinee with sing-alongs'),
   wk=('New Haven Ballet Nutcracker', 'nutcracker by new haven ballet'),
   demand='nutcracker|holiday extravaganza|twas the night|holiday cheer|carolers|storytelling|santa',
   skip='north pole express|winterfair|american flyer|ice carving|next stop',
   intro=["New Haven's December fits in a few walkable blocks: the Shubert on College Street, Woolsey Hall, and Chapel Street and Broadway, where The Shops at Yale put on free Saturdays all month. Matt and Kelsey here, with every Christmas event on our New Haven and Shoreline guide this weekend, from the trolley line in East Haven to the theater in Wallingford, each checked on its host's page and sorted by area with times, prices and the forecast.",
          "On Saturday, December 12, Santa and Mrs. Claus pose for free photos on Broadway Island from noon, ice carvers work Chapel Street from 1, and the Shore Line Trolley Museum serves pancakes with Santa at 8:30. New Haven Ballet dances The Nutcracker at the Shubert all weekend, and Cirque du Soleil's 'Twas the Night Before closes in Wallingford on Sunday."],
   around='Getting around: Union Station has Metro-North, Shore Line East and the Hartford Line, and CTtransit buses reach East Haven, West Haven and Hamden. Downtown, the Shubert, Woolsey Hall and Chapel Street are a short walk apart; Essex and Wallingford are a drive.',
   stayP='We would pick a base downtown near the Green. The Shubert and Chapel Street are a walk, the trolley museum and the Eli Whitney Museum are 15 minutes, and Essex is about 40 minutes east.'),
 'connecticut': dict(seo='Connecticut', short='Connecticut', inName='Connecticut', lat=41.55, lng=-72.75, r=1, hub='hartford-ct', metro='hartford',
   stay22=('41.3543', '-71.9665', 'Mystic, Connecticut'), stayCity='Mystic, Connecticut', todoTerm='Connecticut',
   areas=[('Hartford and nearby', HT), ('Fairfield County', FC), ('New Haven and the Shoreline', NH),
          ('Mystic and the East', 'mystic, groton, new london, norwich, waterford, stonington'),
          ('Central Connecticut', 'meriden, middletown, woodbury, beacon falls')],
   landmark=('Mystic Seaport Lantern Lights', 'lantern lights', 'Timed entry 2 to 7 pm on 15 dates to December 23; $42 adults and $30 youth on Thursdays and Sundays'),
   wk=('Olde Mistick Village Lights', 'holiday lights spectacular'),
   demand='lantern lights|holiday lights spectacular|paws|dashing through downtown|santa',
   skip='silver lights|festival of lights|meet santa in the meeting house|glow wild|holiday extravaganza|nutcracker|north pole express|winterfair|holiday wish|reindeer|magic of lights|tunnel of lights|winterfest|festival of trees|tree lighting|polar express|santa trains',
   intro=["Connecticut is small enough to cross in two hours, and its Christmas changes every half hour of the drive: a seafaring village by lantern light in Mystic, an old main street in Middletown, a lit park in Meriden, a zoo after dark in Bridgeport. Matt and Kelsey here, with the biggest Christmas events on every Connecticut guide this weekend (each guide's own weekend list is linked at the bottom), checked on the organizer's page and sorted by area with times, prices and the forecast.",
          "In Middletown, the Dashing Through Downtown parade comes down Main Street on Friday, December 11 at 7, and Paws and Claus Day follows on Saturday morning. Mystic Seaport opens Lantern Lights both days, Santa sits in Olde Mistick Village's Meeting House from noon, and the village lights stay on, free, every evening."],
   around='Getting around: Connecticut is a driving state with good trains. Metro-North runs the shore to New Haven, Shore Line East continues to New London, and the Hartford Line links New Haven, Meriden and Hartford. I-95, I-91 and I-84 tie the rest together.',
   stayP='We would pick a base by where the weekend is: Mystic for the Seaport and the village lights, New Haven or Hartford for the middle of the state. Mystic is about an hour from both.'),
}

def js(k, c):
    guide = PATH(k)
    base = f'/christmas-events/{k}-ct'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName'][0].upper() + c['inName'][1:]}", 'Saturday and Sunday by area, with times and the forecast']]
    links += [[PATH(x), f"Christmas events in {n}", 'Our region guide'] for x, n in ALL if x != k]
    links.append([HART, 'Christmas events in Hartford', 'Our Hartford guide, with West Hartford and Glastonbury'])
    if k != 'connecticut': links.append([STATE, 'Christmas events across Connecticut', 'Our state guide, with Mystic, Middletown and Meriden'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'connecticut':
        state_extra = ('  // Dec 10 2026 (state autopilot): the state weekend page counts every Connecticut event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  // Dec 10 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide\'s own weekend page\n'
                       '  poolTop: 50,\n'
                       '  pool: ["/christmas-events/hartford-ct", ' + ', '.join(f'"/christmas-events/{x}-ct"' for x, _ in ALL) + '],\n'
                       '  // Dec 10 2026 (Search Console): Hartford\'s own weekend page ranks (1,016 impressions, 38 clicks at 7.0 in 28 days), so the state\n'
                       '  // page leaves Hartford\'s events to it, as Virginia does for Richmond\n'
                       '  wkLeave: { bases: ["/christmas-events/hartford-ct"], ids: /^ev-(?:hartford|east-hartford|west-hartford|manchester|newington|east-windsor|winterfest|glastonbury|somers)-/ },\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    kind = 'state' if k == 'connecticut' else 'region'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/connecticut-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ct/mk_wk.py. A {kind} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CT/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ct-this-weekend-map" }},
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
    state: "-ct", stateName: "Connecticut",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ct/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][-1][0] if k == 'connecticut' else c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{state_extra}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/connecticut",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ct.js'), 'w').write(js(k, c))
        print('wrote', k)
