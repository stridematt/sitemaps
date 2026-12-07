#!/usr/bin/env python3
# nodes.py <city> : list editable text nodes;  nodes.py <city> apply <edits.json> : write sections_voice.json
import json,re,sys
K=['lede','how','days','trains','break','calm','hist']
c=sys.argv[1]; S=json.load(open(f'/home/claude/{c}/sections_final.json'))
def split(v):
    cut=v.find('<details class="rtt-faqbox"'); head,tail=(v[:cut],v[cut:]) if cut>=0 else (v,'')
    head=re.sub(r'(<svg[\s\S]*?</svg>|<style[\s\S]*?</style>|<script[\s\S]*?</script>)',lambda m:'\x00'+m.group(0)+'\x01',head)
    parts=re.split(r'(<[^>]+>|\x00[\s\S]*?\x01)',head)
    return parts,tail
if len(sys.argv)==2:
    for k in K:
        parts,_=split(S[k]); out=[]
        for i,p in enumerate(parts):
            if p and not p.startswith('<') and not p.startswith('\x00') and len(p.strip())>=3: out.append(f'{i}:{p.strip()}')
        print('##',k); print('\n'.join(out))
else:
    E=json.load(open(sys.argv[3])); N={}
    for k in K:
        parts,tail=split(S[k])
        for i,t in (E.get(k) or {}).items():
            i=int(i); p=parts[i]; assert p and not p.startswith('<'),(k,i)
            lead=re.match(r'\s*',p).group(0); trail=re.search(r'\s*$',p).group(0)
            parts[i]=lead+t+trail
        N[k]=''.join(parts).replace('\x00','').replace('\x01','')+tail
    json.dump(N,open(f'/home/claude/{c}/sections_voice.json','w'),ensure_ascii=False)
    print('wrote')
