"""Writes worker/src/wk-cities/mississippi-ms.js for the Mississippi state guide (Dec 10 2026, state autopilot;
docs/mississippi-regions.md). Mississippi has no city or region guide, so the state weekend page lists the state guide's own
cards (no pool). Run from anywhere: python3 tools/regions/ms/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
STATE = '/mississippi-events/best-christmas-activities'
TRAIN = ('/blog/christmas-train-ride-mississippi', 'Christmas train rides in Mississippi', 'Holiday Lights and The Polar Experience at TrainTastic in Gulfport')
TODO = 'A Christmas weekend in Mississippi has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'
S = dict(seo='Mississippi', short='Mississippi', inName='Mississippi', lat=32.7, lng=-89.7, r=1, hub='jackson-ms', metro='jackson',
   stay22=('32.2988', '-90.1848', 'Jackson, Mississippi'), stayCity='Jackson, Mississippi', todoTerm='Mississippi',
   areas=[('The Gulf Coast', 'gulfport, biloxi, ocean springs, long beach, pass christian, bay st'),
          ('DeSoto County and Tunica', 'olive branch, southaven, hernando, horn lake, tunica'),
          ('Oxford and Tupelo', 'oxford, tupelo, columbus, starkville'),
          ('Jackson and Madison', 'jackson, flowood, madison, ridgeland, brandon, clinton, pearl'),
          ('Meridian and the Pine Belt', 'meridian, chunky, laurel, hattiesburg')],
   landmark=('Gulfport Harbor Lights', 'gulfport harbor lights', 'Nightly to January 2 at Jones Park, 5:30 to 10:30 pm; the box office closes at 9:30 pm and admission is cheaper online'),
   wk=('Olive Branch Light Garden', 'light garden'),
   demand='harbor lights|light garden|walk of lights|oxford on ice|landrum|lazy acres|merrehope|christmas dream|elf|winter wonderland|electric christmas|cedar hill',
   skip='southern lights|journey to the north pole|tupelo christmas parade|polar experience|holiday lights at traintastic',
   intro=["Mississippi spreads its Christmas from the Gulfport waterfront to the hills around Oxford, and as Matt and Kelsey we would pick one corner of the state for a weekend instead of crossing it. The big lights run nightly on the coast and in Olive Branch, while the farms near Laurel and Meridian open on listed nights. Every event here was checked on its host's own page, set out by area with start times, prices and the forecast.",
          "Saturday, December 12 is a full day in Oxford, with Santa free at the Ford Center from 1 pm and the rink and Walk of Lights from 5. Meridian has A Very Electric Christmas at 11:30 am and Elf that night, Jackson has Snow Much Fun at the natural science museum, and Landrum's Homestead and Lazy Acres both light up after dark."],
   around='Getting around: Mississippi is a driving state. I-55 runs from the Memphis suburbs past Jackson, I-20 runs east from Jackson to Meridian, I-59 runs down to Laurel and Hattiesburg, and Gulfport is about two and a half hours south of Jackson on the coast.',
   stayP='We would pick a base by the part of the state we are visiting: Gulfport for the coast, Oxford for the north, Jackson for the middle, and Meridian for the farm lights to the east.')

def js(k, c, state=False):
    guide = STATE; base = f'/christmas-events/{k}-ms'
    links = [[guide + '/this-weekend', 'Christmas events this weekend: Mississippi', 'Saturday and Sunday by area, with times and the forecast'],
             ['/tennessee-events/memphis/best-christmas-activities', 'Christmas events in Memphis', 'Our Memphis city guide, next door to DeSoto County'],
             ['/alabama-events/mobile-gulf-coast/best-christmas-activities', 'Christmas events in Mobile and the Gulf Coast', 'Our Alabama Gulf Coast guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = '  // Mississippi has no other guide, so this page lists its own cards (no pool); poolTop keeps the state rule\n  poolTop: 50,\n'
    kind = 'A state guide' if state else 'A region guide'
    basenote = 'its base is a placeholder address that never had a page' if state else f'its base is the old town page /christmas-events/{k}-ok (gone once the merge SQL runs; the Wisconsin model)'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/mississippi-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ms/mk_wk.py. {kind}: {basenote} (the D1
// move row joins it to the guide by place_id US-MS/{k}), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/mississippi), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ms-this-weekend-map" }},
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
    state: "-ms", stateName: "Mississippi",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ms/reg_ms.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/mississippi",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    c = S
    for s in c['intro']: assert 200 <= len(s) <= 700, len(s)
    assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey")
    assert len(c['short']) <= 14
    open(os.path.join(ROOT, 'worker/src/wk-cities', 'mississippi-ms.js'), 'w').write(js('mississippi', c, True))
    print('wrote mississippi')
