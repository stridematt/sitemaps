"""Writes worker/src/wk-cities/montana-mt.js for the Montana state guide (Dec 10 2026, state
autopilot; docs/montana-regions.md). Copied from tools/regions/ok/mk_wk.py. Run from anywhere: python3 tools/regions/mt/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
ST, SN, FOLDER = 'mt', 'Montana', 'montana-events'
G = '/' + FOLDER + '/{}/best-christmas-activities'
STATE = '/' + FOLDER + '/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
NEAR = [('/colorado-events/best-christmas-activities', 'Christmas events in Colorado', 'Our Colorado state guide'), ('/washington-events/best-christmas-activities', 'Christmas events in Washington', 'Our Washington state guide')]
TRAIN = ('/blog/christmas-train-ride-montana', 'Christmas train rides in Montana', 'The North Pole Adventure Train in Lewistown and every Santa train in the state')
TODO = 'A Christmas weekend in Montana has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Montana', short='Montana', inName='Montana', lat=46.9, lng=-110.4, r=1, hub='missoula-mt', metro='missoula',
   stay22=('46.8721', '-113.9940', 'Missoula, Montana'), stayCity='Missoula, Montana', todoTerm='Montana',
   areas=[('Missoula', 'missoula|huson|lolo|frenchtown'), ('Bozeman and Belgrade', 'bozeman|belgrade|big sky|livingston'), ('Billings', 'billings|laurel'),
          ('Great Falls', 'great falls'), ('Helena, Butte and the Flathead', 'helena|butte|kalispell|whitefish')],
   landmark=('Fort Missoula Lantern Tours', 'lantern tours', 'December 11 to 13, tours every half hour from early evening, $20 a person and 20 people a tour, ending with cookies and cocoa'),
   wk=('Bozeman Symphony Holiday Spectacular', 'holiday spectacular'),
   demand='lantern tours|holiday spectacular|light park|electric christmas|frozen|christmas carol|holiday pops|playapalooza|yule festival|christmas on ice|homestead holiday|charlie brown',
   skip='holiday nights|christmasville|garden city ballet|holiday market|carriage rides|enchanted christmas village|teddy bear|truck convoy|christmas stroll|parade',
   intro=["Montana's Christmas towns sit two or three hours apart on winter roads, and as Matt and Kelsey we would choose one for the weekend rather than try to see them all: Missoula, Bozeman, Billings or Great Falls. Each has a show, a set of lights and a Santa of its own. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.",
          "This weekend, Fort Missoula leads lantern tours on Friday, Saturday and Sunday evenings, the Bozeman Symphony plays its Holiday Spectacular on Friday night and Saturday, and Tiann Lubkeman's Electric Christmas plays the Mansfield Theater in Great Falls on Saturday at 7. Belgrade's Holiday Hoopla fills Main Street on Saturday evening, and Missoula's carriage rides are free both afternoons."],
   around='Getting around: Montana is a driving state, and winter roads matter. I-90 links Missoula, Bozeman and Billings, about two and a half hours apart each; Great Falls is about three hours north of Bozeman on US 89 and I-15. Check the state road report before a long drive.',
   stayP='We would stay in the town we came for: downtown Missoula for Fort Missoula and the Dennison Theatre, Bozeman for the symphony and Belgrade, Billings for ZooMontana, or Great Falls for the Mansfield Theater.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-{ST}'
    if state:
        links = [[guide + '/this-weekend', f'Christmas events this weekend: {SN}', 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend: {n}', f'Our {n} weekend list'] for x, n in CITIES + ALL]
        links += [list(x) for x in NEAR]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[STATE, f'Christmas events across {SN}', f'Our {SN} state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join((f"    if ({json.dumps(a[2].split())}.includes(z)) return {json.dumps(a[0])};" if len(a) > 2 and a[2] else f"    if (/{a[1]}/.test(l)) return {json.dumps(a[0])};") for a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = '' if not SPOOL else f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every {SN} event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once.
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state else ''
    kind = 'A state guide' if state else 'A city guide'
    basenote = 'its base is a placeholder address that never had a page' if state else f'its base is the old town page /christmas-events/{k}-{ST} (gone once the merge SQL runs; the Wisconsin model)'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/{SN.lower().replace(' ', '-')}-regions.md, docs/state-autopilot.md).
// Written by tools/regions/{ST}/mk_wk.py. {kind}: {basenote} (the D1
// move row joins it to the guide by place_id US-{ST.upper()}/{k}), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/{SN.lower().replace(' ', '-')}), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-{ST}-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{'state' if state else 'city'}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-{ST}", stateName: "{SN}",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/{ST}/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
{areas_js}
    return {json.dumps(c.get('fallback', c['areas'][0][0]))}; }},
  order: {json.dumps([a[0] for a in c['areas']])},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/{SN.lower().replace(' ', '-')}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({a[0]: c['stayCity'] for a in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [(SN.lower().replace(' ', '-'), S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-{ST}.js'), 'w').write(js(k, c, st))
        print('wrote', k)
