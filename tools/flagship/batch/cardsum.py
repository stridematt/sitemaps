import json,sys
s=sys.argv[1]; C=json.load(open(f'/home/claude/{s}/cards.json'))
for c in sorted(C,key=lambda c:c['d'][0][0]):
    end=max((x[3] or x[0]) for x in c['d'])
    if end<'2026-12-06': continue
    f=c['facts']
    print(f"{c['id']} | {c['n']} | {f.get('When','')[:80]} | {f.get('Cost','')[:60]} | {f.get('Where','').replace(' (opens in maps)','')[:70]} | {f.get('Ages','')[:20]} | {c['fl']} | end {end} | {c['u'][:60]}")
