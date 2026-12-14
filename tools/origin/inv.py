# Inventory of an origin page by part (Squarespace head, header and footer code injection, template, post) and by kind
# (scripts, JSON-LD, styles, SVG, markup), with the characters outside Latin-1. python3 inv.py page.html [...]
import re,sys,collections,json
def regions(s):
    R=[]
    hs=s.find('<!-- RTT built-in domain redirect')
    if hs<0: hs=s.find('<!-- RTT ')
    eh=s.find('<!-- End of Squarespace Headers -->')
    xh=s.find('<!-- rtt-xh:start',hs)
    if xh<0 or xh>eh: xh=s.find('<!-- rtt-notags',hs)
    if xh<0 or xh>eh: xh=eh
    b=s.find('<body'); m=s.find('<main'); me=s.find('</main>')
    fi=s.find('<!-- RTT NOTE (Nov 10'); be=s.rfind('</body>')
    cuts=[('sq_head',0,hs),('hdr_inj_sitewide',hs,xh),('hdr_inj_tail(xh,notags)',xh,eh),('sq_head_end',eh,b),('tpl_header_nav',b,m),('main_post',m,me),('tpl_footer',me,fi),('ftr_inj',fi,be),('end',be,len(s))]
    return cuts
TOK=re.compile(r'<script\b([^>]*)>([\s\S]*?)</script>|<style\b[^>]*>[\s\S]*?</style>|<!--[\s\S]*?-->|<svg\b[\s\S]*?</svg>',re.I)
def kinds(t):
    K=collections.Counter(); pos=0
    for mm in TOK.finditer(t):
        K['markup']+=mm.start()-pos; pos=mm.end(); x=mm.group(0)
        if x.startswith('<script'):
            a=mm.group(1)
            k='jsonld' if 'ld+json' in a else ('json' if 'json' in a else ('script_src' if re.search(r'\bsrc=',a) else 'script'))
        elif x.startswith('<style'): k='style'
        elif x.startswith('<!--'): k='comment'
        else: k='svg'
        K[k]+=len(x)
    K['markup']+=len(t)-pos
    return K
def nonl1(t): return [c for c in t if ord(c)>255]
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    print('==',f.split('/')[-1],'chars',len(s),'utf8',len(s.encode()),'nonLatin1',len(nonl1(s)))
    ws=sum(len(x) for x in re.findall(r'\n[ \t]{8,}',s)); print('  indentation runs(\\n+8+ spaces):',ws, ' data-current-styles:',sum(len(x) for x in re.findall(r'data-current-styles="[^"]*"',s)))
    for name,a,c in regions(s):
        t=s[a:c]; K=kinds(t); n=nonl1(t)
        # non-latin1 by kind
        nk=collections.Counter(); pos=0
        for mm in TOK.finditer(t):
            nk['markup']+=sum(1 for ch in t[pos:mm.start()] if ord(ch)>255); pos=mm.end(); x=mm.group(0)
            k='jsonld' if (x.startswith('<script') and 'ld+json' in (mm.group(1) or '')) else ('script' if x.startswith('<script') else 'style' if x.startswith('<style') else 'comment' if x.startswith('<!--') else 'svg')
            nk[k]+=sum(1 for ch in x if ord(ch)>255)
        nk['markup']+=sum(1 for ch in t[pos:] if ord(ch)>255)
        print(f'  {name:26s} {len(t)/1024:8.0f}K  nonL1 {len(n):6d}  ', ' '.join(f'{k}={v/1024:.0f}K' for k,v in K.most_common() if v>1024), '| nonL1:',dict(nk.most_common()))
    top=collections.Counter(nonl1(s)).most_common(15)
    print('  top non-Latin-1:',' '.join(f'U+{ord(c):04X}({c})x{n}' for c,n in top))
