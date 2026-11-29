import json, os, sys
from multiprocessing import Pool
import render as R, xmp as X
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
for k in ['social','16x9','4x3','1x1']: os.makedirs(f'{OUT}/{k}',exist_ok=True)
def one(line):
    j=json.loads(line); flags=[]
    for k in ['social','16x9','4x3','1x1']:
        p=f"{OUT}/{k}/{j['file']}{'' if k=='social' else '-'+k}.jpg"
        if os.path.exists(p): continue
        im=R.render(k,j['title'],j['sub'],j['date'])
        im.save(p+'.tmp','JPEG',quality=86,optimize=True,progressive=True,xmp=X.build(j,k)); os.replace(p+'.tmp',p)
    # overflow check on the widest variant rules
    for k,L in R.LAYOUTS.items():
        for txt,role,size,trk,lim in [(j['sub'],'sub',43,5.75,1030),(j['date'],'date',32,12,1030)]:
            if R.text_width(role,txt,size,trk)>lim: flags.append(f'{k}:{role}-wide')
    if R.text_width('title',j['title'],30,0)>1036*2: flags.append('title-too-long')
    return j['slug'],flags
if __name__=='__main__':
    lines=open('us_jobs.jsonl').read().splitlines()
    done=0; bad=[]
    with Pool(2) as p:
        for slug,fl in p.imap_unordered(one,lines,chunksize=20):
            done+=1
            if fl: bad.append((slug,fl))
            if done%500==0: print(done,flush=True)
    json.dump(bad,open('render_flags.json','w'))
    print('DONE',done,'flags',len(bad),flush=True)
