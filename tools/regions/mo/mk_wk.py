"""Writes worker/src/wk-cities/<key>-mo.js for the new Missouri guides (Dec 9 2026, state autopilot; docs/missouri-regions.md).
Run from anywhere: python3 tools/regions/mo/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/missouri-events/{}/best-christmas-activities'
STATE = '/missouri-events/best-christmas-activities'
CITY = [('kansas-city', 'Kansas City'), ('st-louis', 'St. Louis'), ('springfield', 'Springfield')]
REG = [('kansas-city-suburbs', "Lee's Summit and the Kansas City Suburbs")]
# Dec 10 2026: `state` is the old state page, as Virginia and Alabama: wkCallout puts a "this weekend" box on the page named
# there, linking the first guide that names it, so naming the state guide gave it the suburbs' weekend box
TRAIN = ('/blog/christmas-train-ride-missouri', 'Christmas train rides in Missouri', 'The Polar Express in Branson and St. Louis, the Monett Holiday Express and more')
# Dec 9 2026 (Matt, PR #984): every event page is noindex, so guides lead with the events people search by name; guideSkip
# only keeps out events that are over or are train rides (those have their own ride pages).
SKIP = 'polar express train ride|tree lighting|north pole trail|living windows|christmas on the river'

C = {
 'kansas-city-suburbs': dict(seo="Lee's Summit", short="Lee's Summit", inName="Lee's Summit and the Kansas City Suburbs", lat=39.03, lng=-94.38, r=0.35, hub='lees-summit-mo', metro='kansas-city',
   stay22=('38.9108', '-94.3822', "Lee's Summit"), stayCity="Lee's Summit, Missouri", todoTerm="Kansas City, Missouri", place='region',
   areas=[("Lee's Summit and Raymore", "lee.s summit, raymore, kingsville, garden city, pleasant hill, greenwood"),
          ('Independence and Blue Springs', 'independence, blue springs, grain valley, oak grove, lone jack'),
          ('Liberty, Kearney and the Northland', 'liberty, kearney, gladstone, smithville, parkville, weston, platte city, riverside, excelsior springs, north kansas city')],
   landmark=("Lee's Summit Christmas in the Park", 'christmas in the park', "Free, nightly to December 31 at Longview Lake, from 5:30 pm"),
   wk=('Powell Gardens Festival of Lights', 'powell gardens festival of lights'),
   demand='christmas in the park|powell gardens|lighted christmas parade|lane of lights|holly jolly|hall of trees|littlest angel|mrs. claus|selfies with santa|skate with santa|wonder light|tree trail',
   intro=["Kansas City's suburbs have their own Christmas, close to home, and this is Matt and Kelsey's pick of it for the weekend: Lee's Summit and Raymore, Independence and Blue Springs, and north of the river Liberty, Kearney, Smithville and Excelsior Springs. Each event was checked with the people who run it, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "Saturday, December 12 is the big one: the Puppetry Arts Institute's marionette show at 11 in Independence, the Grinch's free cookie table in Blue Springs at 2, and Kearney's downtown night with a lighted parade at 6 and fireworks at 7. After dark, Christmas in the Park at Longview Lake is free from the car, and Powell Gardens' lights are on that night and again December 18 to 23."],
   around="Getting around: the suburbs are a driving area. I-470 and US-50 reach Lee's Summit and Raymore, I-70 runs east through Independence and Blue Springs, and I-35 heads north to Liberty and Kearney; Excelsior Springs is about 30 miles northeast of downtown Kansas City.",
   stayP="We would pick a base in Lee's Summit, near Longview Lake. From there Independence is 20 minutes north and Powell Gardens about 30 minutes east."),
 'missouri': dict(seo='Missouri', short='Missouri', inName='Missouri', lat=38.4, lng=-92.5, r=1, hub='branson-mo', metro='springfield-mo',
   stay22=('36.6437', '-93.2185', 'Branson, Missouri'), stayCity='Branson, Missouri', todoTerm='Branson, Missouri', place='state',
   areas=[('Branson and Table Rock Lake', 'branson, ridgedale, hollister, kimberling city, forsyth'),
          ('Joplin, Carthage and the Southwest', 'joplin, carthage, webb city, diamond, monett, neosho, carl junction'),
          ('Columbia and Jefferson City', 'columbia, hartsburg, jefferson city, ashland'),
          ('Lake of the Ozarks', 'osage beach, climax springs, camdenton, lake ozark'),
          ('St. Joseph and Kansas City', 'st. joseph, saint joseph, kansas city, lee.s summit, independence, blue springs, liberty, kearney, excelsior springs, gladstone, smithville, raymore, kingsville, weston, raytown, parkville'),
          ('St. Louis and the East', 'st. louis, saint louis, st. charles, saint charles, o.fallon, wentzville, ballwin, eureka, maryland heights, kirkwood, cape girardeau, hannibal'),
          ('Springfield and the Ozarks', 'springfield, ozark, nixa, republic, bolivar, lebanon, marshfield, willard')],
   landmark=('Branson Trail of Lights', 'trail of lights', 'Nightly to January 2, 2027, from 5 pm; $30 to $35 a carload'),
   wk=('Carthage Way of Salvation Lights', 'way of salvation'),
   demand='silver dollar city|way of salvation|big cedar|trail of lights|lights of joy|promised land|fountain show|sparkle in the park|jolly grove|polar bear express|merry ol|christmas in the park',
   pool=['/christmas-events/kansas-city-mo', '/christmas-events/st-louis-mo', '/christmas-events/springfield-mo', '/christmas-events/kansas-city-suburbs-mo'],
   leave=['/christmas-events/kansas-city-mo', '/christmas-events/st-louis-mo', '/christmas-events/springfield-mo'],
   intro=["Missouri's Christmas this weekend outside the big three cities, picked by Matt and Kelsey Cecil as two parents planning for their own: Branson and Table Rock Lake, Joplin and Carthage, Columbia, the Lake of the Ozarks, St. Joseph and the Kansas City suburbs. Kansas City, St. Louis and Springfield have weekend lists of their own, linked at the bottom. Every event here was confirmed with its organizer, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "The state is too big for one day, so we would pick a corner. In the southwest, Jolly Grove's ore cars in Diamond run Fridays and Saturdays from 4 until December 19, and the Way of Salvation lights in Carthage are free every night from 6. Around Branson, Silver Dollar City and four drive-through light shows are open all weekend."],
   around="Getting around: Missouri is a driving state. I-44 runs from St. Louis through Springfield to Joplin, I-70 from St. Louis through Columbia to Kansas City, and US-65 south from Springfield to Branson.",
   stayP='We would pick a base in Branson for a Christmas weekend. Silver Dollar City and the light shows are all close by, and Springfield is an hour north.'),
}
for _c in C.values(): _c['skip'] = SKIP


def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-mo'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend in {n}', 'Its own weekend list'] for x, n in CITY]
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY]
        links += [[STATE, 'Christmas events across Missouri', 'Our Missouri guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = ''
    if c.get('pool'):
        pool = (f"\n  // Dec 9 2026 (state autopilot): the state weekend page and the state guide's counts take in every Missouri guide's cards\n"
                f"  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.\n"
                f"  poolTop: 50,\n  pool: {json.dumps(c['pool'])},\n"
                f"  // Search Console (28 days to Dec 9 2026): the Kansas City (854 impressions, 40 clicks), St. Louis (633, 23) and Springfield\n"
                f"  // (392, 16) weekend pages already rank, so their events stay on their own weekend pages (linked from the intro and footer)\n"
                f"  wkLeave: {{ bases: {json.dumps(c['leave'])} }},")
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/missouri-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mo/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MO/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: {json.dumps(c['stay22'][2])}, c: "{k}-mo-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'] if c['place'] != 'region' else 'the Kansas City suburbs')}, placeWord: "{c['place']}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-mo", stateName: "Missouri",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mo/reg_*.py. The guide and the weekend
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
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/missouri",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-mo.js'), 'w').write(js(k, c))
        print('wrote', k)
