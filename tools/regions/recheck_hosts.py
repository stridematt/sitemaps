"""Recheck each imported event's host page (Dec 9 2026, state-autopilot 3b.4), one request at a time.
Usage: python3 recheck_hosts.py <events_import.json> <out.json>
Writes per slug: status, which upcoming dates appear, and context around sold out / cancel / postpone / free hits."""
import sys, json, re, time, html, subprocess, datetime, os
src, out = sys.argv[1:3]
E = [e for xs in json.load(open(src)).values() for e in xs]
R = json.load(open(out)) if os.path.exists(out) else {}
MON = ['January','February','March','April','May','June','July','August','September','October','November','December']
def pats(iso):
    d = datetime.date.fromisoformat(iso); m = MON[d.month-1]; n = d.day
    return [f'{m} {n}\\b', f'{m[:3]}\\.? {n}\\b', f'\\b{d.month}/{n}\\b', f'{m[:3].upper()} ?{n}\\b', f'{m} {n}(st|nd|rd|th)', f'\\b{n} {m}']
for e in E:
    s = e['slug']
    if s in R: continue
    url = e['host'][1]
    try:
        p = subprocess.run(['curl', '-sL', '--max-time', '25', '-w', '\n%{http_code}', url], capture_output=True, timeout=40)
        raw = p.stdout.decode('utf-8', 'replace'); code = raw.rsplit('\n', 1)[-1]; raw = raw.rsplit('\n', 1)[0]
    except Exception as ex:
        code, raw = 'err', ''
    t = html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', raw))))
    up = sorted({x[0] for x in e['d'] if (x[3] or x[0]) >= '2026-12-10'} | {x[3] for x in e['d'] if x[3] and x[3] >= '2026-12-10'})
    hit = [d for d in up if any(re.search(pp, t, re.I) for pp in pats(d))]
    ctx = lambda w: [t[max(0, m.start()-90):m.end()+90] for m in re.finditer(w, t, re.I)][:3]
    R[s] = dict(url=url, code=code, len=len(t), up=up, hit=hit, sold=ctx(r'sold out|fully booked|no tickets left|at capacity|waitlist'),
                canc=ctx(r'cancel+ed|postponed'), free=bool(re.search(r'\bfree\b', t, re.I)), was_free=e['free'], name=e['n'], g=e.get('from'))
    json.dump(R, open(out, 'w'), indent=0)
    print(code, len(hit), '/', len(up), s[:70], flush=True)
    time.sleep(float(os.environ.get('RTT_HOST_SLEEP', '1.5')))   # Dec 9 2026 (Tennessee): 3 s a host when several states run at once
