# Live QA for the moved this-weekend pages (Dec 8 2026; docs/weekend-page-playbook.md section 10).
# Usage: python3 tools/docs/wk_live_qa.py <firecrawl rawHtml result .json files...>
# Prints one line per page: city | title | description length | OK or the problems found.
import json,glob,re,sys,html as H
files=sys.argv[1:]
def strip(h):
    k=h.rfind('</html>'); h=h[:k] if k>0 else h
    pat=re.compile(r'<html\b(?:(?!<html\b)[\s\S])*?</html>')
    while True:
        h2=pat.sub(lambda m: '' if m.start()>20 else m.group(0), h)
        if h2==h: return h
        h=h2
for f in files:
    j=json.load(open(f)); u=j['metadata'].get('url',''); h=j['rawHtml']; full=h; h=strip(h)
    if '/this-weekend' not in u: continue
    city=u.split('-events/')[1].split('/')[0]
    iss=[]
    st=j['metadata'].get('statusCode')
    if st!=200: iss.append(f'status {st}')
    t=re.findall(r'<title>(.*?)</title>',h,re.S); 
    if len(t)!=1: iss.append(f'{len(t)} titles')
    t=H.unescape(t[0]) if t else ''
    if len(t)>60: iss.append(f'title {len(t)}')
    d=re.findall(r'<meta name="description" content="([^"]*)"',h)
    if len(d)!=1: iss.append(f'{len(d)} meta descriptions')
    d=H.unescape(d[0]) if d else ''
    if not (100<=len(d)<=160): iss.append(f'desc {len(d)}')
    for k in ['og:title','og:description','og:url','og:image','twitter:title']:
        n=len(re.findall(r'<meta (?:property|name)="%s"'%k,h))
        if n!=1: iss.append(f'{k} x{n}')
    c=re.findall(r'<link rel="canonical" href="([^"]+)"',h)
    if c!=[u]: iss.append(f'canonical {c}')
    if re.search(r'<meta name="robots" content="[^"]*noindex',h): iss.append('noindex')
    h1=re.findall(r'<h1[^>]*>(.*?)</h1>',h,re.S)
    if len(h1)!=1: iss.append(f'{len(h1)} h1')
    lds=re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',h,re.S); bad=0; types=[]
    for x in lds:
        try:
            dj=json.loads(x); g=dj.get('@graph',[dj]) if isinstance(dj,dict) else dj
            types+= [y.get('@type') for y in g if isinstance(y,dict)]
        except Exception: bad+=1
    if bad: iss.append(f'{bad} bad JSON-LD')
    for need in ['FAQPage','BreadcrumbList']:
        if types.count(need)!=1: iss.append(f'{need} x{types.count(need)}')
    i=h.find('class="rtt-ag rtt-wk'); body=h[i:] if i>0 else h
    vis=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',body); vis=H.unescape(re.sub(r'<[^>]+>',' ',vis))
    vd=re.sub(r'(\d(?::\d\d)?[ \u00a0]?(?:am|pm)?)\u2013(\d)',r'\1 to \2',vis)
    mm=re.search(r'.{0,50}[\u2013\u2014].{0,50}',vd)
    if mm: iss.append('dash: '+mm.group(0))
    for m in re.finditer(r'\b(undefined|NaN|null|\[object Object\])\b',vis): iss.append('junk: '+vis[max(0,m.start()-40):m.end()+20].strip()); break
    if re.search(r'\{\{|\$\{',vis): iss.append('template leak')
    n=len(re.findall(r'class="rtt-wk__ev|data-wk-ev',body))
    og=re.findall(r'<meta property="og:url" content="([^"]+)"',h)
    if og!=[u]: iss.append(f'og:url {og}')
    if types.count('Event')+types.count('ItemList')==0 and 'Event' not in ''.join(lds): iss.append('no Event schema')
    for m in re.finditer(r'<a [^>]*href="(|#|javascript:void\(0\);?)"[^>]*>([^<]{0,40})',body):
        if not re.search(r'rtt-cal|data-p=|data-md-live|info-subtitle', m.group(0)): iss.append('empty link: '+m.group(2)); break
    for m in re.finditer(r'<img (?![^>]*(?:src|data-wk-src)=")[^>]*>',body): iss.append('img without src'); break
    if re.search(r'href="https?://(?!www\.rallytakesthetrain\.com)[^"]*"(?![^>]*rel="[^"]*noopener)',body) and False: pass
    vi=re.findall(r'<a [^>]*viator\.com[^>]*>',body)
    for a in vi:
        if 'target="_blank"' not in a: iss.append('viator link not new tab'); break
    if 'by area' not in d.lower(): iss.append('desc template?')
    if re.search(r'[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+',t): pass
    print(city, '|', t, '|', len(d), '|', 'OK' if not iss else '; '.join(iss))
