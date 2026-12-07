"""python3 tools/services/tests/test_fold.py: a city's tradition pages must not add a second copy of a church the city page lists."""
import importlib.util, os
spec = importlib.util.spec_from_file_location('bs', os.path.join(os.path.dirname(__file__), '..', 'build_services.py'))
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
C = '/christmas-eve-services/new-york-ny'
SA_CITY, SA_CATH = 'saint augustine saint francis xavier||', 'saint augustine saint francis xavier roman catholic church|6th ave at carroll st|brooklyn'
cev = {C: {'churches': ['trinity church wall street||', SA_CITY], 'timed': [SA_CITY], 'svc': [SA_CITY + '@2026-12-24T17:00'], 'desc': {}},
       C + '-catholic': {'churches': [SA_CATH, 'st patrick|5th ave|new york'], 'timed': [SA_CATH], 'svc': [SA_CATH + '@2026-12-24T17:00'], 'desc': {}}}
r = m.fold_cities(cev, {C: C, C + '-catholic': C})[C]
assert len(r['churches']) == 3, r['churches']          # Trinity, the parish once, St Patrick (only on the tradition page)
assert r['timed'] == {SA_CITY}, r['timed']
assert r['svc'] == {SA_CITY + '@2026-12-24T17:00'}, r['svc']
print('fold ok')
