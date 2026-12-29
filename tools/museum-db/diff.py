"""What changed between two builds: python3 diff.py old.sql[.gz] new.sql[.gz]. Exit 0 always; prints Markdown."""
import sys,gzip,sqlite3
def load(p):
    t=(gzip.open(p,'rt') if p.endswith('.gz') else open(p)).read(); c=sqlite3.connect(':memory:'); c.executescript(t); c.row_factory=sqlite3.Row; return c
a,b=load(sys.argv[1]),load(sys.argv[2])
A={r['slug']:dict(r) for r in a.execute('select * from mu_museums')}; B={r['slug']:dict(r) for r in b.execute('select * from mu_museums')}
print(f'Museums: {len(A)} before, {len(B)} now.')
for t,x,y in(('Added',B,A),('Removed',A,B)):
    l=[x[s]['name'] for s in x if s not in y]
    if l: print(f'\n**{t}:** '+', '.join(l))
keys=['name','town','state','status','hours_text','admission_text','price_adult','price_child','is_free','phone','website','lat','lng','verified']
ch=[(B[s]['name'],k,A[s].get(k),B[s][k]) for s in B if s in A for k in keys if A[s].get(k)!=B[s].get(k)]
F=lambda c:{(r[0],r[1]):r[2] for r in c.execute('select slug,key,value from mu_features')}
fa,fb=F(a),F(b); fc=[(B[s]['name'],k,fa.get((s,k)),fb.get((s,k))) for s,k in sorted(set(fa)|set(fb)) if s in A and s in B and fa.get((s,k))!=fb.get((s,k))]
print(f'\n{len(ch)} fields and {len(fc)} features changed.')
for t,l in(('Fields',ch),('Features',fc)):
    if l: print(f'\n### {t}\n'); [print(f'- {n}: {k}: {str(x)[:80]} -> {str(y)[:80]}') for n,k,x,y in l[:150]]; print(f'- and {len(l)-150} more' if len(l)>150 else '')
