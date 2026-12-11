"""Hawaii and Alaska (Dec 10 2026, copied from sc; one request every 9 seconds): download each live event page's post body from the Squarespace site domain (?format=json),
one request every 7 seconds (the site's shared limit: this agent keeps to 10 a minute), into a scratch folder.
Usage: python3 fetch_pages.py <rows.json> <out dir> [extra paths ...]  (extra paths: guides, saved as <dir>/../md-guides)"""
import sys, json, os, subprocess, time
rows, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
D = 'https://rally-takes-the-train-site.squarespace.com'
todo = [('/christmas-events/' + r['slug'], os.path.join(out, r['slug'] + '.html')) for r in json.load(open(rows))]
for p in sys.argv[3:]:
    todo.append((p, os.path.join(out + '-guides', p.strip('/').replace('/', '_') + '.json')))
for p, f in todo:
    if os.path.exists(f) and os.path.getsize(f) > 5000: continue
    os.makedirs(os.path.dirname(f), exist_ok=True)
    r = subprocess.run(['curl', '-s', '--max-time', '30', '-w', '\n%{http_code}', D + p + '?format=json'], capture_output=True)
    raw = r.stdout.decode('utf-8', 'replace'); code = raw.rsplit('\n', 1)[-1]; raw = raw.rsplit('\n', 1)[0]
    if code == '429': print('429: stop 2 minutes', flush=True); time.sleep(120); continue
    if code == '200':
        try:
            j = json.loads(raw)
            open(f, 'w').write(raw if f.endswith('.json') else j['item']['body'])
        except Exception as ex: print('bad', p, ex, flush=True)
    print(code, p, flush=True)
    time.sleep(9)
