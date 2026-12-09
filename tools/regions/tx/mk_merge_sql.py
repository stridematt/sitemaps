"""Merge SQL for a state (or one pass of a state) from its split file (Dec 9 2026, written for California from the
Massachusetts merge). For each town page: its events point at the guide, its listings are copied to the guide (the town
rows stay), and the town page becomes 'gone' (the Worker 301s it once the guide is live, guardMerge). The same map as
guardMerge in worker/src/index.js.
Usage: python3 mk_merge_sql.py <split.json> <st> <out.sql> [--state-page <slug> <state guide>]"""
import sys, json
split, st, out = sys.argv[1:4]
S = json.load(open(split)); note = S.pop('_', '')
L = [f'-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from {split}.',
     '-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become \'gone\'.']
NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')"
for g, towns in S.items():
    L.append(f'-- {g}')
    for t in towns.split():
        p = f'/christmas-events/{t}-{st}'
        L.append(f"UPDATE pages SET city_path='{g}' WHERE kind='event' AND city_path='{p}';")
        L.append(f"INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '{g}', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='{p}';")
        L.append(f"UPDATE pages SET status='gone', seen_at={NOW} WHERE kind='city' AND path='{p}' AND status='live';")
if '--state-page' in sys.argv:
    i = sys.argv.index('--state-page'); slug, sg = sys.argv[i + 1:i + 3]
    L.append(f"UPDATE pages SET status='gone', seen_at={NOW} WHERE kind='city' AND path='/christmas-events/{slug}' AND status='live';")
open(out, 'w').write('\n'.join(L) + '\n'); print(out, len(L), 'lines')
