"""Send each event's image record (file name, alt text, caption, title) to D1 table rtt_event_images through the Worker.

Needs RTT_UPLOAD_KEY (the Worker's UPLOAD_KEY secret). Free flags are filled afterwards with the SQL in README.md.
"""
import json, os, urllib.request
URL = os.environ.get('RTT_IMAGES_URL', 'https://rtt-images.billowing-wave-c5de.workers.dev') + '/__img/meta'
K = os.environ['RTT_UPLOAD_KEY']
jobs = [json.loads(l) for l in open('us_jobs.jsonl')]
rows = [dict(slug=j['slug'], file=j['file'], alt=j['alt'], caption=j['caption'],
             title=(f"{j['name']} in {j['place']}" if j['place'] else j['name'])) for j in jobs]
n = 0
for i in range(0, len(rows), 1000):
    r = urllib.request.Request(URL, data=json.dumps(rows[i:i + 1000]).encode(), method='POST',
                               headers={'x-rtt-key': K, 'Content-Type': 'application/json', 'User-Agent': 'rtt-uploader/1.0'})
    n += json.load(urllib.request.urlopen(r, timeout=120))['n']
print('rows sent', n)
