import json,re,html,glob,datetime as dt
def rng(x):
    s=x[0]; e=x[3] if len(x)>3 and re.fullmatch(r'\d{4}-\d\d-\d\d',str(x[3] or '')) else s
    return s,e
def run(c):
    h=json.load(open(f'/home/claude/aud/{c}.json'))['item']['body']
    cal={}
    for m in re.finditer(r'<section class="rtt-pe-ride" id="(ev-[^"]+)"[^>]*?data-cal="([^"]*)"',h):
        try: d=json.loads(html.unescape(m.group(2)))['d']
        except: continue
        R=[rng(x) for x in d if x]
        if R: cal[m.group(1)[3:]]=(min(r[0] for r in R),max(r[1] for r in R),R)
    j=json.loads(re.search(r'<script type="application/ld\+json">(\{[^<]*"BlogPosting"[\s\S]*?)</script>',h).group(1)); bad=[]
    for x in j['@graph']:
        if x.get('@type')!='Event': continue
        k=x['@id'].split('#event-')[-1]; s=(x.get('startDate') or '')[:10]; e=(x.get('endDate') or x.get('startDate') or '')[:10]
        mm=re.match(r'(.*)-(\d{8})(?:-\d+)?$',k)
        if k not in cal and mm:
            base=[b for b in cal if b.startswith(mm.group(1)[:38])]
            day=f'{mm.group(2)[:4]}-{mm.group(2)[4:6]}-{mm.group(2)[6:]}'
            if not base: bad.append(('orphan-series',k[:50])); continue
            if not any(a<=day<=b for a,b in cal[base[0]][2]): bad.append(('series-date-not-on-card',k[:50],day))
            continue
        if k not in cal:
            base=[b for b in cal if b.startswith(k[:38]) or k.startswith(b[:38])]
            if not base: bad.append(('no-card',k[:50])); continue
            k=base[0]
        if s!=cal[k][0] or e!=cal[k][1]: bad.append((k[:50],'LD',s,e,'card',cal[k][0],cal[k][1]))
    return bad
if __name__=='__main__':
    import sys
    for f in sorted(glob.glob('/home/claude/aud/[a-z]*.json')):
        c=f.split('/')[-1][:-5]
        if c.startswith('old_'): continue
        b=run(c); print(c,len(b)); [print('   ',x) for x in b]
