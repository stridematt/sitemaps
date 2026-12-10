"""Writes worker/src/wk-cities/<key>-co.js for the Colorado guides (Dec 9 2026, state autopilot; docs/colorado-regions.md).
Run from anywhere: python3 tools/regions/co/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/colorado-events/{}/best-christmas-activities'
STATE = '/colorado-events/best-christmas-activities'
ALL = [('boulder-county', 'Boulder and Longmont'), ('northern-colorado', 'Fort Collins and Northern Colorado'), ('south-metro', 'Littleton and the South Metro'),
       ('west-metro', 'Golden and the West Metro'), ('pikes-peak', 'Colorado Springs and Pikes Peak')]
CITY = {'boulder-county': ('denver', 'Denver'), 'northern-colorado': ('denver', 'Denver'), 'south-metro': ('denver', 'Denver'), 'west-metro': ('denver', 'Denver'), 'pikes-peak': ('denver', 'Denver')}
TRAIN = ('/blog/christmas-train-ride-colorado', 'Christmas train rides in Colorado', 'Santa trains in Georgetown, Leadville and Canon City, and the Polar Express')
TODO = 'A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'boulder-county': dict(seo='Boulder', short='Boulder', inName='Boulder and Longmont', lat=40.07, lng=-105.15, r=0.3, hub='boulder-co', metro='denver',
   stay22=('40.0176', '-105.2797', 'Boulder, Boulder County'), stayCity='Boulder, Colorado', todoTerm='Boulder, Colorado',
   areas=[('Boulder and Superior', 'boulder, superior'), ('Longmont and Berthoud', 'longmont, niwot, berthoud'),
          ('Louisville, Lafayette and Erie', 'louisville, lafayette, erie'), ('Broomfield, Firestone and Frederick', 'broomfield, firestone, frederick, dacono')],
   landmark=('Lights of December Parade in Boulder', 'lights of december parade', 'Free, Saturday, December 12 at 6 pm, from 15th and Walnut to Broadway and Spruce, with Santa at the end'),
   wk=('Longmont Lights Holiday Parade', 'longmont lights holiday parade'),
   demand='lights of december|longmont lights|winterfest|chautauqua|carriage|snowflake express|polar express storytime|st\\. nick|nutcracker|winter festival|candlelight',
   skip='lafayette christmas parade|erie parade|niwot',
   intro=["Boulder County's second Saturday in December is parade night twice over, and we, Matt and Kelsey, would plan the whole weekend around which one our kids can stay up for. Longmont's lighted parade comes down Main Street at 5 pm, Boulder's Lights of December steps off at 6, and both are free. Every event below was checked on its host's own page, laid out by town with start times, prices and the forecast.",
          "Saturday daytime belongs to Winterfest at Chautauqua, 10 to 4, with Santa in the Missions House Lodge and a Fairy Forest in the garden, and to the free pajama story times at the Broomfield Depot. On Sunday the electric Snowflake Express runs on Pearl Street from 11 to 2, and Louisville's Clydesdales give free carriage rides on Front Street."],
   around='Getting around: Boulder County is a driving area. US 36 links Boulder with Louisville, Superior and Broomfield, the Diagonal Highway runs to Longmont, and parade nights close downtown streets, so park early.',
   stayP='We would pick a base in downtown Boulder, near the Pearl Street Mall. Louisville and Broomfield are a short drive down US 36, and Longmont is about 25 minutes north.'),
 'northern-colorado': dict(seo='Fort Collins', short='Fort Collins', inName='Fort Collins and Northern Colorado', lat=40.45, lng=-105.0, r=0.45, hub='fort-collins-co', metro='denver',
   stay22=('40.5853', '-105.0844', 'Fort Collins, Northern Colorado'), stayCity='Fort Collins, Colorado', todoTerm='Fort Collins, Colorado',
   areas=[('Fort Collins', 'fort collins, bellvue, wellington, laporte, timnath'), ('Loveland and Johnstown', 'loveland, johnstown, milliken, berthoud'),
          ('Greeley and Windsor', 'greeley, windsor, severance, evans, eaton'), ('Estes Park', 'estes park')],
   landmark=('Garden of Lights in Fort Collins', 'garden of lights', 'A half-mile path at The Gardens on Spring Creek, with Santa at Everitt Pavilion 5 to 8 pm; ages 2 and under free'),
   wk=('Christmas Walk in the Woods', 'christmas walk in the woods'),
   demand='garden of lights|walk in the woods|winter wonderland|bond park|winter lights|12 days|all is bright|homesteader|nutcracker|holiday inn|reindeer|carolers',
   skip="santa.s workshop in old town|santa.s arrival|old town square skate|tuba christmas|snowman scavenger|festival of lights|catch the glow",
   intro=["Northern Colorado is the part of the Front Range where we, Matt and Kelsey, would spend the most time in the car, and that is a good thing in December: the 12 Days of Christmas on Highway 34 and NoCo Winter Wonderland's drive-thru are both seen from your seat, and the All is Bright route links Centerra's displays. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.",
          "This Saturday, December 12, Loveland opens its Christmas Walk in the Woods at 5 pm, Greeley's Centennial Village decks its pioneer homes from noon to 6, and TUBA Christmas fills Oak Street Plaza in Fort Collins at 2. On Sunday we would drive up to Estes Park for the last day of the Quota Festival of Trees and the lit wildlife in Bond Park after dark."],
   around='Getting around: Northern Colorado is a driving area. I-25 runs past Fort Collins, Loveland and Windsor, US 34 links Loveland and Greeley, and the road up the Big Thompson Canyon to Estes Park can be icy, so check it first.',
   stayP='We would pick a base in Old Town Fort Collins. Loveland is 20 minutes south, Greeley about 30 minutes east, and Estes Park is a separate trip up the canyon.'),
 'south-metro': dict(seo='Littleton', short='Littleton', inName='Littleton and the South Metro', lat=39.5, lng=-104.9, r=0.3, hub='littleton-co', metro='denver',
   stay22=('39.6133', '-105.0166', 'Littleton, South Metro'), stayCity='Littleton, Colorado', todoTerm='Littleton, Colorado',
   areas=[('Littleton and Highlands Ranch', 'littleton, highlands ranch'), ('Lone Tree and Parker', 'lone tree, parker, castle pines'), ('Castle Rock', 'castle rock, sedalia, larkspur')],
   landmark=('Dickens Carolers on Main Street in Littleton', 'original dickens carolers', 'Free, weekends 11 am to 2 pm through December 20, with Santa along for photos'),
   wk=('Highlands Ranch Hometown Holiday', 'highlands ranch hometown holiday'),
   demand='dickens carolers|hometown holiday|holiday.s evening|nutcracker|storytellers|milk and cookies|merry .amp; bright|holiday hi-fi|swingles|santa cares',
   skip='candlelight walk|trail of lights|hudson holidays|reindeer games|littleton christmas parade',
   intro=["South of Denver, the old main streets do the work. For us, Matt and Kelsey, a December Saturday here means Santa walking Downtown Littleton with the Dickens carolers, then a free afternoon at a town center. Every event below was checked on its host's own page and is laid out by town with start times, prices and the forecast for Saturday and Sunday.",
          "On Saturday, December 12, Highlands Ranch Town Center holds its free Hometown Holiday from noon to 5, Santa sits in the Castle Rock Museum from 10 to noon, and Festival Park has stories and s'mores at 5. On Sunday the Littleton Museum's farms go back to the 1890s for Holiday's Evening, 5 to 8 pm, and Parker Fieldhouse serves milk and cookies with Santa."],
   around='Getting around: the south metro is a driving area. I-25 and C-470 link Lone Tree, Highlands Ranch and Littleton, Parker is east on E-470, and Castle Rock is about 20 minutes south on I-25. RTD light rail reaches Littleton and Lone Tree.',
   stayP='We would pick a base near Lone Tree, where I-25 meets C-470. Littleton and Highlands Ranch are west, Parker east, and Castle Rock a short run down I-25.'),
 'west-metro': dict(seo='Golden', short='Golden', inName='Golden and the West Metro', lat=39.82, lng=-105.1, r=0.3, hub='golden-co', metro='denver',
   stay22=('39.7555', '-105.2211', 'Golden, West Metro'), stayCity='Golden, Colorado', todoTerm='Golden, Colorado',
   areas=[('Golden and Evergreen', 'golden, evergreen, georgetown, idaho springs'), ('Arvada', 'arvada'), ('Westminster, Thornton and Northglenn', 'westminster, thornton, northglenn, federal heights')],
   landmark=('Golden Holiday Parade', 'golden holiday parade', 'Free, Saturday, December 12 at 10:30 am on Washington Avenue; bring a new toy to donate'),
   wk=('Thornton WinterFest', 'thornton winterfest'),
   demand='golden holiday parade|winterfest|carriage|frostival|jingle on the avenue|nutcracker|cookies with santa|breakfast with santa|santa visits',
   skip='polar express|candlelight walk|arvada tree lighting',
   intro=["The west and north suburbs split into two kinds of Christmas, and we, Matt and Kelsey, like both: Golden and Evergreen in the foothills, with a Western parade and a frozen lake, and the big city parks of Westminster and Thornton. Every event below was checked on its host's own page, laid out by area with start times, prices and the weekend forecast.",
          "Saturday, December 12 starts early in Golden: the Holiday Parade is at 10:30 am on Washington Avenue, and free carriage rides follow at noon. Evergreen Lake holds Frostival from 11 to 3 with Santa at midday. After dark, Thornton WinterFest runs until 9 at Carpenter Park with skating, ice carvers and a lighted maze, and it is back on Sunday evening."],
   around='Getting around: the west metro is a driving area. US 6 and I-70 reach Golden and the foothills, I-70 climbs on to Evergreen and Georgetown, and US 36 and I-25 serve Westminster and Thornton. RTD light rail runs to Golden and to Westminster.',
   stayP='We would pick a base in downtown Golden, near Washington Avenue. Evergreen is up the hill, Arvada is next door, and Westminster is 20 minutes northeast.'),
 'pikes-peak': dict(seo='Colorado Springs', short='the Springs', inName='Colorado Springs and Pikes Peak', lat=38.85, lng=-104.85, r=0.4, hub='colorado-springs-co', metro='denver',
   stay22=('38.8339', '-104.8214', 'Colorado Springs, Pikes Peak'), stayCity='Colorado Springs, Colorado', todoTerm='Colorado Springs, Colorado',
   areas=[('Downtown and Old Colorado City', 'colorado springs'), ('Manitou Springs and Ute Pass', 'manitou springs, cascade, woodland park, cripple creek'),
          ('Monument and Palmer Lake', 'monument, palmer lake, black forest'), ('Fountain and the south side', 'fountain, security, widefield')],
   landmark=('Electric Safari at Cheyenne Mountain Zoo', 'electric safari', 'Nightly except December 24, with more than 85 light sculptures and a drone show at about 7:30, weather permitting'),
   wk=('Old Colorado City Christkindlmarket', 'old colorado city christkindlmarket'),
   demand='electric safari|christkindlmarket|flying w|north pole|christmas at the ranch|forest bend|rock ledge|skate in the park|holiday brass|lights on bennett|nutcracker|broadmoor',
   skip='magic of lights|christmas in magic town|christmas stroll|festival of lights parade|bass pro',
   intro=["Colorado Springs packs a lot of Christmas between the mountain and the plains, and we, Matt and Kelsey, would split a weekend here between a cold afternoon outside and a lit evening. Every event below was checked on its host's own page and sorted by area, from Old Colorado City and Manitou Springs to Monument and Fountain, with start times, prices and the forecast.",
          "On Saturday, December 12, Rock Ledge Ranch holds its Holiday Evening from 3 to 8 with wagon rides and old-time music, and Cripple Creek's Lights on Bennett parade starts at 6. The Old Colorado City Christkindlmarket is open both days from noon to 8, and on Sunday the brass players stroll Manitou Avenue at noon and Palmer Lake hunts for its Yule Log."],
   around='Getting around: the Pikes Peak region is a driving area. I-25 runs from Monument through Colorado Springs to Fountain, and US 24 climbs Ute Pass past Manitou Springs and Cascade toward Woodland Park and Cripple Creek.',
   stayP='We would pick a base downtown or in Old Colorado City. The zoo and the Broadmoor are 15 minutes south, Manitou Springs is just west, and Monument is up I-25.'),
}
SPOOL = ['/christmas-events/denver-co', '/christmas-events/aurora-co'] + [f'/christmas-events/{k}-co' for k, _ in ALL]
S = dict(seo='Colorado', short='Colorado', inName='Colorado', lat=39.0, lng=-105.5, r=1, hub='pueblo-co', metro='denver',
   stay22=('38.2544', '-104.6091', 'Pueblo, Colorado'), stayCity='Pueblo, Colorado', todoTerm='Colorado',
   areas=[('Denver and the suburbs', 'denver, aurora, lakewood, wheat ridge, englewood, commerce city, centennial, brighton, littleton, highlands ranch, lone tree, parker, castle rock, castle pines, golden, evergreen, arvada, westminster, thornton, northglenn, georgetown, edgewater, greenwood village'),
          ('Boulder and Northern Colorado', 'boulder, longmont, louisville, lafayette, superior, erie, broomfield, firestone, frederick, berthoud, fort collins, loveland, greeley, windsor, estes park, johnstown, milliken, severance, wellington, bellvue'),
          ('Colorado Springs and Pueblo', 'colorado springs, manitou springs, fountain, monument, palmer lake, cascade, cripple creek, pueblo, pueblo west, colorado city, florence'),
          ('Mountains and the Western Slope', 'grand junction, leadville, durango, granby, antonito')],
   landmark=('ElectriCritters at the Pueblo Zoo', 'electricritters', 'Weekends to December 13, then daily December 17 to 23 and December 26 and 27, 5:30 to 8:30 pm; $7.50 to $9.50 online'),
   wk=('Estes Park Winter Lights', 'estes park winter lights'),
   demand='electricritters|christmas at cross|model train open house|jeep tours|grinchmas|estes park winter lights|garden of lights|electric safari|christkindlmarket',
   skip='santa express|pueblo express|lights of december|longmont lights|golden holiday parade|thornton winterfest|dickens carolers|hometown holiday|walk in the woods|magic of lights|zoo lights',
   intro=["Colorado's biggest Christmas events this weekend, from Boulder and Fort Collins to Colorado Springs, Pueblo and the Western Slope, in one list from Matt and Kelsey Cecil. Denver has its own weekend list, linked at the bottom with every other guide. We checked each event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "Colorado is too big for one day, so we would pick one part of the state each day. Down south, the Pueblo Zoo's ElectriCritters lights up Friday to Sunday and the Pueblo Railway Museum runs its Christmas trains on Friday and Saturday evening. Up north, Estes Park's Bond Park glows with lit elk and bears every night, free."],
   around='Getting around: Colorado is a driving state. I-25 runs from Fort Collins through Denver and Colorado Springs to Pueblo, and I-70 crosses the mountains to Grand Junction; check mountain roads before you go.',
   stayP='We would pick a base by the part of the state we are visiting. Pueblo sits an hour south of Colorado Springs on I-25, and Grand Junction is its own trip over the mountains.')


def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-co'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Colorado', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('denver') + '/this-weekend', 'Christmas events this weekend: Denver', 'Our Denver weekend list'],
                 [G.format('denver'), 'Christmas events in Denver', 'Our Denver city guide'], [G.format('aurora'), 'Christmas events in Aurora', 'Our Aurora city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Colorado', 'Our Colorado state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 9 2026 (state autopilot): the state weekend page counts every Colorado event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 9 2026): Denver's own weekend page ranks (889 impressions, 31 clicks at 8.5) while this
  // page is new, so Denver's events stay on Denver's weekend page, linked in the footer, and this page doesn't repeat them
  wkLeave: {{ bases: ["/christmas-events/denver-co"], ids: /^ev-denver-/ }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-co-this-weekend-map" }},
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
    state: "-co", stateName: "Colorado",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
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
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('colorado', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-co.js'), 'w').write(js(k, c, st))
        print('wrote', k)
