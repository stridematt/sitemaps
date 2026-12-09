"""Run: python3 tools/trains/test_build_fixes.py

Dec 8 2026 data fixes that a rebuild of trains.json must keep: map links whose railroad name has a comma, the
status.json "update" kind setting minutes and steam, and the hand-checked rides in status/schedules/stations.json."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_trains as B

q = 'Wanamaker, Kempton & Southern Railroad, 42 Community Center Dr, Kempton, PA 19529'
parts = [p.strip() for p in q.split(',')]
a = B.split_map_query(parts, re.search(r'\b([A-Z]{2})\s+(\d{5})\b', q))
assert a['name'] == 'Wanamaker, Kempton & Southern Railroad', a
assert a['streetAddress'] == '42 Community Center Dr', a
assert a['addressLocality'] == 'Kempton' and a['postalCode'] == '19529', a

q = 'Age of Steam Roundhouse Museum, 213 Smokey Lane Rd SW, Sugarcreek, OH 44681'
parts = [p.strip() for p in q.split(',')]
a = B.split_map_query(parts, re.search(r'\b([A-Z]{2})\s+(\d{5})\b', q))
assert (a['name'], a['streetAddress'], a['addressLocality']) == ('Age of Steam Roundhouse Museum', '213 Smokey Lane Rd SW', 'Sugarcreek'), a

q = 'Some Depot, Boyertown, PA 19512'
parts = [p.strip() for p in q.split(',')]
a = B.split_map_query(parts, re.search(r'\b([A-Z]{2})\s+(\d{5})\b', q))
assert (a['name'], a['streetAddress'], a['addressLocality']) == ('Some Depot', None, 'Boyertown'), a

r = {'id': 'x', 'steam': False, 'minutes': 15, 'sched': {'2026-12-05': ['11:00']}, 'dates': ['2026-12-05']}
B.apply_update(r, {'status': 'update', 'steam': True, 'minutes': 40})
assert r['steam'] is True and r['minutes'] == 40, r

# the checked rides as the build will read them
T = {r['id']: r for r in json.load(open(os.path.join(HERE, 'trains.json')))['trains']}
S = json.load(open(os.path.join(HERE, 'status.json')))
C = json.load(open(os.path.join(HERE, 'schedules.json')))['rides']
N = json.load(open(os.path.join(HERE, 'stations.json')))['rides']
assert sorted(C['oh-sugarcreek']['sched']) == ['2026-12-11', '2026-12-12'] and C['oh-sugarcreek']['sched']['2026-12-11'] == ['17:00']
assert S['oh-sugarcreek']['price_low'] == 15
assert S['pa-kempton']['minutes'] == 40 and N['pa-kempton']['address']['streetAddress'] == '42 Community Center Dr'
assert C['il-monticello-lunch']['sched']['2026-12-13'], 'Lunch with Santa runs on December 13 too'
assert len(C['tx-grapevine']['sched']) == 32 and C['tx-grapevine']['sched']['2026-11-27'][0] == '10:00'
assert N['tx-grapevine']['address']['streetAddress'].startswith('705')
assert S['ny-arcade']['status'] == 'soldout' and '17:00' in C['ny-arcade']['sched']['2026-12-11']
assert not any('16:35' in v for v in C['co-durango']['sched'].values()) and S['co-durango']['steam'] is True
assert S['co-royalgorge']['price_low'] == 104
assert S['in-noblesville']['price_low'] == 105 and S['in-noblesville']['price_high'] == 1100
assert T['pa-colebrookdale']['museum_verified'] and T['pa-colebrookdale-night']['museum_verified']
assert T['ny-arcade']['sold_out'] and T['co-durango']['steam'] and T['tx-grapevine']['few_left']
print('ok')
