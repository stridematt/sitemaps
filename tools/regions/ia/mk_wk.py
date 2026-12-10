"""Writes worker/src/wk-cities/<key>-ia.js for the Iowa region and state guides (Dec 10 2026, state autopilot;
docs/iowa-regions.md). Run from anywhere: python3 tools/regions/ia/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/iowa-events/{}/best-christmas-activities'
STATE = '/iowa-events/best-christmas-activities'
ALL = [('quad-cities', 'Davenport and the Quad Cities'), ('cedar-rapids-iowa-city', 'Cedar Rapids and Iowa City')]
CITY = {'quad-cities': ('des-moines', 'Des Moines'), 'cedar-rapids-iowa-city': ('des-moines', 'Des Moines')}
CITIES = [('des-moines', 'Des Moines')]
TRAIN = ('/blog/christmas-train-ride-iowa', 'Christmas train rides in Iowa', 'The Santa Express in Boone and the North Pole Express in Mount Pleasant')
TODO = 'An Iowa December is cold and dark by five, so we like one booked indoor stop to go with the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'quad-cities': dict(seo='Davenport', short='Quad Cities', inName='Davenport and the Quad Cities', lat=41.54, lng=-90.53, r=0.3, hub='davenport-ia', metro='quad-cities',
   stay22=('41.5236', '-90.5776', 'Downtown Davenport'), stayCity='Davenport, Iowa', todoTerm='Davenport, Iowa',
   areas=[('Davenport', 'davenport'), ('Bettendorf', 'bettendorf'), ('Rock Island and Moline', 'rock island, moline, east moline')],
   landmark=('Family Museum Train Mountain', 'train mountain', 'Monday to Saturday to December 24 at the Family Museum in Bettendorf, during museum hours (closed Sundays); included with admission'),
   wk=('Letters to the North Pole in Davenport', 'letters to the north pole'),
   demand='train mountain|fejervary|polar express|skate with santa|breakfast with santa|jammie jam|letters to the north pole|glow skate',
   skip='polar express pajama|fejervary|festival of trees|christkindl|jingle in the junction|holiday promenade|miracle on 86th',
   intro=["Our Quad Cities weekends follow the river: Davenport and Bettendorf on the Iowa bank, Rock Island a bridge away. Matt and Kelsey here, and for this corner of the Mississippi we sort the season by what you can do after a day of school or work, from a park light show you watch from the car to a museum hall of trains. Every event below was checked on its host's own page and grouped by town, with start times, prices and the forecast.",
          "On Saturday, December 12 the Family Museum in Bettendorf has its holiday windows and Train Mountain open until 5, and the Davenport library's Eastern branch shows Home Alone to teens from 2 while they build gingerbread houses. Letters to the North Pole can go in the box at The River's Edge or Vander Veer Conservatory through Sunday, and Fejervary Park's light show starts every half hour from 5 both nights."],
   around='Getting around: the Quad Cities are a driving area. I-74 crosses the Mississippi between Bettendorf and Moline, I-280 loops around the west side, and downtown Davenport and Rock Island are a short hop across the river; Davenport CitiBus and Quad Cities MetroLINK run local buses.',
   stayP='We would pick a base in downtown Davenport by the river. Fejervary Park and the Putnam are ten minutes west, the Family Museum in Bettendorf about 15 minutes east, and Rock Island just across the bridge.'),
 'cedar-rapids-iowa-city': dict(seo='Cedar Rapids', short='Cedar Rapids', inName='Cedar Rapids and Iowa City', lat=41.83, lng=-91.62, r=0.35, hub='cedar-rapids-ia', metro='cedar-rapids',
   stay22=('41.9779', '-91.6656', 'Downtown Cedar Rapids'), stayCity='Cedar Rapids, Iowa', todoTerm='Cedar Rapids, Iowa',
   areas=[('Cedar Rapids and Marion', 'cedar rapids, marion, hiawatha, robins'), ('Iowa City and Coralville', 'iowa city, coralville, north liberty')],
   landmark=('Brucemore Holiday Nights', 'holiday nights', 'December 13, 17, 20 to 23 and 27 at the Brucemore mansion in Cedar Rapids, 5 to 8 pm; $18 adults, $10 students 4 and up'),
   wk=('Cedar Rapids Skate with Santa', 'skate with santa'),
   demand='holiday nights|brucemore|skate with santa|christmas in his light|tubachristmas|christmas carol|breakfast with santa|muppet|jingle all the way',
   skip='holiday photo experience|lindale|christmas in his light|christmas carol at theatre|tubachristmas|christkindl|jingle in the junction|holiday promenade|miracle on 86th',
   intro=["Two cities half an hour apart make one easy December. Matt and Kelsey here, and in the Cedar Rapids and Iowa City corridor we split a weekend between a mansion or a rink on the north end and an old movie house on the south end, with a drive-up light show on the way home. Every event below was checked on its host's own page and grouped by town, with start times, prices and the forecast.",
          "Saturday, December 12 brings the Merry TubaChristmas to the Cedar Rapids Downtown Library at 3 pm and Jingle All the Way at FilmScene at 4:10. On Sunday, Santa skates at ImOn Ice Arena from 1:30 to 3:30 and Brucemore opens for Holiday Nights from 5 to 8. Christmas in His Light plays its drive-up show at King of Kings Lutheran Church from 5 every night."],
   around='Getting around: the corridor is a driving area. I-380 links Cedar Rapids and Iowa City in about 30 minutes, US 151 runs to Marion, and I-80 crosses Coralville; Cedar Rapids Transit and Iowa City Transit run local buses.',
   stayP='We would pick a base in downtown Cedar Rapids for Brucemore and the theatre, or by the Iowa River Landing in Coralville for FilmScene and the Hyatt breakfast. The two are about 30 minutes apart.'),
}
SPOOL = [f'/christmas-events/{k}-ia' for k, _ in CITIES] + [f'/christmas-events/{k}-ia' for k, _ in ALL]
S = dict(seo='Iowa', short='Iowa', inName='Iowa', lat=42.0, lng=-93.5, r=1, hub='dubuque-ia', metro='des-moines',
   stay22=('42.4966', '-90.6646', 'Dubuque, Iowa'), stayCity='Dubuque, Iowa', todoTerm='Iowa',
   areas=[('Dubuque and Northeast Iowa', 'dubuque, asbury, peosta, holy cross, epworth, farley, dyersville'), ('Cedar Falls and Waterloo', 'cedar falls, waterloo'),
          ('Council Bluffs and Western Iowa', 'council bluffs, honey creek, missouri valley, sioux city'),
          ('Eastern Iowa', 'davenport, bettendorf, rock island, moline, cedar rapids, marion, iowa city, coralville, north liberty, amana'),
          ('Des Moines and Central Iowa', 'des moines, west des moines, urbandale, ankeny, johnston, waukee, altoona, windsor heights, granger, clive, ames, nevada')],
   dflt='Des Moines and Central Iowa',
   landmark=('Dubuque Nutcracker: Symphony of Lights', 'symphony of lights', 'Sunday, December 27 at 3 pm at the Five Flags Theater in Dubuque; outer doors open at 2 pm'),
   wk=('A Christmas Carol in Dubuque', 'a christmas carol in dubuque'),
   demand='symphony of lights|christmas carol|baby it|syrup with santa|community christmas party|polar express|train mountain|holiday nights',
   skip='santa photos at kennedy|reindeer games|fejervary|polar express pajama|christmas in his light|holiday photo experience|christkindl|jingle in the junction|holiday promenade|miracle on 86th',
   intro=["Iowa is a state of river towns, and Matt and Kelsey would plan this weekend around one of them: Dubuque on the Mississippi, Cedar Falls on the Cedar, or Council Bluffs across the Missouri from Omaha. Des Moines keeps its own weekend list, linked at the bottom, and the Quad Cities and Cedar Rapids events are folded in here. Every event below was checked on its host's own page.",
          "This Saturday, Cedar Falls holds Reindeer Games downtown from 10 to noon with Santa's Workshop open on River Place Plaza, the PACE Children's Choir sings at the Hoff Center in Council Bluffs at 10, and the Five Flags Theater in Dubuque stages A Christmas Carol at 3. On Sunday, Santa drops in on a free party at J's Coffee and Donuts in Council Bluffs from 2 to 4."],
   around='Getting around: Iowa is a driving state in winter. I-80 crosses the state from Council Bluffs through Des Moines to the Quad Cities, I-380 links Cedar Rapids with Waterloo and Cedar Falls, and US 20 runs east to Dubuque; check road conditions before a long drive in snow.',
   stayMap={'Dubuque and Northeast Iowa': 'Dubuque, Iowa', 'Cedar Falls and Waterloo': 'Cedar Falls, Iowa', 'Council Bluffs and Western Iowa': 'Council Bluffs, Iowa',
            'Eastern Iowa': 'Cedar Rapids, Iowa', 'Des Moines and Central Iowa': 'Des Moines, Iowa'},
   stayP='We would pick a base by the part of the state we are visiting: downtown Dubuque near the Five Flags Center, downtown Cedar Falls for its Main Street, or Council Bluffs near the river for the western events.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-ia'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Iowa', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('des-moines') + '/this-weekend', 'Christmas events this weekend: Des Moines', 'Our Des Moines weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Iowa', 'Our Iowa state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Iowa event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): the Des Moines weekend page ranks (445 impressions, 23 clicks at 7.9) while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/des-moines-ia"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/iowa-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ia/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ia-this-weekend-map" }},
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
    state: "-ia", stateName: "Iowa",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ia/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c.get('dflt') or c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/iowa",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps(c.get('stayMap') or {n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('iowa', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ia.js'), 'w').write(js(k, c, st))
        print('wrote', k)
