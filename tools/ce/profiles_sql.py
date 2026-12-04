#!/usr/bin/env python3
"""Profiles -> D1. Reads tools/ce/page/profiles/<church_id>.json and tools/ce/page/city_profiles/<city_id>.json and writes
tools/ce/out/profiles.sql (INSERT OR REPLACE into ce_profiles). Then:
  npx wrangler d1 execute rally-events --remote --file tools/ce/out/profiles.sql --yes
To put a church on the database-built page: UPDATE ce_churches SET design='edge1' WHERE church_id='...';  (see worker/src/church-edge.js)"""
import json, glob, os, sqlite3
here = os.path.dirname(os.path.abspath(__file__))
q = lambda s: "'" + s.replace("'", "''") + "'"
rows = []
for f in sorted(glob.glob(os.path.join(here, 'page', 'profiles', '*.json'))):
    pid = os.path.basename(f)[:-5]
    rows.append((pid, 'church', json.dumps(json.load(open(f)), ensure_ascii=False, separators=(',', ':'))))
for f in sorted(glob.glob(os.path.join(here, 'page', 'city_profiles', '*.json'))):
    d = json.load(open(f)); rows.append(('city:' + d['city_id'], 'city', json.dumps(d, ensure_ascii=False, separators=(',', ':'))))
sql = ''.join("INSERT OR REPLACE INTO ce_profiles (profile_id, kind, json, updated_at) VALUES (%s, %s, %s, datetime('now'));\n" % (q(a), q(b), q(c)) for a, b, c in rows)
# validate against the real schema before anything is written
db = sqlite3.connect(':memory:'); db.executescript(open(os.path.join(here, 'schema.sql')).read()); db.executescript(sql)
assert db.execute('select count(*) from ce_profiles').fetchone()[0] == len(rows)
os.makedirs(os.path.join(here, 'out'), exist_ok=True)
open(os.path.join(here, 'out', 'profiles.sql'), 'w').write(sql)
print('wrote out/profiles.sql:', len(rows), 'profiles')
