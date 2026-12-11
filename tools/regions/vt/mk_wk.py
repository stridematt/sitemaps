"""Writes worker/src/wk-cities/<key>-vt.js for the Vermont state guide (Dec 10 2026, state autopilot;
docs/vermont-regions.md). Run from anywhere: python3 tools/regions/vt/mk_wk.py
Vermont has no other guide, so the state weekend page has no pool: it lists the state guide's own cards."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/vermont-events/{}/best-christmas-activities'
STATE = '/vermont-events/best-christmas-activities'
ALL = []
CITY = {}
CITIES = []
TRAIN = ('/blog/christmas-train-ride-vermont', 'Christmas train rides in Vermont', 'The Polar Express in Burlington and every other Vermont ride')
TODO = 'A Vermont weekend has room around its village events for a little more. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {}
SPOOL = []
S = dict(seo='Vermont', short='Vermont', inName='Vermont', lat=44.0, lng=-72.7, r=1, hub='montpelier-vt', metro='montpelier',
   stay22=('43.6243', '-72.5185', 'Woodstock, Vermont'), stayCity='Woodstock, Vermont', todoTerm='Vermont',
   areas=[('Woodstock and the south', 'woodstock, quechee, white river junction, rutland, chester, bellows falls, ludlow, brattleboro'),
          ('Central Vermont', 'montpelier, barre, berlin, waterbury, stowe, northfield'),
          ('Burlington and the north', 'burlington, south burlington, shelburne, winooski, essex, st. albans, lyndonville')],
   stay={'Woodstock and the south': 'Woodstock, Vermont', 'Central Vermont': 'Montpelier, Vermont', 'Burlington and the north': 'Burlington, Vermont'},
   landmark=('Billings Farm Winter Celebration', 'winter celebration on the farm', 'Daily from December 19 to January 3, 10 am to 4 pm, at Billings Farm in Woodstock; included with admission, with candle dipping and sleigh rides on select days'),
   wk=('Woodstock Wassail Weekend', 'wassail weekend'),
   demand='wassail|billings farm|winter celebration|nutcracker|cozy up|sing.along',
   skip='polar express|north pole express|santa train|holiday express|holiday pops|jolabokaflod',
   intro=["Vermont's December is quiet and village-sized, so we, Matt and Kelsey, would plan a weekend here around one town rather than a long list: Woodstock for Wassail Weekend and Billings Farm, or Montpelier and Barre for a library morning and a homegrown Nutcracker. Every event was checked on its host's own page and is listed by area with times and prices.",
          "This weekend is Wassail Weekend in Woodstock: the artisan market on the Green on Friday and Saturday, wassail punch from 10 am Saturday, the horse parade at 2 pm, the Yule log bonfire at 3 and the luminaries at 4. Billings Farm runs its own Wassail program all three days, with the orchard wassailing on Friday evening."],
   around='Getting around: Vermont is a driving state. I-89 links Burlington, Montpelier and Barre with White River Junction, a few minutes from Woodstock on US 4. Check road conditions before a winter drive; the mountain passes can close in a storm.',
   stayP='We would book a night in Woodstock for Wassail Weekend and Billings Farm, or stay in Montpelier for the library morning, the Grange sing-along and the Nutcracker in Barre.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-vt'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Vermont', 'Saturday and Sunday by area, with times and the forecast'],
                 [STATE, 'Christmas events across Vermont', 'Our Vermont state guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITIES]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        cs, cn = CITY[k]
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
                 [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:3]
        links += [[STATE, 'Christmas events across Vermont', 'Our Vermont state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"""  // a state weekend page with other guides in the state would pool their cards here (poolTop 50); Vermont has none
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
""" if state and SPOOL else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/vermont-regions.md, docs/state-autopilot.md).
// Written by tools/regions/vt/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-VT/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-vt-this-weekend-map" }},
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
    state: "-vt", stateName: "Vermont",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/vt/reg_vt.py. The guide and the weekend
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
  stay: {json.dumps(c.get('stay') or {n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('vermont', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-vt.js'), 'w').write(js(k, c, st))
        print('wrote', k)
