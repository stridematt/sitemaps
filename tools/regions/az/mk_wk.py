"""Writes worker/src/wk-cities/<key>-az.js for the Arizona region and state guides (Dec 10 2026, state autopilot;
docs/arizona-regions.md). Run from anywhere: python3 tools/regions/az/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/arizona-events/{}/best-christmas-activities'
STATE = '/arizona-events/best-christmas-activities'
ALL = [('east-valley', 'Chandler, Gilbert and the East Valley'), ('west-valley', 'Glendale, Peoria and the West Valley')]
CITY = {'east-valley': ('mesa', 'Mesa'), 'west-valley': ('phoenix', 'Phoenix')}
CITIES = [('phoenix', 'Phoenix'), ('scottsdale', 'Scottsdale'), ('mesa', 'Mesa'), ('tucson', 'Tucson')]
TRAIN = ('/blog/christmas-train-ride-arizona', 'Christmas train rides in Arizona', 'The Polar Express in Williams, the Verde Canyon Railroad and the Mesa Santa Express')
TODO = 'A Christmas weekend in the desert has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'east-valley': dict(seo='Chandler', short='Chandler', inName='Chandler, Gilbert and the East Valley', lat=33.29, lng=-111.78, r=0.3, hub='chandler-az', metro='phoenix',
   stay22=('33.3062', '-111.8413', 'Chandler, East Valley'), stayCity='Chandler, Arizona', todoTerm='Chandler, Arizona',
   areas=[('Tempe', 'tempe'), ('Chandler and Sun Lakes', 'chandler, sun lakes'), ('Gilbert', 'gilbert'),
          ('Queen Creek and San Tan Valley', 'queen creek, san tan valley, apache junction, maricopa')],
   landmark=('Fantasy of Lights Boat Parade in Tempe', 'fantasy of lights boat parade', 'Free, Saturday, December 12 at Tempe Beach Park; the shore opens at 4 pm and the boats sail after dark'),
   wk=('Riparian After Dark in Gilbert', 'riparian after dark'),
   demand='boat parade|riparian|arizona christmas lights|christmas in the desert|loop of lights|santa paddle|petersen|santa.s house|cowboy christmas|spirit of christmas|mother nature',
   skip='schnepf|world of illumination|reindeer road|tumbleweed|mesa temple|merry main street',
   intro=["The East Valley does Christmas on water, on farms and on its own streets, and we, Matt and Kelsey, would plan a weekend here around one big night out and a lot of free stops. Tempe Town Lake has the boat parade, Gilbert and Queen Creek have the farms and light trails, and San Tan Valley has a whole neighborhood lit up. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.",
          "Saturday, December 12 starts on Tempe Town Lake with the Santa Paddle at 10 am and ends there too: the Fantasy of Lights Boat Parade shore party opens at 4 with Santa and a market. Gilbert's Santa Day at Mother Nature's Farm runs 9 to 3, and Friday night brings Glitter on the Green and the first night of Riparian After Dark."],
   around='Getting around: the East Valley is a driving area. The Loop 101 and Loop 202 ring Tempe and Chandler, US 60 runs east past Gilbert and Mesa to Apache Junction, and Queen Creek and San Tan Valley are farther southeast. Valley Metro light rail reaches Tempe.',
   stayP='We would pick a base in Chandler or downtown Tempe. Gilbert is next door, the lake is in Tempe, and Queen Creek is about 30 minutes southeast.'),
 'west-valley': dict(seo='Glendale', short='Glendale', inName='Glendale, Peoria and the West Valley', lat=33.55, lng=-112.3, r=0.35, hub='glendale-az', metro='phoenix',
   stay22=('33.5387', '-112.1860', 'Glendale, West Valley'), stayCity='Glendale, Arizona', todoTerm='Glendale, Arizona',
   areas=[('Glendale and Peoria', 'glendale, peoria, phoenix'), ('Surprise and Wickenburg', 'surprise, el mirage, wickenburg'),
          ('Goodyear, Avondale and Litchfield Park', 'goodyear, avondale, litchfield park'), ('Buckeye', 'buckeye')],
   landmark=('Peoria Holiday Festival', 'peoria holiday festival', 'Free, Saturday, December 12, 5 to 9 pm in downtown Peoria; Santa arrives at 6:15 and the tree lights at 7:20'),
   wk=('Glow on Monroe in Buckeye', 'glow on monroe'),
   demand='peoria holiday festival|glow on monroe|christmas in the park|the rinq|candy cane lane|glendale glitters|nice list|wickenburg|christmas carol|avondazzle|lights on legend',
   skip='desert lights|desert farm lights|true star|world of illumination|candy rush|maricopa live steamers|surprise party',
   intro=["West of Phoenix, nearly every town holds its own parade on the same Saturday, and for us, Matt and Kelsey, that makes the West Valley the easiest place in Arizona to find a free Christmas morning close to home. Glendale, Peoria, Litchfield Park and Buckeye all march on December 12. Every event below was checked on its host's own page and is laid out by area with start times, prices and the forecast.",
          "On Saturday, December 12, Litchfield Park's Christmas in the Park parade steps off at 10 am, Santa reaches downtown Peoria at 6:15 pm for the 7:20 tree lighting, and Buckeye's Glow on Monroe parade starts at 6:30. Candy Cane Lane fills the Peoria Sports Complex on Friday and Saturday nights, and Goodyear's Rinq is free skating all weekend."],
   around='Getting around: the West Valley is a driving area. The Loop 101 links Glendale and Peoria, Grand Avenue runs northwest to Surprise and on to Wickenburg, and I-10 heads west through Avondale and Goodyear to Buckeye.',
   stayP='We would pick a base near Westgate in Glendale. Peoria is just north, Goodyear and Litchfield Park are 20 minutes southwest, and Wickenburg is an hour up Grand Avenue.'),
}
SPOOL = [f'/christmas-events/{k}-az' for k, _ in CITIES] + [f'/christmas-events/{k}-az' for k, _ in ALL]
S = dict(seo='Arizona', short='Arizona', inName='Arizona', lat=33.3, lng=-111.4, r=1, hub='flagstaff-az', metro='phoenix',
   stay22=('31.7129', '-110.0676', 'Tombstone, Arizona'), stayCity='Tucson, Arizona', todoTerm='Arizona',
   areas=[('Northern Arizona', 'flagstaff, prescott, williams, sedona, cottonwood, clarkdale, kingman, lake havasu'),
          ('Southern Arizona', 'tombstone, sierra vista, bisbee, benson, douglas, willcox, sonoita, nogales, safford, thatcher, tucson, oro valley, marana, sahuarita, green valley, vail, yuma'),
          ('Pinal County', 'casa grande, coolidge, florence, queen creek, san tan valley, maricopa, apache junction'),
          ('The Phoenix area', 'phoenix, scottsdale, mesa, tempe, chandler, gilbert, sun lakes, glendale, peoria, surprise, wickenburg, goodyear, avondale, litchfield park, buckeye, fountain hills, cave creek, carefree, anthem')],
   landmark=('Benson Christmas Light Tours', 'old frontier christmas', 'Free bus tours of the town lights from Benson City Hall at 6 pm on December 11, 12, 18 and 19; register online, seats are capped at 56'),
   wk=('Douglas on Ice', 'douglas on ice'),
   demand='christmas in toyland|tombstone|riordan|empire ranch|willcox|winter movie|deck the house|noon year',
   skip='holiday lights parade|courthouse lighting|winter magic|peoria holiday festival|boat parade|loop of lights|hometown parade|maricopa live steamers|wickenburg|prescott christmas parade|desert lights|schnepf|winterhaven|zoolights|mesa temple|mccormick|luminarias|riparian|glow on monroe',
   intro=["Arizona's Christmas weekends reach from the pines of Flagstaff to the old silver towns near the border, and we, Matt and Kelsey, would pick one corner of the state per day rather than try to see it all. The Phoenix, Scottsdale and Tucson guides keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.",
          "This weekend in the south, Tombstone holds three Christmas events on Saturday, December 12, ending with its light parade on Allen Street at 6 pm, Safford's Christmas in Toyland parade rolls at 6 on Main Street, and Douglas on Ice skates Friday to Sunday by donation. In the Valley, Tempe's boat parade and Peoria's tree lighting fill Saturday night."],
   around='Getting around: Arizona is a driving state. I-17 climbs from Phoenix to Flagstaff, I-10 runs southeast through Tucson toward Benson and Willcox, and SR 80 and SR 90 reach Tombstone, Bisbee and Sierra Vista; check mountain roads up north before you go.',
   stayP='We would pick a base by the part of the state we are visiting: Flagstaff for the north, Sierra Vista or Tombstone for Cochise County, and the Valley for everything around Phoenix.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-az'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Arizona', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('tucson') + '/this-weekend', 'Christmas events this weekend: Tucson', 'Our Tucson weekend list'],
                 [G.format('scottsdale') + '/this-weekend', 'Christmas events this weekend: Scottsdale', 'Our Scottsdale weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Arizona', 'Our Arizona state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Arizona event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Tucson's (413 impressions, 20 clicks at 8.3) and Scottsdale's (536, 17 at 8.5)
  // own weekend pages rank while this page is new, so their events stay on those pages, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/tucson-az", "/christmas-events/scottsdale-az"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/arizona-regions.md, docs/state-autopilot.md).
// Written by tools/regions/az/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AZ/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-az-this-weekend-map" }},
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
    state: "-az", stateName: "Arizona",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/az/reg_*.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('arizona', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-az.js'), 'w').write(js(k, c, st))
        print('wrote', k)
