"""Writes worker/src/wk-cities/<key>-sc.js for the South Carolina region and state guides (Dec 10 2026, state autopilot;
docs/south-carolina-regions.md). Run from anywhere: python3 tools/regions/sc/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
G = '/south-carolina-events/{}/best-christmas-activities'
STATE = '/south-carolina-events/best-christmas-activities'
ALL = [('lowcountry', 'Charleston and the Lowcountry'), ('grand-strand', 'Myrtle Beach and the Grand Strand'), ('midlands', 'Columbia and the Midlands')]
TRAIN = ('/blog/christmas-train-ride-south-carolina', 'Christmas train rides in South Carolina', "Santa's North Pole Express in Winnsboro and the Santa Express in North Myrtle Beach")
TODO = 'A Christmas weekend in South Carolina leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.'

C = {
 'lowcountry': dict(seo='Charleston', short='Charleston', inName='Charleston and the Lowcountry', lat=32.85, lng=-79.95, r=0.45, hub='charleston-sc', metro='charleston-sc',
   stay22=('32.7765', '-79.9311', 'Charleston, South Carolina'), stayCity='Charleston, South Carolina', todoTerm='Charleston, South Carolina',
   areas=[('Downtown Charleston and the islands', 'charleston, james island, johns island, wadmalaw island'), ('Mount Pleasant and the beaches', 'mount pleasant, sullivan, isle of palms, folly beach, kiawah, edisto'),
          ('North Charleston, Hanahan and Goose Creek', 'north charleston, hanahan, goose creek, ladson'), ('Summerville and Moncks Corner', 'summerville, moncks corner')],
   landmark=('Mount Pleasant Christmas Light Parade', 'mount pleasant christmas light parade', 'Free, Sunday, December 13, 5:30 to 8 pm on Coleman Boulevard; the road closes at 4 pm, so park on a side street early'),
   wk=('Aquarium Aglow', 'aquarium aglow'),
   paradeLocal='charleston|mount pleasant|summerville|goose creek|hanahan|moncks corner|folly beach|edisto|isle of palms',
   paradeFirst=['mount pleasant', 'summerville'],
   demand='mount pleasant christmas light parade|aquarium aglow|boone hall|charleston santa|folly beach christmas parade|summerville christmas parade|christmas in the creek|charleston christmas special|nutcracker|holiday in the park|ice skating on the point|christmas carol',
   skip='holiday festival of lights|christmas parade and festival|old time christmas tree|living christmas story|christmas tree lighting north charleston|nights of a thousand candles|fireflies',
   intro=["Around Charleston the season moves between the harbor, the beaches and the towns up I-26, and as Matt and Kelsey, two parents picking for other parents, we would build a Lowcountry weekend around one parade and one night of lights. Every event below was checked on its host's own page and is grouped by area with times, prices and the forecast, so you can keep the driving short.",
          "This weekend is the parade weekend: Goose Creek's Christmas in the Creek at 9:30 am Saturday, Folly Beach at noon and Edisto Beach at 2 pm, then Summerville's parade at 2 pm Sunday and Mount Pleasant's lighted parade on Coleman Boulevard from 5:30. Aquarium Aglow, the James Island lights and Holiday in the Park in Moncks Corner fill the evenings."],
   around='Getting around: the Lowcountry is a driving area. The Ravenel Bridge links downtown Charleston and Mount Pleasant, I-26 runs north to North Charleston and Summerville, US 52 reaches Goose Creek and Moncks Corner, and Folly Road leads out to Folly Beach. Parade days close roads early, so park and walk in.',
   stayP='We would pick a base in Mount Pleasant or downtown Charleston. The aquarium and the Music Hall are downtown, Boone Hall and the parade are in Mount Pleasant, and Summerville is about 40 minutes up I-26.'),
 'grand-strand': dict(seo='Myrtle Beach', short='Myrtle Beach', inName='Myrtle Beach and the Grand Strand', lat=33.75, lng=-78.85, r=0.4, hub='myrtle-beach-sc', metro='myrtle-beach-sc',
   stay22=('33.6891', '-78.8867', 'Myrtle Beach, South Carolina'), stayCity='Myrtle Beach, South Carolina', todoTerm='Myrtle Beach, South Carolina',
   areas=[('Myrtle Beach', 'myrtle beach, surfside'), ('North Myrtle Beach and Little River', 'north myrtle beach, little river, loris'),
          ('Conway', 'conway'), ('Murrells Inlet', 'murrells inlet, pawleys island')],
   landmark=('Brookgreen Gardens', 'nights of a thousand candles', 'Select evenings December 11 to January 3, 4 to 9 pm at Brookgreen Gardens in Murrells Inlet; adults $35 or $40 and children 4 to 12 $15 or $20, by night'),
   wk=('Winter Wonderland at The Beach', 'winter wonderland at the beach'),
   demand='nights of a thousand candles|winter wonderland|carolina opry|pirates voyage|wonders of christmas|frosty|golf cart parade|festival of trees|christmas on main|conway chamber',
   skip='great christmas light show|rivertown|living windows|merry myrtle|aquarium aglow|fireflies',
   intro=["The Grand Strand at Christmas is a beach town that keeps its lights on, and for us, Matt and Kelsey, it makes an easy winter weekend: the Boardwalk is free to walk, the shows are indoors if it rains, and the big light drive is minutes from the hotels. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.",
          "This weekend, the Merry Myrtle Festival brings a Hot Cocoa Crawl to Plyler Park on Friday from 5 to 8 pm and sleigh races and Santa's Workshop on Saturday, Conway's Christmas parade steps off downtown at 10 am Saturday, and Brookgreen Gardens opens its candle nights in Murrells Inlet from 4 pm Friday to Sunday."],
   around='Getting around: the Grand Strand is a driving area. US 17 and Kings Highway run the length of the coast from Murrells Inlet through Myrtle Beach to North Myrtle Beach and Little River, and US 501 heads inland to Conway. Free parking for the Boardwalk is at city meters and the Pavilion Parking Garage.',
   stayP='We would pick a base in central Myrtle Beach near the Boardwalk. Murrells Inlet is about 25 minutes south, and Little River and the light show about 30 minutes north.'),
 'midlands': dict(seo='Columbia', short='Columbia SC', inName='Columbia and the Midlands', lat=33.95, lng=-80.95, r=0.5, hub='columbia-sc', metro='columbia-sc',
   stay22=('34.0007', '-81.0348', 'Columbia, South Carolina'), stayCity='Columbia, South Carolina', todoTerm='Columbia, South Carolina',
   areas=[('Columbia', 'columbia'), ('West Columbia and Lexington', 'west columbia, lexington, gaston, cayce, chapin, irmo'), ('Sumter', 'sumter')],
   landmark=('Fireflies Holiday Lights', 'fireflies holiday lights', 'Every night from 6 to 9 pm at the Columbia Fireflies ballpark, last entry 8:30; closed Christmas Day'),
   wk=('West Columbia Parade of Lights', 'west columbia holiday parade of lights'),
   demand='fireflies|west columbia|cookie decorating|family palooza|festive fiasco|santa saturdays|polar express',
   skip='swan lake|wild lights|santa.s village at swan lake|santa saturdays|watch freely|planetarium|aquarium aglow|nights of a thousand candles|mount pleasant',
   intro=["In and around Columbia, the season's best nights are spent under lights, and as Matt and Kelsey, two parents planning for other families, we would pair one of the big light shows with a free Santa hour at a library. Every event below was checked on its host's own page and is sorted by area with times, prices and the forecast.",
          "This weekend, Santa is at the State Museum from 11 am to 3 pm on Saturday, West Columbia's Parade Day starts at noon on 12th Street with the Parade of Lights at 5:30, and Santa's Village opens beside Swan Lake in Sumter on Friday and Saturday from 6 to 8 pm. The ballpark lights are on every night from 6."],
   around='Getting around: the Midlands are a driving area. I-26 and I-20 meet at Columbia, the Gervais Street and Blossom Street bridges cross to West Columbia, Lexington is out US 378 to the west, and Sumter is about an hour east on US 378.',
   stayP='We would pick a base in downtown Columbia or the Vista. The State Museum and the ballpark are close by, West Columbia is across the river, and Sumter is about an hour east.'),
}
SPOOL = [f'/christmas-events/{k}-sc' for k, _ in ALL]
S = dict(seo='South Carolina', short='South Carolina', inName='South Carolina', lat=33.85, lng=-80.9, r=1, hub='spartanburg-sc', metro='columbia-sc',
   stay22=('34.9496', '-81.9320', 'Spartanburg, South Carolina'), stayCity='Greenville, South Carolina', todoTerm='South Carolina',
   areas=[('The Upstate', 'greenville, spartanburg, wellford, anderson, easley, mauldin, simpsonville, travelers rest, westminster, salem, walhalla, seneca'),
          ('York County and Lancaster County', 'rock hill, fort mill, york, clover, lake wylie, mcconnells, indian land'),
          ('Charleston and the Lowcountry', 'charleston, mount pleasant, north charleston, summerville, goose creek, hanahan, moncks corner, isle of palms, folly beach, edisto, james island, johns island, wadmalaw'),
          ('Myrtle Beach and the Grand Strand', 'myrtle beach, north myrtle beach, little river, conway, murrells inlet, surfside, loris'),
          ('Columbia, Sumter and Aiken', 'columbia, west columbia, lexington, gaston, sumter, aiken'),
          ('Hilton Head and Bluffton', 'hilton head, bluffton, beaufort')],
   landmark=('Magic of Lights', 'magic of lights at hollywild', 'Nightly to January 2 from 5:30 pm at Hollywild Animal Preserve near Spartanburg: drive-through $10 a person, Deer Forest $10 a car, Santa&rsquo;s Village $5'),
   wk=('Christmas Candlelight Tours', 'christmas candlelight tours'),
   demand='magic of lights|candlelight|ice in the park|boat parade|indian land|shelter cove|santa night|cookie crawl|york',
   skip='easley christmas parade|rock hill christmas parade|seneca|swan lake|holiday festival of lights|great christmas light show|rivertown|merry myrtle|mount pleasant christmas light parade|nights of a thousand candles|fireflies|aquarium aglow|winter wonderland|west columbia|wild lights|boone hall',
   intro=["South Carolina's Christmas weekends reach from the Upstate's small downtowns to the lights on the coast, and we, Matt and Kelsey, would keep each day in one corner rather than try to see it all. Charleston, Myrtle Beach and Columbia keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page, set out by area with times, prices and the forecast.",
          "This weekend near Charlotte, the Indian Land parade steps off at 4 pm Saturday and the Lake Wylie boat parade lights the water at 6:30, while Historic Brattonsville runs its Candlelight Tours Saturday and Sunday from 3 pm. In the Upstate, Anderson's free Santa Night in the Park is Saturday from 4 to 7, and Hollywild's lights stay on to 10 pm Friday and Saturday."],
   around='Getting around: South Carolina is a driving state. I-85 links Anderson, Greenville and Spartanburg and runs on toward Rock Hill and Charlotte, I-26 crosses from the Upstate through Columbia to Charleston, and US 278 reaches Bluffton and Hilton Head Island.',
   stayP='We would pick a base by the part of the state we are visiting: Greenville or Spartanburg for the Upstate, Rock Hill or Fort Mill for York County, and Hilton Head Island for the southern coast.')

def js(k, c, state=False):
    guide = STATE if state else G.format(k); base = f'/christmas-events/{k}-sc'
    if state:
        links = [[guide + '/this-weekend', 'Christmas events this weekend: South Carolina', 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x) + '/this-weekend', f'Christmas events this weekend: {n}', 'Our region weekend list'] for x, n in ALL]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL]
    else:
        links = [[guide + '/this-weekend', f"Christmas events this weekend: {c['inName']}", 'Saturday and Sunday by area, with times and the forecast']]
        links += [[G.format(x), f'Christmas events in {n}', 'Our region guide'] for x, n in ALL if x != k]
        links += [[STATE, 'Christmas events across South Carolina', 'Our South Carolina state guide']]
    links += [list(TRAIN), ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['areas'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    parade = (f"  paradeLocal: /{c['paradeLocal']}/,\n  paradeFirst: [{', '.join('/' + x + '/i' for x in c['paradeFirst'])}],\n") if c.get('paradeLocal') else ''
    pool = f"""  // Dec 10 2026 (state autopilot): the state weekend page counts every South Carolina event this weekend, so it takes in the
  // cards of the state's region guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: {json.dumps(SPOOL)},
  // No wkLeave: no South Carolina weekend page ranks yet (Charleston's old one sat at 11.9), so this page lists every event
""" if state else ''
    kind = 'A state guide' if state else 'A region guide'
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/south-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sc/mk_wk.py. {kind}: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SC/{k}), so the weekend machinery works as for every other guide.
export default {{
  base: "{base}",
  guide: "{guide}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{k}-sc-this-weekend-map" }},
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
    state: "-sc", stateName: "South Carolina",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
{parade}  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['areas'][0][0])}; }},
  order: {json.dumps([n for n, _ in c['areas']])},
  unit: "area",
{pool}  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/south-carolina",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n, _ in c['areas']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''


if __name__ == '__main__':
    for k, c, st in [(k, c, False) for k, c in C.items()] + [('south-carolina', S, True)]:
        for s in c['intro']: assert 200 <= len(s) <= 700, (k, len(s))
        assert 'Matt and Kelsey' in c['intro'][0] and not c['intro'][0].startswith("We're Matt and Kelsey"), k
        assert len(c['short']) <= 14, k
        open(os.path.join(ROOT, 'worker/src/wk-cities', f'{k}-sc.js'), 'w').write(js(k, c, st))
        print('wrote', k)
