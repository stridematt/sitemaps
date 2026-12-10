"""Writes worker/src/wk-cities/<key>-tx.js for the Texas guides built in the finish (Dec 10 2026; docs/texas-regions.md), from
pass 1's tools/regions/tx/mk_wk.py, with a state variant (pool, poolTop, wkLeave) like ohio-oh.js. Weekend intros are written
for each place (no stock opener). Run from anywhere: python3 tools/regions/tx/fin/mk_wk2.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))
G = '/texas-events/{}/best-christmas-activities'
STATE_GUIDE = '/texas-events/best-christmas-activities'
OLD_STATE = '/christmas-events/texas'   # wk-cities "state" is the old state page, never the state guide (Missouri learning)
NAMES = {'woodlands-katy': 'The Woodlands, Katy and Spring', 'galveston-pearland': 'Galveston, Pearland and Sugar Land',
         'round-rock-georgetown': 'Round Rock, Georgetown and Cedar Park', 'new-braunfels-san-marcos': 'New Braunfels, San Marcos and Boerne',
         'waco-killeen': 'Waco, Temple and Killeen'}
CITY = {'woodlands-katy': ('houston', 'Houston'), 'galveston-pearland': ('houston', 'Houston'), 'round-rock-georgetown': ('austin', 'Austin'),
        'new-braunfels-san-marcos': ('san-antonio', 'San Antonio'), 'waco-killeen': ('austin', 'Austin')}
TRAIN = ('/blog/christmas-train-ride-texas', 'Christmas train rides in Texas', "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more")
TODO = 'A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'woodlands-katy': dict(seo='The Woodlands', short='Woodlands', lat=30.10, lng=-95.55, r=0.4, hub='the-woodlands-tx', metro='houston',
   stay22=('30.1658', '-95.4613', 'The Woodlands'), stayCity='The Woodlands, Texas',
   areas=[('The Woodlands, Spring and Tomball', 'the woodlands|spring|tomball'), ('Conroe, Montgomery and Magnolia', 'conroe|montgomery|magnolia'),
          ('Humble and Atascocita', 'humble|atascocita|kingwood'), ('Katy and Cypress', 'katy|cypress|fulshear')],
   landmark=('Holiday on The Waterway', 'holiday on the waterway', 'Nightly from November 21 to January 3, with free fireworks on December Friday nights'),
   wk=('Tomball German Christmas Market', 'tomball german christmas market'),
   demand='waterway|market street|tomball|light park|candlelight|tubachristmas|christmas at the park|old time christmas tree farm|sensory santa',
   skip='humble christmas parade|parade of lights|polar express',
   intro=["North of Houston the Christmas weekends happen outside, on the Waterway, on Market Street and in Tomball's old downtown, and Matt and Kelsey sorted them by town for families who would rather not cross the whole metro twice. We checked each one on its host's own page, then laid out Saturday and Sunday by area with start times, prices and the forecast.",
          "Tomball's German Christmas Market fills downtown Friday night through Sunday afternoon, free to walk in. Montgomery has its parade, Kressmas and the candlelight home tour all on Saturday, and Katy has TubaChristmas and Christmas at The Park. The Waterway lights in The Woodlands and both Light Parks in Spring and Katy run every evening, so any night works for those."],
   around='Getting around: this is a driving area. I-45 runs north from Houston past Spring and The Woodlands to Conroe, the Grand Parkway (99) links Katy, Cypress and Spring, and Highway 249 heads up to Tomball and Magnolia.',
   stayP='We would pick a base in The Woodlands, near the Waterway. Tomball is twenty minutes west, Conroe twenty minutes north, and Katy is down the Grand Parkway.'),
 'galveston-pearland': dict(seo='Galveston', short='Galveston', lat=29.45, lng=-95.25, r=0.45, hub='galveston-tx', metro='houston',
   stay22=('29.3013', '-94.7977', 'Galveston'), stayCity='Galveston, Texas',
   areas=[('Galveston', 'galveston'), ('Clear Lake, Kemah and League City', 'kemah|league city|webster|dickinson|texas city|friendswood'),
          ('Pearland, Pasadena and the Bay', 'pearland|pasadena|deer park|la porte|baytown'), ('Sugar Land, Richmond and Rosenberg', 'sugar land|stafford|richmond|rosenberg|missouri city'),
          ('Lake Jackson', 'lake jackson|alvin|angleton')],
   landmark=('Moody Gardens Lights', 'holiday in the gardens', 'Daily from November 21 to January 2; the lights trail opens at dusk'),
   wk=('Clear Lake Christmas Boat Parade', 'christmas boat parade on clear lake'),
   demand='holiday in the gardens|boat parade|galveston christmas parade|jingle on the boardwalk|festival of lights|holiday lights|holiday hangout|tour de lites|george ranch',
   skip='polar express|tree lighting and holiday nights|pearland christmas parade',
   intro=["South of Houston the weekend lives near the water, from Galveston Island to Clear Lake and the ship channel towns, and Matt and Kelsey put it in order for parents choosing one side of the bay. Every event here was read on its organizer's own page, and Saturday and Sunday come laid out by area with start times, prices and the forecast.",
          "Saturday, December 12 is the big night on the coast: the Christmas Boat Parade sails Clear Lake toward Kemah at 6 pm and the Galveston Christmas Parade rolls at 6:30. Earlier that day there is Santa in Friendswood and S'mores with Santa at George Ranch. Moody Gardens, the Dickinson Festival of Lights and Baytown's Holiday Hangout are open most evenings for a quieter night."],
   around='Getting around: I-45 runs from Houston past League City to Galveston, Highway 146 follows the bay through Kemah, La Porte and Baytown, Highway 288 heads to Pearland and Lake Jackson, and the 59 runs out to Sugar Land and Rosenberg.',
   stayP='We would pick a base in Galveston for the island and Moody Gardens, or in League City to sit between the coast and Pearland.'),
 'round-rock-georgetown': dict(seo='Round Rock', short='Round Rock', lat=30.55, lng=-97.75, r=0.35, hub='round-rock-tx', metro='austin',
   stay22=('30.5083', '-97.6789', 'Round Rock'), stayCity='Round Rock, Texas',
   areas=[('Round Rock and Pflugerville', 'round rock|pflugerville|manor'), ('Georgetown and Hutto', 'georgetown|hutto'),
          ('Cedar Park and Leander', 'cedar park|leander'), ('Lakeway', 'lakeway|bee cave')],
   landmark=('Dell Diamond Light Park', 'the light park at dell diamond', 'Nightly from November 6 to January 3, priced by the car'),
   wk=("Trail of Cheer", "trail of cheer"),
   demand='light park|trail of cheer|carriage rides|sweet eats|sky trail|light up your night|drone show|candlelight christmas|trail of lights|jingle house',
   skip='bass pro|lighting of the square|tree lighting|light up the lake|pfestival',
   intro=["North of Austin the weekend splits between ballpark lights, a free indoor trail and two old courthouse squares, and Matt and Kelsey sorted it town by town for families who live up the 183 or along I-35. We read every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "Saturday, December 12 is full: Holiday in the Park at Cat Hollow in Round Rock, the donkeys at Berry Springs Park in Georgetown, a stocking craft at the Hutto library and the Fritz Park market with its drone show. On Sunday the Lakeway Nutcracker and the Cedar Park homecoming concert are both free. The Light Park and the Trail of Cheer are open every night."],
   around='Getting around: this is a driving area. I-35 runs north from Austin through Round Rock to Georgetown, the 183 and the 183A Toll go up to Cedar Park and Leander, the 130 Toll links Pflugerville and Hutto, and Lakeway is out Highway 71 or RM 620.',
   stayP='We would pick a base in Round Rock, near Dell Diamond. Georgetown is fifteen minutes up I-35 and Cedar Park is twenty minutes west.'),
 'new-braunfels-san-marcos': dict(seo='New Braunfels', short='New Braunfels', lat=29.75, lng=-98.10, r=0.5, hub='new-braunfels-tx', metro='san-antonio',
   stay22=('29.7030', '-98.1245', 'New Braunfels'), stayCity='New Braunfels, Texas',
   areas=[('New Braunfels, Gruene and Canyon Lake', 'new braunfels|gruene|canyon lake|sattler'), ('San Marcos, Kyle and Buda', 'san marcos|kyle|buda'),
          ('Seguin, Schertz and Cibolo', 'seguin|schertz|cibolo|universal city|converse'), ('Boerne and Helotes', 'boerne|helotes')],
   landmark=('Gruene Ice Rink', 'gruene ice rink', 'Open to January 4; $18 a skater, skates included'),
   wk=('Boerne Kinder Fest', 'kinder fest'),
   demand="santa.{1,7}s ranch|gruene ice|sights .{1,6} sounds|jones christmas ranch|northern lights|old west christmas|sundrop springs|kinder fest|bethlehem|helotes",
   skip='buda holiday lights|wassail|cowboy kringle|sip .n stroll|budafest',
   intro=["Between Austin and San Antonio the Christmas weekend runs down I-35 from Buda to Seguin and out into Boerne, and Matt and Kelsey grouped it by stretch of road so a family can stay on their side of the Hill Country. Each event was read on the organizer's own page, then Saturday and Sunday were set out by area with start times, prices and the forecast.",
          "Saturday, December 12 is the last night of Sights and Sounds in San Marcos and the night of the Helotes parade, with Boerne's Santa scavenger hunt on the Hill Country Mile all day. Fischer Park in New Braunfels has Santa's Holiday Garden and an Elf movie. Santa's Ranch, Northern Lights in Seguin and the Jones CHRISTmas Ranch are open every evening."],
   around='Getting around: this is a driving area. I-35 links Buda, Kyle, San Marcos, New Braunfels and Schertz, the I-10 runs east to Seguin and northwest to Boerne, and Canyon Lake is up Highway 306 from New Braunfels.',
   stayP='We would pick a base in New Braunfels, near Gruene. San Marcos is twenty minutes north, Seguin twenty minutes east, and Boerne about forty minutes west.'),
 'waco-killeen': dict(seo='Waco', short='Waco', lat=31.30, lng=-97.40, r=0.5, hub='waco-tx', metro='austin',
   stay22=('31.5493', '-97.1467', 'Waco'), stayCity='Waco, Texas',
   areas=[('Waco, Woodway and Hewitt', 'waco|woodway|hewitt|mcgregor'), ('Salado and Temple', 'salado|temple|belton'),
          ('Killeen and Harker Heights', 'killeen|harker heights|nolanville|fort hood|copperas cove|gatesville'), ('Lampasas and Cameron', 'lampasas|cameron')],
   landmark=('Wild Lights at the Cameron Park Zoo', 'wild lights', 'Nightly from November 27 to December 30; last entry 8 pm'),
   wk=('Waco Christmas at the Silos', 'christmas at the silos'),
   demand='wild lights|silos|rink on the rails|christmas stroll|critters|mayborn|nutcracker|santa switch|christmas in mcgregor|carol',
   skip='nature in lights|trail of lights at tablerock|christmas parade|wonderland',
   intro=["Central Texas sits along one road, so Matt and Kelsey arranged this weekend from Waco south through Salado and Temple to Killeen and Harker Heights, for families who plan around I-35 traffic. We read each event on its host's own page and set Saturday and Sunday out by area with start times, prices and the forecast.",
          "Saturday, December 12 packs it in: Family Day at Art Center Waco, Christmas at the Mayborn, the Salado Christmas Stroll on Main Street, the Gatesville parade in the morning and Killeen's 63rd parade at 6 pm. Temple's Nutcracker has a matinee and an evening show. Wild Lights at the zoo and Rink on the Rails in Temple are open every night."],
   around='Getting around: I-35 runs from Waco through Salado and Temple toward Austin, and Highway 190 heads west from Temple and Belton to Harker Heights, Killeen and Fort Hood.',
   stayP='We would pick a base in Waco near the river, or in Temple to sit between Waco and Killeen.'),
}

STATE = dict(seo='Texas', short='Texas', lat=31.0, lng=-99.0, r=1, hub='san-angelo-tx', metro='austin',
   stay22=('31.4638', '-100.4370', 'San Angelo, Texas'), stayCity='San Angelo, Texas',
   areas=[('West Texas', 'san angelo|abilene|clyde|midland|odessa|lubbock|amarillo|wichita falls|burkburnett|el paso'),
          ('North and East Texas', 'denison|sherman|tyler|longview|marshall|nacogdoches|huntsville|bryan|college station|dallas|fort worth|plano|grapevine|grand prairie|frisco|addison|waco'),
          ('Gulf Coast', 'beaumont|port arthur|orange|sabine pass|victoria|rockport|portland|port aransas|corpus christi|galveston|houston|the woodlands'),
          ('South Texas', 'mcallen|pharr|brownsville|harlingen|la feria|south padre|laredo|kingsville|san antonio|new braunfels|austin|round rock')],
   landmark=('San Angelo Concho Christmas Celebration', 'concho christmas celebration', 'A 2.5-mile drive along the Concho River, nightly December 5 to 31'),
   wk=('Odessa Starbright Village', 'starbright village at mckinney park'),
   demand='concho|starbright|christmas at the farm|abilene zoo|fantasy of lights|bright|denison on ice|south pole|christmas on the beach|wonderland of lights|tree forest',
   skip='christmas in the park lights on|nutcracker at tyler|carol of lights|gaylord|prairie lights|light park|vitruvian|holiday in the gardens|market street|santa.{1,7}s ranch|wild lights|silos|parade',
   intro=["Texas is too big for one weekend, so Matt and Kelsey built this page as the whole-state view: the 50 biggest Christmas events on this Saturday and Sunday from every Texas guide, then the towns between the cities, from San Angelo and Odessa to Tyler, Rockport and McAllen. We checked every event on its host's own page.",
          "Out west, San Angelo's Concho River drive and Odessa's Starbright Village are lit every night, and Christmas at the Farm near Abilene is open Friday to Sunday. In East Texas, Tyler has A Pineywoods Christmas and its Nutcracker, and down on the coast Rockport's beach lights run nightly. The Dallas, Austin and region guides each have a weekend page with every event there."],
   around='Getting around: Texas is a driving state. I-35 links San Antonio, Austin, Waco and Dallas, I-10 crosses from El Paso through San Antonio and Houston to Beaumont, I-20 runs from Midland and Odessa through Abilene to Tyler and Longview, and Highway 77 heads south to the Valley.',
   stayP='We would pick a base by the corner of the state we are visiting: San Angelo or Abilene in West Texas, Tyler in East Texas, Rockport on the coast or McAllen in the Valley.')
POOL = ['dallas', 'fort-worth', 'plano', 'houston', 'austin', 'san-antonio', 'mid-cities', 'frisco-mckinney', 'denton-lewisville', 'rockwall-garland',
        'waxahachie-cedar-hill'] + list(NAMES)
# The San Antonio and Houston weekend pages rank on their own (Search Console, 28 days to Dec 10: San Antonio 1,140 impressions and
# 55 clicks at 9.1, Houston 798 and 20 at 9.0), so the state page leaves their events to them.
LEAVE = ['san-antonio', 'houston']

def js(k, c, state=False):
    guide = STATE_GUIDE if state else G.format(k); base = f'/christmas-events/{k}-tx'
    name = 'Texas' if state else NAMES[k]
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Texas', 'Saturday and Sunday across the state, with times and the forecast']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in [('dallas', 'Dallas'), ('houston', 'Houston'), ('austin', 'Austin'), ('san-antonio', 'San Antonio'), ('fort-worth', 'Fort Worth'), ('corpus-christi', 'Corpus Christi')]]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in NAMES.items()]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f'Christmas events this weekend: {name}', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide'], [STATE_GUIDE, 'Christmas events across Texas', 'Our state guide, with every city and region guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in NAMES.items() if x != k][:3]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{re_}/.test(l)) return {json.dumps(n)};" for n, re_ in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = ''
    if state:
        pool = (f'''  // Dec 10 2026: the state weekend page counts every Texas event this weekend, so it takes in the cards of every Texas city and
  // region guide that has a weekend page (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest
  // events this weekend, then links to every guide's own weekend page. {' '.join(['San Antonio and Houston rank on their own weekend pages, so they are left to them (wkLeave).'])}
  poolTop: 50,
  pool: {json.dumps([f'/christmas-events/{x}-tx' for x in POOL])},
  wkLeave: {{ bases: {json.dumps([f'/christmas-events/{x}-tx' for x in LEAVE])} }},
''')
    return f'''// {name} this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A {'state' if state else 'region'} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-tx-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(name)},
  say: {json.dumps(name)}, placeWord: "{'state' if state else 'region'}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['stayCity'])},
    state: "-tx", stateName: "Texas",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(name)}, metro: "{c['metro']}", state: "{OLD_STATE}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    for k, c in list(C.items()) + [('texas', STATE)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert len(c['short']) <= 14, k
        assert 'Matt and Kelsey' in c['intro'][0], k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-tx.js'), 'w').write(js(k, c, state=(k == 'texas')))
        print('wrote', k)
