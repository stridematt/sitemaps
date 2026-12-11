"""Writes worker/src/wk-cities/alaska-ak.js for the Alaska state guide (Dec 10 2026, state autopilot; docs/alaska-regions.md).
Alaska has one guide, so its weekend page is a plain one (no pool). Run from anywhere: python3 tools/regions/ak/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
K, ST, SN = 'alaska', 'ak', 'Alaska'
GUIDE = '/alaska-events/best-christmas-activities'
C = dict(seo='Alaska', short='Alaska', inName='Alaska', lat=61.35, lng=-149.5, r=1, hub='anchorage-ak', metro='anchorage-ak',
   stay22=('61.2176', '-149.8997', 'Anchorage, Alaska'), stayCity='Anchorage, Alaska', todoTerm='Anchorage, Alaska',
   test=[('Anchorage and Eagle River', 'anchorage, eagle river, chugiak'),
         ('Girdwood and Seward', 'girdwood, seward'),
         ('Palmer and Wasilla', 'palmer, wasilla, big lake, houston'),
         ('Fairbanks and North Pole', 'fairbanks, north pole'),
         ('Kenai Peninsula, Kodiak and Juneau', 'soldotna, kenai, homer, kodiak, juneau')],
   order=['Anchorage and Eagle River', 'Palmer and Wasilla', 'Girdwood and Seward', 'Fairbanks and North Pole', 'Kenai Peninsula, Kodiak and Juneau'],
   landmark=('Bright Up the Night', 'bright up the night', 'Nightly to January 2, 5 to 9 pm at the Alaska State Fairgrounds in Palmer; $25 a vehicle at the gate for up to 8 people'),
   wk=('Fairbanks Winter Solstice Festival', 'winter solstice festival in fairbanks'),
   demand='bright up the night|santa claus house|winter solstice festival in fairbanks|christmas factory|reindeer|colony christmas|harbor lights|brighter winter nights|north pole express|alyeska|nutcracker by next step|christmas carol',
   skip='the nutcracker in anchorage|solstice tree tour|take a photo with santa|zoo lights',
   intro=["Alaska's Christmas weekends are short on daylight and long on lights, and we, Matt and Kelsey, would plan them around that: a daytime stop while it is bright, then a light show or a parade once it is dark, with real winter layers for everyone. Anchorage and the Mat-Su Valley hold most of what is on, and Girdwood, Fairbanks and the coast follow. Each event was checked on its host's own page and comes with times, prices and the forecast.",
          "This Saturday, Palmer's Colony Christmas has its Parade of Lights at 5 pm with fireworks after, Kincaid Park opens its Solstice Tree Tour to walkers from 4 to 8, and the Eagle River Nature Center makes ice lanterns with kids in the afternoon. Downtown Fairbanks starts its Winter Solstice Festival on Friday, and on Sunday the Alaska Zoo holds Christmas for the Animals before Zoo Lights opens at 5."],
   around='Getting around: Alaska at Christmas is a driving state. The Glenn Highway links Anchorage, Eagle River and Palmer, the Parks Highway runs to Wasilla, and the Seward Highway follows Turnagain Arm to Girdwood. Fairbanks, Kodiak and Juneau are a flight or a long drive away, so we would keep each day in one place.',
   stayP='We would base ourselves in Anchorage. Eagle River is about 20 minutes away, Palmer and Wasilla about an hour up the Glenn and Parks highways, and Girdwood about 40 minutes down the Seward Highway.')
TODO = 'A Christmas trip to Alaska leaves the short daylight hours free before the lights come on. These are the tours and tickets families book around Anchorage, with reviews from other parents and free cancellation on many.'

def js(c):
    base = f'/christmas-events/{K}-{ST}'
    links = [[GUIDE + '/this-weekend', f'Christmas events this weekend: {SN}', 'Saturday and Sunday by area, with times and the forecast'],
             ['/blog/christmas-train-ride-alaska', 'Christmas train rides in Alaska', 'The Alaska Railroad Holiday Train from Anchorage'],
             ['/christmas-eve-services/anchorage-ak', 'Christmas Eve services in Anchorage', 'Service times across the city'],
             ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['test'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/alaska-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ak/mk_wk.py. A state guide, the only guide in Alaska: its base is a placeholder address that never
// had a page (the D1 move row joins it to the guide by place_id US-HI/{K}), so the weekend machinery works as for every other
// guide. No pool: there are no other Alaska guides to take in, so this is a plain weekend page.
export default {{
  base: "{base}",
  guide: "{GUIDE}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{K}-{ST}-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "state",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-{ST}", stateName: "{SN}",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ak/reg_hi.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['order'][0])}; }},
  order: {json.dumps(c['order'])},
  unit: "area",
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/{K}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n in c['order']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    for s in C['intro']: assert 200 <= len(s) <= 700, len(s)
    assert 'Matt and Kelsey' in C['intro'][0] and not C['intro'][0].startswith("We're Matt and Kelsey")
    assert len(C['short']) <= 14
    open(os.path.join(ROOT, 'worker/src/wk-cities', f'{K}-{ST}.js'), 'w').write(js(C))
    print('wrote', K)
