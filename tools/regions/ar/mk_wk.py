"""Writes worker/src/wk-cities/<key>-ar.js for the new Arkansas guides (Dec 10 2026, state autopilot; docs/arkansas-regions.md).
Copied from tools/regions/ar/mk_wk.py. Run from anywhere: python3 tools/regions/ar/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/arkansas-events/{}/best-christmas-activities'
STATE = '/arkansas-events/best-christmas-activities'
CITY = [('little-rock', 'Little Rock')]
REG = [('northwest-arkansas', 'Fayetteville and Northwest Arkansas')]
# `state` is the old state page (/christmas-events/arkansas), never the state guide (Missouri lesson, wkCallout)
TRAIN = ('/blog/christmas-train-ride-arkansas', 'Christmas train rides in Arkansas', 'The Holiday Express from Springdale, the Christmas Express in Eureka Springs and more')
# Since Dec 9 2026 (PR #984) every event page is noindex, so guides lead with the events people search by name; guideSkip keeps
# out events that are over (they ranked in November) and train rides (their own ride pages).
SKIP = 'polar express|tree lighting|holiday express|pajama train|lighting of the square|christmas express'

C = {
 'northwest-arkansas': dict(seo='Northwest Arkansas', short='NW Arkansas', inName='Fayetteville and Northwest Arkansas', lat=36.2, lng=-94.18, r=0.3, hub='fayetteville-ar', metro='fayetteville',
   stay22=('36.0626', '-94.1574', 'Fayetteville, Arkansas'), stayCity='Fayetteville, Arkansas', todoTerm='Fayetteville, Arkansas', place='region', say='Fayetteville and Northwest Arkansas',
   areas=[('Fayetteville', 'fayetteville, farmington, prairie grove, elkins, greenland'),
          ('Springdale', 'springdale, johnson, tontitown, lowell'),
          ('Rogers and Bentonville', 'rogers, bentonville, bella vista, centerton, cave springs, pea ridge')],
   landmark=('Lights of the Ozarks', 'lights of the ozarks$', 'Free, nightly to January 1, 5 pm to 1 am, on the Fayetteville Square'),
   wk=('Bentonville Christmas Parade', 'bentonville christmas parade'),
   demand='lights of the ozarks|bentonville christmas parade|light show nwa|nutcracker|sona|every christmas story|zing|santa|whoville|gingerbread|snowman',
   intro=["Four towns along I-49 split the Christmas work in Northwest Arkansas: Fayetteville keeps the lights on its Square, Springdale has the trains and the ballet, and Rogers and Bentonville split the museum mornings and the big parade. Matt and Kelsey sorted this weekend's events by town, each confirmed with the people who run it, with start times, prices and the forecast for Saturday and Sunday.",
          "Saturday, December 12 is the full day: the Grinch at a Bentonville gym in the morning, Santa reading at the Rogers Historical Museum at 11 and 1, A Very SoNA Christmas at 2 or 7:30, and the Bentonville Christmas Parade at 6. Sunday is quieter, with The Snowman family concert at 2 and brunch with Santa at the AC Hotel."],
   around="Getting around: Northwest Arkansas is a driving area. I-49 runs north from Fayetteville through Springdale and Rogers to Bentonville, about half an hour end to end, and the Razorback Regional Greenway links the four downtowns for anyone on a bike.",
   stayP="We would stay near the Fayetteville Square for the lights, or in downtown Bentonville for the parade and the Amazeum; the two are about 30 minutes apart on I-49."),
 'arkansas': dict(seo='Arkansas', short='Arkansas', inName='Arkansas', lat=35.0, lng=-92.4, r=1, hub='hot-springs-ar', metro='little-rock',
   stay22=('34.5037', '-93.0552', 'Hot Springs, Arkansas'), stayCity='Hot Springs, Arkansas', todoTerm='Hot Springs, Arkansas', place='state', say='Arkansas',
   areas=[('Fort Smith and Van Buren', 'fort smith, van buren, alma, barling'),
          ('Hot Springs and Central Arkansas', 'hot springs, searcy, judsonia, benton(?!ville), bryant, conway, little rock, north little rock, sherwood, jacksonville, maumelle, cabot'),
          ('Jonesboro and the Delta', 'jonesboro, paragould, marion, west memphis, blytheville'),
          ('Northwest Arkansas', 'fayetteville, springdale, rogers, bentonville, bella vista, eureka springs')],
   landmark=('Garvan Gardens Holiday Lights', 'garvan', 'Nightly to December 31, 5 to 9:30 pm, timed tickets, in Hot Springs'),
   wk=('Van Buren Christmas Parade', 'van buren christmas parade'),
   demand='garvan|van buren christmas parade|christmas at the park|christmas at the parks|creekmore|light the night|west memphis christmas parade|scrooge|whoville|santa|nutcracker',
   pool=['/christmas-events/little-rock-ar', '/christmas-events/northwest-arkansas-ar'],
   leave=['/christmas-events/little-rock-ar'],
   intro=["Arkansas on a December weekend means choosing a corner: the Fort Smith and Van Buren river towns, Hot Springs and Searcy in the middle, Jonesboro and the Delta, or Fayetteville and the I-49 towns up north. Matt and Kelsey list every event we confirmed with its host for Saturday and Sunday, by area, with start times, prices and the forecast. Little Rock has a weekend list of its own, linked at the bottom.",
          "Saturday, December 12 has a parade at each end of the state: West Memphis rolls down Broadway at 10:30 am, and Van Buren comes down Main Street at 6 pm after a day of Whoville on the same street. In between, the Garvan gardens in Hot Springs open their lit paths at 5, and Jonesboro's Christmas at the Park opens at 5:30."],
   around="Getting around: Arkansas is a driving state. I-40 links Fort Smith, Little Rock and West Memphis, I-49 runs up through Northwest Arkansas, Hot Springs is about an hour southwest of Little Rock on I-30 and US 70, and Jonesboro is an hour north of I-40 on I-555.",
   stayP='We would base a statewide weekend in Hot Springs: the Garvan gardens are 15 minutes away, and Little Rock is about an hour.'),
}
for _c in C.values(): _c['skip'] = SKIP


def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-ar'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend in {n}', 'Its own weekend list'] for x, n in CITY]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY]
        links += [[STATE, 'Christmas events across Arkansas', 'Our Arkansas guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = ''
    if c.get('pool'):
        pool = (f"\n  // Dec 10 2026 (state autopilot): the state weekend page and the state guide's counts take in every Arkansas guide's cards\n"
                f"  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.\n"
                f"  poolTop: 50,\n  pool: {json.dumps(c['pool'])},\n"
                f"  // Search Console (28 days to Dec 10 2026): the Little Rock weekend page already ranks (383 impressions, 17 clicks), so its\n"
                f"  // events stay on it (linked from the intro and footer); the new Northwest Arkansas page is pooled\n"
                f"  wkLeave: {{ bases: {json.dumps(c['leave'])} }},")
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/arkansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ar/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AR/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: {json.dumps(c['stay22'][2])}, c: "{k}-ar-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['say'])}, placeWord: "{c['place']}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-ar", stateName: "Arkansas",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ar/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",{pool}
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/arkansas",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    for k, c in C.items():
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ar.js'), 'w').write(js(k, c))
        print('wrote', k)
