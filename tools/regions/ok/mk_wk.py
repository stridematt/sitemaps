"""Writes worker/src/wk-cities/<key>-ok.js for the Tulsa region guide and the Oklahoma state guide (Dec 10 2026, state
autopilot; docs/oklahoma-regions.md). Run from anywhere: python3 tools/regions/ok/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/oklahoma-events/{}/best-christmas-activities'
STATE = '/oklahoma-events/best-christmas-activities'
ALL = [('tulsa', 'Tulsa and Green Country')]
CITY = {'tulsa': ('oklahoma-city', 'Oklahoma City')}
CITIES = [('oklahoma-city', 'Oklahoma City')]
TRAIN = ('/blog/christmas-train-ride-oklahoma', 'Christmas train rides in Oklahoma', 'The Polar Express in Oklahoma City, the Yukon Santa Express and the Muskogee Depot Green train')
TODO = 'A Christmas weekend in Oklahoma has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'tulsa': dict(seo='Tulsa', short='Tulsa', inName='Tulsa and Green Country', lat=36.15, lng=-95.94, r=0.5, hub='tulsa-ok', metro='tulsa',
   stay22=('36.1540', '-95.9928', 'Downtown Tulsa'), stayCity='Tulsa, Oklahoma', todoTerm='Tulsa, Oklahoma',
   areas=[('Tulsa', 'tulsa'), ('Broken Arrow', 'broken arrow, bixby, jenks'), ('Owasso and Collinsville', 'owasso, collinsville'),
          ('Sapulpa', 'sapulpa'), ('Bartlesville', 'bartlesville')],
   landmark=('Rhema Christmas Lights', 'rhema christmas lights', 'Free, nightly through January 1, 5:30 to 11:30 pm on the Rhema Bible Church campus in Broken Arrow; the Rhema Express train is extra'),
   wk=('Tulsa Botanic Garden of Lights', 'botanic garden of lights'),
   demand='rhema|botanic garden of lights|woolaroc|fantasy land|sweets with santa|owasso christmas parade|christmas pageant|ice rink|christmas in the ville|polar express',
   skip='christmas chute|sapulpa christmas parade',
   intro=["Green Country keeps its Christmas within an hour of downtown Tulsa, and as Matt and Kelsey we would build a weekend here the way we plan our own: one big set of lights after dark, and the daytime close to home. Broken Arrow, Owasso, Sapulpa and Bartlesville each add their own night. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.",
          "Saturday, December 12 starts with the Owasso Christmas Parade at 9 am and Sweets with Santa at the Tulsa Zoo from 10, and ends on Route 66 with the Sapulpa Christmas Parade of Lights at 6. Rhema's campus lights in Broken Arrow are free every night, and the Botanic Garden of Lights is open Friday to Sunday this weekend."],
   around='Getting around: the Tulsa area is a driving area. The Broken Arrow Expressway runs southeast to Broken Arrow, US 169 heads north to Owasso and Collinsville, Route 66 runs southwest to Sapulpa, and Bartlesville is about an hour north on US 75. Tulsa Transit runs city buses.',
   stayP='We would pick a base downtown or in Broken Arrow. Rhema and the Rose District are close, the Botanic Garden is north of downtown, and Bartlesville is a drive for one evening.'),
}
SPOOL = ['/christmas-events/oklahoma-city-ok', '/christmas-events/tulsa-ok']
S = dict(seo='Oklahoma', short='Oklahoma', inName='Oklahoma', lat=35.5, lng=-97.5, r=1, hub='oklahoma-city-ok', metro='oklahoma-city',
   stay22=('35.0526', '-97.9364', 'Chickasha, Oklahoma'), stayCity='Oklahoma City, Oklahoma', todoTerm='Oklahoma',
   areas=[('Southwest Oklahoma', 'chickasha, lawton, duncan, medicine park, fort sill'),
          ('South Central Oklahoma', 'ardmore'),
          ('North Central Oklahoma', 'enid, waukomis, stillwater, ponca city'),
          ('Eastern Oklahoma', 'muskogee, tulsa, broken arrow, owasso, collinsville, sapulpa, bartlesville'),
          ('The Oklahoma City area', 'oklahoma city, edmond, yukon, norman, moore, midwest city, del city, bethany, warr acres, el reno, shawnee, mustang')],
   landmark=('Chickasha Festival of Light', 'chickasha festival of light', 'Free entry nightly through December 31 at Shannon Springs Park, 6 to 10 pm Sunday to Thursday and 6 to 11 pm Friday and Saturday'),
   wk=('Lawton Holiday in the Park', 'holiday in the park'),
   demand='festival of light|holiday in the park|garden of lights|festival of angels|festive skies|country christmas|holidays on ice|nutcracker|night of lights|rhema|woolaroc',
   skip='christmas chute|sapulpa christmas parade|polar express|safari lights|lights on broadway|parade of lights in ardmore|ardmore parade',
   intro=["Oklahoma's Christmas lights mostly live in town parks, from Shannon Springs in Chickasha to Elmer Thomas in Lawton and Honor Heights in Muskogee, and as Matt and Kelsey we would give each one its own evening rather than chase them all in a weekend. The Oklahoma City and Tulsa guides keep their own weekend lists. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.",
          "This weekend, Enid has a country Christmas at The One from 4 pm on Saturday and Christmas in the Park at Meadowlake from 5, and Stillwater's Festive Skies puts a drone show over downtown at 7. Chickasha, Lawton, Ardmore, Muskogee and Ponca City all keep their park lights on both nights, and Rhema's campus lights in Broken Arrow are free every evening."],
   around='Getting around: Oklahoma is a driving state. I-44 runs southwest from Oklahoma City past Chickasha to Lawton and northeast to Tulsa, I-35 runs south to Ardmore and north toward Ponca City, and Enid and Stillwater are an hour or so north of the city.',
   stayP='We would pick a base by the part of the state we are visiting: Oklahoma City for Chickasha and Lawton, Tulsa for Muskogee and Bartlesville, and Ardmore or Enid for a night on their own.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-ok'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Oklahoma', 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format('oklahoma-city') + '/this-weekend', 'Christmas events this weekend: Oklahoma City', 'Our Oklahoma City weekend list'],
                 [G.format('tulsa') + '/this-weekend', 'Christmas events this weekend: Tulsa', 'Our Tulsa weekend list']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Oklahoma', 'Our Oklahoma state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Oklahoma event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Search Console (28 days to Dec 10 2026): the Oklahoma City weekend page ranks (724 impressions, 14 clicks at 7.4) while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: {{ bases: ["/christmas-events/oklahoma-city-ok"] }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    basenote = 'its base is a placeholder address that never had a page' if state else f'its base is the old town page /christmas-events/{k}-ok (gone once the merge SQL runs; the Wisconsin model)'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/oklahoma-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ok/mk_wk.py. {kind}: {basenote} (the D1
// move row joins it to the guide by place_id US-OK/{k}), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/oklahoma), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ok-this-weekend-map" }},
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
    state: "-ok", stateName: "Oklahoma",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ok/reg_*.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/oklahoma",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('oklahoma', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ok.js'), 'w').write(js(k, c, st))
        print('wrote', k)
