"""Writes worker/src/wk-cities/<key>-tx.js for the Texas region guides (Dec 9 2026, state autopilot pass 1, the Dallas
and Fort Worth suburbs; copied from tools/regions/ca/mk_wk.py). Run from anywhere: python3 tools/regions/tx/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/texas-events/{}/best-christmas-activities'
STATE = '/christmas-events/texas'
ALL = [('mid-cities', 'Grapevine, Arlington and the Mid-Cities'), ('frisco-mckinney', 'Frisco, McKinney and Allen'), ('denton-lewisville', 'Denton, Lewisville and Addison'),
       ('rockwall-garland', 'Rockwall, Garland and Richardson'), ('waxahachie-cedar-hill', 'Waxahachie, Cedar Hill and Ellis County')]
CITY = {'mid-cities': ('fort-worth', 'Fort Worth'), 'frisco-mckinney': ('plano', 'Plano'), 'denton-lewisville': ('dallas', 'Dallas'),
        'rockwall-garland': ('dallas', 'Dallas'), 'waxahachie-cedar-hill': ('dallas', 'Dallas')}
TRAIN = ('/blog/christmas-train-ride-texas', 'Christmas train rides in Texas', "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more")
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."

C = {
 'mid-cities': dict(seo='Grapevine', short='Mid-Cities', inName='Grapevine, Arlington and the Mid-Cities', lat=32.84, lng=-97.07, r=0.25, hub='arlington-tx', metro='dallas',
   stay22=('32.9343', '-97.0781', 'Grapevine, Mid-Cities'), stayCity='Grapevine, Texas', todoTerm='Grapevine, Texas',
   areas=[('Grapevine, Coppell and Keller', 'grapevine, coppell, keller, southlake, colleyville'),
          ('Irving and Las Colinas', 'irving, las colinas'),
          ('Arlington, Grand Prairie and Mansfield', 'arlington, grand prairie, mansfield')],
   landmark=('Gaylord Texan Christmas', 'christmas at gaylord texan', 'Ticketed by activity, November 13 to January 3'),
   wk=('Prairie Lights in Grand Prairie', 'prairie lights'),
   demand='gaylord|prairie lights|christkindl|tree exhibition|nash farm|heritage park|mandalay|epic waters|santa saturdays',
   skip='north pole express|polar express|drone show|parade of lights|carol of lights',
   intro=[WE + "Grapevine, Arlington and the Mid-Cities, from Grapevine, Coppell and Keller through Irving and Las Colinas down to Arlington, Grand Prairie and Mansfield." + CHK,
          "Saturday, December 12 is the full one: the free craft fair in Grand Prairie, Santa Saturdays at the Irving Arts Center, Victorian Christmas at Nash Farm and Sights and Sounds at Heritage Park in Irving. For two of you, the Mandalay Canal lights that evening are the easy pick. With the kids we would end the day in the car at Prairie Lights."],
   around='Getting around: the Mid-Cities are a driving area. Highway 114 and 121 run past Grapevine, the 183 and I-30 cross east to west, and TEXRail stops at Grapevine Main Street on its way between Fort Worth and DFW Airport.',
   stayP='We would pick a base in Grapevine, near Main Street. From there Irving is a short drive east and Arlington is down Highway 360.'),
 'frisco-mckinney': dict(seo='Frisco', short='Frisco', inName='Frisco, McKinney and Allen', lat=33.17, lng=-96.70, r=0.25, hub='frisco-tx', metro='dallas',
   stay22=('33.1507', '-96.8236', 'Frisco'), stayCity='Frisco, Texas', todoTerm='Frisco, Texas',
   areas=[('Frisco and Prosper', 'frisco, prosper, little elm'),
          ('McKinney and Allen', 'mckinney, allen, fairview'),
          ('Celina, Anna and Princeton', 'celina, anna, princeton, farmersville, melissa')],
   landmark=('The Light Park at Riders Field', 'the light park at riders field', 'One ticket per car, nightly from 5:30 pm, November 6 to January 3'),
   wk=('Holidays at the Heard in McKinney', 'holidays at the heard'),
   demand='light park|heard|skate the square|universal kids|del webb|old celina|saturyay|kringle|north pole|reinsteer',
   skip='cowboys christmas|santa on the square|christmas in the square|merry main street',
   intro=[WE + "Frisco, McKinney and Allen, from Frisco and Prosper to McKinney and Allen and up to Celina, Anna and Princeton." + CHK,
          "Saturday, December 12 is the busy day: the free North Pole in Allen in the morning, Christmas at Old Celina Park in the afternoon and the Farmersville parade at night. For two of you, an hour at Skate the Square in Frisco is the easy pick. With the kids we would end with the Heard Museum by night in McKinney."],
   around='Getting around: this is a driving area. The Dallas North Tollway and Preston Road run north through Frisco and Prosper, and Highway 75 links Allen and McKinney.',
   stayP='We would pick a base in Frisco, near The Star. From there McKinney is twenty minutes east and Celina is straight up the Tollway.'),
 'denton-lewisville': dict(seo='Denton', short='Denton', inName='Denton, Lewisville and Addison', lat=33.05, lng=-96.95, r=0.25, hub='denton-tx', metro='dallas',
   stay22=('33.0462', '-96.9942', 'Lewisville'), stayCity='Lewisville, Texas', todoTerm='Lewisville, Texas',
   areas=[('Addison, Carrollton and Farmers Branch', 'addison, carrollton, farmers branch'),
          ('Lewisville, The Colony and Little Elm', 'lewisville, the colony, little elm, highland village, flower mound'),
          ('Denton', 'denton, corinth')],
   landmark=('Vitruvian Lights in Addison', 'vitruvian lights', 'Free, every night from November 28 to January 1'),
   wk=('LLELA Christmas at the Cabin', 'christmas at the cabin', ),
   demand='vitruvian|spectacular|charlie brown|elf jr|cabin|circus|grinchmas|movie festival|perry',
   skip='addison aglow|wassail|holiday lighting festival|holiday stroll',
   intro=[WE + "Denton, Lewisville and Addison, from Addison, Carrollton and Farmers Branch up through Lewisville, The Colony and Little Elm to Denton." + CHK,
          "Saturday, December 12 runs from pancakes in Farmers Branch to Christmas at the Cabin at LLELA and the circus in Little Elm, with A Charlie Brown Christmas on stage in Addison. For two of you, Vitruvian Lights is the easy pick. With the kids we would add Grinchmas at The Cove on Sunday."],
   around='Getting around: I-35E runs from Carrollton through Lewisville to Denton, and the DCTA A-train links Denton and Lewisville with the DART Green Line at Trinity Mills in Carrollton.',
   stayP='We would pick a base in Lewisville, near Old Town. From there Addison is twenty minutes south and Denton is up I-35E.'),
 'rockwall-garland': dict(seo='Rockwall', short='Rockwall', inName='Rockwall, Garland and Richardson', lat=32.90, lng=-96.55, r=0.25, hub='rockwall-tx', metro='dallas',
   stay22=('32.9312', '-96.4597', 'Rockwall'), stayCity='Rockwall, Texas', todoTerm='Rockwall, Texas',
   areas=[('Richardson, Garland and Sachse', 'richardson, garland, sachse, wylie, murphy'),
          ('Rockwall and Rowlett', 'rockwall, rowlett, heath, royse city'),
          ('Mesquite, Forney and Terrell', 'mesquite, forney, terrell, balch springs')],
   landmark=('Sachse Trail of Lights', 'sachse trail of lights', 'A city map of decorated homes, December 11 to January 4'),
   wk=('Royse City Parade of Lights', 'christmas parade of lights in downtown royse city'),
   demand='trail of lights|nutcracker|christmas story|clara|parade of lights|breakfast with santa|candy cane|ranch',
   skip='terrell christmas parade|santa.s village|kiwanis|christmas in the park|extravaganza',
   intro=[WE + "Rockwall, Garland and Richardson, from Richardson, Garland and Sachse across Lake Ray Hubbard to Rockwall and Rowlett, and down to Mesquite, Forney and Terrell." + CHK,
          "Saturday, December 12 is the big one: Breakfast with Santa in Rockwall, the Terrell parade in the morning, Christmas at the Ranch in Mesquite and the Royse City Parade of Lights at night. For two of you, a Nutcracker at the Eisemann Center is the easy pick. With the kids we would drive the Sachse Trail of Lights after dark."],
   around='Getting around: this is a driving area. I-30 runs east from Dallas through Mesquite and Rockwall to Royse City, the George Bush Turnpike links Richardson, Garland and Rowlett, and DART rail reaches Richardson, Garland and Rowlett.',
   stayP='We would pick a base in Rockwall, near the harbor. From there Garland is across the lake and Richardson is up the Bush Turnpike.'),
 'waxahachie-cedar-hill': dict(seo='Waxahachie', short='Waxahachie', inName='Waxahachie, Cedar Hill and Ellis County', lat=32.52, lng=-96.85, r=0.3, hub='waxahachie-tx', metro='dallas',
   stay22=('32.3866', '-96.8483', 'Waxahachie'), stayCity='Waxahachie, Texas', todoTerm='Waxahachie, Texas',
   areas=[('Cedar Hill, DeSoto and Duncanville', 'cedar hill, desoto, duncanville'),
          ('Lancaster', 'lancaster'),
          ('Waxahachie, Midlothian and Ennis', 'waxahachie, midlothian, ennis, red oak')],
   landmark=('Waxahachie Christmas Tour of Homes', 'christmas tour of homes', 'Five historic homes, December 12 and 13, 1 to 7 pm'),
   wk=('Penn Farm Christmas', 'christmas on the farm'),
   demand='tour of homes|penn farm|wonka|carriage|path of lights|rudolph|candlelight|jingle|candy cane',
   skip='bethlehem revisited|christmas parade and community tree|beauville|lights of ennis',
   intro=[WE + "Waxahachie, Cedar Hill and Ellis County, from Cedar Hill, DeSoto and Duncanville through Lancaster to Waxahachie, Midlothian and Ennis." + CHK,
          "Saturday, December 12 is packed: Christmas on the Farm at Penn Farm, the Wonka Land parade in Lancaster at 1 pm, the Tour of Homes in Waxahachie and Santa at Midlothian City Hall. For two of you, the candlelight string quartet in Ennis is the easy pick. On Sunday we would walk through Bethlehem Revisited."],
   around='Getting around: this is a driving area. I-35E runs south from Dallas through Lancaster and Red Oak to Waxahachie, Highway 67 through Cedar Hill and Midlothian, and I-45 to Ennis.',
   stayP='We would pick a base in Waxahachie, near the courthouse square. From there Midlothian is fifteen minutes west and Cedar Hill is up Highway 67.'),
}

def js(k, c):
    guide = G.format(k); base = f'/christmas-events/{k}-tx'
    cs, cn = CITY[k]
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
             [G.format(cs), f'Christmas events in {cn}', 'Our city guide']]
    links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k][:4]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in (c2.split(',') if ',' in c2 else c2.split()))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-tx-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "region",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-tx", stateName: "Texas",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-tx.js'), 'w').write(js(k, c))
        print('wrote', k)
