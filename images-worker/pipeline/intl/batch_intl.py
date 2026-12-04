import json, os, sys, time
from multiprocessing import Pool
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
KINDS = ['social', '16x9', '4x3', '1x1']
for k in KINDS: os.makedirs(f'{OUT}/{k}', exist_ok=True)
def one(line):
    j = json.loads(line)
    if 'script' in j:
        import render_intl as R, xmp_intl as X
        R.use_script(j['script']); meta = X.build(j); rend = R.render
    else:  # US-format job
        sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); import render as R0, xmp as X0
        meta = X0.build(j, 'x'); rend = R0.render
    for k in KINDS:
        p = f"{OUT}/{k}/{j['file']}{'' if k == 'social' else '-' + k}.jpg"
        if os.path.exists(p): continue
        im = rend(k, j['title'], j['sub'], j['date'])
        im.save(p + '.tmp', 'JPEG', quality=86, optimize=True, progressive=True, xmp=meta); os.replace(p + '.tmp', p)
    return j['slug']
if __name__ == '__main__':
    lines = open('intl_jobs.jsonl').read().splitlines() + open('us2_jobs.jsonl') if os.path.exists('us2_jobs.jsonl') else [].read().splitlines()
    start = time.time(); n = 0
    with Pool(2) as p:
        for _ in p.imap_unordered(one, lines, chunksize=10):
            n += 1
            if time.time() - start > 540: p.terminate(); break
    done = len([f for f in os.listdir(f'{OUT}/1x1') if f.endswith('.jpg')])
    print('this run', n, '| events with all sizes so far ~', done, 'of', len(lines), flush=True)
