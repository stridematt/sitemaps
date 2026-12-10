"""Writes worker/src/wk-cities/<key>-il.js for the new Illinois region guides (Dec 9 2026, state autopilot pass 1, Chicagoland;
docs/illinois-regions.md). Run from anywhere: python3 tools/regions/il/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/illinois-events/{}/best-christmas-activities'
STATE = '/christmas-events/illinois'
CITY = [('chicago', 'Chicago'), ('naperville', 'Naperville'), ('waukegan', 'Waukegan')]
REG = [('north-shore', 'Evanston and the North Shore'), ('northwest-suburbs', 'Schaumburg and the Northwest Suburbs'), ('dupage-county', 'Wheaton and DuPage County'),
       ('fox-valley', 'St. Charles and the Fox Valley'), ('joliet-southwest-suburbs', 'Joliet and the Southwest Suburbs')]
TRAIN = ('/blog/christmas-train-ride-illinois', 'Christmas train rides in Illinois', 'The Happy Holiday Railway in Union, the trolley in South Elgin and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."
# Dec 9 2026 (Matt, PR #984): every event page is noindex, so guides lead with the events people search by name; guideSkip
# only keeps out events that are over or are train rides (those have their own ride pages).
SKIP = 'tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin'

C = {
 'north-shore': dict(seo='North Shore', short='Evanston', inName='Evanston and the North Shore', lat=42.07, lng=-87.75, r=0.25, hub='evanston-il', metro='chicago', near=['chicago', 'waukegan'],
   stay22=('42.0451', '-87.6877', 'Evanston, North Shore'), stayCity='Evanston, Illinois', todoTerm='Evanston, Illinois', place='region',
   areas=[('Evanston, Skokie and Wilmette', 'evanston, skokie, wilmette, winnetka, kenilworth, lincolnwood, morton grove'),
          ('Glenview, Northbrook and Niles', 'glenview, northbrook, niles, park ridge, des plaines, rosemont, golf'),
          ('Glencoe to Lake Forest', 'glencoe, highland park, deerfield, lake forest, highwood, lake bluff')],
   landmark=('Lightscape at the Chicago Botanic Garden', 'lightscape', 'Timed tickets on select evenings to January 3, 4:30 to 10:30 pm; the price changes by date and time'),
   wk=('Willow Hill Lights in Northbrook', 'willow hill lights'),
   demand='lightscape|willow hill|holiday train|nutcracker|grove|ice show|follies|santa trail|elawa|symphony|ornament hunt|winter celebration',
   intro=[WE + "Evanston and the North Shore, from Evanston, Skokie and Wilmette through Glenview, Northbrook, Niles and Park Ridge, up the lake to Glencoe, Highland Park, Deerfield and Lake Forest." + CHK,
          "Two light shows carry the season: Lightscape at the Chicago Botanic Garden in Glencoe and the Willow Hill drive-thru in Northbrook. On Saturday the Santa Trail fills Maine Park in Park Ridge and the Hollyday Follies ice show plays Niles; for two of you, the candlelit Christmas past at The Grove in Glenview is the easy pick on Friday."],
   around="Getting around: the North Shore is easy without a car. Metra's Union Pacific North line runs up the lake from Evanston to Lake Forest, and the CTA Purple Line reaches Evanston and Wilmette; Glenview and Northbrook are on the Milwaukee District North line.",
   stayP='We would pick a base in Evanston, near the Metra. From there Glencoe and the Botanic Garden are 20 minutes north, and Chicago is a train ride south.'),
 'northwest-suburbs': dict(seo='Schaumburg', short='Schaumburg', inName='Schaumburg and the Northwest Suburbs', lat=42.06, lng=-88.05, r=0.25, hub='schaumburg-il', metro='chicago', near=['chicago', 'waukegan'],
   stay22=('42.0334', '-88.0834', 'Schaumburg'), stayCity='Schaumburg, Illinois', todoTerm='Schaumburg, Illinois', place='region',
   areas=[('Schaumburg, Hoffman Estates and Barrington', 'schaumburg, hoffman estates, south barrington, barrington, streamwood, hanover park, bartlett, elk grove'),
          ('Arlington Heights, Palatine and Mount Prospect', 'arlington heights, palatine, mount prospect, rolling meadows'),
          ('Wheeling, Buffalo Grove and Lake Zurich', 'wheeling, buffalo grove, prospect heights, lake zurich, long grove')],
   landmark=('Santa at Cabela&rsquo;s in Hoffman Estates', 'santa.s wonderland at cabela', 'Free photos with Santa every day through December 24; reserve up to seven days ahead'),
   wk=('Lollipop Lane in Wheeling', 'lollipop lane'),
   demand='cabela|christmas schooner|legoland|christmas carol|lollipop lane|frostival|cocoa crawl|real story of christmas|arboretum|holiday trolley|raupp',
   intro=[WE + "Schaumburg and the northwest suburbs, from Schaumburg, Hoffman Estates and South Barrington to Arlington Heights, Palatine and Mount Prospect, and up to Wheeling, Buffalo Grove and Lake Zurich." + CHK,
          "On Saturday, December 12 we would start at Frostival at the Arlington Heights Historical Museum and end at Lollipop Lane in Wheeling, where the Santa photo is free. For two of you, the Bartlett cocoa crawl and a night of The Christmas Schooner at Metropolis are the easy pair. Cabela's free Santa photos run every day."],
   around="Getting around: the northwest suburbs are mostly a driving area along I-90 and Route 53, though Metra's Union Pacific Northwest line stops in Arlington Heights and Palatine, a short walk from Metropolis.",
   stayP='We would pick a base in Schaumburg, near Woodfield. From there Hoffman Estates is just west and Arlington Heights is up Route 53.'),
 'dupage-county': dict(seo='DuPage County', short='DuPage County', inName='Wheaton and DuPage County', lat=41.86, lng=-88.03, r=0.25, hub='wheaton-il', metro='chicago', near=['naperville', 'chicago'],
   stay22=('41.8661', '-88.1070', 'Wheaton, DuPage County'), stayCity='Wheaton, Illinois', todoTerm='Wheaton, Illinois', place='region',
   areas=[('Wheaton, Glen Ellyn and Lombard', 'wheaton, glen ellyn, lombard, carol stream, bloomingdale, west chicago, winfield, glendale heights, addison'),
          ('Elmhurst, Oak Brook and Hinsdale', 'elmhurst, oak brook, hinsdale, downers grove, westmont, darien, woodridge, villa park, bensenville, la grange, western springs'),
          ('Oak Park, Berwyn and Cicero', 'oak park, berwyn, cicero, forest park, franklin park, brookfield, melrose park, riverside')],
   landmark=('Oak Brook Winter Lights', 'winter lights at central park', 'Free, every evening 4:30 to 9:30 pm to January 3, with a sensory friendly half hour from 4'),
   wk=('Lilacia Park Holiday Lights', 'lights in lilacia park'),
   demand='winter lights|lilacia|cantigny|kline creek|adams park|flower show|nutcracker|santa house|holly trolley|home for the holidays|hinsdale for the holidays|victorian',
   intro=[WE + "Wheaton and DuPage County, from Wheaton, Glen Ellyn and Lombard to Elmhurst, Oak Brook, Hinsdale and Downers Grove, with Oak Park, Berwyn and Cicero next door." + CHK,
          "Free lights are the draw: Winter Lights in Oak Brook, Lilacia Park in Lombard and Adams Park in Wheaton are all on every evening. On Saturday we would see Santa at the W Tent in Wheaton and the Santa House in Glen Ellyn; for two of you, skating at Cantigny before Sunday's light show is the easy pick."],
   around="Getting around: Metra's Union Pacific West line runs through Elmhurst, Lombard, Glen Ellyn and Wheaton, and the BNSF line through Hinsdale and Downers Grove; the lights in Oak Brook and Lombard are a short drive between them.",
   stayP='We would pick a base in Oak Brook, near the lights in Central Park. From there Lombard is 10 minutes west and Wheaton 20.'),
 'fox-valley': dict(seo='Fox Valley', short='Fox Valley', inName='St. Charles and the Fox Valley', lat=42.05, lng=-88.32, r=0.3, hub='st-charles-il', metro='chicago', near=['naperville', 'chicago'],
   stay22=('41.9142', '-88.3087', 'St. Charles, Fox Valley'), stayCity='St. Charles, Illinois', todoTerm='St. Charles, Illinois', place='region',
   areas=[('St. Charles, Geneva and Elgin', 'st. charles, saint charles, geneva, batavia, elgin, south elgin'),
          ('Algonquin, Dundee and Huntley', 'algonquin, west dundee, east dundee, carpentersville, lake in the hills, huntley'),
          ('Crystal Lake, Woodstock and McHenry', 'crystal lake, woodstock, mchenry, cary')],
   landmark=('Peck Farm Park Winter Wonder Lights', 'winter wonder lights at peck farm', 'Free with no registration, nightly 5 to 10 pm to January 1'),
   wk=('Horse-Drawn Carriage Rides in Geneva', 'horse-drawn carriage rides'),
   demand='peck farm|rock n|carriage|santa.s cottage|giving trees|nutcracker|saint lucia|santa hut|tree walk|gingerbread house walk|caroling to the animals',
   intro=[WE + "St. Charles and the Fox Valley, from St. Charles, Geneva and Elgin along the river to Algonquin, Huntley and the Dundees, and up to Crystal Lake, Woodstock and McHenry." + CHK,
          "Geneva's free carriage rides run Saturday and Sunday mornings, Santa's Cottage opens on the St. Charles plaza at 1 and Peck Farm Park lights up at 5. In Woodstock the Santa Hut and the gingerbread walk are on the square; for two of you, the Saint Lucia tea in Crystal Lake is the easy pick."],
   around="Getting around: the Fox Valley is a driving area along Route 31 and Randall Road. Metra's Union Pacific West line reaches Geneva and the Milwaukee District West line reaches Elgin; the Union Pacific Northwest line runs to Crystal Lake, Woodstock and McHenry.",
   stayP='We would pick a base in St. Charles, by the river. From there Geneva is five minutes south and Woodstock is 45 minutes north.'),
 'joliet-southwest-suburbs': dict(seo='Joliet', short='Joliet', inName='Joliet and the Southwest Suburbs', lat=41.58, lng=-87.88, r=0.3, hub='joliet-il', metro='chicago', near=['naperville', 'chicago'],
   stay22=('41.5250', '-88.0817', 'Joliet'), stayCity='Joliet, Illinois', todoTerm='Joliet, Illinois', place='region',
   areas=[('Joliet, Romeoville and Lockport', 'joliet, romeoville, lockport, shorewood, crest hill, lemont, minooka, plainfield'),
          ('Orland Park, Tinley Park and New Lenox', 'orland park, tinley park, mokena, new lenox, frankfort, oak forest'),
          ('Oak Lawn and the south suburbs', 'oak lawn, evergreen park, alsip, homewood, flossmoor, olympia fields, calumet city')],
   landmark=('Romeoville Festival of Lights', 'romeoville festival of lights', 'Nightly 4 to 11 pm to January 3 at Village Hall; drive or walk through'),
   wk=('Winter WondORLAND in Orland Park', 'winter wondorland'),
   demand='romeoville|world of illumination|wondorland|christmas in the commons|lighting up lemont|holidays on the green|wizards of winter|rialto|santa send-off|nutcracker|holly days|light up trail',
   intro=[WE + "Joliet and the southwest suburbs, from Joliet, Romeoville, Lockport and Lemont to Orland Park, Tinley Park, New Lenox and Frankfort, and Oak Lawn and the south suburbs." + CHK,
          "Saturday is a free festival day: the Holly Days ice show in Oak Lawn, Holidays on the Green in Frankfort and Winter WondORLAND on the Orland Park Village Green from 5. After dark the Romeoville Festival of Lights is on until 11; for two of you, a show at the Rialto in Joliet is the easy pick."],
   around="Getting around: this is a driving area along I-55, I-80 and LaGrange Road. Metra's Rock Island and Heritage Corridor lines reach Joliet, and the SouthWest Service stops in Orland Park.",
   stayP='We would pick a base in Orland Park, near Orland Square. From there Romeoville and Joliet are about 25 minutes west.'),
}
for _c in C.values(): _c['skip'] = SKIP


def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-il'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {dict(CITY + REG)[x]}', 'Our city guide'] for x in c['near']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG if x != k]
        links += [[STATE, 'Christmas events across Illinois', 'Our Illinois page']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"\n  // the state weekend page and the state guide's counts take in every Illinois guide's cards (wkPoolMerge); an event on two guides is kept once\n  pool: {json.dumps(c['pool'])}," if c.get('pool') else ''
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-il-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{c['place']}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-il", stateName: "Illinois",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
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
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-il.js'), 'w').write(js(k, c))
        print('wrote', k)
