"""Upload every rendered international image to R2 through the rtt-images Worker, with R2 custom metadata.

Resumable: finished files are logged in uploaded_v3.txt. Stops itself after ~9 minutes.
"""
import os, time, json, uuid, urllib.request
from concurrent.futures import ThreadPoolExecutor

K = os.environ['RTT_UPLOAD_KEY']  # the Worker's UPLOAD_KEY secret
URL = os.environ.get('RTT_IMAGES_URL', 'https://rtt-images.billowing-wave-c5de.workers.dev') + '/__img/put'
DONE = 'uploaded_intl.txt'
SZ = {'social': '1200x800', '16x9': '1200x675', '4x3': '1200x900', '1x1': '1200x1200'}
KINDS = ['16x9', '4x3', '1x1', 'social']

JOBS = {}
for line in list(open('intl_jobs.jsonl')) + (list(open('us2_jobs.jsonl')) if os.path.exists('us2_jobs.jsonl') else []):
    j = json.loads(line)
    for k in KINDS:
        JOBS[j['file'] + ('' if k == 'social' else '-' + k) + '.jpg'] = (j, k)

def md(name):
    j, k = JOBS[name]
    title = ' - '.join(x for x in [j['name'], j['place'], '2026'] if x)
    return json.dumps({
        'title': title[:300],
        'alt-text': j['alt'][:600],
        'caption': j['caption'][:300],
        'creator': 'Rally Takes the Train',
        'credit-line': 'Rally Takes the Train (rallytakesthetrain.com)',
        'copyright': '(c) 2026 Rally Takes the Train. All rights reserved.',
        'language': (j.get('lang') or j.get('language') or 'en-US').split(',')[0] or 'en',
        'page-url': 'https://www.rallytakesthetrain.com/christmas-events/' + j['slug'],
        'location': j['place'],
        'event-date': j['start'] + (' to ' + j['end'] if j['end'] and j['end'] != j['start'] else ''),
        'size': SZ[k],
    }, ensure_ascii=False)

def part_field(b, name, value):
    return (f'--{b}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n').encode() + value.encode() + b'\r\n'

def part_file(b, name, data):
    return (f'--{b}\r\nContent-Disposition: form-data; name="{name}"; filename="{name}"\r\n'
            'Content-Type: image/jpeg\r\n\r\n').encode() + data + b'\r\n'

def batch(paths):
    b = uuid.uuid4().hex
    body = b''
    for p in paths:
        n = os.path.basename(p)
        body += part_field(b, 'meta:' + n, md(n)) + part_file(b, n, open(p, 'rb').read())
    body += f'--{b}--\r\n'.encode()
    err = None
    for t in range(5):
        try:
            r = urllib.request.Request(URL, data=body, method='POST', headers={
                'x-rtt-key': K, 'Content-Type': 'multipart/form-data; boundary=' + b, 'User-Agent': 'rtt-uploader/1.0'})
            res = json.load(urllib.request.urlopen(r, timeout=120))
            sizes = {n: s for n, s in res['files']}
            return [os.path.basename(p) for p in paths if sizes.get(os.path.basename(p)) == os.path.getsize(p)]
        except Exception as e:
            err = e
            time.sleep(3 * (t + 1))
    print('fail', err, flush=True)
    return []

if __name__ == '__main__':
    done = set(open(DONE).read().split()) if os.path.exists(DONE) else set()
    files = [f'out/{k}/{f}' for k in KINDS for f in sorted(os.listdir(f'out/{k}')) if f.endswith('.jpg')]
    todo = [p for p in files if os.path.basename(p) not in done]
    print('total', len(files), 'todo', len(todo), flush=True)
    start, ok = time.time(), 0
    chunks = [todo[i:i + 40] for i in range(0, len(todo), 40)]
    with open(DONE, 'a') as log, ThreadPoolExecutor(12) as ex:
        futs = [ex.submit(batch, c) for c in chunks]
        for f in futs:
            names = f.result()
            ok += len(names)
            log.write(''.join(n + '\n' for n in names)); log.flush()
            if time.time() - start > 540:
                ex.shutdown(cancel_futures=True)
                break
    print('uploaded this run', ok, 'secs', round(time.time() - start), flush=True)
