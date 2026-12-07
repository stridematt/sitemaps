import json,re,html,glob,sys
c,k=sys.argv[1],sys.argv[2]
def txt(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s)))
def g8(s):
    w=re.findall(r"[a-z0-9$']+",txt(s).lower()); return set(' '.join(w[i:i+8]) for i in range(len(w)-7))
G=g8(json.load(open(f'/home/claude/{c}/sections_voice.json'))[k]); G0=g8(json.load(open(f'/home/claude/{c}/sections_final.json'))[k])
for f in glob.glob('/home/claude/*/sections*.json'):
    cc=f.split('/')[3]
    if cc==c or ('sections_' in f and not f.endswith('sections_voice.json')): continue
    try: d=json.load(open(f))
    except: continue
    s=set().union(*[g8(d[x]) for x in ['lede','how','days','trains','break','calm','hist'] if isinstance(d.get(x),str)])
    sh=(G-G0)&s
    if sh: print(cc,list(sh)[:3])
