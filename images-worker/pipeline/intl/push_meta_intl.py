"""Write the international image records (with page language and local currency) to D1 through the Worker."""
import json, os, urllib.request
from babel.numbers import get_territory_currencies
URL = os.environ.get('RTT_IMAGES_URL', 'https://rtt-images.billowing-wave-c5de.workers.dev') + '/__img/meta'
K = os.environ['RTT_UPLOAD_KEY']
rows = []
for l in open('intl_jobs.jsonl'):
    j = json.loads(l)
    lang = f"{j['language']}-{j['region']}" if j['region'] else j['language']
    cc = j['cc'] or j['region']
    rows.append(dict(slug=j['slug'], file=j['file'], alt=j['alt'], caption=j['caption'],
                     title=f"{j['full_title']} – {j['place']}" if j['place'] else j['full_title'],
                     free=1 if j['free'] else 0, lang=lang, cur=(get_territory_currencies(cc) or ['EUR'])[0] if cc else None))
n = 0
for i in range(0, len(rows), 1000):
    r = urllib.request.Request(URL, data=json.dumps(rows[i:i + 1000]).encode(), method='POST',
                               headers={'x-rtt-key': K, 'Content-Type': 'application/json', 'User-Agent': 'rtt-uploader/1.0'})
    n += json.load(urllib.request.urlopen(r, timeout=120))['n']
print('rows sent', n)
