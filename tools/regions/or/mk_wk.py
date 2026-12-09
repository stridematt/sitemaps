"""Writes worker/src/wk-cities/<key>-or.js for the Oregon region and state guides (Dec 9 2026, state autopilot;
docs/oregon-regions.md). Run from the repo root: python3 tools/regions/or/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/oregon-events/{}/best-christmas-activities'
PORTLAND = G.format('portland'); STATE = '/oregon-events/best-christmas-activities'
ALL = [('beaverton-hillsboro', 'Beaverton and Hillsboro'), ('salem-mid-valley', 'Salem and the Mid-Valley'), ('eugene-springfield', 'Eugene and Springfield')]
# key (the placeholder base /christmas-events/<key>-or and place US-OR/<key>) -> the guide's path segment. Salem and Eugene
# keep short guide addresses; their keys differ from the real town pages /christmas-events/salem-or and eugene-or.
SEG = {'salem-mid-valley': 'salem', 'eugene-springfield': 'eugene'}
PATH = lambda k: STATE if k == 'oregon' else G.format(SEG.get(k, k))
TRAIN = ('/blog/christmas-train-ride-oregon', 'Christmas train rides in Oregon', 'The Holiday Express, the Candy Cane Express and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."
PDX = 'portland, gresham, happy valley, milwaukie, oregon city, lake oswego, west linn, sandy, beaverton, hillsboro, tigard, tualatin, sherwood, wilsonville, forest grove, cornelius, north plains, vancouver, washougal, camas'

C = {
 'beaverton-hillsboro': dict(seo='Beaverton', short='Beaverton', inName='Beaverton and Hillsboro', lat=45.47, lng=-122.86, r=0.25, hub='beaverton-or', metro='portland',
   stay22=('45.4871', '-122.8037', 'Beaverton'), stayCity='Beaverton, Oregon', todoTerm='Beaverton, Oregon',
   areas=[('Beaverton, Tigard and Tualatin', 'beaverton, portland, tigard, tualatin, sherwood, wilsonville, lake oswego'),
          ('Hillsboro and Forest Grove', 'hillsboro, forest grove, cornelius, north plains, banks')],
   landmark=('Theatre in the Grove Christmas Story', 'a christmas story: the musical at theatre in the grove', 'Adult tickets are $22, on set dates through Sunday, December 20'),
   wk=('Jackson Bottom Winter Wonderland', 'winter wonderland at jackson bottom'),
   demand='christmas story|winter wonderland|frog pond|bridgeport|christmas cottage|snow much fun|old fashioned christmas|lights walk|posada',
   skip='washington square|tree lighting|holly days|drone show|orenco',
   intro=[WE + "Beaverton and Hillsboro, the towns west and south of Portland: Beaverton, Tigard, Tualatin, Sherwood and Wilsonville, and Hillsboro and Forest Grove farther out." + CHK,
          "Saturday, December 12 is the full one: the Winter Wonderland at Jackson Bottom Wetlands in Hillsboro, Santa and Mrs. Claus at Frog Pond Farm in Wilsonville and the neighbors' lights walk on Avon Street in Tigard. For two of you, A Christmas Story: The Musical at Theatre in the Grove is the easy pick."],
   around='Getting around: the west side is a driving area. The 26 runs out to Hillsboro, the 217 links Beaverton and Tigard, and the 5 heads south to Tualatin and Wilsonville. MAX Blue Line trains run from Portland through Beaverton to Hillsboro.',
   stayP='We would pick a base in Beaverton, in the middle of the west side. From there Hillsboro is out the 26 and Tigard is just down the 217.'),
 'salem-mid-valley': dict(seo='Salem', short='Salem', inName='Salem and the Mid-Valley', lat=44.80, lng=-123.03, r=0.45, hub='salem-or', metro='portland',
   stay22=('44.9429', '-123.0351', 'Salem'), stayCity='Salem, Oregon', todoTerm='Salem, Oregon',
   areas=[('Salem, Keizer and Silverton', 'salem, keizer, silverton, sublimity, aumsville, woodburn, mt. angel, mount angel, stayton, brooks'),
          ('McMinnville and Newberg', 'mcminnville, newberg, dallas, monmouth, dundee, carlton'),
          ('Albany and Corvallis', 'albany, corvallis, philomath, lebanon, sweet home, millersburg, harrisburg')],
   landmark=('Silverton Christmas Market', 'silverton christmas market', 'Nightly from 5 to 9 pm at The Oregon Garden through December 31; children 5 and under free'),
   wk=('Keizer Holiday Lights Parade', 'keizer holiday lights parade'),
   demand='christmas market|glow oregon|north pole|nutcracker|silver falls|carousel|parade of lights|breakfast with santa',
   skip='storybook land|candy cane express|salem christmas parade|downtown salem holiday parade|tree lighting|magic at the mill',
   intro=[WE + "Salem and the Mid-Valley, from Salem, Keizer and Silverton to McMinnville and Newberg, and south to Albany, Corvallis and Lebanon." + CHK,
          "Saturday, December 12 ends on River Road with the Keizer Holiday Lights Parade at 7 pm, free to watch. Earlier that day Santa is at the Albany carousel and Silver Falls holds its Winter Festival. For two of you, the Silverton Christmas Market at The Oregon Garden is the easy pick."],
   around='Getting around: the mid-valley is a driving region. The 5 runs from Woodburn through Salem to Albany, Highway 99W links McMinnville, Newberg and Corvallis, and Highway 213 climbs to Silverton.',
   stayP='We would pick a base in Salem, in the middle of the valley. From there Silverton is 20 minutes east and Albany is half an hour south on the 5.'),
 'eugene-springfield': dict(seo='Eugene', short='Eugene', inName='Eugene and Springfield', lat=44.00, lng=-123.03, r=0.4, hub='eugene-or', metro='portland',
   stay22=('44.0521', '-123.0868', 'Eugene'), stayCity='Eugene, Oregon', todoTerm='Eugene, Oregon',
   areas=[('Eugene and Springfield', 'eugene, springfield, veneta, junction city, pleasant hill, leaburg, oakridge, crescent lake, mckenzie'),
          ('Cottage Grove and Creswell', 'cottage grove, creswell')],
   landmark=('Eugene Ballet Nutcracker', 'eugene ballet: the nutcracker', 'Six shows at the Hult Center from December 19 to 24; tickets from $32'),
   wk=('Cottage Grove Speedway Lights', 'walking in a winter wonderland at cottage grove speedway'),
   demand='nutcracker|winter wonderland|candlelight|snow shows|heart of christmas|christmas at pemberley|winter lights|cirque|northern lights|elf',
   skip='oakway|festival of trees|saturday market|sensory santa',
   intro=[WE + "Eugene and Springfield, with Cottage Grove and Creswell to the south and Pleasant Hill, Veneta and the McKenzie valley around them." + CHK,
          "Saturday, December 12 is busy: a free family music morning downtown, Santa and the 6 pm snow show at 5th Street Public Market, and the Creswell Winter Lights Festival. For the whole family, the Cottage Grove Speedway lights are open that night until 10. For two of you, the Holiday Concert in Eugene that evening is the easy pick."],
   around='Getting around: Eugene and Springfield are a driving area with good buses. LTD buses and the EmX line link downtown Eugene with Springfield, and the 5 runs south to Creswell and Cottage Grove.',
   stayP='We would pick a base in downtown Eugene, near the Hult Center. From there Springfield is across the river and Cottage Grove is 20 minutes south.'),
 'oregon': dict(seo='Oregon', short='Oregon', inName='Oregon', lat=44.0, lng=-122.0, r=1, hub='coos-bay-or', metro='portland',
   stay22=('44.9429', '-123.0351', 'Salem, Oregon'), stayCity='Salem, Oregon', todoTerm='Oregon',
   areas=[('Portland and the west side', PDX),
          ('The coast', 'charleston, coos bay, north bend, florence, mapleton, yachats, gardiner, winchester bay, newport, garibaldi'),
          ('Southern and Central Oregon', 'medford, ashland, grants pass, gold hill, bend, redmond, sisters'),
          ('The Willamette Valley', 'salem, keizer, eugene, albany, corvallis')],
   landmark=('Shore Acres Holiday Lights', 'holiday lights at shore acres', 'Every night to December 31, 4:30 to 9 pm; buy the $10 timed parking ahead'),
   wk=('Breakfast with Santa in Medford', 'breakfast with santa at roguex'),
   demand='shore acres|railway museum|lantern walk|sleigh bells|breakfast with santa|glow oregon|speedway|candlelight|frog pond|north pole',
   skip='silverton christmas market|christmas story|eugene ballet|keizer holiday lights|jackson bottom|storybook land|candy cane express|zoolights|christmas ships|holiday express',
   intro=[WE + "all of Oregon: every Christmas event on our Oregon guides this weekend, from Portland, Beaverton and Salem to Eugene, the south coast and Medford." + CHK,
          "The state is a long drive end to end, so we would pick one area a day. On the coast, the Shore Acres lights and the railway museum in Coos Bay are on every night. In Medford, Breakfast with Santa at RogueX is on Saturday morning, with children 12 and under free."],
   around='Getting around: Oregon is a driving state. The 5 runs the length of the Willamette Valley from Portland through Salem and Eugene to Medford, and Highway 101 follows the coast.',
   stayP='We would pick a base in Salem, in the middle of the valley. From there Portland is an hour north and Eugene an hour south; the coast takes a night of its own.'),
}

def js(k, c):
    guide = PATH(k)
    base = f'/christmas-events/{k}-or'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
             [PORTLAND, 'Christmas events in Portland', 'Our Portland city guide']]
    links += [[PATH(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k]
    if k != 'oregon': links.append([STATE, 'Christmas events across Oregon', 'Our state guide, with the coast and Medford'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'oregon':
        state_extra = ('  // Dec 9 2026 (state autopilot): the state weekend page counts every Oregon event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  pool: ["/christmas-events/portland-or", ' + ', '.join(f'"/christmas-events/{x}-or"' for x, _ in ALL) + '],\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    kind = 'state' if k == 'oregon' else 'region'
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/oregon-regions.md, docs/state-autopilot.md).
// Written by tools/regions/or/mk_wk.py. A {kind} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OR/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-or-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{kind}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-or", stateName: "Oregon",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/or/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][-1][0] if k == 'oregon' else c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{state_extra}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-or.js'), 'w').write(js(k, c))
        print('wrote', k)
