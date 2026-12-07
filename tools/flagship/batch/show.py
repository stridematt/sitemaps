"""show.py <slug>: cards still running Dec 4+, the old history, FAQ questions and nearby links"""
import json,re,sys,html
s=sys.argv[1]; D=f'/home/claude/{s}/'
C=json.load(open(D+'cards.json')); h=open(D+'origin.html').read()
print(len(C),'cards')
for c in C:
    last=max((x[3] or x[0]) for x in c['d']) if c['d'] else ''
    if last<'2026-12-04': continue
    f=c.get('facts',{}) or {}
    print(f"{c['id']} | {c['n']} | {c['l'][:50]} | {c['d'][0][0]}..{last} n={len(c['d'])} fl={c.get('fl')} | {(f.get('When') or '')[:120]} | {(f.get('Cost') or '')[:70]} | {(f.get('Ages') or '')[:25]}")
print('--- past:', ', '.join(c['n'][:40] for c in C if c['d'] and max((x[3] or x[0]) for x in c['d'])<'2026-12-04'))
m=re.search(r'<div class="rtt-soon">([\s\S]*?)</div>\s*</div>',h)
ii=[m.start() for m in re.finditer(r'The story of Christmas in',h)]
soon=re.search(r'[\s\S]{0,40000}',h[ii[-1]:]) if ii else None
t=html.unescape(re.sub(r'<[^>]+>',' ',soon.group(0) if soon else ''))
print('--- SOON/HISTORY:\n', re.sub(r'\s+',' ',t)[:6000])
nb=re.search(r'<nav class="rtt-nb"[\s\S]*?</nav>',h)
print('--- NEAR:', re.findall(r'href="/christmas-events/([^"]+)"',nb.group(0)) if nb else None)
srcs=re.findall(r'<a href="(https?://[^"]+)"[^>]*>([^<]{0,80})</a>',soon.group(0) if soon else '')
print('--- SOON LINKS:', srcs[:30])
