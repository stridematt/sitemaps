"""Writes worker/src/wk-cities/<key>-la.js for the Louisiana region and state guides (Dec 10 2026, state autopilot;
docs/louisiana-regions.md). Run from anywhere: python3 tools/regions/la/mk_wk.py (copied from tools/regions/sc/mk_wk.py)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/louisiana-events/{}/best-christmas-activities'
STATE = '/louisiana-events/best-christmas-activities'
ALL = [('new-orleans', 'New Orleans'), ('baton-rouge', 'Baton Rouge'), ('shreveport', 'Shreveport'),
       ('northshore', 'Slidell, Mandeville and the Northshore'), ('acadiana', 'Lafayette and Acadiana')]
SPOOL = [f'/christmas-events/{k}-la' for k, _ in ALL]
TRAIN = ('/blog/christmas-train-ride-louisiana', 'Christmas train rides in Louisiana', 'The Polar Express and the Celebration in the Oaks train in New Orleans')
TODO = 'A Christmas weekend in Louisiana leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'
NOLA = 'new orleans, metairie, kenner, harahan, river ridge, terrytown, gretna, westwego, marrero, algiers, arabi, chalmette, st. bernard, destrehan, luling, norco, lutcher'
BR = 'baton rouge, denham springs, central, zachary, walker, gonzales'
SHV = 'shreveport, bossier city, haughton, benton, minden, greenwood, belcher, plain dealing, sarepta'
NS = 'slidell, mandeville, covington, madisonville, abita springs, bogalusa, hammond, ponchatoula'
ACA = 'lafayette, scott, youngsville, carencro, broussard, new iberia, morgan city, berwick, patterson, houma, thibodaux, golden meadow, lake charles, sulphur'
C = {
 'northshore': dict(seo='Slidell', short='Northshore', inName='Slidell, Mandeville and the Northshore', lat=30.40, lng=-89.95, r=0.4, hub='slidell-la', metro='new-orleans',
   stay22=('30.3591', '-90.0656', 'Mandeville, Louisiana'), stayCity='Mandeville, Louisiana', todoTerm='Mandeville, Louisiana',
   areas=[('Slidell and Bogalusa', 'slidell, pearl river, bogalusa'), ('Mandeville and Abita Springs', 'mandeville, abita springs'),
          ('Covington and Madisonville', 'covington, madisonville'), ('Hammond and Ponchatoula', 'hammond, ponchatoula')],
   landmark=('A Christmas Story in Slidell', 'a christmas story, the musical', 'Slidell Little Theatre, Fridays and Saturdays at 7:30 pm with matinees, to December 20; $35 adults, $25 students and seniors'),
   wk=('Old Mandeville Christmas Past', 'christmas past festival'),
   demand='christmas past|twinkle on the tchefuncte|christmas in covington|holiday of lights|candlelight|nutcracker|grinch|vince vance|bogalusa|santa',
   skip='christmas under the stars|krewe of kringle|golf cart parade|hammond|ponchatoula',
   intro=["The Northshore keeps Christmas in its old downtowns, on Girod Street in Mandeville, at the Covington Trailhead and in Olde Towne Slidell, with the lake and the Tchefuncte never far off. Here is every Christmas event Matt and Kelsey have on the Slidell, Mandeville and Northshore guide this weekend, each checked on its host's own page and sorted by town with start times, prices and the forecast.",
          "This weekend is a full one: Old Mandeville's Christmas Past Festival on Girod Street from 10 am Saturday, Covington's Lollipop Marching Group bringing Santa to the Trailhead at 3, and Christmas Under the Stars in Slidell's Heritage Park both nights. On Sunday the Krewe of Kringle golf carts roll through Olde Towne Slidell at 5, and Vince Vance plays a free concert at the municipal auditorium at 7."],
   around='Getting around: the Northshore is a driving trip. I-12 links Slidell, Mandeville and Covington in about 25 minutes end to end, the Causeway crosses the lake to Metairie in about 30, and Madisonville is 10 minutes west of Mandeville on LA 22.',
   stayP='We would pick a base in Mandeville or Covington: Old Mandeville, the Trailhead and Madisonville are all within 15 minutes, and Slidell is about 25 minutes east on I-12.'),
 'acadiana': dict(seo='Lafayette', short='Acadiana', inName='Lafayette and Acadiana', lat=30.05, lng=-91.6, r=1, hub='lafayette-la', metro='lafayette',
   stay22=('30.2241', '-92.0198', 'Lafayette, Louisiana'), stayCity='Lafayette, Louisiana', todoTerm='Lafayette, Louisiana',
   areas=[('Lafayette, Scott and Youngsville', 'lafayette, scott, youngsville, carencro, broussard'), ('New Iberia', 'new iberia'),
          ('Morgan City and the Cajun Coast', 'morgan city, berwick, patterson'), ('Houma and Bayou Lafourche', 'houma, thibodaux, golden meadow, lockport'),
          ('Lake Charles', 'lake charles, sulphur')],
   landmark=('Noel Acadien au Village', 'noel acadien au village', 'LARC&rsquo;s Acadian Village in Lafayette, nightly to December 23, 5:30 to 9 pm; $11 online, $12 at the gate'),
   wk=('Very Berry Christmas Quest', 'very berry christmas quest'),
   demand='noel acadien|very berry|pancakes|rudolph|parade|boat parade|cookies|gingerbread|grinch|santa',
   skip='prien lake|christmas under the oaks|mistletoe|light up the lake|houma christmas festival',
   intro=["Acadiana spreads its Christmas out: lights and choirs at the Acadian Village in Lafayette, a sticker hunt around New Iberia, pancakes and parades on the Cajun Coast, boats on Bayou Lafourche. Matt and Kelsey keep this list of every event on our Lafayette and Acadiana guide this weekend, each one checked on its host's own page, sorted by town with times, prices and the forecast.",
          "Saturday is the busy day: Pancakes and PJs in Morgan City from 8 am, the Very Berry Christmas Quest in New Iberia from 9 to 4, and Rudolph at the Berwick Civic Center from 6. Patterson's parade rolls down Main Street at 2 pm Sunday, and Noel Acadien au Village opens at 5:30 both nights."],
   around='Getting around: Acadiana is a car trip. New Iberia is 30 minutes south of Lafayette, Morgan City about an hour down US 90, Houma and Thibodaux about two hours east, and Lake Charles an hour and a quarter west on I-10.',
   stayP='We would pick a base in Lafayette: the Acadian Village is on the south side of town, New Iberia is 30 minutes away, and the Cajun Coast towns are an easy day trip down US 90.'),
}
S = dict(seo='Louisiana', short='Louisiana', inName='Louisiana', lat=31.0, lng=-92.0, r=1, hub='natchitoches-la', metro='new-orleans',
   stay22=('31.7607', '-93.0863', 'Natchitoches, Louisiana'), stayCity='Natchitoches, Louisiana', todoTerm='Louisiana', fallback='Natchitoches and Central Louisiana',
   areas=[('New Orleans and nearby', NOLA), ('Baton Rouge', BR), ('Shreveport and Bossier City', SHV), ('The Northshore', NS), ('Acadiana', ACA),
          ('Ruston and Monroe', 'ruston, monroe, west monroe, choudrant, dubach'), ('Natchitoches and Central Louisiana', 'natchitoches, many, alexandria, pineville')],
   landmark=('Natchitoches Festival of Lights', 'natchitoches christmas festival of lights', 'Cane River Lake, nightly to January 6, 2027; no riverbank admission Sunday to Friday'),
   wk=('Alexandria Zoo Light Safari', 'holiday light safari'),
   demand='festival of lights|light safari|boat parade|fireworks|lincoln lights|coca-cola|santa claus house|many christmas parade|santa',
   skip='celebration in the oaks|louisiana lights|zoo lights|roseland|believe|audubon|christmasfest|timber ridge|cane river kids|cookie crawl|noel acadien|christmas past|twinkle|kenner|reindeer trails|polar express',
   intro=["Louisiana's Christmas runs from the river lights of Natchitoches to the bayous and the big city, and the weekend list here covers the middle of the state and the biggest events from every other guide. Matt and Kelsey checked each one on its host's own page; New Orleans and Shreveport keep their own weekend lists, linked at the bottom, and everything is sorted by area with times, prices and the forecast.",
          "In Natchitoches, Saturday brings the Lighted Boat Parade on Cane River at 5 pm, then a drone show and fireworks at 7, with the Cane River Kids Christmas Village earlier in the day. The Alexandria Zoo's Holiday Light Safari is on Friday and Saturday nights, Many holds its parade at 3 pm Saturday, and Lincoln Lights Up the Pines near Ruston has its last nights."],
   around='Getting around: Louisiana is a driving state. I-49 links Shreveport, Natchitoches, Alexandria and Lafayette, I-20 runs from Shreveport through Ruston to Monroe, and I-10 and I-12 tie Lake Charles, Baton Rouge, New Orleans and the Northshore together.',
   stayP='We would pick a base in Natchitoches for the festival lights, about an hour from Alexandria on I-49; New Orleans, Baton Rouge and Shreveport each have their own guide with places to stay.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-la'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: Louisiana', 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend: {n}', 'Our region weekend list'] for x, n in ALL]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k]
        links += [[STATE, 'Christmas events across Louisiana', 'Our Louisiana state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    parade = (f"  paradeLocal: /{c['paradeLocal']}/,\n  paradeFirst: [{', '.join('/' + x + '/i' for x in c['paradeFirst'])}],\n") if c.get('paradeLocal') else ''
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every Louisiana event this weekend, so it takes in the
  // cards of the state's region guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // Dec 10 2026 (Search Console, 28 days): the New Orleans weekend page ranks (640 impressions, 24 clicks at 7.7) and so does
  // Shreveport's (223, 10 clicks at 7.1), so the state page leaves their events to them, as Virginia does for Richmond
  wkLeave: {{ bases: ["/christmas-events/new-orleans-la", "/christmas-events/shreveport-la"], ids: /^ev-(?:new-orleans|metairie|kenner|harahan|terrytown|arabi|st-bernard|destrehan|luling|gretna|westwego|marrero|algiers|chalmette|shreveport|bossier-city|haughton|minden|greenwood|belcher|plain-dealing|benton)-/ }},
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/louisiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/la/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-LA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-la-this-weekend-map" }},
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
    state: "-la", stateName: "Louisiana",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/la/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
{parade}  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c.get('fallback') or c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('louisiana', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-la.js'), 'w').write(js(k, c, st))
        print('wrote', k)
