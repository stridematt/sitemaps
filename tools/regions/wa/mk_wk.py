"""Writes worker/src/wk-cities/<key>-wa.js for the Washington guides (Dec 9 2026, state autopilot; docs/washington-regions.md).
Run from anywhere: python3 tools/regions/wa/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/washington-events/{}/best-christmas-activities'
STATE = '/washington-events/best-christmas-activities'
ALL = [('eastside', 'Bellevue and the Eastside'), ('north-sound', 'Everett and the North Sound'), ('south-king-county', 'Kent and South King County'),
       ('central-washington', 'Leavenworth and Central Washington')]
CITY = {'eastside': ('seattle', 'Seattle'), 'north-sound': ('seattle', 'Seattle'), 'south-king-county': ('tacoma', 'Tacoma'), 'central-washington': ('seattle', 'Seattle')}
TRAIN = ('/blog/christmas-train-ride-washington', 'Christmas train rides in Washington', 'The Polar Express in Chehalis, Steam Into Christmas in Elbe and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."
TODO = 'A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'eastside': dict(seo='Bellevue', short='the Eastside', inName='Bellevue and the Eastside', lat=47.62, lng=-122.15, r=0.3, hub='bellevue-wa', metro='seattle',
   stay22=('47.6101', '-122.2015', 'Bellevue, Eastside'), stayCity='Bellevue, Washington', todoTerm='Bellevue, Washington',
   areas=[('Bellevue and Mercer Island', 'bellevue, mercer island'), ('Redmond, Kirkland and the north end', 'redmond, kirkland, bothell, woodinville, kenmore'),
          ('Issaquah and the Snoqualmie Valley', 'issaquah, sammamish, snoqualmie, north bend, fall city')],
   landmark=('Snowflake Lane in Bellevue', 'snowflake lane', 'Free, nightly at 7 pm through December 24 on Bellevue Way, with free parking in The Bellevue Collection garages'),
   wk=('Woodinville Light Parade', 'woodinville christmas light parade'),
   demand='snowflake lane|garden d|redmond lights|light parade|nativity|feriton|bothell landing|reindeer|nutcracker|ice rink|holiday express',
   skip='north pole limited|yuletide express|issaquah reindeer festival|kirkland winterfest|redmond christmas parade',
   intro=[WE + "Bellevue and the Eastside, from Bellevue and Mercer Island to Redmond, Kirkland, Bothell and Woodinville, and out through Issaquah to Snoqualmie and North Bend." + CHK,
          "The evenings are the draw here: Snowflake Lane's parade on Bellevue Way every night at 7 and Garden d'Lights at the Bellevue Botanical Garden, where kids 10 and under are free. On Sunday, December 13, Woodinville sends more than 150 lit vehicles through town from 6 pm, and the Bellevue Festival of the Nativity has its last day."],
   around='Getting around: the Eastside is a driving area. I-405 runs north and south through Bellevue, Kirkland and Bothell, and I-90 heads east past Issaquah to Snoqualmie and North Bend.',
   stayP='We would pick a base in downtown Bellevue, near Snowflake Lane. From there Redmond and Kirkland are a short drive north and Issaquah is out I-90.'),
 'north-sound': dict(seo='Everett', short='North Sound', inName='Everett and the North Sound', lat=47.95, lng=-122.2, r=0.4, hub='everett-wa', metro='seattle',
   stay22=('47.9790', '-122.2021', 'Everett, North Sound'), stayCity='Everett, Washington', todoTerm='Everett, Washington',
   areas=[('Everett and Mukilteo', 'everett, mukilteo'), ('Edmonds, Lynnwood and Mill Creek', 'edmonds, lynnwood, mill creek, mountlake terrace'),
          ('Snohomish, Lake Stevens and Monroe', 'snohomish, lake stevens, monroe'), ('Arlington, Marysville and Whidbey', 'arlington, marysville, oak harbor, stanwood, bellingham')],
   landmark=('Holiday Hooves reindeer in Everett', 'holiday hooves', 'Free; live reindeer on the Port of Everett waterfront, December 13 to 24'),
   wk=('Arlington Nativity Festival', 'arlington nativity festival'),
   demand='holiday hooves|winter to imagine|deck the boughs|nativity|carousel|dairyland|santa in the shops|nutcracker|mukilteo holiday lights|winterfest|cliffside',
   skip='trail lights|cedar springs|edmonds tree lighting|marysville|light up monroe|snohomish tree lighting',
   intro=[WE + "Everett and the North Sound, from Edmonds, Lynnwood and Mill Creek to Everett and Mukilteo, up the valley to Snohomish, Lake Stevens and Monroe, and north to Arlington and Oak Harbor." + CHK,
          "This weekend the Arlington Nativity Festival shows more than 500 nativity sets for free, and the free carousel and Ferris wheel by Legion Park have their last days. On Sunday, December 13, live reindeer arrive at the Port of Everett, and snow falls indoors every afternoon at Imagine Children's Museum."],
   around='Getting around: the North Sound is a driving area. I-5 runs from Lynnwood through Everett and Marysville to Arlington, and Highway 2 heads east to Snohomish and Monroe.',
   stayP='We would pick a base in downtown Everett, near the Port. From there Edmonds is a short drive south and Snohomish is east on Highway 2.'),
 'south-king-county': dict(seo='Kent', short='Kent area', inName='Kent and South King County', lat=47.40, lng=-122.2, r=0.25, hub='kent-wa', metro='seattle',
   stay22=('47.3809', '-122.2348', 'Kent, South King County'), stayCity='Kent, Washington', todoTerm='Kent, Washington',
   areas=[('Renton', 'renton'), ('Kent, Covington and Maple Valley', 'kent, covington, maple valley'), ('Auburn and Des Moines', 'auburn, des moines')],
   landmark=('Clam Lights in Renton', 'clam lights', 'Free, lit nightly from 4 to 9 pm through January 3 at Gene Coulon Memorial Beach Park'),
   wk=('Battle of the Badges', 'battle of the badges'),
   demand='clam lights|battle of the badges|santa house|gingerbread|nutcracker|carpinito|yeti|holiday engine|breakfast with santa|lights out swim',
   skip='the santa house at kent station|auburn.*parade|renton tree lighting|maple valley',
   intro=[WE + "Kent and South King County, from Renton and Des Moines to Kent, Covington and Maple Valley, and down to Auburn." + CHK,
          "Saturday, December 12 is the big day: free Santa photos at the Renton Civic Theatre in the afternoon, Battle of the Badges lighting up Renton Technical College from 5:30, and Evergreen City Ballet's Nutcracker in Auburn. Clam Lights at Coulon Park is lit every night, free."],
   around='Getting around: South King County is a driving area. Highway 167 runs from Renton through Kent to Auburn, and Highway 18 links Auburn with Covington and Maple Valley.',
   stayP='We would pick a base in Kent, near Kent Station. From there Renton is a short drive north and Auburn is just south on 167.'),
 'central-washington': dict(seo='Leavenworth', short='Leavenworth', inName='Leavenworth and Central Washington', lat=46.9, lng=-120.3, r=1, hub='leavenworth-wa', metro='seattle',
   stay22=('47.5962', '-120.6615', 'Leavenworth, Central Washington'), stayCity='Leavenworth, Washington', todoTerm='Leavenworth, Washington',
   areas=[('Leavenworth and Wenatchee', 'leavenworth, cashmere, wenatchee, east wenatchee'), ('Yakima Valley', 'yakima, union gap, selah, tieton, naches, toppenish'),
          ('The Tri-Cities', 'richland, kennewick, pasco, benton city')],
   landmark=('Christmastown at the Festhalle', 'christmastown at the festhalle', 'Free entry; crafts, letters to Santa and story time at 1 and 3 pm, every day through December 24'),
   wk=('Leavenworth Village Voices', 'leavenworth village voices'),
   demand='christmastown|festhalle|gazebo|village voices|light fest|toy train|holiday lights extravaganza|lighted christmas parade|nutcracker|winterfest|cruise',
   skip='village of lights|christmas train|polar express|selah|yakima lighted',
   intro=[WE + "Leavenworth and Central Washington, from Leavenworth and Wenatchee over the mountains to the Yakima Valley and the Tri-Cities." + CHK,
          "In Leavenworth, Christmastown runs every day with free music at the gazebo, Santa and Mrs. Claus, and crafts in the Festhalle, and Village Voices sings at 2 and 7 pm on Saturday, December 12. In the Yakima Valley, Toy Train Christmas fills the Toppenish depot both days, and Union Gap's lighted parade steps off at 6 pm on Sunday."],
   around='Getting around: Central Washington is a driving region. Highway 2 crosses Stevens Pass to Leavenworth and Wenatchee, and I-82 links Yakima with the Tri-Cities.',
   stayP='We would pick a base in Leavenworth for Christmastown. Wenatchee is down the valley, and Yakima and the Tri-Cities are a separate trip.'),
}
SPOOL = ['/christmas-events/seattle-wa', '/christmas-events/tacoma-wa'] + [f'/christmas-events/{k}-wa' for k, _ in ALL]
S = dict(seo='Washington', short='Washington', inName='Washington', lat=47.3, lng=-120.8, r=1, hub='spokane-wa', metro='seattle',
   stay22=('47.0379', '-122.9007', 'Olympia, Washington'), stayCity='Olympia, Washington', todoTerm='Washington',
   areas=[('Seattle, Tacoma and the Sound', 'seattle, tacoma, bellevue, redmond, kirkland, bothell, woodinville, kenmore, issaquah, sammamish, mercer island, snoqualmie, north bend, everett, edmonds, lynnwood, mill creek, mukilteo, snohomish, lake stevens, monroe, arlington, marysville, oak harbor, renton, kent, auburn, covington, maple valley, des moines, shoreline, burien, tukwila, seatac, puyallup, lakewood, federal way, bonney lake, gig harbor, spanaway, eatonville, fife, sumner, orting, fircrest, university place, stanwood, tulalip'),
          ('Olympia and Southwest Washington', 'olympia, lacey, tumwater, yelm, vancouver, camas, washougal, battle ground, ridgefield, la center, yacolt, longview'),
          ('Central Washington', 'leavenworth, cashmere, wenatchee, yakima, union gap, selah, tieton, naches, toppenish, richland, kennewick, pasco, benton city'),
          ('Spokane and the Inland Northwest', 'spokane, liberty lake, coeur')],
   landmark=('Christmas Tree Elegance in Spokane', 'christmas tree elegance', 'Decorated trees on the second level of River Park Square, December 1 to 13; raffle tickets $1'),
   wk=('Ballet Northwest Nutcracker', 'the nutcracker by ballet northwest'),
   demand='christmas tree elegance|snowfest|nutcracker|holidays in the hills|elf the musical|hot cocoa trail|holiday village|brrrzaar|elf in concert',
   skip='christmas ships|kendall yards|orchard park|river park square|carriage rides|snowflake lane|garden d|holiday hooves|clam lights|christmastown|village of lights|light fest|toy train',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for all of Washington: every Christmas event on our Washington guides this weekend, from Seattle, Tacoma and the Eastside to Olympia, Vancouver, Leavenworth and Spokane." + CHK,
          "The state is a long drive end to end, so we would pick one area a day. In Spokane, Snowfest takes over downtown on Saturday, December 12, with the Great Snow Summoning. In Olympia, Ballet Northwest dances The Nutcracker both days, and in Washougal, Holidays in the Hills is a mile of lights from your own car."],
   around='Getting around: Washington is a driving state outside Seattle. I-5 runs from Vancouver through Olympia, Tacoma and Seattle to Everett, I-90 crosses the Cascades to Spokane, and Highway 2 reaches Leavenworth.',
   stayP='We would pick a base by the part of the state we are visiting. Olympia sits between Seattle and Vancouver on I-5; Spokane is its own trip.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-wa'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Washington', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('seattle'), 'Christmas events in Seattle', 'Our Seattle city guide'], [G.format('tacoma'), 'Christmas events in Tacoma', 'Our Tacoma city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Washington', 'Our Washington state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 9 2026 (state autopilot): the state weekend page counts every Washington event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  pool: {json.dumps(SPOOL)},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-wa-this-weekend-map" }},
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
    state: "-wa", stateName: "Washington",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('washington', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-wa.js'), 'w').write(js(k, c, st))
        print('wrote', k)
