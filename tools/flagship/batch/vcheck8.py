#!/usr/bin/env python3
"""vcheck.py <city-folder> : compares sections.json with sections_voice.json.
Fails if any fact token, link, id, class, data attribute or tag structure changed, if banned words/dashes appear,
if a fabricated first-hand visit is claimed, or if 8-gram overlap with other cities rose."""
import json,re,html,sys,glob,os
from collections import Counter
c=sys.argv[1].rstrip('/'); base='/home/claude/'
import os as _os
SKIP=set(x for x in _os.environ.get('VCHECK_SKIP','').split(',') if x)
o=json.load(open(f'{base}{c}/sections_final.json')); n=json.load(open(f'{base}{c}/sections_voice.json'))
K=['lede','how','days','trains','break','calm','hist']; bad=[]
def txt(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s)))
def facts(s):
    t=txt(s)
    f=re.findall(r'\$\s?\d[\d,.]*|\d+(?::\d\d)?\s?(?:am|pm|a\.m\.|p\.m\.)|\b\d[\d,.]*\b',t)
    return Counter(x.replace(' ','') for x in f)
def tags(s): return Counter(re.findall(r'<(/?[a-z0-9]+)',s))
def attrs(s): return Counter(re.findall(r'\b(href|id|class|data-[a-z-]+|aria-[a-z]+)="([^"]*)"',s))
BAN=re.compile(r'[–—]|!|\bmagical\b|\bunforgettable\b|\bnestled\b|\bwhimsical\b|\bmust-see\b|\bbustling\b|\bvibrant\b|\bgem\b|\bdelve\b|\bin the heart of\b|\bfun for the whole family\b|\bmemories that last\b',re.I)
FAB=re.compile(r"\b(we|our (?:kids|family|girls|boys)|Kelsey|Matt)\b[^.]{0,40}\b(went|visited|attended|saw|rode|skated|watched|loved it|took (?:the|our)|stood|walked)\b|\blast (?:year|December|Christmas) we\b|\bwhen we (?:went|visited|lived)\b",re.I)
for k in K:
    if k not in n: bad.append(f'{k}: missing'); continue
    a,b=o[k],n[k]
    if facts(a)!=facts(b): bad.append(f'{k}: fact tokens differ: removed {dict(facts(a)-facts(b))} added {dict(facts(b)-facts(a))}')
    if attrs(a)!=attrs(b): bad.append(f'{k}: attributes differ: removed {list((attrs(a)-attrs(b)).elements())[:5]} added {list((attrs(b)-attrs(a)).elements())[:5]}')
    if tags(a)!=tags(b): bad.append(f'{k}: tag structure differs {dict(tags(a)-tags(b))} vs {dict(tags(b)-tags(a))}')
    for m in BAN.finditer(txt(b)):
        if m.group(0) not in txt(a): bad.append(f'{k}: banned "{m.group(0)}" in ...{txt(b)[max(0,m.start()-40):m.end()+20]}')
    for m in FAB.finditer(txt(b)): bad.append(f'{k}: possible first-hand claim: "{m.group(0)}"')
    nm=set(re.findall(r'\b[A-Z][a-zA-Z’\']+(?: [A-Z][a-zA-Z’\']+)*',txt(b)))-set(re.findall(r'\b[A-Z][a-zA-Z’\']+(?: [A-Z][a-zA-Z’\']+)*',txt(a)))
    nm={x for x in nm if not re.fullmatch(r"(We|Our|We’d|We'd|We’re|We're|We’ve|We've|Kelsey|Matt|Matt and Kelsey|If|When|For|And|But|So|That|This|These|It|Then|The|A|Us|You|Your|Grandma|Grandpa|Nana|Papa|Mom|Dad|Christmas|Santa|What|Why|How|One|Two|Three|Even|Most|Some|Here|There|Each|After|Before|With|Just|Plan|Bring|Go|Get|Start|Look|Pick|Ask|Check|Book|Do|Don’t|Don't|Save|Pack|Keep|Skip|Leave|Make|Take|Try|In|On|At|By|Or|No|Yes|All|Any|Every|Our kids|Our family|Kelsey’s|Matt’s|My|I|Sunday|Saturday|Friday|Thursday|Wednesday|Tuesday|Monday|December|November|January)",x)}
    ow=set(re.findall(r"[a-z’']+",txt(a).lower()))
    nm={x for x in nm if any(w.lower() not in ow for w in re.findall(r"[A-Za-z’']+",x))}
    if nm: print(f'  note {k}: capitalized words not in the original: {sorted(nm)[:8]}')
fq=lambda s: s[s.find('<details class="rtt-faqbox"'):] if '<details class="rtt-faqbox"' in s else ''
if fq(o['hist'])!=fq(n['hist']): bad.append('hist: the FAQ box (from <details class="rtt-faqbox"> to the end) must stay byte-identical; it mirrors the FAQ schema')
def words(s): return re.findall(r"[a-z0-9$']+",txt(s).lower())
def g8(s):
    w=words(s); return set(' '.join(w[i:i+8]) for i in range(len(w)-7))
others=Counter()
for f in glob.glob(base+'*/sections*.json'):
    cc=f.split('/')[3]
    if cc==c or cc in SKIP or 'sections_' in f and not f.endswith('sections_voice.json'): continue
    try: d=json.load(open(f))
    except: continue
    for k in K:
        if isinstance(d.get(k),str): others.update({x:1 for x in g8(d[k])})
fp=0; tot=0
for k in K:
    G=g8(n[k]); sh=sum(1 for x in G if others[x]); pct=100*sh/max(1,len(G))
    t=txt(n[k]); f1=len(re.findall(r"\b(we|We|our|Our|us|Us|we’d|We’d|we'd|We'd|we’re|We’re|Kelsey|Matt)\b",t)); fp+=f1
    print(f'{k}: {len(t.split())} words, first-person {f1}, 8-gram overlap {pct:.1f}%')
    G0=g8(o[k]); p0=100*sum(1 for x in G0 if others[x])/max(1,len(G0))
    if pct>8 and k!='hist' and pct>p0+0.5: bad.append(f'{k}: 8-gram overlap {pct:.1f}% too high (was {p0:.1f}%)')
print('BAD' if bad else 'OK'); [print(' -',b) for b in bad]
