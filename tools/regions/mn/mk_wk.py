"""Writes worker/src/wk-cities/<key>-mn.js for the Minnesota region and state guides (Dec 10 2026, state autopilot;
docs/minnesota-regions.md). Run from anywhere: python3 tools/regions/mn/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/minnesota-events/{}/best-christmas-activities'
STATE = '/minnesota-events/best-christmas-activities'
ALL = [('west-metro', 'Minnetonka, Chaska and the West Metro'), ('south-metro', 'Eagan, Bloomington and the South Metro')]
CITY = {'west-metro': ('minneapolis', 'Minneapolis'), 'south-metro': ('saint-paul', 'Saint Paul')}
CITIES = [('minneapolis', 'Minneapolis'), ('saint-paul', 'Saint Paul')]
TRAIN = ('/blog/christmas-train-ride-minnesota', 'Christmas train rides in Minnesota', "The Christmas City Express in Duluth, Santa's Train Shop in St. Paul and the Holiday Train")
TODO = 'A Minnesota December has short days and cold ones, so we like a booked indoor stop between the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'west-metro': dict(seo='Minnetonka', short='Minnetonka', inName='Minnetonka, Chaska and the West Metro', lat=44.98, lng=-93.55, r=0.35, hub='minnetonka-mn', metro='minneapolis-st-paul',
   stay22=('44.9211', '-93.4687', 'Minnetonka, West Metro'), stayCity='Minnetonka, Minnesota', todoTerm='Minnetonka, Minnesota',
   areas=[('Lake Minnetonka', 'minnetonka, excelsior, minnetrista, wayzata, mound'), ('Chaska, Chanhassen and Waconia', 'chaska, chanhassen, waconia, victoria, eden prairie'),
          ('St. Louis Park and Golden Valley', 'st. louis park, saint louis park, golden valley, new hope, crystal, plymouth, brooklyn park, hopkins'),
          ('Elk River and the Northwest', 'elk river, otsego, ramsey, coon rapids, anoka, andover, champlin, rogers, loretto, maple grove, delano, big lake')],
   landmark=('Northern Lights at the Arboretum', 'northern lights', 'Nightly to January 3 at the Minnesota Landscape Arboretum in Chaska, 4:30 to 9:30 pm, closed December 24 and 25; timed tickets, $35 for adults'),
   wk=('Black Family Light Show', 'black family light show'),
   demand='northern lights|black family|spirit of winter|everly|holiday train|chanhassen tour|kelley farm|santa day|riverdale|goldfish|skate with santa',
   skip='ridgedale|pet night|holly trolley|north pole express|christkindl|flower show|trista|magic of lights|zoo',
   intro=["Our west metro weekends start with one question: lights from the car or lights on foot? Matt and Kelsey here, and in this corner of the Twin Cities we get both, with neighborhood tours in Chanhassen and Brooklyn Park, a lakeside winery in Waconia and the Arboretum's new walk in Chaska. Every event below was checked on its host's own page and is grouped by area with start times, prices and the forecast.",
          "On Saturday, December 12 the Kelley Farm in Elk River opens its farm kitchen at 10, Otsego's fire station becomes the North Pole from 3 to 5:30 with a quiet hour at 2, and Goldfish Swim School in Minnetonka throws a free family swim at noon. Friday night is Skate with Santa in New Hope, and the Everly Express runs both days."],
   around='Getting around: the west metro is a driving area. I-394 and Highway 7 run west from Minneapolis to Lake Minnetonka, Highway 212 reaches Chanhassen and Chaska, Highway 5 goes on to Waconia, and US 10 and Highway 169 lead northwest to Anoka, Ramsey and Elk River.',
   stayP='We would pick a base near Ridgedale in Minnetonka. Excelsior and Chanhassen are 15 minutes away, Chaska and Waconia about 25, and Elk River 40 minutes north.'),
 'south-metro': dict(seo='Eagan', short='Eagan', inName='Eagan, Bloomington and the South Metro', lat=44.75, lng=-93.2, r=0.3, hub='eagan-mn', metro='minneapolis-st-paul',
   stay22=('44.8041', '-93.1669', 'Eagan, South Metro'), stayCity='Eagan, Minnesota', todoTerm='Bloomington, Minnesota',
   areas=[('Bloomington and Richfield', 'bloomington, richfield, edina'), ('Eagan, Burnsville and Apple Valley', 'eagan, burnsville, apple valley, lakeville, rosemount, inver grove heights, south st. paul, west st. paul, mendota'),
          ('Shakopee and Prior Lake', 'shakopee, savage, prior lake'), ('Farmington, Hastings and Cottage Grove', 'farmington, hastings, cottage grove')],
   landmark=('Trista Lights in Shakopee', 'trista lights', 'Nightly to January 3, 5 to 10 pm, last car in at 9; tickets by the vehicle, $15 on Tuesdays'),
   wk=('Christmas in the Village at Dakota City', 'christmas in the village'),
   demand='trista lights|magic of lights|christmas in the village|holiday train|pond house|nutcracker|mall of america|santa tour|breakfast with santa|skate with santa|tru180',
   skip='santa claus is coming to the zoo|farmington community lighted|holiday on main|northern lights|black family|north pole express|holly trolley|christkindl',
   intro=["South of the Minnesota River the light shows are drive-thrus, which suits a family that wants the heater on and the kids in pajamas. That is how we, Matt and Kelsey, would spend a south metro December night, with daytime Santa stops in between. Every event below was checked on its host's own page, set out by area with times, prices and the forecast.",
          "Saturday, December 12 is packed: Santa breakfasts in Lakeville at 8, South St. Paul at 9 and Inver Grove Heights at 10, Santa riding a Rosemount fire truck from 10 to 2, the Pond House open free from 1 to 4, Dakota City's village from 3, and the Holiday Train in Hastings at 8:45 pm. Sunday brings Skate with Santa in South St. Paul and the train in Cottage Grove at 5:15."],
   around='Getting around: the south metro is a driving area. I-35W and I-35E run south through Bloomington, Burnsville and Eagan toward Lakeville, Highway 169 follows the river to Shakopee, and Highway 61 heads southeast to Cottage Grove and Hastings.',
   stayP='We would pick a base in Eagan or near the Mall of America in Bloomington. Burnsville and Apple Valley are 15 minutes south, Shakopee about 20 west, and Hastings 30 minutes southeast.'),
}
SPOOL = [f'/christmas-events/{k}-mn' for k, _ in CITIES] + [f'/christmas-events/{k}-mn' for k, _ in ALL]
S = dict(seo='Minnesota', short='Minnesota', inName='Minnesota', lat=45.6, lng=-93.6, r=1, hub='duluth-mn', metro='minneapolis-st-paul',
   stay22=('46.7867', '-92.1005', 'Duluth, Minnesota'), stayCity='Duluth, Minnesota', todoTerm='Minnesota',
   areas=[('The Twin Cities', 'minneapolis, saint paul, st. paul, minnetonka, excelsior, minnetrista, chaska, chanhassen, waconia, eden prairie, st. louis park, saint louis park, golden valley, new hope, brooklyn park, rogers, loretto, elk river, otsego, ramsey, coon rapids, anoka, bloomington, richfield, eagan, burnsville, apple valley, lakeville, rosemount, inver grove heights, south st. paul, farmington, hastings, cottage grove, shakopee, roseville, shoreview, white bear lake, woodbury, oakdale, stillwater, lake elmo, blaine, maplewood, falcon heights, mendota heights'),
          ('Duluth and the North Shore', 'duluth, two harbors, knife river'), ('Rochester and Southern Minnesota', 'rochester, faribault, northfield, austin'),
          ('Saint Cloud and Central Minnesota', 'saint cloud, st. cloud, kimball, sauk rapids')],
   landmark=('Bentleyville Tour of Lights', 'bentleyville', 'Free nightly to December 26 at Bayfront Festival Park in Duluth, 5 to 9 pm Sunday to Thursday and to 10 pm Fridays and Saturdays; parking is $12'),
   wk=('The Nutcracker: A Duluth Tale', 'nutcracker: a duluth tale'),
   demand='bentleyville|nutcracker|holiday train|charlie brown|wild santa|snow globe|noon year',
   skip='northern lights|black family|trista|christmas in the village|magic of lights|everly|holly trolley|north pole express|christkindl|ridgedale|zoo|flower show',
   intro=["Minnesota in December means planning around the cold, and we, Matt and Kelsey, would pick one part of the state for each day: Duluth for the harbor lights, Rochester for its library mornings, Saint Cloud for a matinee, and the Twin Cities suburbs for their light shows. Minneapolis and Saint Paul keep their own weekend lists, linked at the bottom. Every event here was checked on its host's page.",
          "This weekend in Duluth, Minnesota Ballet's Nutcracker plays the DECC on Friday at 7 and Saturday and Sunday at 3, the Wild Santa 5K fills Lincoln Park on Saturday morning, and Bentleyville is lit every night. Saint Cloud's Paramount Center has Stroia Dance's Nutcracker all three days, and the Holiday Train reaches Hastings at 8:45 pm Saturday."],
   around='Getting around: Minnesota is a driving state in winter. I-35 runs from the Twin Cities north to Duluth and south toward Faribault, US 52 reaches Rochester, and I-94 heads northwest to Saint Cloud; check road conditions before a long drive in snow.',
   stayMap={'The Twin Cities': 'Bloomington, Minnesota', 'Duluth and the North Shore': 'Duluth, Minnesota', 'Rochester and Southern Minnesota': 'Rochester, Minnesota', 'Saint Cloud and Central Minnesota': 'Saint Cloud, Minnesota'},
   stayP='We would pick a base by the part of the state we are visiting: Canal Park in Duluth for Bentleyville, downtown Rochester for the south, and the Twin Cities for the metro light shows.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-mn'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Minnesota', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('minneapolis') + '/this-weekend', 'Christmas events this weekend: Minneapolis', 'Our Minneapolis weekend list'],
                 [G.format('saint-paul') + '/this-weekend', 'Christmas events this weekend: Saint Paul', 'Our Saint Paul weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Minnesota', 'Our Minnesota state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Minnesota event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): Minneapolis's (859 impressions, 41 clicks at 6.7) and Saint Paul's (586, 34 at 7.9)
  // own weekend pages rank while this page is new, so their events stay on those pages, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/minneapolis-mn", "/christmas-events/saint-paul-mn"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/minnesota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mn/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MN/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-mn-this-weekend-map" }},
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
    state: "-mn", stateName: "Minnesota",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mn/reg_*.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps(c.get('stayMap') or {n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('minnesota', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-mn.js'), 'w').write(js(k, c, st))
        print('wrote', k)
