"""Oregon, Dec 9 2026: recheck each imported card's host page (docs/state-autopilot.md section 3b.4), one page at a
time from the workspace shell (plain curl, its own user-agent, a pause between pages). For each event: did the page load,
which of its upcoming dates it shows (December 12, Dec 12, Dec. 12, 12/12, ...), and any "sold out", "cancel",
"postpone" or "free" with the words around them, for a person to read before sorting into recheck.json.
Usage: python3 recheck_hosts.py events_import.json out.json"""
import json, re, sys, subprocess, time, html, datetime
src, out = sys.argv[1:3]
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def pats(iso):
    d = datetime.date.fromisoformat(iso); m, a = MON[d.month - 1], d.day
    return [f'{m} {a}', f'{m[:3]} {a}', f'{m[:3]}. {a}', f'{d.month}/{a}', f'{m[:3].upper()} {a}', f'{d.month}/{a:02d}', f'{a} {m}']
def text(u):
    try:
        p = subprocess.run(['curl', '-sL', '--max-time', '25', '-w', '\n%{http_code}', u], capture_output=True, text=True, timeout=40)
        body, code = p.stdout.rsplit('\n', 1)
    except Exception as e: return 0, ''
    body = re.sub(r'<(script|style|svg|noscript)\b[\s\S]*?</\1>', ' ', body)
    return int(code or 0), html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', body)))
R = {}
try: R = json.load(open(out))
except Exception: pass
for g, xs in json.load(open(src)).items():
    for x in xs:
        s = x['slug']
        if s in R: continue
        code, t = text(x['host'][1])
        up = sorted({r[0] for r in x['d'] if (r[3] or r[0]) >= '2026-12-10'} | {r[3] for r in x['d'] if r[3] >= '2026-12-10'})
        found = [d for d in up if any(re.search(r'\b' + re.escape(p) + r'\b', t, re.I) for p in pats(d))]
        ctx = lambda w: [t[max(0, m.start() - 70):m.end() + 70] for m in re.finditer(w, t, re.I)][:3]
        R[s] = dict(g=g, code=code, n=len(t), up=up, found=found, sold=ctx(r'sold out|fully booked|at capacity'), cancel=ctx(r'cancel+ed|postponed'),
                    free=bool(re.search(r'\bfree\b', t, re.I)), was_free=x['free'], host=x['host'][1])
        json.dump(R, open(out, 'w'), indent=0)
        print(code, len(found), '/', len(up), s, flush=True)
        time.sleep(4)
print('done', flush=True)
