import json,re,html,datetime as dt
TODAY='2026-12-04'
MON=['January','February','March','April','May','June','July','August','September','October','November','December']
def fmt(d): y,m,dd=map(int,d.split('-')); return f'{MON[m-1]} {dd}'
def cards(h):
    out=[]
    for m in re.finditer(r'<section class="rtt-pe-ride" id="(ev-[^"]+)"[^>]*?data-xf-ty="([^"]*)"[^>]*?data-xf-fl="([^"]*)"[^>]*?data-cal="([^"]*)"',h):
        try: cal=json.loads(html.unescape(m.group(4)))
        except: continue
        ds=sorted(x[0] for x in cal.get('d',[]) if x and x[0]>=TODAY)
        out.append(dict(id=m.group(1),ty=m.group(2).split(),free='free' in m.group(3),n=cal.get('n',''),next=ds[0] if ds else None))
    return out
def join(xs):
    xs=[f'{html.escape(c["n"],quote=False)} ({fmt(c["next"])})' for c in xs]
    return xs[0] if len(xs)==1 else ', '.join(xs[:-1])+' and '+xs[-1]
def fix(h):
    m=re.search(r'<div class="rtt-post__tldr">[\s\S]*?</div>',h)
    if not m: return []
    tl=m.group(0); C=[c for c in cards(h) if c['next']]; seen=set(); U=[]
    for c in sorted(C,key=lambda c:c['next']):
        if c['n'] in seen: continue
        seen.add(c['n']); U.append(c)
    pairs=[]
    for li in re.findall(r'<li>[\s\S]*?</li>',tl):
        new=None
        if '<strong>Meet Santa:</strong>' in li:
            S=[c for c in U if (c['ty'][:1]==['santa']) or re.search(r'\bSanta\b',c['n'])]
            if not S: new=''
            else:
                k=len(S); new=f'<li><strong>Meet Santa:</strong> '+(f'{k} chances still ahead, including {join(S[:2])}' if k>1 else join(S[:1]))+'</li>'
        elif re.search(r'<strong>(Parades and tree lightings|Tree lightings|Parades|Parades and lightings):</strong>',li):
            lab=re.search(r'<strong>([^<]*):</strong>',li).group(1)
            P=[c for c in U if 'parade' in c['ty'] or re.search(r'parade|tree lighting|lighting ceremony|boat parade',c['n'],re.I)]
            if lab=='Parades': P=[c for c in P if 'parade' in c['ty'] or 'arade' in c['n']]
            if lab=='Tree lightings': P=[c for c in P if re.search(r'lighting',c['n'],re.I)]
            new='' if not P else f'<li><strong>{lab}:</strong> {join(P[:3])}</li>'
        elif 'href="#free-events"' in li and ('including' in li or ':' in re.sub(r'<[^>]+>','',li)):
            F=[c for c in U if c['free']][:3]
            head=re.match(r'(<li>\s*<a href="#free-events"[^>]*>\s*<strong>[^<]*</strong>\s*</a>)',li)
            if head and F: new=head.group(1)+', including '+', '.join(html.escape(c['n'],quote=False) for c in F[:-1])+(' and ' if len(F)>1 else '')+html.escape(F[-1]['n'],quote=False)+'</li>'
        if new is not None and new!=li: pairs.append((li,new))
    return pairs
if __name__=='__main__':
    import sys
    for c in sys.argv[1:]:
        h=json.load(open(f'/home/claude/aud/{c}.json'))['item']['body']
        for a,b in fix(h): print(c,'\n  OLD',re.sub(r'<[^>]+>','',a)[:200],'\n  NEW',re.sub(r'<[^>]+>','',b)[:200])
