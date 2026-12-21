#!/usr/bin/env python3
"""Church video finds -> worker/src/church-videos-list.js (no database load).

Reads every tools/ce/church-videos/*.json: a list of rows, one per video, each checked on YouTube:
  {path, name, channel_id, channel_url, channel_name, video_id, title, published, seconds, kind, year, embeddable, by, note}
published: ISO with offset (for a scheduled broadcast, its start). kind: see worker/src/church-videos.js.
`note` is optional: without one a plain sentence is written from the facts. Rows that cannot play on other sites are refused.

  python3 tools/ce/church_videos_build.py
"""
import collections, datetime, glob, json, os, re
from zoneinfo import ZoneInfo
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
KINDS = {'christmas_eve_service', 'service', 'sermon', 'concert', 'livestream', 'tour', 'other'}
hand = set(re.findall(r'^  "([a-z0-9-]+)": \{', open(os.path.join(root, 'worker/src/church-videos.js')).read(), re.M))
out, seen = collections.OrderedDict(), {}
day = lambda iso: (lambda d: f"{d:%B} {d.day}, {d.year}")(datetime.datetime.fromisoformat(iso.replace('Z', '+00:00')).astimezone(ZoneInfo('America/New_York')))
for f in sorted(glob.glob(os.path.join(root, 'tools/ce/church-videos/*.json'))):
    for r in json.load(open(f)):
        slug = r['path'].rstrip('/').split('/')[-1]
        if slug in hand: raise SystemExit(f'{slug} is already written by hand in church-videos.js')
        assert re.fullmatch(r'[\w-]{11}', r['video_id']) and r['kind'] in KINDS and int(r['seconds']) > 0, (slug, r['video_id'])
        assert r.get('embeddable') is True, (slug, 'cannot be played on other sites')
        # campuses of one church share a channel and may share a video; two different channels never do
        assert seen.setdefault(r['video_id'], r['channel_id']) == r['channel_id'], (slug, r['video_id'])
        n, k, y, d = r['name'], r['kind'], r.get('year'), day(r['published'])
        what = {'christmas_eve_service': f'Christmas Eve service from {y}', 'service': f'service from {d}', 'sermon': f'sermon from {d}', 'concert': f'music from {d}',
                'livestream': 'scheduled Christmas broadcast', 'tour': 'look inside', 'other': f'video from {d}'}[k]
        own = n + ("'" if n.endswith('s') else "'s")
        note = r.get('note') or {'christmas_eve_service': f'{own} {y} Christmas Eve service: see and hear it before you go.', 'service': f'A full service at {n}, from {d}.', 'sermon': f'A sermon from {n}, {d}.',
                'concert': f'Music at {n}, from {d}.', 'livestream': f'{own} own broadcast. It plays right here at the time shown.', 'tour': f'Look inside {n} before you go.', 'other': f'From {own} channel, {d}.'}[k]
        assert not re.search(r'[!\u2013\u2014]|magical', re.sub(re.escape(n), '', note), re.I), (slug, note)
        v = {'id': r['video_id'], 'kind': k, 'published': r['published'], 'seconds': int(r['seconds']), 'title': r['title'], 'note': note, 'description': r.get('description') or f'{own} {what}.', 'year': y}
        if r.get('by'): v['by'] = r['by']
        e = out.setdefault(slug, {'videos': []})
        if not r.get('by'): e['channel'] = [r['channel_id'], r['channel_url'], r['channel_name']]
        if v['id'] not in [x['id'] for x in e['videos']]: e['videos'].append(v)
body = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in out.items())
open(os.path.join(root, 'worker/src/church-videos-list.js'), 'w').write('// Written by tools/ce/church_videos_build.py from tools/ce/church-videos/*.json. Do not edit by hand.\nexport const LISTED = {\n' + body + ('\n' if body else '') + '};\n')
print(len(out), 'churches,', sum(len(e['videos']) for e in out.values()), 'videos')
