"""Writes worker/src/wk-cities/new-mexico-nm.js for the New Mexico state guide (Dec 10 2026, state autopilot;
docs/new-mexico-regions.md). The state weekend page pools the Albuquerque city guide (poolTop: 50).
Run from anywhere: python3 tools/regions/nm/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
STATE = '/new-mexico-events/best-christmas-activities'
ABQ = '/new-mexico-events/albuquerque/best-christmas-activities'
TRAIN = ('/blog/christmas-train-ride-new-mexico', 'Christmas train rides in New Mexico', "Pablo's Holiday Express from Lamy, Santa's Holiday Express from Chama and more")
TODO = 'A Christmas weekend in New Mexico has daylight hours to fill before the farolitos are lit. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'
S = dict(seo='New Mexico', short='New Mexico', inName='New Mexico', lat=34.5, lng=-106.0, r=1, hub='albuquerque-nm', metro='albuquerque',
   stay22=('35.6870', '-105.9378', 'Santa Fe, New Mexico'), stayCity='Santa Fe, New Mexico', todoTerm='New Mexico',
   areas=[('Santa Fe and Los Alamos', 'santa fe, lamy, los alamos, white rock, espanola, taos'),
          ('Las Cruces and Mesilla', 'las cruces, mesilla, radium springs'),
          ('Carlsbad and the southeast', 'carlsbad, roswell, hobbs, artesia'),
          ('The Albuquerque area', 'albuquerque, rio rancho, corrales, bernalillo, los lunas, belen, edgewood, los ranchos'),
          ('Farmington and the northwest', 'farmington, gallup, aztec')],
   landmark=('Christmas on the Pecos', 'christmas on the pecos boat', 'Nightly to December 31 (closed December 24) from Pecos River Village in Carlsbad; boats every half hour from 6 to 9:30 pm, $20 ages 13 and up and $15 ages 3 to 12'),
   wk=('Santa Fe Las Posadas', 'las posadas'),
   demand='christmas on the pecos|pecos express|la luz|posadas|farolito|luminaria|skate dona ana|home alone|skate with santa',
   skip='river of lights|twinkle light|luminaria tour|polar express|pablo|holiday express',
   intro=["New Mexico does Christmas by candlelight, from the farolitos on Canyon Road to the luminarias in Old Mesilla, and as Matt and Kelsey we would pick one part of the state for a weekend rather than drive it end to end. Albuquerque keeps its own weekend list, and its biggest nights are here too. Every event below was checked on its host's own page, set out by area with start times, prices and the forecast.",
          "On Saturday, December 12, Los Alamos has Home Alone with hot chocolate at the PEEC Nature Center at 4 and a free luminaria walk at North Mesa Stables from 5. Sunday brings the 50th Las Posadas procession around the Santa Fe Plaza at 5:30 pm, and Christmas on the Pecos sends its boats and train past the Carlsbad lights both nights."],
   around='Getting around: New Mexico is a driving state. I-25 runs from Santa Fe through Albuquerque down to Las Cruces, Los Alamos is about 45 minutes northwest of Santa Fe, and Carlsbad is in the southeast corner, about four and a half hours from Albuquerque. The Rail Runner train links Santa Fe and Albuquerque.',
   stayP='We would pick a base by the part of the state we are visiting: Santa Fe for Los Alamos and the Plaza, Las Cruces for Mesilla and Fort Selden, and Carlsbad for a night on the Pecos.')

def js(k, c, state=False):
    guide = STATE; base = f'/christmas-events/{k}-nm'
    links = [[guide + '/this-weekend', 'Christmas events this weekend: New Mexico', 'Saturday and Sunday by area, with times and the forecast'],
             [ABQ + '/this-weekend', 'Christmas events this weekend: Albuquerque', 'Our Albuquerque weekend list'],
             [ABQ, 'Christmas events in Albuquerque', 'Our city guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = """  // Dec 10 2026 (state autopilot): the state weekend page counts every New Mexico event this weekend, so it takes in the
  // Albuquerque guide's cards (serveWeekend, wkPoolMerge); an event on both guides is kept once
  poolTop: 50,
  pool: ["/christmas-events/albuquerque-nm"],
"""
    kind = 'A state guide' if state else 'A region guide'
    basenote = 'its base is a placeholder address that never had a page' if state else f'its base is the old town page /christmas-events/{k}-ok (gone once the merge SQL runs; the Wisconsin model)'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/new-mexico-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nm/mk_wk.py. {kind}: {basenote} (the D1
// move row joins it to the guide by place_id US-NM/{k}), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/new-mexico), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-nm-this-weekend-map" }},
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
    state: "-nm", stateName: "New Mexico",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/nm/reg_nm.py. The guide and the weekend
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
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/new-mexico",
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
    open(os.path.join(ROOT, 'worker/src/wk-cities', 'new-mexico-nm.js'), 'w').write(js('new-mexico', c, True))
    print('wrote new-mexico')
