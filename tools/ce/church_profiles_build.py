#!/usr/bin/env python3
"""Church profiles -> worker/src/church-profiles-list.js (no database load).

Reads tools/ce/church-profiles/<church_id>.json (format: docs/christmas-eve-services-system.md, "Church profiles") and refuses a
profile that breaks a house rule: no source, a dash as punctuation, an exclamation mark, a stock phrase.

  python3 tools/ce/church_profiles_build.py
"""
import glob, json, os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
STOCK = re.compile(r'\b(magical|nestled|vibrant|rich history|whether you)\b', re.I)
KEEP = ['tradition', 'area', 'transit', 'svc_notes', 'story', 'know', 'families', 'faq_extra', 'ready', 'also', 'place', 'city', 'zone', 'address_line']
def strs(x, k=''):
    if isinstance(x, str): yield k, x
    elif isinstance(x, dict):
        for a, b in x.items(): yield from strs(b, k + '.' + a)
    elif isinstance(x, list):
        for b in x: yield from strs(b, k)
out = {}
for f in sorted(glob.glob(os.path.join(root, 'tools/ce/church-profiles/*.json'))):
    d = json.load(open(f)); s = os.path.basename(f)[:-5]
    assert d['slug'] == s, f
    e = {k: d[k] for k in KEEP if d.get(k)}
    if 'contact' in d: e['contact'] = d['contact']      # {} clears a phone or link that belongs to another church
    t = d.get('times') or {}
    if t.get('status') in ('confirmed', 'changed'):
        assert t['source_url'].startswith('http') and t['services'], s
        e['services'] = [{k: v for k, v in x.items() if v} for x in sorted(t['services'], key=lambda x: x['time'])]
        assert all(re.fullmatch(r'([01]\d|2[0-3]):[0-5]\d', x['time']) and x['name'] for x in e['services']), s
        e['source_url'], e['checked'] = t['source_url'], d.get('checked', '2026-12-21')
        host = re.sub(r'^www\.', '', re.match(r'https?://([^/]+)', t['source_url']).group(1)); e['website_label'] = host
        if t['status'] == 'changed': e['changed'] = 1
    for k in e.get('know', []): k.pop('src', None)      # the source stays in the file; the page does not print it
    if e.get('story'): assert e['story']['source']['url'].startswith('http'), s
    for k, v in strs({a: b for a, b in e.items() if a not in ('source_url', 'website_label')}):
        if re.search(r'url$', k): continue
        assert not re.search(r'[\u2013\u2014!]| - ', re.sub(r'https?://\S+', '', v)), (s, k, v)
        assert not STOCK.search(v), (s, k, v)
    out[s] = e
body = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in out.items())
open(os.path.join(root, 'worker/src/church-profiles-list.js'), 'w').write('// Written by tools/ce/church_profiles_build.py from tools/ce/church-profiles/*.json. Do not edit by hand.\nexport const PROFILES = {\n' + body + ('\n' if body else '') + '};\n')
print(len(out), 'profiles,', sum('services' in e for e in out.values()), 'with times checked today,', sum('changed' in e for e in out.values()), 'with new times')
