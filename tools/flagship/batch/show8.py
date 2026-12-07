import json,sys,re,html
D='/home/claude/'+sys.argv[1]+'/'
C=json.load(open(D+'cards.json'))
print(len(C),'cards; keys',list(C[0].keys()))
for c in C:
    d=c['d']; end=max((x[3] or x[0]) for x in d)
    print(f"{c['id']} | {c['n'][:60]} | {c['l'][:45]} | {d[0][0]}..{end} n{len(d)} {d[0][1]}-{d[0][2]} | {c['facts'].get('Cost','')[:45]} | {c['facts'].get('When','')[:80]} | {c['facts'].get('Ages','')[:25]} | {c['u'][:70]}")
o=open(D+'origin.html').read()
towns=sorted(set(re.findall(r'href="(?:https://www\.rallytakesthetrain\.com)?/christmas-events/([a-z0-9-]+-[a-z]{2})"',o)))
print('linked town guides:',[t for t in towns if t.count('-')<=3][:60])
