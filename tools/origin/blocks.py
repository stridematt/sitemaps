# Every comment-labelled block of the site-wide HEADER and FOOTER code injection in an origin page: offset, size and
# characters outside Latin-1. python3 blocks.py page.html
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
hs=s.find('<!-- RTT built-in domain redirect'); eh=s.find('<!-- End of Squarespace Headers -->')
fi=s.find('<!-- RTT NOTE (Nov 10'); be=s.rfind('</body>')
for name,a,b in (('HEADER',hs,eh),('FOOTER',fi,be)):
    t=s[a:b]; starts=[m.start() for m in re.finditer(r'<!-- (?!/|End )',t)]+[len(t)]
    print('==',name,len(t))
    for i in range(len(starts)-1):
        seg=t[starts[i]:starts[i+1]]
        nl=sum(1 for c in seg if ord(c)>255)
        title=re.sub(r'\s+',' ',seg[5:95])
        print(f'{starts[i]//1024:4d}K {len(seg):7d} nl={nl:5d} {title}')
