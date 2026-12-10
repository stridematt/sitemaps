"""Connecticut host recheck (copied from tools/regions/md/host_fetch.py, which was (copied from tools/regions/nj/host_fetch.py), step 1 (Dec 10 2026; docs/state-autopilot.md 3b.4): open each imported event's host page
with a plain fetch (curl's own user agent, one page every 3 seconds, sequential), and record for each event whether the
page loaded, which of its upcoming dates the page shows, and the context of any "sold out", "cancelled", "postponed" and
"free" words. Pages the fetch cannot read (403, security checks, script-drawn dates) go to the browser in step 2.
Usage: python3 host_fetch.py <events_import.json> <out.json> <start> <end>"""
import sys, json, re, subprocess, time, html, os, datetime
src, out, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
X = json.load(open(src))
EV = sorted([e for v in X.values() for e in v], key=lambda e: e['slug'])
R = json.load(open(out)) if os.path.exists(out) else {}
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

def pats(day):
    d = datetime.date.fromisoformat(day); m, n = MON[d.month - 1], d.day
    return [f'{m} {n}\\b', f'{m[:3]}\\.? {n}\\b', f'\\b{d.month}/{n}\\b', f'{m[:3]}\\.? {n}(st|nd|rd|th)\\b', f'{m} {n}(st|nd|rd|th)\\b', f'{m[:3].upper()} ?{n}\\b']

def text(u):
    p = subprocess.run(['curl', '-sL', '--max-time', '20', '-w', '\n%{http_code}', u], capture_output=True)
    raw = p.stdout.decode('utf-8', 'replace'); code = raw.rsplit('\n', 1)[-1] if '\n' in raw else '0'
    body = raw.rsplit('\n', 1)[0]
    t = re.sub(r'<(script|style|noscript)[\s\S]*?</\1>', ' ', body, flags=re.I)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)); t = re.sub(r'\s+', ' ', t)
    return code, t

for e in EV[a:b]:
    s = e['slug']
    if s in R: continue
    u = e['host'][1]
    code, t = text(u)
    up = sorted({r[0] for r in e['d'] if (r[3] or r[0]) >= '2026-12-10'})
    seen = [d for d in up if any(re.search(p, t, re.I) for p in pats(d))]
    ctx = {k: [m.group(0) for m in re.finditer(r'.{0,70}' + k + r'.{0,70}', t, re.I)][:3] for k in ['sold out', 'cancel', 'postpone', 'free']}
    R[s] = dict(u=u, code=code, n=len(t), up=up, seen=seen, ctx=ctx, free=e['free'])
    json.dump(R, open(out, 'w'), indent=0)
    time.sleep(3)
print(len(R), 'recorded')
