"""python3 tools/sitemap/test_flagship_paths.py: the flagship pages and the pages they link go on the wanted list."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_fix as B

PAGE = '''<html><body>
<a href="/christmas-events/las-posadas-at-olvera-street-los-angeles-ca">Las Posadas</a>
<a href="https://www.rallytakesthetrain.com/christmas-events/candy-cane-lane-el-segundo-ca#ev">Candy Cane Lane</a>
<a href="/christmas-train-rides/california/this-weekend?x=1">Trains</a>
<a href="/museums/travel-town-museum-los-angeles-california">Travel Town</a>
<a href="/california-events/los-angeles/best-christmas-activities.md">text copy</a>
<a href="https://example.com/christmas-events/elsewhere">outside</a>
<script>var u = "/christmas-events/inside-a-script-ca";</script>
</body></html>'''

got = B.flagship_paths(lambda path: PAGE)
src = open(os.path.join(B.ROOT, 'worker', 'src', 'index.js')).read()
assert '/california-events/los-angeles/best-christmas-activities' in got, 'the flagship page itself'
assert '/new-york-events/new-york-city/best-christmas-activities' in got, 'every EXT_PAGES entry'
for p in ['/christmas-events/las-posadas-at-olvera-street-los-angeles-ca', '/christmas-events/candy-cane-lane-el-segundo-ca',
          '/christmas-train-rides/california/this-weekend', '/museums/travel-town-museum-los-angeles-california']:
    assert p in got, p
assert not any(p.endswith('.md') for p in got), 'no text copies'
assert '/christmas-events/elsewhere' not in got, 'other sites are ignored'
assert '/christmas-events/inside-a-script-ca' not in got, 'script text is ignored'
print('flagship_paths ok:', len(got), 'paths')
