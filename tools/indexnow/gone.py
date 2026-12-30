"""Tell IndexNow (Bing, Yandex) which pages are gone (410), so Bing drops them on its next visit.

Run once after the 410s are live:  python3 tools/indexnow/gone.py [--dry]
Reads every tools/indexnow/gone-*.txt:
  gone-2026-12-29.txt  the Christmas events section and its guides (Dec 29 2026)
  gone-2026-12-30.txt  Christmas Eve services and church pages in every language, the French and German kids pages,
                       the event listing forms, the Merry Christmas language pages, Christmas Live, the tracker and the
                       Christmas train weekend pages (Dec 30 2026)
and checks a sample from each file answers 410 first, so nothing is sent while a page is still up.
"""
import glob, json, os, random, sys, urllib.request

KEY = '769b49195b15aba74934cd930ea399db'   # public: the key file served on the site
PUBLIC = 'https://www.rallytakesthetrain.com'
UA = 'Mozilla/5.0 (Macintosh) Chrome/120'
HERE = os.path.dirname(os.path.abspath(__file__))
urls, sample = [], []
for f in sorted(glob.glob(os.path.join(HERE, 'gone-*.txt'))):
    part = [u.strip() for u in open(f) if u.strip()]
    print(os.path.basename(f), len(part), 'addresses')
    urls += part
    sample += random.sample(part, min(5, len(part)))
urls = sorted(set(urls))
print(len(urls), 'addresses in all')
for u in sample:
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
