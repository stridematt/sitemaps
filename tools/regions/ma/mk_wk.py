"""Writes worker/src/wk-cities/<key>-ma.js for the Massachusetts guides (Dec 9 2026, state autopilot). Run from the repo root:
python3 tools/regions/ma/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/massachusetts-events/{}/best-christmas-activities'
BOSTON = G.format('boston'); STATE = '/massachusetts-events/best-christmas-activities'
ALL = [('north-shore', 'Salem and the North Shore'), ('merrimack-valley', 'Lowell and the Merrimack Valley'), ('metrowest', 'MetroWest'),
       ('south-shore', 'Quincy and the South Shore'), ('southeastern-massachusetts', 'Southeastern Massachusetts')]
TRAIN = ('/blog/christmas-train-ride-massachusetts', 'Christmas train rides in Massachusetts', 'Edaville, the Cape Cod Central and the Berkshire Scenic Railway')

C = {
 'north-shore': dict(seo='Salem', short='Salem', inName='Salem and the North Shore', lat=42.6, lng=-70.85, r=0.3, hub='salem-ma', metro='boston',
   stay22=('42.5195', '-70.8967', 'Salem, North Shore'), stayCity='Salem, Massachusetts', todoTerm='Salem, Massachusetts',
   areas=[('Salem, Peabody and Beverly', 'salem peabody beverly lynn swampscott marblehead danvers saugus lynnfield'),
          ('Cape Ann and Newburyport', 'gloucester rockport ipswich newburyport essex rowley')],
   landmark=('Salem Trolley Christmas Carol', 'a christmas carol on the salem trolley', 'Tickets are $36 and shows sell out; the trolley leaves from 68 Wharf Street in Salem through December 23'),
   wk=('Port Gingerbread Festival', 'port gingerbread festival'),
   demand='a christmas carol|castle hill|port gingerbread|polar express|through the wardrobe|deck the hulls|middle street walk',
   skip='beverly holiday parade|salem tree lighting|an artful christmas',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for Salem and the North Shore, from Salem, Peabody and Beverly up to Ipswich, Gloucester and Newburyport. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "We would keep each day to one end of the shore: Salem and Beverly one day, Newburyport and Cape Ann the other. For two of you, the trolley's A Christmas Carol in Salem is the easy pick. With the kids, Saturday's free Port Gingerbread Festival in Newburyport and Santa on Brown Square make a morning, and Gloucester's Middle Street Walk has free wagon rides the same day."],
   around='Getting around: the North Shore is a driving region. Route 1A and Route 128 link Salem and Beverly to Cape Ann, and I-95 runs north to Newburyport.',
   stayP='We would pick a base in Salem, near the trolley and the Peabody Essex Museum. From there Beverly is just over the bridge and Newburyport is up I-95.'),
 'merrimack-valley': dict(seo='Lowell', short='Lowell', inName='Lowell and the Merrimack Valley', lat=42.68, lng=-71.2, r=0.3, hub='lowell-ma', metro='boston',
   stay22=('42.6334', '-71.3162', 'Lowell, Merrimack Valley'), stayCity='Lowell, Massachusetts', todoTerm='Lowell, Massachusetts',
   areas=[('Lowell, Westford and Billerica', 'lowell westford billerica chelmsford dracut tewksbury tyngsborough wilmington'),
          ('Methuen, Haverhill and the Andovers', 'methuen haverhill andover north andover lawrence'),
          ('Woburn, Stoneham and Reading', 'woburn stoneham reading winchester burlington melrose')],
   landmark=('Mann Orchards Christmas Lights', 'merrimack valley celebration of lights', 'Tickets are by the car, $22.99 online Monday to Thursday and $26.99 online Friday to Sunday, every night through December 30'),
   wk=('Buttonwoods Festival of Trees', 'festival of trees at the buttonwoods'),
   demand='celebration of lights|mann orchards|zoolights|buttonwoods|santa social|santa.s workshop|sounds of christmas|holiday pops|christmas carol',
   skip='haverhill santa parade|tyngsborough festival of trees|methuen festival of trees|city of lights parade',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for Lowell and the Merrimack Valley, from Lowell and Westford to Methuen and Haverhill, with Woburn and Stoneham to the south. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "The farms are the draw here: Santa's Workshop at Smolak, the horse drawn wagon at Krochmal and the drive-through lights at Mann Orchards. For two of you, a weeknight car through the lights is the easy pick. With the kids we would book Smolak's morning workshop and save the afternoon for the Buttonwoods trees in Haverhill, where Santa visits on Saturday from noon to 2."],
   around='Getting around: the Merrimack Valley is a driving region. I-495 links Lowell, Methuen and Haverhill, and I-93 runs south past Stoneham.',
   stayP='We would pick a base in Lowell, near the Memorial Auditorium. From there Methuen is up I-495 and Stoneham is down I-93.'),
 'metrowest': dict(seo='MetroWest', short='MetroWest', inName='MetroWest', lat=42.34, lng=-71.35, r=0.25, hub='framingham-ma', metro='boston',
   stay22=('42.2793', '-71.4162', 'MetroWest, Framingham'), stayCity='Framingham, Massachusetts', todoTerm='Framingham, Massachusetts',
   areas=[('Wellesley, Weston and Waltham', 'wellesley weston waltham needham newton'),
          ('Concord, Sudbury and Natick', 'concord sudbury natick framingham acton lexington hopkinton milford')],
   landmark=('Concord Museum Family Trees', 'family trees', 'Dozens of picture-book trees at the Concord Museum through January 3, with a scavenger hunt for kids'),
   wk=('Festival of Trees at Elm Bank', 'festival of trees at the garden at elm bank'),
   demand='festival of trees|elm bank|family trees|nutcracker|christmastime|wayside inn|holiday pops|trimming the tavern',
   skip='waltham santa parade|wellesley holiday stroll',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for MetroWest, from Waltham and Wellesley out to Concord, Sudbury and Natick. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "This is a weekend of stages and stories: two Nutcrackers, Reagle's ChristmasTime and the Concord Museum's picture-book trees. For two of you, A Christmas Carol at the Wayside Inn is the easy pick. With the kids we would start at the Concord Museum's story trees, then book a timed ticket for the lights and model trains at the Garden at Elm Bank in Wellesley."],
   around='Getting around: MetroWest is a driving region. Route 128 and the Mass Pike link Waltham and Wellesley to Natick, and Route 2 and Route 20 run out to Concord and Sudbury.',
   stayP='We would pick a base near Natick or Framingham, close to the Mass Pike. From there Wellesley and Weston are a short drive east and Concord is north on Route 126.'),
 'south-shore': dict(seo='South Shore', short='South Shore', inName='Quincy and the South Shore', lat=42.08, lng=-70.8, r=0.3, hub='plymouth-ma', metro='boston',
   stay22=('41.9584', '-70.6673', 'Plymouth, South Shore'), stayCity='Plymouth, Massachusetts', todoTerm='Plymouth, Massachusetts',
   areas=[('Quincy, Weymouth and Hingham', 'quincy weymouth braintree hingham hull'),
          ('Scituate, Marshfield and Duxbury', 'scituate marshfield duxbury'),
          ('Plymouth and Carver', 'plymouth carver kingston')],
   landmark=('Marshfield Christmas Lights', 'south shore celebration of lights', 'Tickets are by the car, $22.99 online Monday to Thursday and $26.99 online Friday to Sunday, every night through December 30'),
   wk=('Edaville Winter Wonderland', 'edaville'),
   demand='celebration of lights|marshfield|edaville|plimoth|light the night|show house|pj party|festival of trees|holiday pops|king caesar|lawson tower',
   skip='quincy christmas parade|quincy tree lighting|holly days|plymouth tree',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for Quincy and the South Shore, from Weymouth and Hingham down through Scituate and Marshfield to Plymouth and Carver. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "Edaville's trains and the Marshfield lights are the big two; we would put them on different days. For two of you, a night in Plymouth with the free lights in Brewster Gardens is the easy pick. With the kids we would ride Edaville's Holiday Express early in the afternoon, before the lines build, and keep the drive-through lights for a weeknight."],
   around='Getting around: the South Shore is a driving region. Route 3 runs from Quincy down through Marshfield to Plymouth, and Carver is inland on Route 58.',
   stayP='We would pick a base in Plymouth, near Brewster Gardens and the waterfront. From there Carver is inland on Route 58 and Marshfield is up Route 3.'),
 'southeastern-massachusetts': dict(seo='Attleboro', short='Attleboro', inName='Southeastern Massachusetts', lat=41.9, lng=-71.1, r=0.35, hub='attleboro-ma', metro='boston',
   stay22=('42.0654', '-71.2478', 'Foxborough, Southeastern Massachusetts'), stayCity='Foxborough, Massachusetts', todoTerm='Foxborough, Massachusetts',
   areas=[('Attleboro, Foxborough and Easton', 'attleboro foxborough easton north easton mansfield norwood westwood walpole dedham franklin stoughton brockton medfield'),
          ('New Bedford, Taunton and the South Coast', 'new bedford taunton seekonk rehoboth swansea fall river')],
   landmark=('La Salette Christmas Lights', 'la salette christmas festival of lights', 'Entry is free, and the lights are on every night from 5 to 9 pm through January 3, with Santa photos Fridays to Sundays'),
   wk=('Buttonwood Park Zoo Breakfast with Santa', 'buttonwood park zoo'),
   demand='la salette|buttonwood|grinch|muppet|davio|nutcracker|christmas carol',
   skip='taunton|easton festival of trees|brockton holiday parade|mansfield christmas parade|walpole santa parade',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for Southeastern Massachusetts, from Attleboro, Foxborough and Easton down to New Bedford. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "La Salette's lights are free every night, so we would end a day there. For two of you, a show in Foxborough and dinner at Patriot Place is the easy pick. With the kids we would book breakfast with Santa at Buttonwood Park Zoo in New Bedford, or the Grinch morning at the Children's Museum in Easton for the little ones."],
   around='Getting around: this is a driving region. I-95 links Attleboro and Foxborough, Route 24 runs south through Brockton and Taunton, and I-195 reaches New Bedford.',
   stayP='We would pick a base near Foxborough and Patriot Place. From there Attleboro is down I-95 and Easton is a short drive east.'),
 'massachusetts': dict(seo='Massachusetts', short='Massachusetts', inName='Massachusetts', lat=42.3, lng=-71.8, r=1, hub='worcester-ma', metro='boston',
   stay22=('42.2626', '-71.8023', 'Worcester, Massachusetts'), stayCity='Worcester, Massachusetts', todoTerm='Massachusetts',
   areas=[('Springfield and the Berkshires', 'springfield pittsfield west springfield holyoke amherst'),
          ('Worcester and Central Massachusetts', 'worcester boylston auburn millbury shrewsbury gardner'),
          ('Boston and the North Shore', 'salem ipswich stoneham methuen lowell beverly'),
          ('MetroWest and the South Shore', 'wellesley concord carver marshfield plymouth'),
          ('Southeastern Massachusetts', 'attleboro foxborough new bedford')],
   landmark=('Bright Nights Springfield', 'bright nights at forest park', 'Tickets are $30 a car plus a $2 fee through December 27, $20 after, every night through January 3'),
   wk=('La Salette Christmas Lights', 'la salette christmas festival of lights'),
   demand='bright nights|night lights|hanover theatre|christmas carol|festival of trees|worcester wonderland|la salette|edaville',
   skip='celebration of lights|zoolights|festival of trees at the garden at elm bank|salem trolley|castle hill|family trees',
   intro=["We're Matt and Kelsey Cecil, and this is our weekend list for all of Massachusetts: every Christmas event on our Massachusetts guides this weekend, from Springfield and Worcester to Salem, Plymouth and Attleboro. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
          "The state is three hours end to end, so we would pick one area a day. For the whole family, one car through Bright Nights in Springfield is the easy pick. In the middle of the state, Night Lights at the New England Botanic Garden in Boylston is open every evening, and the Hanover Theatre's free winter festival in Worcester runs before its shows on December 18 to 20."],
   around='Getting around: Massachusetts is a driving state outside Boston. The Mass Pike runs from Boston to Worcester and Springfield, and Route 2 and Route 9 cross the middle.',
   stayP='We would pick a base in Worcester, in the middle of the state. From there Boylston is just north and Springfield is west on the Pike.'),
}

def js(k, c):
    guide = STATE if k == 'massachusetts' else G.format(k)
    base = f'/christmas-events/{k}-ma'
    links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast'],
             [BOSTON, 'Christmas events in Boston', 'Our Boston city guide']]
    links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k]
    if k != 'massachusetts': links.append([STATE, 'Christmas events across Massachusetts', 'Our state guide, with Springfield and Worcester'])
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(c2.split())}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    state_extra = ''
    if k == 'massachusetts':
        state_extra = ('  // Dec 9 2026 (state autopilot): the state weekend page counts every Massachusetts event this weekend, so it takes in the\n'
                       '  // cards of the state\'s other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once\n'
                       '  pool: ["/christmas-events/boston-ma", ' + ', '.join(f'"/christmas-events/{x}-ma"' for x, _ in ALL) + '],\n')
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A {'state' if k == 'massachusetts' else 'region'} guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-ma-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "{'state' if k == 'massachusetts' else 'region'}",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps('A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.')},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-ma", stateName: "Massachusetts",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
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
{state_extra}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "{STATE}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

for k, c in C.items():
    open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-ma.js'), 'w').write(js(k, c))
    print('wrote', k)
