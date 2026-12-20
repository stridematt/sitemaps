# Flags cards in ids.json whose When line says the event keeps going past its data-cal dates (encore, through Dec 2x, daily, nightly). Usage: python3 tools/guides/encore.py <prep dir with p0.html and ids.json>
import re,json,html,sys
d=sys.argv[1]
h=open(d+'/p0.html').read();ids=json.load(open(d+'/ids.json'))
pat=re.compile(r'through Dec(ember)? 2\d|through Dec(ember)? 3\d|until Christmas|[Ee]ncore|through Jan|to Jan|Dec(ember)? 2[1-9]|Dec(ember)? 3[01]|January|daily|nightly|extended',re.I)
for i in ids:
    m=re.search(r'id="'+re.escape(i)+r'"[^>]*data-cal',h)
    if not m: continue
    t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',h[m.start():m.start()+6000])))
    w=t[t.find('When:'):t.find('Where:')]
    if pat.search(w): print(i,'::',w[:300])
