"""Writes worker/src/wk-cities/<key>-ks.js for the new Kansas guides (Dec 10 2026, state autopilot; docs/kansas-regions.md).
Copied from tools/regions/mo/mk_wk.py. Run from anywhere: python3 tools/regions/ks/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/kansas-events/{}/best-christmas-activities'
STATE = '/kansas-events/best-christmas-activities'
CITY = [('wichita', 'Wichita'), ('topeka', 'Topeka')]
REG = [('johnson-county', 'Overland Park and Johnson County')]
# `state` is the old state page (/christmas-events/kansas), never the state guide (Missouri lesson, wkCallout)
TRAIN = ('/blog/christmas-train-ride-kansas', 'Christmas train rides in Kansas', 'The Cowtown Santa Express in Abilene, Watson&rsquo;s Christmas Express in Wichita and more')
# Since Dec 9 2026 (PR #984) every event page is noindex, so guides lead with the events people search by name; guideSkip keeps
# out events that are over (they ranked in November) and train rides (their own ride pages).
SKIP = 'polar express|tree lighting|sar-ko|nutcracker tea party|santa rescue|christmas express|santa express'

C = {
 'johnson-county': dict(seo='Overland Park', short='Overland Park', inName='Overland Park and Johnson County', lat=38.98, lng=-94.75, r=0.35, hub='overland-park-ks', metro='kansas-city',
   stay22=('38.9822', '-94.6708', 'Overland Park'), stayCity='Overland Park, Kansas', todoTerm='Overland Park, Kansas', place='region', say='Overland Park and Johnson County',
   areas=[('Overland Park and Leawood', 'overland park, leawood, prairie village, mission, merriam'),
          ('Olathe, Lenexa and Shawnee', 'olathe, lenexa, shawnee, gardner, de soto'),
          ('Kansas City, Kansas and Leavenworth', 'kansas city, bonner springs, leavenworth, lansing, edwardsville')],
   landmark=('Farmstead Lane Lights', 'farmstead lane', 'Free, nightly through December 31, 5 to 10 pm, from your car with the radio on 90.5 FM'),
   wk=('Overland Park Luminary Walk', 'luminary walk'),
   demand='farmstead lane|luminary walk|knights of lights|winter wonderland|twinkle|olde world christmas|rudolph|electric glow|solstice|santastravaganza|santa at the market',
   intro=["The Kansas side of Kansas City spreads its Christmas across parks, garden centers and one children's farm, and this is Matt and Kelsey's pick of it for the weekend: Overland Park and Leawood, Olathe, Lenexa and Shawnee, and up north Kansas City, Kansas, Bonner Springs and Leavenworth. Every event was checked with the people who run it, and Saturday and Sunday are set out by area with start times, prices and the forecast.",
          "Saturday, December 12 is full of Santa: free photos at Family Tree Nursery from 10, a sensory-friendly visit at Cultivate the same morning, and Santa or the Grinch at the Olathe Community Center from 11. After dark the Farmstead Lane lights are free from the car, and the Arboretum's Luminary Walk has timed tickets on Friday and Saturday nights."],
   around="Getting around: the Kansas side is a driving area. I-435 links Overland Park, Leawood and Lenexa, K-10 and I-35 head out to Olathe and Shawnee, and I-70 and K-7 run north to Kansas City, Kansas, Bonner Springs and Leavenworth.",
   stayP="We would pick a base in Overland Park, near College Boulevard. The Farmstead and the Arboretum are 20 minutes south, and Bonner Springs about half an hour north."),
 'kansas': dict(seo='Kansas', short='Kansas', inName='Kansas', lat=38.5, lng=-97.6, r=1, hub='wichita-ks', metro='wichita',
   stay22=('37.6872', '-97.3301', 'Wichita, Kansas'), stayCity='Wichita, Kansas', todoTerm='Wichita, Kansas', place='state', say='Kansas',
   areas=[('Wichita and South Central Kansas', 'wichita, derby, andover, towanda, newton, halstead, hutchinson, hesston, mcpherson, winfield, el dorado, augusta, maize, haysville, goddard, mulvane, kingman, park city'),
          ('Topeka, Lawrence and Manhattan', 'topeka, lawrence, manhattan, emporia'),
          ('Overland Park and the Kansas City Side', 'overland park, olathe, lenexa, shawnee, leawood, prairie village, mission, merriam, kansas city, bonner springs, leavenworth, gardner')],
   landmark=('Winfield Isle of Lights', 'isle of lights', 'Nightly to December 30, 6 to 10 pm, in Island Park'),
   wk=('Hutchinson Zoo Holiday Lights', 'hutchinson zoo'),
   demand='isle of lights|hutchinson zoo|illuminations|wild lights|country christmas|zoo lights|winter wonderland|nutcracker|luminary walk|knights of lights|farmstead lane|cookies with santa',
   pool=['/christmas-events/wichita-ks', '/christmas-events/topeka-ks', '/christmas-events/johnson-county-ks'],
   leave=['/christmas-events/wichita-ks'],
   intro=["Kansas this weekend, outside Wichita, picked by Matt and Kelsey Cecil as two parents planning for their own: Topeka and Lawrence, Overland Park and the Kansas City side, McPherson, Hutchinson, Winfield and Manhattan. Wichita has a weekend list of its own, linked at the bottom. Every event here was confirmed with its organizer, and Saturday and Sunday are set out by area with start times, prices and the forecast.",
          "It is a big state for one weekend, so we would choose a corner. Saturday, December 12 opens the Hutchinson Zoo's Holiday Lights at 6, after Cookies with Santa and a free movie in McPherson. In the northeast, the Lawrence Nutcracker plays at 2 and 7, and the Topeka Zoo's lights stay on until 10."],
   around="Getting around: Kansas is a driving state. I-70 runs from Kansas City through Lawrence, Topeka and Abilene, I-135 from Salina through McPherson and Newton to Wichita, and Hutchinson is about an hour northwest of Wichita.",
   stayP='We would pick a base in Wichita for a Kansas Christmas weekend. Towanda, Hutchinson and Winfield are each about an hour or less away.'),
}
for _c in C.values(): _c['skip'] = SKIP


def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-ks'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend in {n}', 'Its own weekend list'] for x, n in CITY]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY]
        links += [[STATE, 'Christmas events across Kansas', 'Our Kansas guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = ''
    if c.get('pool'):
        pool = (f"\n  // Dec 10 2026 (state autopilot): the state weekend page and the state guide's counts take in every Kansas guide's cards\n"
                f"  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.\n"
                f"  poolTop: 50,\n  pool: {json.dumps(c['pool'])},\n"
                f"  // Search Console (28 days to Dec 10 2026): the Wichita weekend page already ranks (669 impressions, 11 clicks), so its events\n"
                f"  // stay on it (linked from the intro and footer); Topeka's (108) and the new Johnson County page are pooled\n"
                f"  wkLeave: {{ bases: {json.dumps(c['leave'])} }},")
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/kansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ks/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KS/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: {json.dumps(c['stay22'][2])}, c: "{k}-ks-this-weekend-map" }},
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
    state: "-ks", stateName: "Kansas",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ks/reg_*.py. The guide and the weekend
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
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/kansas",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ks.js'), 'w').write(js(k, c))
        print('wrote', k)
