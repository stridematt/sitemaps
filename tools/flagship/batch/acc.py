import json,re,html,glob,os,datetime as dt
MON={m:i for i,m in enumerate(['january','february','march','april','may','june','july','august','september','october','november','december'],1)}
WD=['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
WDA={w[:3]:w for w in WD}; WDA.update({'tues':'tuesday','thur':'thursday','thurs':'thursday'})
def vis(h):
    h=re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<svg[\s\S]*?</svg>',' ',h)
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',h)))
pat=re.compile(r'\b(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)[a-z]*\.?,?\s+(january|february|march|november|december|jan|feb|mar|nov|dec)\.?\s+(\d{1,2})\b(?:,?\s+(20\d\d))?',re.I)
MA={'jan':'january','feb':'february','mar':'march','nov':'november','dec':'december'}
out={}
for f in sorted(glob.glob('/home/claude/aud/*.json')):
    k=os.path.basename(f)[:-5]
    if k.startswith('old_'): continue
    h=json.load(open(f))['item']['body']; t=vis(h); iss=[]
    for m in pat.finditer(t):
        w=WDA.get(m.group(1).lower()[:4],WDA.get(m.group(1).lower()[:3])); mo=m.group(2).lower(); mo=MA.get(mo[:3],mo) if len(mo)==3 else mo
        d=int(m.group(3)); y=int(m.group(4)) if m.group(4) else (2027 if MON[mo]<=3 else 2026)
        try: real=WD[dt.date(y,MON[mo],d).weekday()]
        except ValueError: iss.append(('baddate',m.group(0))); continue
        if real!=w and y in (2026,2027): iss.append(('weekday',m.group(0),real,t[max(0,m.start()-80):m.end()+20]))
    for m in re.finditer(r'\b2025\b',t): iss.append(('2025',t[max(0,m.start()-90):m.end()+40]))
    for m in re.finditer(r'Cost: (.{0,90}?)(?= Ages:| Where:| When:| Expand|$)',t):
        c=m.group(1).strip()
        if re.match(r'^(\d|Cost)',c) or re.search(r'(?<![\$\d.,])\b\d{1,3}\b (photo|museum|ticket|per|admission|entry|for)',c) or 'Cost: 0' in c: iss.append(('cost',c))
    out[k]=iss
json.dump(out,open('/home/claude/aud/acc.json','w'),indent=0)
for k,v in out.items():
    c={}
    for i in v: c[i[0]]=c.get(i[0],0)+1
    print(k,c)
