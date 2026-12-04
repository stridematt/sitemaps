#!/usr/bin/env python3
"""YouTube channels + videos -> D1. Reads tools/ce/data/videos.json and writes tools/ce/out/videos.sql
(ce_streams rows for the listed channels, ce_videos rows). Then:
  npx wrangler d1 execute rally-events --remote --file tools/ce/out/videos.sql --yes
Run tools/ce/migrations/2026-12-04-videos.sql once first on a database that does not have ce_videos yet."""
import json, os, sqlite3
here = os.path.dirname(os.path.abspath(__file__))
q = lambda v: 'NULL' if v is None else (str(v) if isinstance(v, (int, float)) else "'" + str(v).replace("'", "''") + "'")
d = json.load(open(os.path.join(here, 'data', 'videos.json')))
sql = ''
for c in d['channels']:
    sql += "DELETE FROM ce_streams WHERE church_id = %s AND platform = 'youtube';\n" % q(c['church_id'])
    sql += "INSERT INTO ce_streams (church_id, platform, channel_id, channel_url, channel_name, streams_live, christmas_eve_confirmed, source_url, checked_on) VALUES (%s);\n" % ', '.join(q(x) for x in [c['church_id'], 'youtube', c['channel_id'], c['channel_url'], c['channel_name'], c['streams_live'], c['christmas_eve_confirmed'], c['source_url'], c['checked_on']])
cols = ['video_id', 'church_id', 'channel_id', 'title', 'description', 'published_at', 'duration_sec', 'kind', 'christmas_year', 'rank', 'note', 'verified_on', 'source_url']
for v in d['videos']:
    assert len(v['video_id']) == 11, v['video_id']
    sql += "INSERT OR REPLACE INTO ce_videos (%s) VALUES (%s);\n" % (', '.join(cols), ', '.join(q(v.get(k)) for k in cols))
# validate against the real schema and the churches in out/*.sql before anything is written
db = sqlite3.connect(':memory:'); db.executescript(open(os.path.join(here, 'schema.sql')).read())
for f in sorted(os.listdir(os.path.join(here, 'out'))):
    if f.endswith('.sql') and f not in ('videos.sql', 'profiles.sql'): db.executescript(open(os.path.join(here, 'out', f)).read())
db.executescript(sql)
assert db.execute('select count(*) from ce_videos').fetchone()[0] == len(d['videos'])
open(os.path.join(here, 'out', 'videos.sql'), 'w').write(sql)
print('wrote out/videos.sql:', len(d['channels']), 'channels,', len(d['videos']), 'videos')
