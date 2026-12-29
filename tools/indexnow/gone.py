"""Tell IndexNow (Bing, Yandex) that the Christmas events pages are gone, so Bing drops them on its next visit.

Run once after the 410 is live:  python3 tools/indexnow/gone.py [--dry]
Reads tools/indexnow/gone-2026-12-29.txt (every gone address from the sitemaps on Dec 29 2026) and checks a few
answer 410 first, so nothing is sent while the pages are still up.
"""
import json, os, sys, urllib.request

KEY = '769b49195b15aba74934cd930ea399db'   # public: the key file served on the site
PUBLIC = 'https://www.rallytakesthetrain.com'
UA = 'Mozilla/5.0 (Macintosh) Chrome/120'
HERE = os.path.dirname(os.path.abspath(__file__))
urls = [u.strip() for u in open(os.path.join(HERE, 'gone-2026-12-29.txt')) if u.strip()]
print(len(urls), 'addresses')
for u in urls[:3] + urls[-3:]:
    try:
        urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30); code = 200
    except urllib.error.HTTPError as e:
        code = e.code
    print(code, u)
    if code != 410:
        sys.exit('not live yet: the 410 has to be deployed first')
if '--dry' in sys.argv:
    sys.exit(0)
for i in range(0, len(urls), 10000):
    batch = urls[i:i + 10000]
    body = json.dumps({'host': 'www.rallytakesthetrain.com', 'key': KEY, 'keyLocation': f'{PUBLIC}/{KEY}.txt', 'urlList': batch}).encode()
    for ep in ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']:
        try:
            r = urllib.request.urlopen(urllib.request.Request(ep, data=body, headers={'Content-Type': 'application/json; charset=utf-8'}), timeout=60)
            print(ep, i, len(batch), r.status)
        except urllib.error.HTTPError as e:
            print(ep, i, len(batch), e.code, e.read()[:200])
