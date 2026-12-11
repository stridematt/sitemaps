"""Writes worker/src/wk-cities/hawaii-hi.js for the Hawaii state guide (Dec 10 2026, state autopilot; docs/hawaii-regions.md).
Hawaii has one guide, so its weekend page is a plain one (no pool). Run from anywhere: python3 tools/regions/hi/mk_wk.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
K, ST, SN = 'hawaii', 'hi', 'Hawaii'
GUIDE = '/hawaii-events/best-christmas-activities'
C = dict(seo='Hawaii', short='Hawaii', inName='Hawaii', lat=21.31, lng=-157.86, r=1, hub='honolulu-hi', metro='honolulu-hi',
   stay22=('21.2793', '-157.8292', 'Waikiki, Honolulu, Hawaii'), stayCity='Honolulu, Hawaii', todoTerm='Honolulu, Hawaii',
   # tested in this order, so the neighbor islands come before the Oahu towns that share a word (Kailua, Waimea)
   test=[('Kona and Kauai', 'kailua-kona, kona, hilo, lihue, waimea, kauai, kapaa, koloa'),
         ('Honolulu and Waikiki', 'honolulu, waikiki, kakaako'),
         ('East Honolulu and Windward Oahu', 'hawaii kai, kaneohe, kailua, waimanalo'),
         ('Aiea, Pearl City and Central Oahu', 'aiea, pearl city, waipahu, mililani, wahiawa'),
         ('Ewa, Kapolei and the Leeward Coast', 'ewa beach, ewa, kapolei, waianae, nanakuli'),
         ('The North Shore', 'haleiwa, kahuku, waialua, laie')],
   order=['Honolulu and Waikiki', 'East Honolulu and Windward Oahu', 'Aiea, Pearl City and Central Oahu', 'Ewa, Kapolei and the Leeward Coast', 'The North Shore', 'Kona and Kauai'],
   landmark=('Honolulu City Lights', 'honolulu city lights', 'Daily to December 30 at Honolulu Hale: the tree exhibit is open 7:45 am to 10 pm and the outdoor displays stay up around it; the city calls it free'),
   wk=('Santa on the Battleship Missouri', 'battleship missouri'),
   demand='honolulu city lights|battleship missouri|nutcracker|boat parade|haleiwa|aiea christmas parade|ewa beach|waimea light parade|kailua village|moolelo|elf in concert|royal hawaiian',
   skip='twas the light before christmas|windward mall|kapolei city lights',
   paradeLocal=None,
   intro=["Hawaii's Christmas weekends happen mostly after sunset, and we, Matt and Kelsey, would plan them the way island families do: a beach or pool morning, then a parade, a light show or Santa once it cools down. Nearly everything here is on Oahu, sorted by side of the island, with Kona and Kauai at the end. Each event was checked on its host's own page and comes with times, prices and the forecast.",
          "This Saturday starts early: Santa poses on the deck of the Battleship Missouri from 8 to 11 am, Aiea's parade steps off at 9 and the Ewa Beach Lions parade runs from 10. Ballet Hawaii dances its island Nutcracker at the Blaisdell on Saturday and Sunday, Kailua-Kona's village parade is at 5:30 pm Saturday, and Haleiwa's lighted parade rolls down Kamehameha Highway on Friday night."],
   around='Getting around: on Oahu, H-1 links Kapolei, Waipahu, Aiea and Honolulu, the Likelike and Pali highways cross to Kaneohe and Kailua, and Kamehameha Highway runs up to Haleiwa. TheBus reaches downtown and Waikiki, and holiday traffic near Honolulu Hale is heavy on weekend evenings, so we would park once and walk.',
   stayP='We would base ourselves in Waikiki or near Ala Moana. Honolulu Hale, the Blaisdell and the trolley stops are 15 minutes away, Pearl Harbor about 25, and the North Shore about an hour.')
TODO = 'A Christmas trip to Hawaii leaves the daytime free between the evening events. These are the tours and tickets families book on Oahu, with reviews from other parents and free cancellation on many.'

def js(c):
    base = f'/christmas-events/{K}-{ST}'
    links = [[GUIDE + '/this-weekend', f'Christmas events this weekend: {SN}', 'Saturday and Sunday by area, with times and the forecast'],
             ['/blog/christmas-train-ride-hawaii', 'Christmas train rides in Hawaii', 'The Hawaiian Railway Society Holiday Express in Ewa Beach'],
             ['/christmas-eve-services/honolulu-hi', 'Christmas Eve services in Honolulu', 'Service times across the city'],
             ['/christmas-eve-tracker', "Rally's Christmas Eve Express", 'Follow Santa live on Christmas Eve']]
    areas_js = '\n'.join(f"    if (/{'|'.join(x.strip() for x in c2.split(','))}/.test(l)) return {json.dumps(n)};" for n, c2 in c['test'])
    lm, lre, ltip = c['landmark']; wn, wre = c['wk']
    return f'''// {c['inName']} this-weekend page settings (Dec 10 2026; docs/hawaii-regions.md, docs/state-autopilot.md).
// Written by tools/regions/hi/mk_wk.py. A state guide, the only guide in Hawaii: its base is a placeholder address that never
// had a page (the D1 move row joins it to the guide by place_id US-HI/{K}), so the weekend machinery works as for every other
// guide. No pool: there are no other Hawaii guides to take in, so this is a plain weekend page.
export default {{
  base: "{base}",
  guide: "{GUIDE}",
  stay22: {{ lat: "{c['stay22'][0]}", lng: "{c['stay22'][1]}", v: "{c['stay22'][2]}", c: "{K}-{ST}-this-weekend-map" }},
  short: {json.dumps(c['short'])},
  seo: {json.dumps(c['seo'])},
  inName: {json.dumps(c['inName'])},
  say: {json.dumps(c['inName'])}, placeWord: "state",
  footer: {{
    stayH: {json.dumps('Coming for a Christmas weekend? Where we would stay')},
    stayP: {json.dumps(c['stayP'])},
    todoH: {json.dumps('More to book with the family nearby')},
    todoP: {json.dumps(TODO)},
    todoTerm: {json.dumps(c['todoTerm'])},
    state: "-{ST}", stateName: "{SN}",
    links: {json.dumps(links, ensure_ascii=False)},
  }},
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/hi/reg_hi.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /{c['demand']}/i,
  guideSkip: /{c['skip']}/i,
  wkLandmark: {{ name: {json.dumps(wn)}, re: /{wre}/i, main: /{wre}/i }},
  landmark: {{ name: {json.dumps(lm)}, re: /{lre}/i, main: /{lre}/i,
    tip: {json.dumps(ltip)} }},
  areas: (pc, loc) => {{ const l = String(loc || "").toLowerCase();
{areas_js}
    return {json.dumps(c['order'][0])}; }},
  order: {json.dumps(c['order'])},
  unit: "area",
  hub: "{c['hub']}", lat: {c['lat']}, lng: {c['lng']}, r: {c['r']}, city: {json.dumps(c['inName'])}, metro: "{c['metro']}", state: "/christmas-events/{K}",
  hood: (pc, area) => area,
  intro: {json.dumps(c['intro'], ensure_ascii=False)},
  stay: {json.dumps({n: c['stayCity'] for n in c['order']})},
  stayCity: {json.dumps(c['stayCity'])},
  around: {json.dumps(c['around'])},
}};
'''

if __name__ == '__main__':
    for s in C['intro']: assert 200 <= len(s) <= 700, len(s)
    assert 'Matt and Kelsey' in C['intro'][0] and not C['intro'][0].startswith("We're Matt and Kelsey")
    assert len(C['short']) <= 14
    open(os.path.join(ROOT, 'worker/src/wk-cities', f'{K}-{ST}.js'), 'w').write(js(C))
    print('wrote', K)
