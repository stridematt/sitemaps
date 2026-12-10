"""Writes worker/src/wk-cities/<key>-pa.js for the Pennsylvania pass 1 region guides (Dec 9 2026, state autopilot;
docs/pennsylvania-regions.md). Run from anywhere: python3 tools/regions/pa/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/pennsylvania-events/{}/best-christmas-activities'
STATE = '/christmas-events/pennsylvania'   # the state guide comes in pass 2
CITY = [('philadelphia', 'Philadelphia'), ('lancaster', 'Lancaster'), ('pittsburgh', 'Pittsburgh')]
REG = [('philadelphia-suburbs', 'the Philadelphia Suburbs'), ('lehigh-valley', 'Allentown and the Lehigh Valley')]
TRAIN = ('/blog/christmas-train-ride-pennsylvania', 'Christmas train rides in Pennsylvania', 'Strasburg, New Hope, Jim Thorpe and more')
WE = "We're Matt and Kelsey Cecil, and this is our weekend list for "
CHK = " Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast."

C = {
 'philadelphia-suburbs': dict(seo='Philadelphia Suburbs', short='Philly Suburbs', inName='the Philadelphia Suburbs', lat=40.08, lng=-75.35, r=0.45, hub='west-chester-pa', metro='philadelphia',
   near=['philadelphia', 'lancaster'], place='region',
   stay22=('39.9607', '-75.6055', 'West Chester, Pennsylvania'), stayCity='West Chester, Pennsylvania', todoTerm='Philadelphia, Pennsylvania',
   areas=[('Chester County', 'west chester, kennett, chadds ford, downingtown, malvern, paoli, phoenixville, exton, berwyn, oxford, coatesville'),
          ('Delaware County and the Main Line', 'media, wayne, devon, newtown square, swarthmore, springfield, havertown, bryn mawr, ardmore'),
          ('Montgomery County', 'norristown, king of prussia, lansdale, hatfield, telford, glenside, bryn athyn, jenkintown, abington, trappe, collegeville, pottstown, ambler, souderton, horsham'),
          ('Bucks County', 'doylestown, new hope, lahaska, yardley, langhorne, bristol, levittown, newtown, southampton, perkasie, sellersville')],
   landmark=('Elmwood Park Zoo Wild Lights', 'elmwood park zoo wild lights', 'Select nights to December 30, 5 to 9 pm, nightly December 11 to 23 and 26 to 30; adults $27.95 online'),
   wk=('Rose Tree Festival of Lights', 'rose tree festival of lights'),
   demand='wild lights|elmwood|shady brook|longwood|sesame place|linvilla|brandywine|glencairn|firebird|peddler|helicopter|nutcracker|christmas story|white christmas',
   skip='north pole express|santa.?s express|grand illumination|christmas in wayne|santa.?s parade',
   intro=[WE + "the Philadelphia suburbs: West Chester, Kennett Square and Downingtown in Chester County, Media and Wayne on the Main Line side, Norristown and Lansdale in Montgomery County, and Doylestown, New Hope and Bristol in Bucks." + CHK,
          "Saturday, December 12 is the full one: Santa lands at the American Helicopter Museum in the morning, Downingtown has its parade at 3 and Phoenixville burns its firebird at 6:30. For two of you, A Longwood Christmas at night is the easy pick. With the kids we would end at the free Rose Tree Park lights in Media."],
   around='Getting around: the suburbs are a driving area. US 202 links West Chester, King of Prussia and Doylestown, I-476 runs north and south, and SEPTA Regional Rail reaches Media, Paoli, Lansdale, Doylestown and Norristown from Center City.',
   stayP='We would pick a base in West Chester, with restaurants on Gay Street. From there Longwood is 25 minutes south and Media is a short drive east.'),
 'lehigh-valley': dict(seo='Lehigh Valley', short='Lehigh Valley', inName='Allentown and the Lehigh Valley', lat=40.62, lng=-75.45, r=0.35, hub='allentown-pa', metro='philadelphia',
   near=['philadelphia'], place='region',
   stay22=('40.6259', '-75.3705', 'Bethlehem, Pennsylvania'), stayCity='Bethlehem, Pennsylvania', todoTerm='Bethlehem, Pennsylvania',
   areas=[('Allentown', 'allentown, schnecksville, whitehall, emmaus'),
          ('Bethlehem', 'bethlehem, hellertown'),
          ('Easton', 'easton, forks'),
          ('Jim Thorpe', 'jim thorpe, lehighton')],
   landmark=('Coca-Cola Park Illumination', 'coca-cola park illumination', '41 nights to January 2, closed December 25; $13 a person on most dates when bought ahead'),
   wk=('Easton Winter Village', 'easton winter village'),
   demand='illumination|coca.cola park|christkindlmarkt|winter village|lights in the parkway|winter light spectacular|trees of historic bethlehem|advent calendar|crayola|olde time christmas|cookie party',
   skip='lehigh gorge|santa claus specials|tree lighting|peace candle',
   intro=[WE + "Allentown and the Lehigh Valley: Allentown and Schnecksville, Bethlehem and its historic district, Easton on the Delaware, and Jim Thorpe up the Lehigh River to the north." + CHK,
          "Saturday, December 12 has Breakfast with St. Nick at Christkindlmarkt, the cookie party at the Da Vinci Science Center and the free Easton Winter Village from noon. For two of you, a Friday night at Christkindlmarkt is the easy pick. With the grandparents we would ride the Santa train out of Jim Thorpe."],
   around='Getting around: the Lehigh Valley is a driving area. US 22 and I-78 link Allentown, Bethlehem and Easton, and the Northeast Extension of the Turnpike runs north to Jim Thorpe. LANTA buses connect the three cities.',
   stayP='We would pick a base in Bethlehem, close to SteelStacks and the historic district. From there Allentown is ten minutes west and Easton fifteen minutes east.'),
}

def js(k, c):
    guide = STATE if c['place'] == 'state' else G.format(k); base = f'/christmas-events/{k}-pa'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
    if c['place'] == 'state':
        links += [[G.format(x), f'Christmas events in {n}', 'Our city guide'] for x, n in CITY] + [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG]
    else:
        links += [[G.format(x), f'Christmas events in {dict(CITY + REG)[x]}', 'Our city guide'] for x in c['near']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in REG if x != k]
        links += [[STATE, 'Christmas events across Pennsylvania', 'Our Pennsylvania events page']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in a.split(','))}/.test(l)) return {json.dumps(n)};" for n, a in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    pool = f"\n  // the state weekend page and the state guide's counts take in every Pennsylvania guide's cards (wkPoolMerge); an event on two guides is kept once\n  pool: {json.dumps(c['pool'])}," if c.get('pool') else ''
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/pennsylvania-regions.md, docs/state-autopilot.md).
// Written by tools/regions/pa/mk_wk.py. A {c['place']} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-PA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-pa-this-weekend-map" }},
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
    state: "-pa", stateName: "Pennsylvania",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/pa/reg_*.py. The guide and the weekend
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
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-pa.js'), 'w').write(js(k, c))
        print('wrote', k)
