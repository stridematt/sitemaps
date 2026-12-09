"""Writes worker/src/wk-cities/<key>-ca.js for the California region guides (Dec 9 2026, state autopilot pass 1,
Southern California). Run from the repo root: python3 tools/regions/ca/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/california-events/{}/best-christmas-activities'
STATE = '/christmas-events/california'
ALL = [('orange-county', 'Orange County'), ('long-beach', 'Long Beach and the South Bay'), ('san-gabriel-valley', 'Pasadena and the San Gabriel Valley'),
       ('inland-empire', 'Rancho Cucamonga and the Inland Empire'), ('north-county-san-diego', 'North County San Diego'),
       ('chula-vista', 'Chula Vista and East County'), ('ventura-county', 'Ventura County and Santa Barbara')]
ALL2 = [('east-bay', 'Oakland, Berkeley and the East Bay'), ('tri-valley', 'Walnut Creek, Concord and the Tri-Valley'), ('monterey-bay', 'Monterey Bay and Santa Cruz')]
CITY = {'east-bay': ('san-francisco', 'San Francisco'), 'tri-valley': ('san-francisco', 'San Francisco'), 'monterey-bay': ('san-jose', 'San Jose'),
        'orange-county': ('los-angeles', 'Los Angeles'), 'long-beach': ('los-angeles', 'Los Angeles'), 'san-gabriel-valley': ('los-angeles', 'Los Angeles'),
        'inland-empire': ('riverside', 'Riverside'), 'north-county-san-diego': ('san-diego', 'San Diego'), 'chula-vista': ('san-diego', 'San Diego'),
        'ventura-county': ('los-angeles', 'Los Angeles')}
TRAIN = ('/blog/christmas-train-ride-california', 'Christmas train rides in California', 'The Polar Express in Perris, Irvine Park Railroad and more')
TRAIN2 = ('/blog/christmas-train-ride-california', 'Christmas train rides in California', 'The Train of Lights in Niles Canyon, Santa Cruz and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."

C = {
 'orange-county': dict(seo='Orange County', short='Orange County', inName='Orange County', lat=33.70, lng=-117.83, r=0.3, hub='irvine-ca', metro='los-angeles',
   stay22=('33.6846', '-117.8265', 'Irvine, Orange County'), stayCity='Irvine, California', todoTerm='Orange County, California',
   areas=[('Central Orange County', 'irvine, newport, costa mesa, corona del mar, tustin, santa ana, lake forest, laguna hills, huntington'),
          ('North Orange County', 'anaheim, orange, fullerton, buena park, la habra, brea, cypress, stanton, garden grove, westminster, fountain valley, seal beach, los alamitos, whittier'),
          ('South Orange County', 'laguna, dana point, san juan capistrano, san clemente, mission viejo')],
   landmark=('Newport Beach Boat Parade', '118th newport beach christmas boat parade', 'Free to watch from Marina Park, December 16 to 20, from about 6:30 pm each night'),
   wk=('Huntington Harbour Boat Parade', 'huntington harbour boat parade'),
   demand='boat parade|hikari|nutcracker|christmas carol|sherman|muckenthaler|capistrano lights|sawdust|train of lights|oc zoo|cruise of lights',
   skip='irvine park|christmas train|european christmas market|nights of coastal lights|photos with santa at fashion island',
   intro=[WE + "Orange County, from Anaheim, Orange and Fullerton through Irvine, Newport and Huntington Beach down to Laguna, Dana Point and San Juan Capistrano." + CHK,
          "The harbors are the draw: the Huntington Harbour Boat Parade on December 12 and 13 and Newport's boat parade from December 16. For two of you, Merry and Bright Nights at Sherman Gardens is the easy pick. With the kids we would start at the OC Zoo on Saturday morning and end on the water."],
   around='Getting around: Orange County is a driving county. The 5 and the 405 run its length, and PCH links the beach towns from Seal Beach to Dana Point.',
   stayP='We would pick a base in Irvine, in the middle of the county. From there Newport Beach is a short drive south and Anaheim is up the 5.'),
 'long-beach': dict(seo='Long Beach', short='Long Beach', inName='Long Beach and the South Bay', lat=33.85, lng=-118.20, r=0.25, hub='long-beach-ca', metro='los-angeles',
   stay22=('33.7701', '-118.1937', 'Long Beach'), stayCity='Long Beach, California', todoTerm='Long Beach, California',
   areas=[('Long Beach and Lakewood', 'long beach, lakewood, paramount, norwalk, bellflower, pico rivera, la mirada, la habra'),
          ('The beach cities and Palos Verdes', 'hermosa, redondo, manhattan, torrance, lomita, palos verdes, san pedro, gardena, carson')],
   landmark=('Queen Mary Gingerbread Workshop', 'gingerbread house holiday workshop at the queen mary', 'Hourly afternoon sessions on December 19 and 20; tickets from $36.98'),
   wk=('Hermosa Beach Santa Stroll', 'california great santa stroll'),
   demand='queen mary|santa stroll|redondo pier|fireworks|nutcracker|christmas carol|bembridge|candlelight',
   skip='long beach tree lighting|belmont shore|santa takes flight|torrance memorial',
   intro=[WE + "Long Beach and the South Bay, from Long Beach and Lakewood to Hermosa, Redondo and Manhattan Beach, Palos Verdes and San Pedro." + CHK,
          "Saturday, December 12 is a beach day here: the free Santa Stroll in Hermosa at 9 am and the free concert on the Redondo pier in the afternoon. For two of you, A Christmas Carol in Long Beach is the easy pick. With the kids we would book the Queen Mary gingerbread workshop."],
   around='Getting around: the South Bay is a driving area. PCH links the beach cities, and the 405 and the 710 reach Long Beach. Metro\'s A Line runs into downtown Long Beach.',
   stayP='We would pick a base in downtown Long Beach, near the Queen Mary. From there the beach cities are a short drive west.'),
 'san-gabriel-valley': dict(seo='Pasadena', short='Pasadena', inName='Pasadena and the San Gabriel Valley', lat=34.10, lng=-117.95, r=0.25, hub='pasadena-ca', metro='los-angeles',
   stay22=('34.1478', '-118.1445', 'Pasadena'), stayCity='Pasadena, California', todoTerm='Pasadena, California',
   areas=[('Pasadena, Glendale and Arcadia', 'pasadena, glendale, arcadia, monterey park, la canada'),
          ('Claremont, La Verne and Pomona', 'claremont, la verne, pomona, covina, la puente')],
   landmark=('Claremont Luminaria Nights', 'luminaria nights', '$23 for adults, on Friday and Saturday evenings through December 19'),
   wk=('Pomona Holiday Parade', 'downtown pomona holiday parade'),
   demand='luminaria|pomona|dickens|nutcracker|living nativity|crescendo|one colorado',
   skip='pasadena christmas parade|glendale glitters|montrose|san gabriel tree lighting',
   intro=[WE + "Pasadena and the San Gabriel Valley, from Pasadena, Glendale and Arcadia out to Claremont, La Verne and Pomona." + CHK,
          "Pomona's free holiday parade on Saturday, December 12 is the big one, with the plaza open from 3 pm. For two of you, Luminaria Nights in Claremont is the easy pick. With the kids we would go to Santa's snacks and stories at One Colorado in Pasadena."],
   around='Getting around: the valley is a driving area. The 210 runs from Pasadena to Claremont, and Metro\'s A Line links Pasadena with downtown Los Angeles.',
   stayP='We would pick a base in Pasadena, near One Colorado. From there Glendale is a short drive west and Claremont is out the 210.'),
 'inland-empire': dict(seo='Inland Empire', short='Inland Empire', inName='Rancho Cucamonga and the Inland Empire', lat=34.10, lng=-117.50, r=0.35, hub='rancho-cucamonga-ca', metro='los-angeles',
   stay22=('34.1064', '-117.5931', 'Rancho Cucamonga, Inland Empire'), stayCity='Rancho Cucamonga, California', todoTerm='Rancho Cucamonga, California',
   areas=[('Rancho Cucamonga, Ontario and Chino', 'rancho cucamonga, ontario, upland, montclair, chino'),
          ('Fontana, San Bernardino and Redlands', 'fontana, rialto, colton, grand terrace, san bernardino, redlands, mentone, yucaipa'),
          ('The mountains', 'lake arrowhead, big bear, skyforest')],
   landmark=('Greenspot Farms Christmas Hayride', 'lighted christmas hayride', 'Free admission; the hayride is $20 for adults and $15 for children, every night through December 23'),
   wk=('Snow Much Fun Day in Rancho Cucamonga', 'snow much fun day'),
   demand='hayride|snow much fun|guasti|court street|festival of winter|lake arrowhead|boat parade|sing-along',
   skip='reindeer run|ontario christmas parade|victoria gardens',
   intro=[WE + "Rancho Cucamonga and the Inland Empire, from Rancho Cucamonga, Ontario and Chino to Fontana, San Bernardino and Redlands, with Lake Arrowhead up the hill." + CHK,
          "Saturday, December 12 is packed: the Reindeer Run in Ontario, Snow Much Fun Day in Rancho Cucamonga and Fontana's Festival of Winter. For two of you, the lighted hayride at Greenspot Farms is the easy pick. With the kids we would start with Mrs. Claus at Victoria Gardens."],
   around='Getting around: the Inland Empire is a driving region. The 10 and the 210 run east to west, and the 15 links Ontario with the mountains and the high desert.',
   stayP='We would pick a base in Rancho Cucamonga, near Victoria Gardens. From there Ontario is just south and Redlands is out the 10.'),
 'north-county-san-diego': dict(seo='Oceanside', short='North County', inName='North County San Diego', lat=33.13, lng=-117.20, r=0.3, hub='oceanside-ca', metro='san-diego',
   stay22=('33.1959', '-117.3795', 'Oceanside, North County'), stayCity='Oceanside, California', todoTerm='Oceanside, California',
   areas=[('Oceanside, Carlsbad and Vista', 'oceanside, carlsbad, vista, san marcos, fallbrook'),
          ('Del Mar, Solana Beach and Encinitas', 'del mar, solana beach, encinitas'),
          ('Escondido, Poway and Julian', 'escondido, poway, ramona, julian')],
   landmark=('Del Mar Coastal Christmas Lights', 'coastal christmas holiday light spectacular', 'Adults $27 and children 4 to 12 $22, on select nights through December 26'),
   wk=('Oceanside Harbor Parade of Lights', 'oceanside harbor parade of lights'),
   demand='parade of lights|coastal christmas|bethlehem walk|boat ride with santa|lakehouse|nutcracker|christmas carol|magee park|teddy bear tea',
   skip='christmas in the park|coaster holiday express|encinitas holiday parade|escondido christmas parade',
   intro=[WE + "North County San Diego, from Oceanside, Carlsbad and Vista down the coast to Del Mar, and inland to Escondido, Poway and Julian." + CHK,
          "Oceanside Harbor is the place to be on Saturday, December 12: Santa's boat rides from 11 am and the Parade of Lights from 7. For two of you, Coastal Christmas at the Del Mar Fairgrounds is the easy pick. With the whole family we would walk the Bethlehem Walk in Escondido."],
   around='Getting around: North County is a driving area. The 5 runs up the coast, the 15 inland through Escondido, and the Coaster and Sprinter trains link Oceanside with the coast and Escondido.',
   stayP='We would pick a base in Oceanside, near the harbor. From there Carlsbad is just south and Escondido is inland on the 78.'),
 'chula-vista': dict(seo='Chula Vista', short='Chula Vista', inName='Chula Vista and East County', lat=32.70, lng=-117.00, r=0.25, hub='chula-vista-ca', metro='san-diego',
   stay22=('32.6401', '-117.0842', 'Chula Vista'), stayCity='Chula Vista, California', todoTerm='Chula Vista, California',
   areas=[('Chula Vista, National City and Coronado', 'chula vista, national city, coronado, imperial beach'),
          ('El Cajon, La Mesa and Santee', 'el cajon, la mesa, santee, lakeside, spring valley, lemon grove')],
   landmark=('EastLake Light Show and Snowfall', 'dazzling holiday light show', 'Free; two 15-minute shows a night on select nights through December 20'),
   wk=('Santee Lakes Water Lantern Festival', 'water lantern festival'),
   demand='light show|hotel del coronado|lantern|holiday in the village|posada|construction christmas|nutcracker|medieval|candyland',
   skip='gaylord|charlie brown christmas|lightshow spectacular|starlight circle',
   intro=[WE + "Chula Vista and East County, from Chula Vista, National City and Coronado on the bay to El Cajon, La Mesa, Santee and Lakeside." + CHK,
          "Saturday, December 12 is the busy day: a free Posada at Chula Vista Center, Holiday in the Village in La Mesa and the Water Lantern Festival at Santee Lakes. For two of you, the lanterns are the easy pick. With the kids we would end at the free light show and snowfall at Village Walk in EastLake."],
   around='Getting around: this is a driving area. The 805 and the 5 run south through Chula Vista, the 8 heads east to La Mesa and El Cajon, and the trolley links Chula Vista and El Cajon with downtown San Diego.',
   stayP='We would pick a base in Chula Vista, near EastLake. From there Coronado is across the bay and El Cajon is up the 125.'),
 'ventura-county': dict(seo='Ventura County', short='Ventura County', inName='Ventura County and Santa Barbara', lat=34.30, lng=-119.10, r=0.4, hub='oxnard-ca', metro='los-angeles',
   stay22=('34.1975', '-119.1771', 'Oxnard, Ventura County'), stayCity='Ventura, California', todoTerm='Ventura County, California',
   areas=[('Oxnard, Ventura and Camarillo', 'oxnard, ventura, camarillo'),
          ('Thousand Oaks, Moorpark and Simi Valley', 'thousand oaks, westlake, moorpark, simi valley'),
          ('Santa Barbara and Goleta', 'santa barbara, goleta, santa maria')],
   landmark=('Oxnard Parade of Lights', '60th annual parade of lights', 'Saturday, December 12, with the holiday market from noon to 9 pm and free pictures with Santa'),
   wk=('Santa Barbara Parade of Lights', 'santa barbara parade of lights'),
   demand='parade|wild lights|illumanature|christmas on the farm|bethlehem|festival of trains|gingerbread|christmas carol|familyfest',
   skip='christmas tree lane|photos with santa at the collection|caring santa',
   intro=[WE + "Ventura County and Santa Barbara, from Oxnard, Ventura and Camarillo to Thousand Oaks, Moorpark and Simi Valley, with Santa Barbara up the 101." + CHK,
          "Saturday, December 12 has two parades: Camarillo's in the morning and Oxnard's 60th Parade of Lights with its holiday market. For two of you, Wild Lights in Moorpark is the easy pick. On Sunday we would drive up to Santa Barbara for its Parade of Lights."],
   around='Getting around: Ventura County is a driving county. The 101 runs from Thousand Oaks through Camarillo and Ventura to Santa Barbara, and the 118 links Moorpark and Simi Valley.',
   stayP='We would pick a base in Ventura, near the harbor. From there Oxnard is just south and Santa Barbara is up the 101.'),
 # pass 2 (Bay Area and the coast)
 'east-bay': dict(seo='East Bay', short='East Bay', inName='Oakland, Berkeley and the East Bay', lat=37.80, lng=-122.25, r=0.25, hub='oakland-ca', metro='san-francisco',
   stay22=('37.8044', '-122.2712', 'Oakland, East Bay'), stayCity='Oakland, California', todoTerm='Oakland, California',
   areas=[('Oakland, Berkeley and Alameda', 'oakland, berkeley, alameda, albany, emeryville, piedmont'),
          ('San Leandro to Fremont', 'san leandro, castro valley, hayward, union city, newark, fremont'),
          ('Richmond and the north shore', 'richmond, san pablo, pinole, hercules, el cerrito')],
   landmark=('Tilden Steam Train', 'tilden steam train', '$5 per ride, on the dates on its card through January 1'),
   wk=('Selfies with Santa', 'selfies with santa'),
   demand='tilden|hornet|fairy winterland|chabot|lawrence hall|santa stroll|santa on solano|revels|nutcracker|snow day',
   skip='train of lights|niles canyon',
   intro=[WE + "Oakland, Berkeley and the East Bay, from Richmond and Berkeley through Oakland and Alameda down to Hayward and Fremont." + CHK,
          "Saturday, December 12 is an Oakland day: free selfies with Santa at Jack London Square and the Laurel Santa Stroll, both noon to 4. For two of you, Midwinter Revels in Hayward is the easy pick. With the kids we would ride the little Tilden steam train in the Berkeley hills, $5 a ride."],
   around='Getting around: BART runs through Richmond, Berkeley, Oakland, San Leandro, Hayward and Fremont, and the ferry links Alameda and Oakland with San Francisco. The Tilden train is a drive up into the hills.',
   stayP='We would pick a base in Oakland near Jack London Square. From there Berkeley is a short BART ride north and Alameda is across the estuary.'),
 'tri-valley': dict(seo='Walnut Creek', short='Walnut Creek', inName='Walnut Creek, Concord and the Tri-Valley', lat=37.85, lng=-121.98, r=0.3, hub='walnut-creek-ca', metro='san-francisco',
   stay22=('37.9101', '-122.0652', 'Walnut Creek'), stayCity='Walnut Creek, California', todoTerm='Walnut Creek, California',
   areas=[('Walnut Creek, Lafayette and Concord', 'walnut creek, lafayette, moraga, orinda, concord, pleasant hill, martinez, alamo'),
          ('Danville, San Ramon and Dublin', 'danville, san ramon, dublin, blackhawk'),
          ('Pleasanton and Livermore', 'pleasanton, livermore'),
          ('Pittsburg and Antioch', 'pittsburg, antioch, oakley, brentwood')],
   landmark=('Garden of D\'Lights', "garden of d.{0,8}lights", 'Select evenings through January 1; adults $29 to $35'),
   wk=('Santa\'s Jolly Landing', 'jolly landing'),
   demand='garden of d|walnut creek on ice|yamaguchi|christmas carol|blackhawk|holidays in the valley|jolly landing|yuletide|nutcracker|donuts with santa',
   skip='wonder of lights|magic of lights|concord pavilion',
   intro=[WE + "Walnut Creek, Concord and the Tri-Valley, from Concord, Walnut Creek and Lafayette through Danville and San Ramon to Dublin, Pleasanton and Livermore." + CHK,
          "On Saturday, December 12 Santa lands by helicopter at Buchanan Field in Concord at 10 am, weather permitting, and Livermore has donuts with Santa that morning. For two of you, the Garden of D'Lights and A Christmas Carol in Walnut Creek are the easy pick. With the kids we would skate at Walnut Creek on Ice."],
   around='Getting around: this is a driving area. The 680 runs from Concord through Walnut Creek and Danville to Dublin, and the 580 links Dublin, Pleasanton and Livermore. BART reaches Walnut Creek, Concord and Dublin.',
   stayP='We would pick a base in Walnut Creek, near Civic Park. From there Concord is a short drive north and Danville is down the 680.'),
 'monterey-bay': dict(seo='Monterey', short='Monterey', inName='Monterey Bay and Santa Cruz', lat=36.75, lng=-121.85, r=0.35, hub='monterey-ca', metro='monterey',
   stay22=('36.6002', '-121.8947', 'Monterey'), stayCity='Monterey, California', todoTerm='Monterey, California',
   areas=[('Monterey, Pacific Grove and Carmel', 'monterey, pacific grove, carmel, pebble beach, seaside, marina'),
          ('Salinas', 'salinas'),
          ('Santa Cruz and Aptos', 'santa cruz, aptos, capitola, scotts valley'),
          ('Watsonville to Gilroy', 'watsonville, gilroy, morgan hill, hollister')],
   landmark=('Winter Wonderfest', 'winter wonderfest', 'Select nights through December 27, 5 to 9 pm; adults $27.50 in advance'),
   wk=('Christmas on the Wharf', 'christmas on the wharf'),
   demand='wonderfest|skating by the bay|adobes|wharf|candy cane lane|nutcracker|toy trains|sparky|first night|asilomar',
   skip='salinas parade of lights|polar express|holiday lights train',
   intro=[WE + "Monterey Bay and Santa Cruz, from Santa Cruz and Aptos around the bay to Monterey, Pacific Grove and Carmel, with Salinas, Watsonville and Gilroy inland." + CHK,
          "Saturday, December 12 is a wharf day: Winter on the Wharf in Santa Cruz from 2 to 5 pm, then Christmas on the Wharf in Monterey, both free. For two of you, Christmas in the Adobes on December 11 and 12 is the easy pick. With the kids we would skate at Ice Skating by the Bay."],
   around='Getting around: the bay is a driving area. Highway 1 links Santa Cruz, Aptos, Watsonville and Monterey, and the 101 runs inland through Gilroy and Salinas.',
   stayP='We would pick a base in Monterey, near the wharf. From there Pacific Grove and Carmel are a short drive and Santa Cruz is about an hour up Highway 1.'),
}

def js(k, c):
    guide = G.format(k); base = f'/christmas-events/{k}-ca'
    cs, cn = CITY[k]
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
             [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
    grp = ALL2 if k in dict(ALL2) else ALL
    links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in grp if x != k][:4]
    links += [list(TRAIN2 if k in dict(ALL2) else TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in (c2.split(',') if ',' in c2 else c2.split()))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ca-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "region",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-ca", stateName: "California",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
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
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    import sys
    only = sys.argv[1:]
    for k, c in C.items():
        if only and k not in only: continue
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ca.js'), 'w').write(js(k, c))
        print('wrote', k)
