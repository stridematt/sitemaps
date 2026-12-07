#!/usr/bin/env python3
"""merge_series.py <city> <card-id> <series-prefix>: replace dated LD nodes #event-<prefix>-YYYYMMDD with one node #event-<card-id> spanning the card's dates."""
import re,json,html,sys
c,cid,pre=sys.argv[1:4]
p=f'/home/claude/{c}/new_stored.html'; h=open(p).read()
m=re.search(r'<section class="rtt-pe-ride[^"]*" id="ev-'+re.escape(cid)+r'"[^>]*?data-cal="([^"]*)"',h)
cal=json.loads(html.unescape(m.group(1)))
ds=[]
for x in cal['d']:
    ds.append(x[0]); 
    if len(x)>3 and re.fullmatch(r'\d{4}-\d\d-\d\d',str(x[3] or '')): ds.append(x[3])
ds.sort()
def rep(mm):
    if '"BlogPosting"' not in mm.group(2): return mm.group(0)
    j=json.loads(mm.group(2)); g=j['@graph']
    W=[x for x in g if re.search(r'#event-'+re.escape(pre)+r'-\d{8}',x.get('@id',''))]
    if not W: print('no nodes'); return mm.group(0)
    b=dict(W[0]); b['@id']=W[0]['@id'].split('#event-')[0]+'#event-'+cid
    b['startDate']=ds[0]+(b.get('startDate') or '')[10:]; b['endDate']=ds[-1]+((W[0].get('endDate') or b.get('startDate') or '')[10:])
    out=[];done=False
    for x in g:
        if x in W:
            if not done: out.append(b); done=True
        else: out.append(x)
    j['@graph']=out; print(c,'merged',len(W),'->',b['@id'][-40:],b['startDate'],b['endDate'])
    return mm.group(1)+json.dumps(j,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+mm.group(3)
h=re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)',rep,h); open(p,'w').write(h)
